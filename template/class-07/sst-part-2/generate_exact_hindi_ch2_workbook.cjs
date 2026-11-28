const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');
const { PDFDocument } = require('pdf-lib');

const dataFile = path.join(__dirname, 'ghes202_workbook_32pages_data.json');
const pagesData = JSON.parse(fs.readFileSync(dataFile, 'utf8'));

// Exact dimensions of gees202.pdf / ghes202.pdf:
// Width: 636 pt (224.37 mm)
// Height: 826.8 pt (291.68 mm)

function buildExactHindiWorksheetsHtml() {
  let pagesHtml = '';

  pagesData.forEach((p, idx) => {
    const sheetNum = idx + 1;
    const imgPath = path.join(__dirname, 'img', p.imgFile).replace(/\\/g, '/');

    pagesHtml += `
    <div class="worksheet-canvas">
      <!-- 1. TOP HEADER BANNER (Exact Navy Banner as worksheet_ch-2.pdf) -->
      <header class="top-navy-header">
        <div class="header-left">
          <div class="header-title">STUDYGUIDE WORKBOOK SHEET</div>
          <div class="header-sub">Class 7 Social Science (Part-2) • Chapter 2: भारत और उसके पड़ोसी • Sheet for Page ${p.tbPage} (Unit Page ${sheetNum})</div>
        </div>
        <div class="header-right">
          <div class="ws-number">WORKSHEET #${sheetNum}</div>
        </div>
      </header>

      <!-- 2. SUB-HEADER BANNER: TOPIC NAME -->
      <div class="topic-strip">
        <span class="topic-tag">TOPIC:</span>
        <span class="topic-name">${p.topic.toUpperCase()}</span>
      </div>

      <!-- 3. SUMMARY BOX + VISUAL IMAGE EMBEDDED -->
      <div class="summary-and-image-row">
        <div class="summary-block">
          <div class="block-title">Core Concepts on Previous Page (पूर्व पृष्ठ का मुख्य सार):</div>
          <p class="summary-desc">${p.summary}</p>
        </div>
        <div class="diagram-block">
          <img src="file:///${imgPath}" class="diagram-img" alt="${p.imgCaption}" />
          <div class="caption-text">${p.imgCaption}</div>
        </div>
      </div>

      <!-- 4. SECTION A: MULTIPLE CHOICE QUESTION (MCQ) -->
      <section class="section-box sec-a">
        <div class="sec-header header-blue">
          <span>SECTION A: MULTIPLE CHOICE QUESTION (Tick the Correct Option / सही विकल्प चुनें)</span>
        </div>
        <div class="question-title">
          <strong>Q1.</strong> ${p.mcq.q}
        </div>
        <div class="mcq-grid">
          ${p.mcq.options.map((opt, oIdx) => `
            <div class="mcq-option">
              <span class="square-check"></span>
              <span class="opt-text">${opt}</span>
            </div>
          `).join('')}
        </div>
      </section>

      <!-- 5. SECTION B: FILL IN THE BLANK -->
      <section class="section-box sec-b">
        <div class="sec-header header-yellow">
          <span>SECTION B: FILL IN THE BLANK (Active Recall / रिक्त स्थान पूर्ति)</span>
        </div>
        <div class="question-title">
          <strong>Q2.</strong> ${p.fill.q}
        </div>
        <div class="hint-line">
          <em>[Hint: ${p.fill.hint}]</em>
        </div>
        <div class="ans-fill-line">
          <strong>Your Answer (उत्तर):</strong> __________________________________________________________________
        </div>
      </section>

      <!-- 6. SECTION C: DESCRIPTIVE & CRITICAL THINKING QUESTION -->
      <section class="section-box sec-c">
        <div class="sec-header header-green">
          <span>SECTION C: DESCRIPTIVE &amp; CRITICAL THINKING QUESTION (विश्लेषणात्मक प्रश्न)</span>
        </div>
        <div class="question-title">
          <strong>Q3.</strong> ${p.descriptive.q}
        </div>
        <div class="response-note">
          Student Response Space (Write your answer in 2–4 sentences / अपने शब्दों में उत्तर लिखें):
        </div>
        <div class="ruled-lines">
          <div class="rule-line"></div>
          <div class="rule-line"></div>
          <div class="rule-line"></div>
          <div class="rule-line"></div>
        </div>
      </section>

      <!-- 7. TEACHER / SELF EVALUATION & SCORE BOX -->
      <footer class="eval-footer-box">
        <div class="eval-content">
          <div class="eval-heading">TEACHER / SELF EVALUATION &amp; MODEL KEY (मूल्यांकन व उत्तर कुंजी):</div>
          <div class="eval-row">• <strong>Q1 Correct Option:</strong> ${p.mcq.ans}</div>
          <div class="eval-row">• <strong>Q2 Official Fill Answer:</strong> ${p.fill.ans}</div>
          <div class="eval-row">• <strong>Q3 Key Insight:</strong> ${p.descriptive.ans}</div>
        </div>
        <div class="score-badge">
          <div class="score-label">GRADE / SCORE</div>
          <div class="score-display">___ / 10</div>
          <div class="sign-line">Sign: _________</div>
        </div>
      </footer>

      <!-- 8. BOTTOM FOOTER STRIP -->
      <div class="bottom-footer-bar">
        <span>NCERT StudyGuide by Nextsem • Aligned with NEP 2026 Curriculum • Page-by-Page In-Situ Workbook Edition</span>
        <span class="page-count-stamp">Page ${sheetNum * 2} of ${pagesData.length * 2}</span>
      </div>
    </div>
    `;
  });

  return `<!DOCTYPE html>
<html lang="hi">
<head>
<meta charset="UTF-8">
<title>Class 7 Social Science Part-2 Hindi Worksheet In-Situ</title>
<link href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;700;800&family=Noto+Sans+Devanagari:wght@400;500;600;700;800&family=Nunito:wght@600;700;800;900&display=swap" rel="stylesheet">
<style>
  @page {
    size: 636pt 826.8pt;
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
    color: #0f172a;
    line-height: 1.35;
  }

  /* Exact Page Container matching textbook PDF dimensions */
  .worksheet-canvas {
    width: 636pt;
    height: 826.8pt;
    margin: 0 auto;
    background: #ffffff;
    padding: 0 0 20pt 0;
    page-break-after: always;
    page-break-inside: avoid;
    overflow: hidden;
    position: relative;
    display: flex;
    flex-direction: column;
    box-sizing: border-box;
  }

  /* TOP NAVY HEADER - EXACT TO WORKSHEET_CH-2 */
  .top-navy-header {
    height: 64pt;
    background: #0a3861; /* Exact rgb(0.04, 0.22, 0.38) from worksheet_engine */
    padding: 10pt 36pt;
    display: flex;
    justify-content: space-between;
    align-items: center;
    color: #ffffff;
  }
  .header-title {
    font-size: 14pt;
    font-weight: 800;
    color: #ffffff;
    font-family: 'Nunito', sans-serif;
    letter-spacing: 0.5px;
  }
  .header-sub {
    font-size: 9.5pt;
    color: #b8e0ff;
    margin-top: 3pt;
  }
  .ws-number {
    font-size: 12pt;
    font-weight: 800;
    color: #4dd8ff;
    font-family: 'Nunito', sans-serif;
  }

  /* SUB-HEADER BANNER: TOPIC */
  .topic-strip {
    margin: 12pt 36pt 8pt 36pt;
    background: #ebf5ff; /* rgb(0.92, 0.96, 1) */
    border-radius: 4pt;
    padding: 5pt 10pt;
    display: flex;
    align-items: center;
    gap: 8pt;
  }
  .topic-tag {
    font-size: 10pt;
    font-weight: 800;
    color: #054d8c;
    font-family: 'Nunito', sans-serif;
  }
  .topic-name {
    font-size: 10pt;
    font-weight: 700;
    color: #054d8c;
    font-family: 'Baloo 2', sans-serif;
  }

  /* SUMMARY + DIAGRAM ROW */
  .summary-and-image-row {
    margin: 0 36pt 8pt 36pt;
    display: grid;
    grid-template-columns: 1fr 180pt;
    gap: 12pt;
    align-items: stretch;
  }
  .summary-block {
    background: #f8fafc;
    border: 1pt solid #e2e8f0;
    border-radius: 6pt;
    padding: 7pt 10pt;
    display: flex;
    flex-direction: column;
    justify-content: center;
  }
  .block-title {
    font-size: 9.5pt;
    font-weight: 700;
    color: #1e293b;
    margin-bottom: 3pt;
  }
  .summary-desc {
    margin: 0;
    font-size: 8.8pt;
    line-height: 1.4;
    color: #334155;
  }

  .diagram-block {
    border: 1.5pt solid #cbd5e1;
    border-radius: 6pt;
    overflow: hidden;
    background: #ffffff;
    display: flex;
    flex-direction: column;
  }
  .diagram-img {
    width: 100%;
    height: 94pt;
    object-fit: cover;
    display: block;
  }
  .caption-text {
    font-size: 6.8pt;
    color: #475569;
    background: #f8fafc;
    padding: 2pt 4pt;
    text-align: center;
    border-top: 1pt solid #e2e8f0;
    font-style: italic;
  }

  /* SECTIONS */
  .section-box {
    margin: 0 36pt 8pt 36pt;
  }
  .sec-header {
    height: 18pt;
    border-radius: 3pt;
    display: flex;
    align-items: center;
    padding: 0 8pt;
    font-size: 8.5pt;
    font-weight: 800;
    font-family: 'Nunito', sans-serif;
    margin-bottom: 5pt;
  }
  .header-blue {
    background: #d9edf7; /* rgb(0.85, 0.93, 0.98) */
    color: #0d5999;
  }
  .header-yellow {
    background: #faefdb; /* rgb(0.98, 0.94, 0.86) */
    color: #99590d;
  }
  .header-green {
    background: #e6f5e6; /* rgb(0.9, 0.96, 0.9) */
    color: #1a7333;
  }

  .question-title {
    font-size: 9pt;
    font-weight: 700;
    color: #0f172a;
    line-height: 1.35;
    margin-bottom: 4pt;
  }

  /* MCQ GRID */
  .mcq-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 4pt 14pt;
    margin-top: 3pt;
  }
  .mcq-option {
    display: flex;
    align-items: center;
    gap: 6pt;
    font-size: 8.2pt;
    color: #262626;
  }
  .square-check {
    width: 10pt;
    height: 10pt;
    border: 1pt solid #666666;
    display: inline-block;
    border-radius: 1pt;
    flex-shrink: 0;
  }

  /* FILL IN THE BLANK */
  .hint-line {
    font-size: 7.5pt;
    color: #737373;
    font-style: italic;
    margin-bottom: 4pt;
  }
  .ans-fill-line {
    font-size: 8.5pt;
    font-weight: 700;
    color: #404040;
    margin-top: 2pt;
  }

  /* DESCRIPTIVE LINES */
  .response-note {
    font-size: 8pt;
    font-style: italic;
    color: #666666;
    margin: 2pt 0 4pt 0;
  }
  .ruled-lines {
    display: flex;
    flex-direction: column;
    gap: 14pt;
    margin-top: 6pt;
  }
  .rule-line {
    width: 100%;
    height: 0.5pt;
    background: #b3bfcc;
  }

  /* EVALUATION FOOTER BOX */
  .eval-footer-box {
    margin: auto 36pt 8pt 36pt;
    background: #f5f7fa;
    border: 1pt solid #ccd9e6;
    border-radius: 4pt;
    padding: 6pt 10pt;
    display: grid;
    grid-template-columns: 1fr 90pt;
    gap: 12pt;
    align-items: center;
  }
  .eval-heading {
    font-size: 7.8pt;
    font-weight: 800;
    color: #335980;
    margin-bottom: 3pt;
  }
  .eval-row {
    font-size: 7.2pt;
    color: #333333;
    line-height: 1.35;
    margin-bottom: 1pt;
  }

  .score-badge {
    border: 1pt solid #99b3cc;
    background: #ffffff;
    border-radius: 4pt;
    padding: 3pt 6pt;
    text-align: center;
  }
  .score-label {
    font-size: 6.5pt;
    font-weight: 800;
    color: #4d6680;
  }
  .score-display {
    font-size: 11pt;
    font-weight: 900;
    color: #1a66b3;
    font-family: 'Nunito', sans-serif;
    margin: 1pt 0;
  }
  .sign-line {
    font-size: 6.5pt;
    color: #64748b;
  }

  /* BOTTOM BRANDING STRIP */
  .bottom-footer-bar {
    margin: 0 36pt;
    padding-top: 4pt;
    border-top: 1pt solid #e2e8f0;
    display: flex;
    justify-content: space-between;
    font-size: 7pt;
    color: #808080;
  }
  .page-count-stamp {
    font-weight: 700;
    color: #4d4d4d;
  }
</style>
</head>
<body>
${pagesHtml}
</body>
</html>`;
}

async function renderExactInterleavedWorkbook() {
  const htmlFile = path.join(__dirname, 'exact_hindi_worksheets.html');
  const wsPdfFile = path.join(__dirname, 'exact_hindi_worksheets_32p.pdf');
  const tbPdfFile = 'C:\\Users\\Manoj\\nextsemorg\\ncert.nextsem.online\\public\\pdf\\Class 07\\Samaj Ka Aadhyan Bharat or uske aage Part-II\\ghes202.pdf';
  const outPdfFile = path.join(__dirname, 'worksheet_ch-2_hindi.pdf');

  console.log("Writing exact Hindi template HTML...");
  fs.writeFileSync(htmlFile, buildExactHindiWorksheetsHtml(), 'utf8');

  console.log("Compiling 32 worksheet pages via Chrome Headless (636pt x 826.8pt)...");
  const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  const cmd = `"${chromePath}" --headless=new --disable-gpu --no-pdf-header-footer --print-to-pdf="${wsPdfFile}" "${htmlFile}"`;
  execSync(cmd);
  console.log("Compiled 32 worksheet pages!");

  console.log("Interleaving textbook + worksheet pages...");
  const tbBytes = fs.readFileSync(tbPdfFile);
  const wsBytes = fs.readFileSync(wsPdfFile);

  const tbDoc = await PDFDocument.load(tbBytes);
  const wsDoc = await PDFDocument.load(wsBytes);
  const masterDoc = await PDFDocument.create();

  const total = Math.min(tbDoc.getPageCount(), wsDoc.getPageCount());
  for (let i = 0; i < total; i++) {
    const [tPage] = await masterDoc.copyPages(tbDoc, [i]);
    masterDoc.addPage(tPage);

    const [wPage] = await masterDoc.copyPages(wsDoc, [i]);
    masterDoc.addPage(wPage);
  }

  const finalBytes = await masterDoc.save();
  fs.writeFileSync(outPdfFile, finalBytes);
  
  // Also copy to ncert web public
  fs.writeFileSync('C:\\Users\\Manoj\\nextsemorg\\ncert.nextsem.online\\public\\worksheet_ch-2_hindi.pdf', finalBytes);
  fs.writeFileSync('C:\\Users\\Manoj\\nextsemorg\\ncert.nextsem.online\\dist\\worksheet_ch-2_hindi.pdf', finalBytes);

  console.log(`\n======================================================`);
  console.log(`SUCCESS: worksheet_ch-2_hindi.pdf is ready!`);
  console.log(`Total Pages: ${masterDoc.getPageCount()}`);
  console.log(`Target: ${outPdfFile}`);
  console.log(`Size: ${(finalBytes.length / (1024 * 1024)).toFixed(2)} MB`);
  console.log(`======================================================\n`);
}

renderExactInterleavedWorkbook().catch(console.error);
