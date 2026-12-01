import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const QUEUE_FILE = path.join(process.cwd(), "public", "worksheet_generation_queue.json");
const ARCHIVE_FILE = path.join(process.cwd(), "public", "worksheet_history.json");

export async function GET() {
  try {
    let queue: any[] = [];
    if (fs.existsSync(QUEUE_FILE)) {
      const data = fs.readFileSync(QUEUE_FILE, "utf-8");
      queue = JSON.parse(data);
    }
    return NextResponse.json({ success: true, queue });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      classGrade,
      subject,
      chapterNumber,
      chapterTitle,
      sourcePdf,
      notes,
      requestedBy = "User",
    } = body;

    if (!classGrade || !subject) {
      return NextResponse.json({ success: false, error: "Class and Subject are mandatory" }, { status: 400 });
    }

    const newRequest = {
      id: `req-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      timestamp: new Date().toISOString(),
      classGrade,
      subject,
      chapterNumber: chapterNumber || "1",
      chapterTitle: chapterTitle || `Chapter ${chapterNumber || "1"}`,
      sourcePdf: sourcePdf || "",
      notes: notes || "",
      status: "QUEUED", // QUEUED | IN_PROGRESS | COMPLETED | FAILED
      requestedBy,
      outputPdf: null,
      teacherKeyPdf: null,
    };

    let queue: any[] = [];
    if (fs.existsSync(QUEUE_FILE)) {
      try {
        queue = JSON.parse(fs.readFileSync(QUEUE_FILE, "utf-8"));
      } catch (e) {
        queue = [];
      }
    }

    queue.unshift(newRequest);
    fs.writeFileSync(QUEUE_FILE, JSON.stringify(queue, null, 2), "utf-8");

    // Also append to permanent history
    let history: any[] = [];
    if (fs.existsSync(ARCHIVE_FILE)) {
      try {
        history = JSON.parse(fs.readFileSync(ARCHIVE_FILE, "utf-8"));
      } catch (e) {
        history = [];
      }
    }
    history.unshift(newRequest);
    fs.writeFileSync(ARCHIVE_FILE, JSON.stringify(history, null, 2), "utf-8");

    console.log(`[WORKSHEET_GEN_TRIGGER] New request saved: ${classGrade} - ${subject} - Ch ${chapterNumber}`);

    return NextResponse.json({
      success: true,
      message: "Worksheet request saved! AI agent will detect and generate the interleaved workbook.",
      request: newRequest,
    });
  } catch (error: any) {
    console.error("Error queueing worksheet generation:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
