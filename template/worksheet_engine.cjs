const { PDFDocument, rgb, StandardFonts } = require('pdf-lib');
const fs = require('fs');
const path = require('path');

/**
 * Text wrapper utility for pdf-lib
 */
function wrapText(text, maxWidth, fontSize, font) {
  if (!text) return [];
  const words = text.split(' ');
  const lines = [];
  let currentLine = '';

  for (const word of words) {
    const testLine = currentLine ? currentLine + ' ' + word : word;
    const testWidth = font.widthOfTextAtSize(testLine, fontSize);
    if (testWidth > maxWidth) {
      if (currentLine) lines.push(currentLine);
      currentLine = word;
    } else {
      currentLine = testLine;
    }
  }
  if (currentLine) lines.push(currentLine);
  return lines;
}

/**
 * Interleave any source textbook PDF with dedicated Worksheet Pages after every page
 * 
 * @param {Object} options
 * @param {string} options.inputPdfPath - Absolute or relative path to the original textbook PDF
 * @param {string} options.outputPdfPath - Where to save the merged interleaved PDF (e.g. worksheet_ch-X.pdf)
 * @param {Array}  options.worksheetData - Array of question objects for each page:
 *                 [{
 *                   page: 1, // original PDF page index (1-based)
 *                   tbPage: 29, // official printed textbook page number
 *                   topic: "Topic title",
 *                   summary: "Core points on this page",
 *                   mcq: { q: "MCQ question?", options: ["A", "B", "C", "D"], ans: "B", exp: "Explanation" },
 *                   fill: { q: "Fill question ____________.", ans: "Answer", hint: "Hint" },
 *                   descriptive: { q: "Descriptive question?", ans: "Model answer" }
 *                 }]
 * @param {Object} options.meta - Metadata like { classGrade: "Class 7", subject: "SST", chapter: "Ch 2", title: "India & Her Neighbours" }
 */
async function generateInterleavedPdf(options) {
  const { inputPdfPath, outputPdfPath, worksheetData, meta = {} } = options;

  if (!fs.existsSync(inputPdfPath)) {
    throw new Error(`Input PDF file not found at: ${inputPdfPath}`);
  }

  console.log(`[NextSem Worksheet Engine] Reading input PDF: ${inputPdfPath}`);
  const inputBytes = fs.readFileSync(inputPdfPath);
  const srcDoc = await PDFDocument.load(inputBytes);
  const totalPages = srcDoc.getPageCount();
  console.log(`[NextSem Worksheet Engine] Total original pages: ${totalPages}`);

  const destDoc = await PDFDocument.create();
  const fontHelvetica = await destDoc.embedFont(StandardFonts.Helvetica);
  const fontBold = await destDoc.embedFont(StandardFonts.HelveticaBold);
  const fontOblique = await destDoc.embedFont(StandardFonts.HelveticaOblique);

  const classGrade = meta.classGrade || "Class 7";
  const subject = meta.subject || "Subject";
  const chapter = meta.chapter || "Chapter";
  const title = meta.title || "StudyGuide Worksheet";

  for (let i = 0; i < totalPages; i++) {
    // 1. Copy the original textbook page
    const [copiedPage] = await destDoc.copyPages(srcDoc, [i]);
    destDoc.addPage(copiedPage);

    const { width, height } = copiedPage.getSize();
    const qData = (worksheetData && worksheetData[i]) ? worksheetData[i] : {
      page: i + 1,
      tbPage: i + 1,
      topic: `Page ${i + 1} Concepts`,
      summary: "Review of key points covered on the preceding textbook page.",
      mcq: {
        q: "What is the primary concept covered on the preceding textbook page?",
        options: ["A) Option A", "B) Option B (Correct)", "C) Option C", "D) Option D"],
        ans: "B",
        exp: "Core foundational concept explained on the textbook page."
      },
      fill: {
        q: "The preceding page explains that key principles are ______________ understood.",
        ans: "clearly",
        hint: "Recall the main takeaway"
      },
      descriptive: {
        q: "Summarize the primary takeaways from this textbook page in your own words.",
        ans: "Students should explain the key concepts and real-world significance."
      }
    };

    // 2. Insert the Worksheet page directly after it
    const wbPage = destDoc.addPage([width, height]);

    // Header Background banner
    wbPage.drawRectangle({
      x: 0,
      y: height - 64,
      width: width,
      height: 64,
      color: rgb(0.04, 0.22, 0.38) // Deep Navy/Ocean
    });

    // Top Header Title
    wbPage.drawText('STUDYGUIDE WORKBOOK SHEET', {
      x: 36,
      y: height - 28,
      size: 14,
      font: fontBold,
      color: rgb(1, 1, 1)
    });

    wbPage.drawText(`${classGrade} ${subject} • ${chapter}: ${title} • Sheet for Page ${qData.tbPage || (i + 1)} (Unit Page ${i + 1})`, {
      x: 36,
      y: height - 48,
      size: 9.5,
      font: fontHelvetica,
      color: rgb(0.72, 0.88, 1)
    });

    wbPage.drawText(`WORKSHEET #${i + 1}`, {
      x: width - 120,
      y: height - 36,
      size: 11,
      font: fontBold,
      color: rgb(0.3, 0.85, 1)
    });

    let currentY = height - 85;

    // Sub-header Banner: Topic Name
    wbPage.drawRectangle({
      x: 36,
      y: currentY - 26,
      width: width - 72,
      height: 26,
      color: rgb(0.92, 0.96, 1)
    });
    wbPage.drawText(`TOPIC: ${(qData.topic || '').toUpperCase()}`, {
      x: 44,
      y: currentY - 18,
      size: 10,
      font: fontBold,
      color: rgb(0.02, 0.3, 0.55)
    });
    currentY -= 36;

    // Summary Box
    wbPage.drawText('Core Concepts on Previous Page:', {
      x: 36,
      y: currentY,
      size: 9.5,
      font: fontBold,
      color: rgb(0.2, 0.2, 0.2)
    });
    currentY -= 14;

    const summaryLines = wrapText(qData.summary, width - 72, 8.5, fontHelvetica);
    for (const sLine of summaryLines.slice(0, 3)) {
      wbPage.drawText(sLine, {
        x: 36,
        y: currentY,
        size: 8.5,
        font: fontHelvetica,
        color: rgb(0.3, 0.3, 0.3)
      });
      currentY -= 12;
    }
    currentY -= 8;

    // Section A: Multiple Choice Question (MCQ)
    wbPage.drawRectangle({
      x: 36,
      y: currentY - 18,
      width: width - 72,
      height: 18,
      color: rgb(0.85, 0.93, 0.98)
    });
    wbPage.drawText('SECTION A: MULTIPLE CHOICE QUESTION (Tick the Correct Option)', {
      x: 42,
      y: currentY - 13,
      size: 8.5,
      font: fontBold,
      color: rgb(0.05, 0.35, 0.6)
    });
    currentY -= 28;

    const mcqLines = wrapText(`Q1. ${qData.mcq.q}`, width - 72, 9, fontBold);
    for (const mLine of mcqLines) {
      wbPage.drawText(mLine, {
        x: 36,
        y: currentY,
        size: 9,
        font: fontBold,
        color: rgb(0.1, 0.1, 0.1)
      });
      currentY -= 13;
    }
    currentY -= 4;

    // MCQ Options 2x2 grid
    for (let optIdx = 0; optIdx < (qData.mcq.options || []).length; optIdx++) {
      const optText = qData.mcq.options[optIdx];
      const optX = optIdx % 2 === 0 ? 46 : width / 2 + 10;
      if (optIdx % 2 === 0 && optIdx > 0) currentY -= 16;

      wbPage.drawRectangle({
        x: optX,
        y: currentY - 2,
        width: 10,
        height: 10,
        borderColor: rgb(0.4, 0.4, 0.4),
        borderWidth: 1
      });

      const optTrimmed = optText.length > 38 ? optText.substring(0, 36) + '...' : optText;
      wbPage.drawText(optTrimmed, {
        x: optX + 16,
        y: currentY,
        size: 8,
        font: fontHelvetica,
        color: rgb(0.15, 0.15, 0.15)
      });
    }
    currentY -= 24;

    // Section B: Fill in the Blank
    wbPage.drawRectangle({
      x: 36,
      y: currentY - 18,
      width: width - 72,
      height: 18,
      color: rgb(0.98, 0.94, 0.86)
    });
    wbPage.drawText('SECTION B: FILL IN THE BLANK (Active Recall)', {
      x: 42,
      y: currentY - 13,
      size: 8.5,
      font: fontBold,
      color: rgb(0.6, 0.35, 0.05)
    });
    currentY -= 28;

    const fillLines = wrapText(`Q2. ${qData.fill.q}`, width - 72, 9, fontHelvetica);
    for (const fLine of fillLines) {
      wbPage.drawText(fLine, {
        x: 36,
        y: currentY,
        size: 9,
        font: fontHelvetica,
        color: rgb(0.1, 0.1, 0.1)
      });
      currentY -= 13;
    }
    currentY -= 2;

    wbPage.drawText(`[Hint: ${qData.fill.hint || ''}]`, {
      x: 36,
      y: currentY,
      size: 7.5,
      font: fontOblique,
      color: rgb(0.45, 0.45, 0.45)
    });
    currentY -= 18;

    wbPage.drawText('Your Answer: ____________________________________________________', {
      x: 36,
      y: currentY,
      size: 8.5,
      font: fontBold,
      color: rgb(0.25, 0.25, 0.25)
    });
    currentY -= 24;

    // Section C: Descriptive / Analytical Question
    wbPage.drawRectangle({
      x: 36,
      y: currentY - 18,
      width: width - 72,
      height: 18,
      color: rgb(0.9, 0.96, 0.9)
    });
    wbPage.drawText('SECTION C: DESCRIPTIVE & CRITICAL THINKING QUESTION', {
      x: 42,
      y: currentY - 13,
      size: 8.5,
      font: fontBold,
      color: rgb(0.1, 0.45, 0.2)
    });
    currentY -= 28;

    const descLines = wrapText(`Q3. ${qData.descriptive.q}`, width - 72, 9, fontBold);
    for (const dLine of descLines) {
      wbPage.drawText(dLine, {
        x: 36,
        y: currentY,
        size: 9,
        font: fontBold,
        color: rgb(0.1, 0.1, 0.1)
      });
      currentY -= 13;
    }
    currentY -= 6;

    wbPage.drawText('Student Response Space (Write your answer in 2-4 sentences):', {
      x: 36,
      y: currentY,
      size: 8,
      font: fontOblique,
      color: rgb(0.4, 0.4, 0.4)
    });
    currentY -= 16;

    for (let lineCount = 0; lineCount < 4; lineCount++) {
      wbPage.drawLine({
        start: { x: 36, y: currentY },
        end: { x: width - 36, y: currentY },
        thickness: 0.5,
        color: rgb(0.7, 0.75, 0.8)
      });
      currentY -= 18;
    }
    currentY -= 4;

    // Teacher Evaluation & Answer Key Box
    wbPage.drawRectangle({
      x: 36,
      y: 44,
      width: width - 72,
      height: 60,
      color: rgb(0.96, 0.97, 0.98),
      borderColor: rgb(0.8, 0.85, 0.9),
      borderWidth: 1
    });

    wbPage.drawText('TEACHER / SELF EVALUATION & MODEL KEY:', {
      x: 44,
      y: 92,
      size: 7.5,
      font: fontBold,
      color: rgb(0.2, 0.35, 0.5)
    });

    wbPage.drawText(`• Q1 Correct Option: ${(qData.mcq.ans || '').substring(0, 50)}`, {
      x: 44,
      y: 80,
      size: 7,
      font: fontHelvetica,
      color: rgb(0.2, 0.2, 0.2)
    });

    wbPage.drawText(`• Q2 Official Fill Answer: ${qData.fill.ans || ''}`, {
      x: 44,
      y: 69,
      size: 7,
      font: fontHelvetica,
      color: rgb(0.2, 0.2, 0.2)
    });

    const modelExcerpt = (qData.descriptive.ans || '').length > 105 ? qData.descriptive.ans.substring(0, 102) + '...' : qData.descriptive.ans;
    wbPage.drawText(`• Q3 Key Insight: ${modelExcerpt || ''}`, {
      x: 44,
      y: 58,
      size: 6.8,
      font: fontHelvetica,
      color: rgb(0.25, 0.25, 0.25)
    });

    // Score Box
    wbPage.drawRectangle({
      x: width - 130,
      y: 50,
      width: 84,
      height: 48,
      borderColor: rgb(0.6, 0.7, 0.8),
      borderWidth: 1,
      color: rgb(1, 1, 1)
    });
    wbPage.drawText('GRADE / SCORE', {
      x: width - 124,
      y: 86,
      size: 6.5,
      font: fontBold,
      color: rgb(0.3, 0.4, 0.5)
    });
    wbPage.drawText('___ / 10', {
      x: width - 110,
      y: 64,
      size: 11,
      font: fontBold,
      color: rgb(0.1, 0.4, 0.7)
    });

    // Footer
    wbPage.drawText('NCERT StudyGuide by Nextsem • Aligned with NEP 2026 Curriculum • Page-by-Page In-Situ Workbook Edition', {
      x: 36,
      y: 26,
      size: 7,
      font: fontHelvetica,
      color: rgb(0.5, 0.5, 0.5)
    });
    wbPage.drawText(`Page ${(i + 1) * 2} of ${totalPages * 2}`, {
      x: width - 90,
      y: 26,
      size: 7,
      font: fontBold,
      color: rgb(0.3, 0.3, 0.3)
    });
  }

  // Ensure output directory exists
  const outDir = path.dirname(outputPdfPath);
  if (!fs.existsSync(outDir)) {
    fs.mkdirSync(outDir, { recursive: true });
  }

  console.log(`[NextSem Worksheet Engine] Saving ${totalPages * 2}-page document to: ${outputPdfPath}`);
  const outputBytes = await destDoc.save();
  fs.writeFileSync(outputPdfPath, outputBytes);
  console.log(`✅ [NextSem Worksheet Engine] Generated successfully! Pages: ${destDoc.getPageCount()}, Size: ${(outputBytes.length / (1024 * 1024)).toFixed(2)} MB`);
  return {
    outputPdfPath,
    totalPages: destDoc.getPageCount(),
    sizeBytes: outputBytes.length
  };
}

module.exports = {
  generateInterleavedPdf,
  wrapText
};
