import { NextRequest, NextResponse } from "next/server";
import { exec } from "child_process";
import fs from "fs";
import path from "path";
import util from "util";

const execPromise = util.promisify(exec);

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const fileId = searchParams.get("id");
  const fileName = searchParams.get("name") || (fileId ? `${fileId}.pdf` : "document.pdf");

  if (!fileId) {
    return NextResponse.json({ error: "Missing Google Drive file id" }, { status: 400 });
  }

  // Safe cache location inside public/pdf/cached/
  const cacheDir = path.join(process.cwd(), "public", "pdf", "cached");
  if (!fs.existsSync(cacheDir)) {
    fs.mkdirSync(cacheDir, { recursive: true });
  }

  const safeName = fileName.replace(/[^a-zA-Z0-9._-]/g, "_");
  const cachedFilePath = path.join(cacheDir, `${fileId}_${safeName}`);

  try {
    // If not cached, download once via gdrive CLI
    if (!fs.existsSync(cachedFilePath)) {
      await execPromise(`gdrive readonly download ${fileId} --out "${cachedFilePath}"`);
    }

    if (fs.existsSync(cachedFilePath)) {
      const fileBuffer = fs.readFileSync(cachedFilePath);
      return new NextResponse(fileBuffer, {
        status: 200,
        headers: {
          "Content-Type": "application/pdf",
          "Content-Disposition": `inline; filename="${safeName}"`,
          "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800",
        },
      });
    }

    // Fallback: redirect to Google Drive preview
    return NextResponse.redirect(`https://drive.google.com/file/d/${fileId}/preview`);
  } catch (err: any) {
    console.error("PDF Proxy Download Error:", err);
    // Graceful fallback to drive preview
    return NextResponse.redirect(`https://drive.google.com/file/d/${fileId}/preview`);
  }
}
