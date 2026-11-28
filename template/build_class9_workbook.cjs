const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');
const { PDFDocument } = require('pdf-lib');

const templateDir = path.join(__dirname, 'class-09', 'maths', 'linear-equations-in-two-variables');
const schemaPath = path.join(templateDir, 'ch13_schema.json');
const schema = JSON.parse(fs.readFileSync(schemaPath, 'utf8'));

// NextSem Official Logo SVG inline markup
const logoSvg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="28" height="28" style="vertical-align: middle; flex-shrink: 0;">
  <rect x="6" y="6" width="88" height="88" rx="20" fill="#0f172a" stroke="#04AA6D" stroke-width="4" />
  <path d="M 26 72 V 28 L 48 72 V 28" fill="none" stroke="#04AA6D" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M 76 38 C 76 27, 56 27, 56 39 C 56 50, 76 50, 76 62 C 76 73, 56 73, 56 64" fill="none" stroke="#FFFFFF" stroke-width="9" stroke-linecap="round" />
</svg>
`;

function generateHtml(data, isTeacher = false) {
  let pagesHtml = '';

  data.forEach((p, idx) => {
    const sheetNo = idx + 1;
    let questionsHtml = '';

    p.questions.forEach((q) => {
      let linesHtml = '';
      for (let l = 0; l < q.spaceLines; l++) {
        linesHtml += '<div class="work-line"></div>';
      }

      let solutionBlock = '';
      if (isTeacher) {
        solutionBlock = `
          <div class="teacher-solution">
            <div class="sol-tag">✓ Step-by-Step Model Solution &amp; Answer:</div>
            <div class="sol-text">${q.solution.replace(/\n/g, '<br/>')}</div>
          </div>
        `;
      }

      questionsHtml += `
        <div class="q-card">
          <div class="q-header">
            <span class="q-tag">${q.qNo}</span>
            <span class="q-marks">[${q.marks} Marks]</span>
          </div>
          <div class="q-text">${q.q.replace(/\n/g, '<br/>')}</div>
          <div class="q-hint">💡 <strong>Small Hint:</strong> ${q.hint}</div>
          ${isTeacher ? solutionBlock : `
            <div class="work-area">
              <div class="work-prompt">Working Space (Show all steps &amp; calculation):</div>
              ${linesHtml}
            </div>
          `}
        </div>
      `;
    });

    pagesHtml += `
    <div class="sheet-page">
      <!-- HEADER WITH NEXTSEM LOGO & ER. MANOJ KUMAR AUTHORSHIP -->
      <div class="sheet-header">
        <div class="top-row">
          <div class="brand-group">
            ${logoSvg}
            <div class="brand-text-block">
              <span class="brand">NEXTSEM STUDYGUIDE</span>
              <span class="author-tag">Built by <strong>Er. Manoj Kumar</strong></span>
            </div>
          </div>
          <span class="badge ${isTeacher ? 'badge-teacher' : ''}">
            ${isTeacher ? 'TEACHER REFERENCE (SOLUTIONS KEY)' : 'STUDENT IN-SITU WORKBOOK'} • SHEET ${sheetNo} OF 38
          </span>
        </div>
        <div class="title-row">NCERT Class 9 Mathematics • Chapter 13: Two Variables, One Line (दो चर, एक रेखा)</div>
        <div class="meta-row">
          <span><strong>Student Name:</strong> ________________________________</span>
          <span><strong>Roll No:</strong> __________</span>
          <span><strong>Date:</strong> ____________</span>
          <span><strong>Textbook Page:</strong> ${p.bookPage}</span>
        </div>
      </div>

      <!-- TOPIC & CONCEPT -->
      <div class="topic-banner">
        <strong>Section:</strong> ${p.section}
      </div>
      <div class="concept-box">
        <strong>📌 Core Learning Target (Textbook Page ${p.bookPage}):</strong> ${p.coreConcept}
      </div>

      <!-- QUESTIONS -->
      <div class="questions-container">
        ${questionsHtml}
      </div>

      <!-- FOOTER WITH AUTHOR BRANDING -->
      <div class="sheet-footer">
        <div class="footer-left">
          ${logoSvg}
          <span><strong>NextSem Academy</strong> • Built with ❤️ by <strong>Er. Manoj Kumar</strong> • Laser Print Edition</span>
        </div>
        <div class="footer-right">
          <span>Worksheet #${sheetNo} (Textbook P. ${p.bookPage}) | Score: _____ / 10 | Sign: _________</span>
        </div>
      </div>
    </div>
    `;
  });

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>${isTeacher ? 'Class 9 Maths Ch 13 - Teacher Reference Solutions' : 'Class 9 Maths Ch 13 - Student Workbook'}</title>
<link href="https://fonts.googleapis.com/css2?family=Nunito:wght@700;800;900&family=Noto+Sans+Devanagari:wght@600;700;800&display=swap" rel="stylesheet">
<style>
  @page {
    size: A4 portrait;
    margin: 0;
  }
  * {
    box-sizing: border-box;
    -webkit-print-color-adjust: exact !important;
    print-color-adjust: exact !important;
    text-rendering: geometricPrecision !important;
    -webkit-font-smoothing: antialiased !important;
  }
  body {
    margin: 0;
    padding: 0;
    background: #ffffff;
    font-family: 'Nunito', 'Noto Sans Devanagari', -apple-system, sans-serif;
    color: #000000;
  }
  .sheet-page {
    width: 210mm;
    height: 297mm;
    margin: 0 auto;
    padding: 8mm 12mm 6mm 12mm;
    background: #ffffff;
    page-break-after: always;
    page-break-inside: avoid;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    border: 2px solid #000000;
  }

  /* HP LaserJet 1005 High Density Monochrome Rules */
  @media print {
    body {
      color: #000000 !important;
      background: #ffffff !important;
    }
    .sheet-page {
      border: 2px solid #000000 !important;
    }
    .topic-banner, .concept-box, .q-hint {
      background: #ffffff !important;
      border: 1.5px solid #000000 !important;
      color: #000000 !important;
    }
    .work-line {
      border-bottom: 1.5px solid #000000 !important;
    }
    .teacher-solution {
      background: #ffffff !important;
      border: 2px solid #000000 !important;
      color: #000000 !important;
    }
    .sol-tag, .sol-text {
      color: #000000 !important;
    }
  }

  /* HEADER */
  .sheet-header {
    border: 2.5px solid #000000;
    padding: 5px 8px;
    border-radius: 4px;
    margin-bottom: 4px;
    background: #ffffff;
  }
  .top-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 2px solid #000000;
    padding-bottom: 3px;
  }
  .brand-group {
    display: flex;
    align-items: center;
    gap: 7px;
  }
  .brand-text-block {
    display: flex;
    flex-direction: column;
    line-height: 1.15;
  }
  .brand {
    font-size: 9.2pt;
    font-weight: 900;
    letter-spacing: 0.5px;
    color: #000000;
  }
  .author-tag {
    font-size: 7.5pt;
    font-weight: 800;
    color: #000000;
  }
  .badge {
    border: 2px solid #000000;
    padding: 2px 8px;
    border-radius: 3px;
    font-size: 8.2pt;
    font-weight: 900;
    color: #000000;
    background: #ffffff;
  }
  .badge-teacher {
    background: #000000;
    color: #ffffff;
  }
  .title-row {
    font-size: 11pt;
    font-weight: 900;
    text-align: center;
    margin: 3px 0;
    color: #000000;
    letter-spacing: -0.2px;
  }
  .meta-row {
    display: flex;
    justify-content: space-between;
    font-size: 8pt;
    font-weight: 800;
    color: #000000;
    border-top: 1.5px solid #000000;
    padding-top: 3px;
  }

  /* TOPIC & CONCEPT */
  .topic-banner {
    border: 2px solid #000000;
    background: #f0f0f0;
    padding: 4px 8px;
    font-size: 8.8pt;
    font-weight: 800;
    color: #000000;
    border-radius: 3px;
    margin-bottom: 3px;
  }
  .concept-box {
    border: 1.5px solid #000000;
    background: #fafafa;
    padding: 4px 8px;
    font-size: 8.2pt;
    font-weight: 700;
    color: #000000;
    border-radius: 3px;
    margin-bottom: 4px;
    line-height: 1.32;
  }

  /* QUESTIONS */
  .questions-container {
    display: flex;
    flex-direction: column;
    gap: 6px;
    flex-grow: 1;
  }
  .q-card {
    border: 2px solid #000000;
    border-radius: 4px;
    padding: 6px 8px;
    background: #ffffff;
  }
  .q-header {
    display: flex;
    justify-content: space-between;
    font-size: 8.4pt;
    font-weight: 900;
    color: #000000;
    border-bottom: 1.5px solid #000000;
    padding-bottom: 2px;
    margin-bottom: 3px;
  }
  .q-text {
    font-size: 9pt;
    font-weight: 800;
    line-height: 1.35;
    margin-bottom: 3px;
    color: #000000;
  }
  .q-hint {
    font-size: 7.8pt;
    font-weight: 700;
    color: #000000;
    background: #f5f5f5;
    padding: 3px 6px;
    border-left: 3.5px solid #000000;
    border-top: 1px solid #000000;
    border-right: 1px solid #000000;
    border-bottom: 1px solid #000000;
    margin-bottom: 3px;
  }
  .work-area {
    margin-top: 3px;
  }
  .work-prompt {
    font-size: 7.2pt;
    color: #000000;
    font-weight: 800;
    margin-bottom: 2px;
  }
  .work-line {
    width: 100%;
    height: 16px;
    border-bottom: 1.5px dashed #000000;
  }

  /* TEACHER SOLUTION */
  .teacher-solution {
    background: #ffffff;
    border: 2px solid #000000;
    border-radius: 3px;
    padding: 5px 7px;
    margin-top: 3px;
  }
  .sol-tag {
    font-size: 7.8pt;
    font-weight: 900;
    color: #000000;
    border-bottom: 1.5px solid #000000;
    padding-bottom: 2px;
    margin-bottom: 2px;
  }
  .sol-text {
    font-size: 8.4pt;
    font-weight: 700;
    color: #000000;
    line-height: 1.32;
  }

  /* FOOTER WITH LOGO */
  .sheet-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 7pt;
    border-top: 1.5px solid #000000;
    padding-top: 3px;
    margin-top: 3px;
  }
  .footer-left {
    display: flex;
    align-items: center;
    gap: 6px;
  }
  .footer-left svg {
    width: 18px;
    height: 18px;
  }
  .footer-right {
    font-weight: 700;
  }
</style>
</head>
<body>
${pagesHtml}
</body>
</html>`;
}

// 1. Output HTMLs
const studentHtmlPath = path.join(templateDir, 'ch13_student_worksheet_38p.html');
const teacherHtmlPath = path.join(templateDir, 'ch13_teacher_solutions_38p.html');
fs.writeFileSync(studentHtmlPath, generateHtml(schema, false), 'utf8');
fs.writeFileSync(teacherHtmlPath, generateHtml(schema, true), 'utf8');
console.log('Written student & teacher HTML files with NextSem Logo and Er. Manoj Kumar branding!');

// 2. Render to 38-page PDFs with Chrome headless
const studentWorksheetPdfPath = path.join(templateDir, 'ch13_student_worksheet_38p.pdf');
const teacherSolutionsPdfPath = path.join(templateDir, 'ch13_teacher_solutions_38p.pdf');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
console.log('Rendering Student Worksheet 38-Page PDF...');
execSync(`"${chromePath}" --headless=new --disable-gpu --no-pdf-header-footer --print-to-pdf="${studentWorksheetPdfPath}" "${studentHtmlPath}"`);

console.log('Rendering Teacher Solutions 38-Page PDF...');
execSync(`"${chromePath}" --headless=new --disable-gpu --no-pdf-header-footer --print-to-pdf="${teacherSolutionsPdfPath}" "${teacherHtmlPath}"`);

// 3. Generate 76-page Interleaved Workbook (Textbook Page -> Worksheet Page)
async function buildInterleavedPdf() {
  const originalPdfPath = 'C:\\Users\\Manoj\\nextsemorg\\ncert.nextsem.online\\public\\pdf\\Class 09\\Ganita manjaro part 2\\iemh2dd\\iemh205.pdf';
  console.log('Creating 76-page Interleaved Workbook (Original NCERT Page untouched, followed by Branded Worksheet Page)...');

  const originalPdfBytes = fs.readFileSync(originalPdfPath);
  const worksheetPdfBytes = fs.readFileSync(studentWorksheetPdfPath);

  const originalPdf = await PDFDocument.load(originalPdfBytes);
  const worksheetPdf = await PDFDocument.load(worksheetPdfBytes);

  const mergedPdf = await PDFDocument.create();
  const totalPages = originalPdf.getPageCount(); // 38 pages

  for (let i = 0; i < totalPages; i++) {
    // 1. Copy Original NCERT Textbook Page (Completely untouched)
    const [copiedTbPage] = await mergedPdf.copyPages(originalPdf, [i]);
    mergedPdf.addPage(copiedTbPage);

    // 2. Copy Matching Branded Worksheet Page (With NextSem Logo + Er. Manoj Kumar)
    if (i < worksheetPdf.getPageCount()) {
      const [copiedWsPage] = await mergedPdf.copyPages(worksheetPdf, [i]);
      mergedPdf.addPage(copiedWsPage);
    }
  }

  const interleavedPdfBytes = await mergedPdf.save();
  const interleavedPdfPath = path.join(templateDir, 'ch13_interleaved_workbook_76p.pdf');
  fs.writeFileSync(interleavedPdfPath, interleavedPdfBytes);
  console.log(`Successfully created 76-page Interleaved Workbook: ${interleavedPdfPath}`);

  // Copy to Web Public & Dist
  const publicDir = 'C:\\Users\\Manoj\\nextsemorg\\ncert.nextsem.online\\public';
  const distDir = 'C:\\Users\\Manoj\\nextsemorg\\ncert.nextsem.online\\dist';

  // 1. Interleaved 76-page
  fs.copyFileSync(interleavedPdfPath, path.join(publicDir, 'class9_maths_ch13_workbook.pdf'));
  fs.copyFileSync(interleavedPdfPath, path.join(distDir, 'class9_maths_ch13_workbook.pdf'));

  // 2. Student 38-page Worksheet
  fs.copyFileSync(studentWorksheetPdfPath, path.join(publicDir, 'class9_maths_ch13_worksheet.pdf'));
  fs.copyFileSync(studentWorksheetPdfPath, path.join(distDir, 'class9_maths_ch13_worksheet.pdf'));

  // 3. Teacher Reference (Solutions) 38-page
  fs.copyFileSync(teacherSolutionsPdfPath, path.join(publicDir, 'class9_maths_ch13_teacher_reference.pdf'));
  fs.copyFileSync(teacherSolutionsPdfPath, path.join(distDir, 'class9_maths_ch13_teacher_reference.pdf'));

  console.log('Successfully updated & deployed all 3 branded PDFs to public and dist directories!');
}

buildInterleavedPdf().catch(err => {
  console.error('Error generating interleaved PDF:', err);
  process.exit(1);
});
