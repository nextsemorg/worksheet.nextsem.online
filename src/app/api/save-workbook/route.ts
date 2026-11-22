import { NextRequest, NextResponse } from "next/server";
import { exec } from "child_process";
import fs from "fs";
import path from "path";
import util from "util";
import { PDFDocument, rgb, StandardFonts } from "pdf-lib";

const execPromise = util.promisify(exec);

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      fileId,
      originalName,
      folderId,
      overlaysByPage,
      extraBlankPages = [],
      className,
      subjectName,
    } = body;

    if (!fileId) {
      return NextResponse.json({ error: "Missing original fileId" }, { status: 400 });
    }

    const cacheDir = path.join(process.cwd(), "public", "pdf", "cached");
    if (!fs.existsSync(cacheDir)) {
      fs.mkdirSync(cacheDir, { recursive: true });
    }

    const safeOriginal = (originalName || `${fileId}.pdf`).replace(/[^a-zA-Z0-9._-]/g, "_");
    const originalLocalPath = path.join(cacheDir, `${fileId}_${safeOriginal}`);

    // 1. Ensure original PDF is downloaded locally
    if (!fs.existsSync(originalLocalPath)) {
      await execPromise(`gdrive readonly download ${fileId} --out "${originalLocalPath}"`);
    }

    if (!fs.existsSync(originalLocalPath)) {
      return NextResponse.json({ error: "Could not fetch original PDF" }, { status: 500 });
    }

    // 2. Load original PDF without mutating it
    const originalPdfBytes = fs.readFileSync(originalLocalPath);
    const pdfDoc = await PDFDocument.load(originalPdfBytes);
    const helvetica = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
    const helveticaRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);

    const pages = pdfDoc.getPages();
    const totalPdfPages = pages.length;

    // 3. Burn interactive blanks / MCQ / whiteouts into the NEW workbook copy
    for (const [pageStr, pageOverlays] of Object.entries(overlaysByPage as Record<string, any[]>)) {
      const pageNum = parseInt(pageStr);
      if (pageNum >= 1 && pageNum <= totalPdfPages) {
        const page = pages[pageNum - 1];
        const { width, height } = page.getSize();

        for (const ov of pageOverlays) {
          // Convert percentage coordinates into PDF points (PDF coords start from bottom-left)
          const ovWidth = (ov.width / 100) * width;
          const ovHeight = (ov.height / 100) * height;
          const ovX = (ov.x / 100) * width;
          const ovY = height - (ov.y / 100) * height - ovHeight;

          if (ov.type === "whiteout") {
            // White out existing content
            page.drawRectangle({
              x: ovX,
              y: ovY,
              width: ovWidth,
              height: ovHeight,
              color: rgb(1, 1, 1),
            });
          } else if (ov.type === "blank") {
            // Interactive blank: white box with rounded/blue border
            page.drawRectangle({
              x: ovX,
              y: ovY,
              width: ovWidth,
              height: ovHeight,
              color: rgb(0.97, 0.98, 1),
              borderColor: rgb(0.2, 0.45, 0.9),
              borderWidth: 1.5,
            });

            // If teacher filled an answer, burn it or show blank dots
            const textToDraw = ov.studentAnswer || ov.correctAnswer || "__________";
            const fontSize = Math.max(8, Math.min(12, ovHeight * 0.55));
            page.drawText(textToDraw, {
              x: ovX + 4,
              y: ovY + (ovHeight - fontSize) / 2,
              size: fontSize,
              font: helvetica,
              color: rgb(0.1, 0.2, 0.6),
            });
          } else if (ov.type === "mcq_choice") {
            // MCQ checkbox / circle
            const size = Math.min(ovWidth, ovHeight);
            page.drawRectangle({
              x: ovX,
              y: ovY,
              width: size,
              height: size,
              color: rgb(0.95, 0.98, 0.95),
              borderColor: rgb(0.1, 0.6, 0.2),
              borderWidth: 1.5,
            });
            if (ov.correctAnswer) {
              page.drawText(`[x] ${ov.correctAnswer}`, {
                x: ovX + size + 4,
                y: ovY + 2,
                size: 9,
                font: helvetica,
                color: rgb(0.1, 0.5, 0.2),
              });
            }
          }
        }
      }
    }

    // 4. Add Extra Blank A4 Sheets if requested
    for (const blankPg of extraBlankPages) {
      const newPage = pdfDoc.addPage([595.28, 841.89]); // Standard A4 points
      const { width, height } = newPage.getSize();

      // Draw elegant worksheet borders and header
      newPage.drawRectangle({
        x: 36,
        y: 36,
        width: width - 72,
        height: height - 72,
        borderColor: rgb(0.8, 0.8, 0.8),
        borderWidth: 1,
      });

      newPage.drawText("NEXTSEM ACADEMY • WORKSHEET PRACTICE SHEET", {
        x: 50,
        y: height - 60,
        size: 11,
        font: helvetica,
        color: rgb(0.2, 0.2, 0.2),
      });

      newPage.drawText(`Class: ${className || "NCERT"} | Subject: ${subjectName || ""}`, {
        x: 50,
        y: height - 76,
        size: 9,
        font: helveticaRegular,
        color: rgb(0.4, 0.4, 0.4),
      });
    }

    // 5. Save the new workbook PDF locally with clean [original]_workbook.pdf name (no fileId prefix in filename)
    const modifiedPdfBytes = await pdfDoc.save();
    const cleanBaseName = (originalName || "chapter.pdf").replace(/\.pdf$/i, "").replace(/^[a-zA-Z0-9_-]{20,}_/, "");
    const workbookFileName = `${cleanBaseName}_workbook.pdf`;
    
    // Save to upload folder with exact target name
    const uploadDir = path.join(process.cwd(), "public", "pdf", "uploads");
    if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });
    const workbookLocalPath = path.join(uploadDir, workbookFileName);

    fs.writeFileSync(workbookLocalPath, modifiedPdfBytes);

    // 6. Upload the new clean _workbook file back to Google Drive in the exact same parent folder
    let driveUploadOutput = "";
    if (folderId) {
      try {
        const uploadCmd = `gdrive mutate upload "${workbookLocalPath}" --parent ${folderId}`;
        const { stdout, stderr } = await execPromise(uploadCmd);
        driveUploadOutput = stdout || stderr;
      } catch (uploadErr: any) {
        console.error("Google Drive upload error:", uploadErr);
        driveUploadOutput = uploadErr.message || "Drive upload failed";
      }
    }

    return NextResponse.json({
      success: true,
      message: `Successfully created and saved ${workbookFileName} in Google Drive!`,
      fileName: workbookFileName,
      localDownloadUrl: `/api/pdf-proxy?id=${fileId}&name=${encodeURIComponent(workbookFileName)}`,
      driveOutput: driveUploadOutput,
    });
  } catch (err: any) {
    console.error("Save workbook error:", err);
    return NextResponse.json({ error: err.message || "Failed to save workbook" }, { status: 500 });
  }
}
