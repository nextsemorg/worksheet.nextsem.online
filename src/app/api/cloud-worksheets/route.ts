import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const DATA_FILE = path.join(process.cwd(), "public", "data", "cloud_user_worksheets.json");

function getStoredData() {
  try {
    if (!fs.existsSync(DATA_FILE)) {
      const dir = path.dirname(DATA_FILE);
      if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(DATA_FILE, JSON.stringify({ users: {}, worksheets: [] }, null, 2));
    }
    return JSON.parse(fs.readFileSync(DATA_FILE, "utf-8"));
  } catch (e) {
    return { users: {}, worksheets: [] };
  }
}

function saveStoredData(data: any) {
  const dir = path.dirname(DATA_FILE);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

// GET: fetch saved worksheets for a user
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const email = searchParams.get("email");

  if (!email) {
    return NextResponse.json({ error: "Missing email parameter" }, { status: 400 });
  }

  const data = getStoredData();
  const userWorksheets = (data.worksheets || []).filter(
    (w: any) => w.userEmail?.toLowerCase() === email.toLowerCase()
  );

  return NextResponse.json({
    success: true,
    worksheets: userWorksheets,
  });
}

// POST: save or update a worksheet
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      userEmail,
      title,
      className,
      subjectName,
      chapterName,
      fileId,
      pageOrder,
      overlaysByPage,
      extraBlankPages = [],
      totalPages,
    } = body;

    if (!userEmail) {
      return NextResponse.json({ error: "Missing user email" }, { status: 400 });
    }

    const data = getStoredData();
    if (!data.worksheets) data.worksheets = [];

    const worksheetId = body.id || `ws_${Date.now()}`;
    const existingIndex = data.worksheets.findIndex((w: any) => w.id === worksheetId);

    const worksheetEntry = {
      id: worksheetId,
      userEmail: userEmail.toLowerCase(),
      title: title || `${className} - ${chapterName}`,
      className,
      subjectName,
      chapterName,
      fileId,
      pageOrder: pageOrder || [],
      overlaysByPage: overlaysByPage || {},
      extraBlankPages: extraBlankPages || [],
      totalPages: totalPages || 1,
      lastModified: new Date().toISOString(),
    };

    if (existingIndex >= 0) {
      data.worksheets[existingIndex] = worksheetEntry;
    } else {
      data.worksheets.unshift(worksheetEntry);
    }

    saveStoredData(data);

    return NextResponse.json({
      success: true,
      message: "Worksheet progress saved successfully across all devices!",
      worksheet: worksheetEntry,
    });
  } catch (err: any) {
    console.error("Save worksheet progress error:", err);
    return NextResponse.json({ error: err.message || "Failed to save" }, { status: 500 });
  }
}
