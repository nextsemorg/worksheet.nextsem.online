const fs = require('fs');
const path = require('path');
const cp = require('child_process');
const QRCode = require('c:\\Users\\Manoj\\nextsemorg\\ncert.nextsem.online\\node_modules\\qrcode');

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const outDir = path.join(__dirname, 'class-11', 'accountancy', 'ch01-introduction-to-accounting');

const logoSvg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="36" height="36" style="vertical-align: middle; flex-shrink: 0;">
  <rect x="6" y="6" width="88" height="88" rx="20" fill="#0f172a" stroke="#04AA6D" stroke-width="4" />
  <path d="M 26 72 V 28 L 48 72 V 28" fill="none" stroke="#04AA6D" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M 76 38 C 76 27, 56 27, 56 39 C 56 50, 76 50, 76 62 C 76 73, 56 73, 56 64" fill="none" stroke="#FFFFFF" stroke-width="9" stroke-linecap="round" />
</svg>`;

const cycleSvg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 150" width="240" height="138">
  <rect x="8" y="8" width="244" height="134" rx="10" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5"/>
  <rect x="18" y="20" width="96" height="30" rx="6" fill="#0f172a"/>
  <text x="66" y="39" font-family="Nunito,sans-serif" font-size="10" font-weight="900" fill="#fff" text-anchor="middle">1. Economic Events</text>
  <rect x="146" y="20" width="96" height="30" rx="6" fill="#04AA6D"/>
  <text x="194" y="39" font-family="Nunito,sans-serif" font-size="10" font-weight="900" fill="#fff" text-anchor="middle">2. Measure &amp; Record</text>
  <rect x="146" y="96" width="96" height="30" rx="6" fill="#0f172a"/>
  <text x="194" y="115" font-family="Nunito,sans-serif" font-size="10" font-weight="900" fill="#fff" text-anchor="middle">3. Communicate Info</text>
  <rect x="18" y="96" width="96" height="30" rx="6" fill="#ecfdf5" stroke="#04AA6D" stroke-width="1.5"/>
  <text x="66" y="115" font-family="Nunito,sans-serif" font-size="10" font-weight="900" fill="#065f46" text-anchor="middle">4. User Decisions</text>
  <path d="M 118 35 H 142" stroke="#0f172a" stroke-width="2" marker-end="url(#arr)"/>
  <path d="M 194 54 V 92" stroke="#0f172a" stroke-width="2"/>
  <path d="M 142 111 H 118" stroke="#0f172a" stroke-width="2"/>
  <path d="M 66 92 V 54" stroke="#0f172a" stroke-width="2"/>
</svg>`;

async function run() {
  fs.mkdirSync(outDir, { recursive: true });
  const studentUrl = 'https://drive.google.com/file/d/1q7rd6auDuS9Tdxwa6bqvntCo_u3mcjj4/view';
  const qrSvg = await QRCode.toString(studentUrl, { type: 'svg', margin: 1, width: 56 });

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"/>
<title>Spiral Cover — Class 11 Accountancy Ch 1</title>
<link href="https://fonts.googleapis.com/css2?family=Nunito:wght@700;800;900&family=Noto+Sans+Devanagari:wght@600;700;800&display=swap" rel="stylesheet">
<style>
  @page { size: A4 portrait; margin: 0; }
  * { box-sizing: border-box; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
  body { margin: 0; padding: 0; background: #fff; font-family: 'Nunito', 'Noto Sans Devanagari', sans-serif; color: #0f172a; }
  .cover { width: 210mm; height: 297mm; padding: 12mm 12mm 10mm 18mm; display: flex; flex-direction: column; justify-content: space-between; position: relative; }
  .spiral-guide { position: absolute; left: 5mm; top: 14mm; bottom: 14mm; width: 6mm; border-right: 1.5px dashed #cbd5e1; display: flex; flex-direction: column; justify-content: space-between; align-items: center; }
  .hole { width: 4mm; height: 4mm; border-radius: 50%; border: 1.2px solid #cbd5e1; }
  .frame { flex: 1; border: 2.5px solid #0f172a; border-radius: 12px; padding: 10mm 11mm; display: flex; flex-direction: column; justify-content: space-between; }
  .top-bar { display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid #0f172a; padding-bottom: 8px; }
  .pill { display: inline-block; background: #0f172a; color: #fff; font-size: 9pt; font-weight: 900; padding: 4px 12px; border-radius: 999px; letter-spacing: 0.04em; text-transform: uppercase; }
  .pill-green { background: #ecfdf5; color: #065f46; border: 1.5px solid #04AA6D; margin-left: 6px; }
  .hero { text-align: center; padding: 10px 0; }
  .ch-tag { font-size: 12pt; font-weight: 900; color: #04AA6D; letter-spacing: 0.08em; text-transform: uppercase; margin-bottom: 6px; }
  .title { font-size: 26pt; font-weight: 900; color: #0f172a; line-height: 1.12; margin: 0; }
  .title-hi { font-size: 15.5pt; font-weight: 800; color: #334155; margin-top: 6px; }
  .sub { font-size: 10.5pt; font-weight: 800; color: #475569; margin-top: 8px; }
  .visual-box { margin: 8px auto; padding: 10px 16px; border: 2px solid #04AA6D; background: #f8fafc; border-radius: 10px; display: flex; align-items: center; justify-content: space-between; gap: 14px; }
  .formula-list { text-align: left; font-size: 9.6pt; font-weight: 800; color: #0f172a; line-height: 1.65; }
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
          <span class="pill">Class 11 Accountancy</span>
          <span class="pill pill-green">Financial Accounting Part I • NEP 2026</span>
        </div>
      </div>

      <div class="hero">
        <div class="ch-tag">Chapter 1 • Complete Page-by-Page Workbook</div>
        <h1 class="title">Introduction to Accounting</h1>
        <div class="title-hi">(लेखांकन — एक परिचय)</div>
        <div class="sub">NCERT Textbook Pages 1–24 • 1 Solved Sample + 5 Practice Qs Per Unit</div>
      </div>

      <div class="visual-box">
        ${cycleSvg}
        <div class="formula-list">
          <div>• Steps: <strong>Identify → Measure → Record → Communicate</strong></div>
          <div>• Internal Users: <strong>Management, Officers, Managers</strong></div>
          <div>• External Users: <strong>Investors, Banks, Tax Authorities</strong></div>
          <div>• Qualitative Traits: <strong>Reliability, Relevance, Understandability</strong></div>
          <div>• Key Terms: <strong>Assets = Liabilities + Capital</strong></div>
          <div>• Branches: <strong>Financial, Cost &amp; Management Accounting</strong></div>
        </div>
      </div>

      <div class="index-box">
        <div class="index-title">📚 Complete Chapter Coverage Inside This Spiral Workbook</div>
        <div class="index-grid">
          <div>✓ Sec 1.1: Meaning, History &amp; Economic Events</div>
          <div>✓ Sec 1.2: Accounting as Source of Info &amp; Users</div>
          <div>✓ Sec 1.3–1.4: Objectives &amp; Role of Accounting</div>
          <div>✓ Sec 1.5: Basic Accounting Terms (Assets–Vouchers)</div>
          <div>✓ Test Your Understanding I, II &amp; Matching</div>
          <div>✓ End-of-Chapter Short &amp; Long Questions</div>
        </div>
      </div>

      <div class="student-card">
        <div class="st-row"><span>Student Name: ___________________________</span><span>Roll No: ____________</span></div>
        <div class="st-row"><span>Class &amp; Section: _________________________</span><span>Batch / Timing: _______</span></div>
        <div class="st-row"><span>School / Academy: ________________________</span><span>Teacher Sign: ________</span></div>
      </div>

      <div class="ftr">
        <span>Spiral Margin: 18mm Left • Full A4 (210mm × 297mm)</span>
        <span>worksheet.nextsem.online • ncert.nextsem.online</span>
      </div>
    </div>
  </div>
</body>
</html>`;

  const htmlPath = path.join(outDir, 'ch01_spiral_front_cover.html');
  const pdfPath = path.join(outDir, 'class11_acc_ch01_spiral_cover.pdf');
  fs.writeFileSync(htmlPath, html, 'utf8');
  cp.execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--no-pdf-header-footer', '--print-to-pdf=' + pdfPath, 'file:///' + htmlPath.replace(/\\/g, '/')]);
  console.log('Cover PDF:', fs.statSync(pdfPath).size, 'bytes');
}

run();
