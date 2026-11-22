import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const fileId = searchParams.get("id");
  const fileName = searchParams.get("name") || (fileId ? `${fileId}.pdf` : "document.pdf");

  if (!fileId) {
    return NextResponse.json({ error: "Missing Google Drive file id" }, { status: 400 });
  }

  // 1. Check local pre-cached copy if available
  const cacheDir = path.join(process.cwd(), "public", "pdf", "cached");
  const safeName = fileName.replace(/[^a-zA-Z0-9._-]/g, "_");
  const cachedFilePath = path.join(cacheDir, `${fileId}_${safeName}`);

  if (fs.existsSync(cachedFilePath)) {
    try {
      const fileBuffer = fs.readFileSync(cachedFilePath);
      return new NextResponse(fileBuffer, {
        status: 200,
        headers: {
          "Content-Type": "application/pdf",
          "Content-Disposition": `inline; filename="${safeName}"`,
          "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800",
        },
      });
    } catch (e) {}
  }

  // 2. Direct HTTP Stream from Google Drive (Works in all environments including Vercel Serverless without gdrive CLI)
  try {
    const driveDownloadUrl = `https://drive.google.com/uc?export=download&id=${fileId}`;
    const driveRes = await fetch(driveDownloadUrl, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
      },
    });

    if (driveRes.ok) {
      const contentType = driveRes.headers.get("content-type") || "";
      if (contentType.includes("pdf")) {
        const arrayBuffer = await driveRes.arrayBuffer();
        return new NextResponse(arrayBuffer, {
          status: 200,
          headers: {
            "Content-Type": "application/pdf",
            "Content-Disposition": `inline; filename="${safeName}"`,
            "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800",
          },
        });
      }
    }
  } catch (e) {
    console.error("Direct fetch failed:", e);
  }

  // 3. Fallback: Direct Google Drive preview
  return NextResponse.redirect(`https://drive.google.com/file/d/${fileId}/preview`);
}
