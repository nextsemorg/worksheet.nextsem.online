const fs = require('fs');
const path = require('path');
const cp = require('child_process');
const QRCode = require('c:\\Users\\Manoj\\nextsemorg\\ncert.nextsem.online\\node_modules\\qrcode');

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const outDir = path.join(__dirname, 'class-09', 'maths', 'linear-equations-in-two-variables');

const logoSvg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="36" height="36" style="vertical-align: middle; flex-shrink: 0;">
  <rect x="6" y="6" width="88" height="88" rx="20" fill="#0f172a" stroke="#04AA6D" stroke-width="4" />
  <path d="M 26 72 V 28 L 48 72 V 28" fill="none" stroke="#04AA6D" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M 76 38 C 76 27, 56 27, 56 39 C 56 50, 76 50, 76 62 C 76 73, 56 73, 56 64" fill="none" stroke="#FFFFFF" stroke-width="9" stroke-linecap="round" />
</svg>`;

const graphSvg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 150" width="240" height="138">
  <defs>
    <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
      <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#e2e8f0" stroke-width="1"/>
    </pattern>
  </defs>
  <rect x="10" y="10" width="240" height="130" rx="8" fill="url(#grid)" stroke="#94a3b8" stroke-width="1.5"/>
  <line x1="20" y1="115" x2="240" y2="115" stroke="#0f172a" stroke-width="2"/>
  <line x1="60" y1="18" x2="60" y2="134" stroke="#0f172a" stroke-width="2"/>
  <line x1="25" y1="132" x2="230" y2="25" stroke="#04AA6D" stroke-width="3.2" stroke-linecap="round"/>
  <circle cx="60" cy="115" r="3.5" fill="#0f172a"/>
  <circle cx="117" cy="84" r="4.5" fill="#04AA6D" stroke="#fff" stroke-width="1.5"/>
  <circle cx="193" cy="44" r="4.5" fill="#04AA6D" stroke="#fff" stroke-width="1.5"/>
  <text x="122" y="98" font-family="Nunito,sans-serif" font-size="10" font-weight="800" fill="#065f46">(x₁, y₁)</text>
  <text x="165" y="37" font-family="Nunito,sans-serif" font-size="10" font-weight="800" fill="#065f46">(x₂, y₂)</text>
  <text x="218" y="128" font-family="Nunito,sans-serif" font-size="10" font-weight="900" fill="#0f172a">X</text>
  <text x="66" y="28" font-family="Nunito,sans-serif" font-size="10" font-weight="900" fill="#0f172a">Y</text>
</svg>`;

async function run() {
  const studentUrl = 'https://drive.google.com/file/d/1ml8eXZwbURVHwDEFx3sNe6CEve6sdKiu/view';
  const qrSvg = await QRCode.toString(studentUrl, { type: 'svg', margin: 1, width: 56 });

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"/>
<title>Spiral Cover — Class 9 Maths Ch 13</title>
<link href="https://fonts.googleapis.com/css2?family=Nunito:wght@700;800;900&family=Noto+Sans+Devanagari:wght@600;700;800&display=swap" rel="stylesheet">
<style>
  @page { size: A4 portrait; margin: 0; }
  * { box-sizing: border-box; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
  body { margin: 0; padding: 0; background: #fff; font-family: 'Nunito', 'Noto Sans Devanagari', sans-serif; color: #0f172a; }
  .cover {
    width: 210mm; height: 297mm;
    padding: 12mm 12mm 10mm 18mm;
    display: flex; flex-direction: column; justify-content: space-between;
    position: relative;
  }
  .spiral-guide {
    position: absolute; left: 5mm; top: 14mm; bottom: 14mm; width: 6mm;
    border-right: 1.5px dashed #cbd5e1;
    display: flex; flex-direction: column; justify-content: space-between; align-items: center;
  }
  .hole { width: 4mm; height: 4mm; border-radius: 50%; border: 1.2px solid #cbd5e1; }
  .frame {
    flex: 1; border: 2.5px solid #0f172a; border-radius: 12px;
    padding: 10mm 11mm; display: flex; flex-direction: column; justify-content: space-between;
  }
  .top-bar { display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid #0f172a; padding-bottom: 8px; }
  .pill { display: inline-block; background: #0f172a; color: #fff; font-size: 9pt; font-weight: 900; padding: 4px 12px; border-radius: 999px; letter-spacing: 0.04em; text-transform: uppercase; }
  .pill-green { background: #ecfdf5; color: #065f46; border: 1.5px solid #04AA6D; margin-left: 6px; }
  .hero { text-align: center; padding: 10px 0; }
  .ch-tag { font-size: 12pt; font-weight: 900; color: #04AA6D; letter-spacing: 0.08em; text-transform: uppercase; margin-bottom: 6px; }
  .title { font-size: 27pt; font-weight: 900; color: #0f172a; line-height: 1.12; margin: 0; }
  .title-hi { font-size: 16pt; font-weight: 800; color: #334155; margin-top: 6px; }
  .sub { font-size: 10.5pt; font-weight: 800; color: #475569; margin-top: 8px; }
  .visual-box {
    margin: 8px auto; padding: 10px 16px; border: 2px solid #04AA6D; background: #f8fafc;
    border-radius: 10px; display: flex; align-items: center; justify-content: space-between; gap: 14px;
  }
  .formula-list { text-align: left; font-size: 9.8pt; font-weight: 800; color: #0f172a; line-height: 1.65; }
  .index-box { border: 1.5px solid #334155; border-radius: 8px; padding: 8px 12px; background: #fff; }
  .index-title { font-size: 9.5pt; font-weight: 900; text-transform: uppercase; color: #0f172a; border-bottom: 1.5px solid #e2e8f0; padding-bottom: 4px; margin-bottom: 6px; }
  .index-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 4px 16px; font-size: 8.8pt; font-weight: 800; color: #1e293b; }
  .student-card { border: 2px dashed #0f172a; border-radius: 10px; padding: 10px 14px; background: #f8fafc; }
  .st-row { display: grid; grid-template-columns: 1.3fr 1fr; gap: 10px; font-size: 10pt; font-weight: 800; margin-bottom: 8px; }
  .st-row:last-child { margin-bottom: 0; }
  .ftr { display: flex; justify-content: space-between; align-items: center; border-top: 2px solid #0f172a; padding-top: 7px; font-size: 8.5pt; font-weight: 800; color: #334155; }
</style>
</head>
<body>
  <div class="cover">
    <div class="spiral-guide">${Array.from({ length: 18 }, () => '<div class="hole"></div>').join('')}</div>
    <div class="frame">
      <div>
        <div class="top-bar">
          <div style="display:flex;align-items:center;gap:10px;">
            ${logoSvg}
            <div>
              <div style="font-size:13pt;font-weight:900;line-height:1.1;">NCERT WS by NextSem</div>
              <div style="font-size:8.5pt;font-weight:800;color:#475569;">Spiral-Bound Student Practice Workbook • Laser Print Edition</div>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <div style="text-align:right;font-size:7.8pt;font-weight:800;color:#334155;">Scan for<br/>Digital PDF</div>
            <div style="width:56px;height:56px;border:1.5px solid #0f172a;padding:2px;border-radius:5px;background:#fff;">${qrSvg}</div>
          </div>
        </div>
        <div style="margin-top:10px;text-align:center;">
          <span class="pill">Class 9 Mathematics</span>
          <span class="pill pill-green">Ganita Manjari Part II • NEP 2026</span>
        </div>
      </div>

      <div class="hero">
        <div class="ch-tag">Chapter 13 • Complete Page-by-Page Workbook</div>
        <h1 class="title">Two Variables, One Line</h1>
        <div class="title-hi">(दो चर, एक रेखा)</div>
        <div class="sub">NCERT Textbook Pages 85–122 (All 38 Pages) • 1 Solved Sample + 5 Practice Qs Per Unit</div>
      </div>

      <div class="visual-box">
        ${graphSvg}
        <div class="formula-list">
          <div>• Standard Form: <strong>ax + by + c = 0</strong></div>
          <div>• Slope Formula: <strong>m = (y₂ – y₁) / (x₂ – x₁)</strong></div>
          <div>• Slope-Intercept: <strong>y = mx + d</strong></div>
          <div>• Unique Solution: <strong>a₁/a₂ ≠ b₁/b₂</strong></div>
          <div>• Infinite Solutions: <strong>a₁/a₂ = b₁/b₂ = c₁/c₂</strong></div>
          <div>• No Solution (Parallel): <strong>a₁/a₂ = b₁/b₂ ≠ c₁/c₂</strong></div>
        </div>
      </div>

      <div class="index-box">
        <div class="index-title">📚 Complete Chapter Coverage Inside This Spiral Workbook</div>
        <div class="index-grid">
          <div>✓ Sec 13.1–13.2: Standard Form &amp; Solutions</div>
          <div>✓ Exercise Sets 13.1 &amp; 13.2 (Q1–Q7)</div>
          <div>✓ Sec 13.3: Slope (Rise/Run) &amp; y = mx + d</div>
          <div>✓ Exercise Set 13.3 (Q1–Q4)</div>
          <div>✓ Sec 13.4–13.5: Substitution &amp; Elimination</div>
          <div>✓ Exercise Sets 13.4 &amp; 13.5 (Q1–Q9)</div>
          <div>✓ Sec 13.6: Graphical Method &amp; Examples 1–13</div>
          <div>✓ End-of-Chapter (Q1–Q16) + Summary</div>
        </div>
      </div>

      <div class="student-card">
        <div class="st-row"><span>Student Name: ___________________________</span><span>Roll No: ____________</span></div>
        <div class="st-row"><span>Class &amp; Section: _________________________</span><span>Batch / Timing: _______</span></div>
        <div class="st-row"><span>School / Academy: ________________________</span><span>Teacher Sign: ________</span></div>
      </div>

      <div class="ftr">
        <span>Spiral Margin: 15mm Left • Full A4 (210mm × 297mm)</span>
        <span>worksheet.nextsem.online • ncert.nextsem.online</span>
      </div>
    </div>
  </div>
</body>
</html>`;

  const htmlPath = path.join(outDir, 'ch13_spiral_front_cover.html');
  const pdfPath = path.join(outDir, 'class09_maths_ch13_spiral_cover.pdf');
  fs.writeFileSync(htmlPath, html, 'utf8');
  cp.execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--no-pdf-header-footer', '--print-to-pdf=' + pdfPath, 'file:///' + htmlPath.replace(/\\/g, '/')]);
  console.log('Cover PDF:', fs.statSync(pdfPath).size, 'bytes ->', pdfPath);
}

run();
