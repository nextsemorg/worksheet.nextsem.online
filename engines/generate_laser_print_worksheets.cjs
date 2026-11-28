const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// Load English and Hindi datasets
const hindiDataFile = path.join(__dirname, 'class-07', 'sst-part-2', 'ghes202_workbook_32pages_data.json');
const hindiData = JSON.parse(fs.readFileSync(hindiDataFile, 'utf8'));

const engDataFile = 'C:\\Users\\Manoj\\nextsemorg\\ncert.nextsem.online\\src\\data\\class7_sst_part2_ch2_32pages_workbook.json';
const engData = JSON.parse(fs.readFileSync(engDataFile, 'utf8'));

/**
 * LASER PRINTER FRIENDLY STYLING SPECIFICATIONS:
 * 1. Background: Pure #ffffff (Zero toner waste / No dark navy backgrounds)
 * 2. Text: #000000 (Pure black, ultra sharp)
 * 3. Borders: 1.5pt crisp solid black (#000000) or clean grayscale (#444444)
 * 4. Page Size: Standard A4 Portrait (210mm x 297mm) with 10mm print margins
 * 5. Checkboxes & Ruling lines: Crisp for pencil/pen handwriting
 */

function buildLaserPrintHtml(dataList, lang = 'hi') {
  let pagesHtml = '';

  dataList.forEach((p, idx) => {
    const sheetNum = idx + 1;
    const isHindi = lang === 'hi';
    const title = isHindi ? "कक्षा 7 सामाजिक विज्ञान (भाग-2) • अध्याय 2: भारत और उसके पड़ोसी" : "Class 7 Social Science (Part-2) • Chapter 2: India and Her Neighbours";
    const headerTitle = isHindi ? "अभ्यास पत्र (WORKSHEET)" : "CHAPTER WORKSHEET";
    const topicText = p.topic;
    const summaryText = p.summary;
    const q1 = p.mcq;
    const q2 = p.fill;
    const q3 = p.descriptive;

    pagesHtml += `
    <div class="laser-page">
      <!-- HEADER -->
      <div class="laser-header">
        <div class="brand-row">
          <div class="brand-name">NEXTSEM NCERT STUDYGUIDE • LASER PRINT EDITION</div>
          <div class="ws-no-box">WORKSHEET #${sheetNum}</div>
        </div>
        <div class="title-row">${title}</div>
        <div class="student-meta-row">
          <div><strong>विद्यार्थी का नाम (Name):</strong> ___________________________</div>
          <div><strong>अनुक्रमांक (Roll No):</strong> _______</div>
          <div><strong>दिनांक (Date):</strong> ____________</div>
          <div><strong>पाठ्यपुस्तक पृष्ठ:</strong> ${p.tbPage}</div>
        </div>
      </div>

      <!-- TOPIC BAR -->
      <div class="topic-row">
        <strong>विषय (TOPIC):</strong> ${topicText}
      </div>

      <!-- SUMMARY (Clean border, white background) -->
      <div class="laser-card summary-card">
        <div class="card-head">📌 मुख्य सार एवं संकल्पना (Core Concepts on Page ${p.tbPage}):</div>
        <p class="summary-body">${summaryText}</p>
      </div>

      <!-- SECTION A: MCQ -->
      <div class="laser-card">
        <div class="card-head head-black">
          <span>भाग क: सही विकल्प चुनें (Section A: Multiple Choice Question)</span>
          <span>[अंक: 2]</span>
        </div>
        <div class="q-title"><strong>Q1.</strong> ${q1.q}</div>
        <div class="options-grid">
          ${q1.options.map(opt => `
            <div class="opt-cell">
              <span class="laser-checkbox"></span>
              <span class="opt-name">${opt}</span>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- SECTION B: FILL IN THE BLANK -->
      <div class="laser-card">
        <div class="card-head head-black">
          <span>भाग ख: रिक्त स्थान पूर्ति (Section B: Fill in the Blank - Active Recall)</span>
          <span>[अंक: 3]</span>
        </div>
        <div class="q-title"><strong>Q2.</strong> ${q2.q}</div>
        <div class="hint-row">💡 <em>[Hint: ${q2.hint}]</em></div>
        <div class="ans-write-row">
          <strong>उत्तर (Answer):</strong> ____________________________________________________________________
        </div>
      </div>

      <!-- SECTION C: CRITICAL THINKING / DESCRIPTIVE -->
      <div class="laser-card">
        <div class="card-head head-black">
          <span>भाग ग: विश्लेषणात्मक प्रश्न (Section C: Critical Inquiry &amp; Descriptive Question)</span>
          <span>[अंक: 5]</span>
        </div>
        <div class="q-title"><strong>Q3.</strong> ${q3.q}</div>
        <div class="sub-hint">उत्तर लेखन के लिए स्थान (Write your response in 2–4 sentences):</div>
        <div class="ruling-lines">
          <div class="rule"></div>
          <div class="rule"></div>
          <div class="rule"></div>
          <div class="rule"></div>
        </div>
      </div>

      <!-- TEACHER EVALUATION & MODEL KEY -->
      <div class="eval-box">
        <div class="eval-keys">
          <div class="eval-title">शिक्षक मूल्यांकन एवं आदर्श उत्तर कुंजी (Teacher Key):</div>
          <div>• <strong>Q1 उत्तर:</strong> ${q1.ans}</div>
          <div>• <strong>Q2 उत्तर:</strong> ${q2.ans}</div>
          <div>• <strong>Q3 मुख्य बिंदु:</strong> ${q3.ans}</div>
        </div>
        <div class="grade-box">
          <div class="grade-label">अंक (SCORE)</div>
          <div class="grade-score">____ / 10</div>
          <div class="teacher-sign">हस्ताक्षर: _________</div>
        </div>
      </div>

      <!-- FOOTER -->
      <div class="laser-footer">
        <span>NCERT Grade 7 Social Science • Printable Laser Edition (B&amp;W Optimized)</span>
        <span>Page ${sheetNum} of 32</span>
      </div>
    </div>
    `;
  });

  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="UTF-8">
<title>Laser Printable Worksheets - Class 7 SST Part-2</title>
<link href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;700;800&family=Noto+Sans+Devanagari:wght@400;600;700;800&family=Nunito:wght@600;700;800;900&display=swap" rel="stylesheet">
<style>
  @page {
    size: A4 portrait;
    margin: 0;
  }
  * {
    box-sizing: border-box;
    -webkit-print-color-adjust: exact !important;
    print-color-adjust: exact !important;
  }
  body {
    margin: 0;
    padding: 0;
    background: #e2e8f0;
    font-family: 'Noto Sans Devanagari', 'Nunito', -apple-system, sans-serif;
    color: #000000;
    line-height: 1.35;
  }

  .laser-page {
    width: 210mm;
    height: 297mm;
    margin: 0 auto;
    padding: 10mm 12mm 8mm 12mm;
    background: #ffffff;
    page-break-after: always;
    page-break-inside: avoid;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    box-sizing: border-box;
    border: 1px solid #000000;
  }

  /* HEADER */
  .laser-header {
    border: 2px solid #000000;
    padding: 6px 10px;
    border-radius: 4px;
    margin-bottom: 6px;
  }
  .brand-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid #000000;
    padding-bottom: 4px;
    margin-bottom: 4px;
  }
  .brand-name {
    font-size: 9pt;
    font-weight: 800;
    letter-spacing: 0.5px;
    font-family: 'Nunito', sans-serif;
  }
  .ws-no-box {
    font-size: 10pt;
    font-weight: 900;
    border: 1.5px solid #000000;
    padding: 1px 8px;
    border-radius: 3px;
    font-family: 'Nunito', sans-serif;
  }
  .title-row {
    font-size: 11pt;
    font-weight: 800;
    text-align: center;
    margin: 2px 0 4px 0;
    font-family: 'Baloo 2', sans-serif;
  }
  .student-meta-row {
    display: flex;
    justify-content: space-between;
    font-size: 8pt;
    border-top: 1px dashed #666666;
    padding-top: 4px;
  }

  /* TOPIC */
  .topic-row {
    border: 1.5px solid #000000;
    background: #f5f5f5;
    padding: 4px 8px;
    font-size: 9pt;
    border-radius: 3px;
    margin-bottom: 6px;
  }

  /* CARDS */
  .laser-card {
    border: 1.5px solid #000000;
    border-radius: 4px;
    padding: 6px 8px;
    margin-bottom: 6px;
    background: #ffffff;
  }
  .summary-card {
    background: #fafafa;
  }
  .card-head {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 8.5pt;
    font-weight: 800;
    border-bottom: 1px solid #000000;
    padding-bottom: 3px;
    margin-bottom: 4px;
  }
  .summary-body {
    margin: 0;
    font-size: 8.5pt;
    line-height: 1.38;
    color: #111111;
  }

  .q-title {
    font-size: 8.8pt;
    font-weight: 700;
    line-height: 1.35;
    margin-bottom: 4px;
  }

  /* MCQ */
  .options-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 4px 10px;
  }
  .opt-cell {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 8pt;
  }
  .laser-checkbox {
    width: 11px;
    height: 11px;
    border: 1.5px solid #000000;
    display: inline-block;
    flex-shrink: 0;
  }
  .opt-name {
    line-height: 1.25;
  }

  /* FILL IN BLANK */
  .hint-row {
    font-size: 7.5pt;
    color: #444444;
    margin-bottom: 4px;
  }
  .ans-write-row {
    font-size: 8.5pt;
    margin-top: 2px;
  }

  /* DESCRIPTIVE */
  .sub-hint {
    font-size: 7.5pt;
    color: #444444;
    font-style: italic;
    margin-bottom: 3px;
  }
  .ruling-lines {
    display: flex;
    flex-direction: column;
    gap: 14px;
    margin-top: 6px;
  }
  .rule {
    width: 100%;
    height: 1px;
    border-bottom: 1px dashed #666666;
  }

  /* EVALUATION */
  .eval-box {
    border: 1.5px solid #000000;
    border-radius: 4px;
    padding: 5px 8px;
    display: grid;
    grid-template-columns: 1fr 90px;
    gap: 10px;
    background: #fafafa;
    margin-top: 2px;
  }
  .eval-title {
    font-size: 7.5pt;
    font-weight: 800;
    border-bottom: 1px dotted #000000;
    padding-bottom: 2px;
    margin-bottom: 2px;
  }
  .eval-keys {
    font-size: 7pt;
    line-height: 1.35;
  }
  .grade-box {
    border: 1.5px solid #000000;
    background: #ffffff;
    border-radius: 3px;
    padding: 3px;
    text-align: center;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  .grade-label {
    font-size: 6.5pt;
    font-weight: 800;
  }
  .grade-score {
    font-size: 10pt;
    font-weight: 900;
    font-family: 'Nunito', sans-serif;
  }
  .teacher-sign {
    font-size: 6pt;
  }

  /* FOOTER */
  .laser-footer {
    display: flex;
    justify-content: space-between;
    font-size: 7pt;
    border-top: 1px solid #000000;
    padding-top: 3px;
    margin-top: 4px;
  }
</style>
</head>
<body>
${pagesHtml}
</body>
</html>`;
}

// 1. Build and render Hindi Laser Worksheet PDF
const hiHtmlPath = path.join(__dirname, 'class-07', 'sst-part-2', 'ch2_worksheets_laser_hindi.html');
const hiPdfPath = path.join(__dirname, 'class-07', 'sst-part-2', 'ch2_worksheets_laser_hindi.pdf');
fs.writeFileSync(hiHtmlPath, buildLaserPrintHtml(hindiData, 'hi'), 'utf8');

// 2. Build and render English Laser Worksheet PDF
const enHtmlPath = path.join(__dirname, 'class-07', 'sst-part-2', 'ch2_worksheets_laser_english.html');
const enPdfPath = path.join(__dirname, 'class-07', 'sst-part-2', 'ch2_worksheets_laser_english.pdf');
fs.writeFileSync(enHtmlPath, buildLaserPrintHtml(engData, 'en'), 'utf8');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

console.log("Rendering Hindi Laser Print PDF...");
execSync(`"${chromePath}" --headless=new --disable-gpu --no-pdf-header-footer --print-to-pdf="${hiPdfPath}" "${hiHtmlPath}"`);
console.log(`Rendered Hindi Laser PDF: ${hiPdfPath}`);

console.log("Rendering English Laser Print PDF...");
execSync(`"${chromePath}" --headless=new --disable-gpu --no-pdf-header-footer --print-to-pdf="${enPdfPath}" "${enHtmlPath}"`);
console.log(`Rendered English Laser PDF: ${enPdfPath}`);

// Copy both to web public directory
const pubDir = 'C:\\Users\\Manoj\\nextsemorg\\ncert.nextsem.online\\public';
const distDir = 'C:\\Users\\Manoj\\nextsemorg\\ncert.nextsem.online\\dist';

fs.copyFileSync(hiPdfPath, path.join(pubDir, 'class7_sst_part2_ch2_laser_worksheet_hindi.pdf'));
fs.copyFileSync(enPdfPath, path.join(pubDir, 'class7_sst_part2_ch2_laser_worksheet_english.pdf'));

fs.copyFileSync(hiPdfPath, path.join(distDir, 'class7_sst_part2_ch2_laser_worksheet_hindi.pdf'));
fs.copyFileSync(enPdfPath, path.join(distDir, 'class7_sst_part2_ch2_laser_worksheet_english.pdf'));

console.log("Copied Laser Print PDFs to web public & dist folders!");
