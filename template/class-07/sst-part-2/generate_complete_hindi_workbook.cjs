const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');
const { PDFDocument } = require('pdf-lib');

const dataFile = path.join(__dirname, 'ghes202_workbook_32pages_data.json');
const pagesData = JSON.parse(fs.readFileSync(dataFile, 'utf8'));

// Generate pure HTML for the 32 Worksheet Pages (with Devanagari Google Fonts, Badges, Visual Diagrams, Evaluation)
function buildWorksheetHtml() {
  let worksheetsHtml = '';

  pagesData.forEach((p, idx) => {
    const sheetNum = idx + 1;
    const imgPath = path.join(__dirname, 'img', p.imgFile).replace(/\\/g, '/');

    worksheetsHtml += `
    <div class="worksheet-page">
      <!-- HEADER -->
      <div class="ws-header">
        <div class="header-left">
          <div class="ws-brand">STUDYGUIDE INTERACTIVE CHAPTER WORKBOOK</div>
          <div class="ws-sub">कक्षा 7 सामाजिक विज्ञान (भाग-2) • अध्याय 2: भारत और उसके पड़ोसी • पृष्ठ ${p.tbPage}</div>
        </div>
        <div class="header-right">
          <div class="ws-badge">WORKSHEET #${sheetNum}</div>
          <div class="tb-ref">पाठ्यपुस्तक पृष्ठ: ${p.tbPage}</div>
        </div>
      </div>

      <!-- TOPIC BAR -->
      <div class="topic-banner">
        <span class="topic-label">विषय (TOPIC):</span>
        <span class="topic-title">${p.topic}</span>
      </div>

      <!-- UPPER SECTION: SUMMARY + VISUAL DIAGRAM -->
      <div class="upper-grid">
        <div class="summary-box">
          <div class="section-title">📌 पूर्व पृष्ठ का मुख्य सार (Core Insights):</div>
          <p class="summary-text">${p.summary}</p>
          <div class="key-facts-strip">
            <span>🎯 <strong>दक्षता:</strong> मानचित्र अध्ययन, भौगोलिक समझ एवं कूटनीतिक चेतना</span>
          </div>
        </div>
        <div class="visual-box">
          <img src="file:///${imgPath}" class="diagram-img" alt="${p.imgCaption}" />
          <div class="diagram-caption">${p.imgCaption}</div>
        </div>
      </div>

      <!-- SECTION A: MCQ -->
      <div class="sec-card sec-mcq">
        <div class="sec-head head-mcq">
          <span>भाग क: बहुविकल्पीय प्रश्न (MCQ) - सही विकल्प पर टिक (✓) लगाएं</span>
          <span class="sec-mark">[अंक: 2]</span>
        </div>
        <div class="question-text"><strong>Q1.</strong> ${p.mcq.q}</div>
        <div class="mcq-grid">
          ${p.mcq.options.map(opt => `
            <div class="mcq-option">
              <span class="opt-checkbox"></span>
              <span class="opt-label">${opt}</span>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- SECTION B: FILL IN THE BLANK -->
      <div class="sec-card sec-fill">
        <div class="sec-head head-fill">
          <span>भाग ख: रिक्त स्थान पूर्ति (Active Recall)</span>
          <span class="sec-mark">[अंक: 3]</span>
        </div>
        <div class="question-text"><strong>Q2.</strong> ${p.fill.q}</div>
        <div class="hint-text">💡 <em>संकेत: ${p.fill.hint}</em></div>
        <div class="answer-line">
          <strong>उत्तर:</strong> __________________________________________________________________
        </div>
      </div>

      <!-- SECTION C: CRITICAL THINKING & DESCRIPTIVE -->
      <div class="sec-card sec-desc">
        <div class="sec-head head-desc">
          <span>भाग ग: वर्णनात्मक व विश्लेषणात्मक प्रश्न (Critical Thinking)</span>
          <span class="sec-mark">[अंक: 5]</span>
        </div>
        <div class="question-text"><strong>Q3.</strong> ${p.descriptive.q}</div>
        <div class="writing-canvas">
          <div class="canvas-hint">विद्यार्थी उत्तर लेखन क्षेत्र (2-4 वाक्यों में उत्तर दें):</div>
          <div class="write-rule"></div>
          <div class="write-rule"></div>
          <div class="write-rule"></div>
        </div>
      </div>

      <!-- FOOTER EVALUATION & MODEL KEY -->
      <div class="eval-footer">
        <div class="eval-key">
          <div class="key-head">शिक्षक / स्व-मूल्यांकन एवं आदर्श उत्तर कुंजी:</div>
          <div class="key-item"><strong>• Q1 सही विकल्प:</strong> ${p.mcq.ans}</div>
          <div class="key-item"><strong>• Q2 सही उत्तर:</strong> ${p.fill.ans}</div>
          <div class="key-item"><strong>• Q3 मुख्य विचार:</strong> ${p.descriptive.ans}</div>
        </div>
        <div class="score-card">
          <div class="score-title">अंक / GRADE</div>
          <div class="score-box">____ / 10</div>
          <div class="teacher-sign">हस्ताक्षर: __________</div>
        </div>
      </div>

      <!-- BOTTOM BRANDING STRIP -->
      <div class="bottom-brand">
        <span>NCERT Samaj Ka Adhyayan Bharat aur Uske Aage Part-II • राष्ट्रीय शिक्षा नीति (NEP 2026) के अनुरूप • Page-by-Page In-Situ Workbook</span>
        <span class="ws-page-stamp">Worksheet Page ${sheetNum * 2} (Total ${pagesData.length * 2})</span>
      </div>
    </div>
    `;
  });

  return `<!DOCTYPE html>
<html lang="hi">
<head>
<meta charset="UTF-8">
<title>Class 7 Social Science Part-2 Hindi Workbook (32 Sheets)</title>
<link href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@500;600;700;800&family=Noto+Sans+Devanagari:wght@400;500;600;700;800&family=Nunito:wght@600;700;800;900&display=swap" rel="stylesheet">
<style>
  @page {
    size: 210mm 297mm;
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
    background: #f1f5f9;
    font-family: 'Noto Sans Devanagari', 'Baloo 2', 'Nunito', sans-serif;
    color: #0f172a;
    line-height: 1.35;
  }

  .worksheet-page {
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
  }

  /* HEADER */
  .ws-header {
    background: linear-gradient(135deg, #0f172a 0%, #1e3a8a 100%);
    border-radius: 8px;
    padding: 8px 14px;
    color: #ffffff;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .ws-brand {
    font-size: 11pt;
    font-weight: 800;
    letter-spacing: 0.5px;
    color: #38bdf8;
    font-family: 'Nunito', sans-serif;
  }
  .ws-sub {
    font-size: 8.5pt;
    color: #e2e8f0;
    margin-top: 1px;
  }
  .header-right {
    text-align: right;
  }
  .ws-badge {
    background: #f59e0b;
    color: #000000;
    font-weight: 900;
    font-size: 9pt;
    padding: 2px 8px;
    border-radius: 5px;
    display: inline-block;
    font-family: 'Nunito', sans-serif;
  }
  .tb-ref {
    font-size: 7.5pt;
    color: #cbd5e1;
    margin-top: 2px;
  }

  /* TOPIC */
  .topic-banner {
    background: #eff6ff;
    border-left: 4px solid #2563eb;
    border-radius: 4px;
    padding: 5px 10px;
    margin: 6px 0;
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .topic-label {
    font-size: 8pt;
    font-weight: 800;
    color: #1d4ed8;
  }
  .topic-title {
    font-size: 9.5pt;
    font-weight: 800;
    color: #0f172a;
    font-family: 'Baloo 2', sans-serif;
  }

  /* UPPER GRID: SUMMARY + VISUAL DIAGRAM */
  .upper-grid {
    display: grid;
    grid-template-columns: 1.15fr 0.85fr;
    gap: 10px;
    margin-bottom: 6px;
    align-items: stretch;
  }
  .summary-box {
    background: #f8fafc;
    border: 1px solid #e2e8f0;
    border-radius: 8px;
    padding: 7px 10px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  .section-title {
    font-size: 8pt;
    font-weight: 800;
    color: #0369a1;
  }
  .summary-text {
    margin: 3px 0 0 0;
    font-size: 8pt;
    line-height: 1.4;
    color: #334155;
  }
  .key-facts-strip {
    font-size: 7.2pt;
    background: #e0f2fe;
    color: #0369a1;
    padding: 3px 6px;
    border-radius: 4px;
    margin-top: 4px;
  }

  .visual-box {
    border: 1.5px solid #cbd5e1;
    border-radius: 8px;
    overflow: hidden;
    background: #ffffff;
    display: flex;
    flex-direction: column;
  }
  .diagram-img {
    width: 100%;
    height: 98px;
    object-fit: cover;
    display: block;
  }
  .diagram-caption {
    font-size: 6.8pt;
    color: #475569;
    background: #f8fafc;
    padding: 3px 6px;
    border-top: 1px solid #e2e8f0;
    font-style: italic;
    text-align: center;
  }

  /* SECTION CARDS */
  .sec-card {
    border: 1px solid #cbd5e1;
    border-radius: 7px;
    padding: 6px 10px;
    margin-bottom: 5px;
    background: #ffffff;
  }
  .sec-mcq { border-color: #93c5fd; }
  .sec-fill { border-color: #fde68a; }
  .sec-desc { border-color: #a7f3d0; }

  .sec-head {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 7.8pt;
    font-weight: 800;
    padding-bottom: 3px;
    border-bottom: 1px dashed #cbd5e1;
    margin-bottom: 4px;
  }
  .head-mcq { color: #1d4ed8; }
  .head-fill { color: #b45309; }
  .head-desc { color: #047857; }
  .sec-mark {
    font-size: 7pt;
    background: #f1f5f9;
    padding: 1px 5px;
    border-radius: 3px;
  }

  .question-text {
    font-size: 8.2pt;
    font-weight: 700;
    color: #1e293b;
    line-height: 1.35;
  }

  .mcq-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 4px 10px;
    margin-top: 4px;
  }
  .mcq-option {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 7.6pt;
    color: #334155;
  }
  .opt-checkbox {
    width: 10px;
    height: 10px;
    border: 1px solid #64748b;
    border-radius: 2px;
    display: inline-block;
  }

  .hint-text {
    font-size: 7.2pt;
    color: #64748b;
    margin-top: 2px;
  }
  .answer-line {
    font-size: 7.8pt;
    color: #334155;
    margin-top: 4px;
  }

  .writing-canvas {
    margin-top: 4px;
  }
  .canvas-hint {
    font-size: 7pt;
    color: #64748b;
    font-style: italic;
    margin-bottom: 3px;
  }
  .write-rule {
    border-bottom: 1px dashed #cbd5e1;
    height: 16px;
  }

  /* EVALUATION FOOTER */
  .eval-footer {
    display: grid;
    grid-template-columns: 1fr 100px;
    gap: 10px;
    background: #f8fafc;
    border: 1px solid #cbd5e1;
    border-radius: 7px;
    padding: 5px 8px;
    margin-top: 3px;
  }
  .eval-key {
    font-size: 6.8pt;
    color: #334155;
    line-height: 1.35;
  }
  .key-head {
    font-weight: 800;
    color: #0369a1;
    margin-bottom: 2px;
  }
  .key-item {
    margin-bottom: 1px;
  }

  .score-card {
    border: 1px solid #94a3b8;
    background: #ffffff;
    border-radius: 5px;
    padding: 3px;
    text-align: center;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  .score-title {
    font-size: 6pt;
    font-weight: 800;
    color: #475569;
  }
  .score-box {
    font-size: 9.5pt;
    font-weight: 900;
    color: #1d4ed8;
    font-family: 'Nunito', sans-serif;
  }
  .teacher-sign {
    font-size: 5.8pt;
    color: #64748b;
  }

  /* BOTTOM BRAND */
  .bottom-brand {
    display: flex;
    justify-content: space-between;
    font-size: 6.5pt;
    color: #64748b;
    border-top: 1px solid #e2e8f0;
    padding-top: 3px;
    margin-top: 4px;
  }
  .ws-page-stamp {
    font-weight: 800;
    color: #0f172a;
  }
</style>
</head>
<body>
${worksheetsHtml}
</body>
</html>`;
}

async function renderCompleteInterleavedWorkbook() {
  const wsHtmlPath = path.join(__dirname, 'ghes202_worksheets_standalone.html');
  const wsPdfPath = path.join(__dirname, 'ghes202_worksheets_standalone.pdf');
  const textbookPdfPath = 'C:\\Users\\Manoj\\nextsemorg\\ncert.nextsem.online\\public\\pdf\\Class 07\\Samaj Ka Aadhyan Bharat or uske aage Part-II\\ghes202.pdf';
  const finalInterleavedPdfPath = path.join(__dirname, 'worksheet_ghes202_interleaved.pdf');
  const webPath1 = 'C:\\Users\\Manoj\\nextsemorg\\ncert.nextsem.online\\public\\worksheet_ch-2_hindi.pdf';
  const webPath2 = 'C:\\Users\\Manoj\\nextsemorg\\ncert.nextsem.online\\public\\pdf\\Class 07\\7th SST part-2\\worksheet_ch-2_hindi.pdf';

  console.log("1. Writing Worksheet HTML with full Hindi Unicode Fonts...");
  fs.writeFileSync(wsHtmlPath, buildWorksheetHtml(), 'utf8');

  console.log("2. Compiling 32 Worksheet Pages to PDF via Chrome Headless...");
  const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  const chromeCmd = `"${chromePath}" --headless=new --disable-gpu --no-pdf-header-footer --print-to-pdf="${wsPdfPath}" "${wsHtmlPath}"`;
  execSync(chromeCmd);
  console.log("32 Worksheet Pages PDF created!");

  console.log("3. Merging Textbook + Worksheets into Interleaved 64-Page Master PDF...");
  const tbBytes = fs.readFileSync(textbookPdfPath);
  const wsBytes = fs.readFileSync(wsPdfPath);

  const tbDoc = await PDFDocument.load(tbBytes);
  const wsDoc = await PDFDocument.load(wsBytes);
  const masterDoc = await PDFDocument.create();

  const totalPages = Math.min(tbDoc.getPageCount(), wsDoc.getPageCount());
  console.log(`Interleaving ${totalPages} textbook pages with ${totalPages} worksheet pages...`);

  for (let i = 0; i < totalPages; i++) {
    const [tbPage] = await masterDoc.copyPages(tbDoc, [i]);
    masterDoc.addPage(tbPage);

    const [wsPage] = await masterDoc.copyPages(wsDoc, [i]);
    masterDoc.addPage(wsPage);
  }

  const finalBytes = await masterDoc.save();
  fs.writeFileSync(finalInterleavedPdfPath, finalBytes);
  fs.writeFileSync(webPath1, finalBytes);
  fs.writeFileSync(webPath2, finalBytes);

  console.log(`\n===============================================================`);
  console.log(`🎉 SUCCESS! 7th SST Hindi Interleaved Workbook Generated!`);
  console.log(`Total Pages: ${masterDoc.getPageCount()} (32 Textbook + 32 Worksheets)`);
  console.log(`Saved Local: ${finalInterleavedPdfPath}`);
  console.log(`Saved Web  : ${webPath1}`);
  console.log(`Size       : ${(finalBytes.length / (1024 * 1024)).toFixed(2)} MB`);
  console.log(`===============================================================\n`);
}

renderCompleteInterleavedWorkbook().catch(console.error);
