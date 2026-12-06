const fs = require('fs');
const path = require('path');
const cp = require('child_process');
const QRCode = require('c:\\Users\\Manoj\\nextsemorg\\ncert.nextsem.online\\node_modules\\qrcode');
const { PDFDocument } = require('c:\\Users\\Manoj\\nextsemorg\\ncert.nextsem.online\\node_modules\\pdf-lib');

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const outDir = path.join(__dirname, 'class-12', 'history');
const targetPdf = 'C:\\Users\\Manoj\\nextsemorg\\ncert.nextsem.online\\public\\class12_history_ch1_part4_workbook.pdf';

const logoSvg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="36" height="36" style="vertical-align: middle; flex-shrink: 0;">
  <rect x="6" y="6" width="88" height="88" rx="20" fill="#0f172a" stroke="#04AA6D" stroke-width="4" />
  <path d="M 26 72 V 28 L 48 72 V 28" fill="none" stroke="#04AA6D" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M 76 38 C 76 27, 56 27, 56 39 C 56 50, 76 50, 76 62 C 76 73, 56 73, 56 64" fill="none" stroke="#FFFFFF" stroke-width="9" stroke-linecap="round" />
</svg>`;

const timelineSvg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 150" width="240" height="138">
  <rect x="8" y="8" width="244" height="134" rx="10" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5"/>
  <rect x="20" y="18" width="220" height="24" rx="6" fill="#0f172a"/>
  <text x="130" y="34" font-family="Nunito,Noto Sans Devanagari,sans-serif" font-size="10.5" font-weight="900" fill="#fff" text-anchor="middle">दक्कन विद्रोह एवं राजस्व समयरेखा</text>
  <line x1="30" y1="78" x2="230" y2="78" stroke="#04AA6D" stroke-width="3"/>
  <circle cx="48" cy="78" r="6" fill="#0f172a"/><text x="48" y="65" font-size="9" font-weight="900" text-anchor="middle">1820s</text><text x="48" y="96" font-size="8" font-weight="800" text-anchor="middle">रयतवाड़ी</text>
  <circle cx="103" cy="78" r="6" fill="#04AA6D"/><text x="103" y="65" font-size="9" font-weight="900" text-anchor="middle">1861</text><text x="103" y="96" font-size="8" font-weight="800" text-anchor="middle">कपास तेज़ी</text>
  <circle cx="158" cy="78" r="6" fill="#0f172a"/><text x="158" y="65" font-size="9" font-weight="900" text-anchor="middle">1875</text><text x="158" y="96" font-size="8" font-weight="800" text-anchor="middle">सूपा विद्रोह</text>
  <circle cx="212" cy="78" r="6" fill="#04AA6D"/><text x="212" y="65" font-size="9" font-weight="900" text-anchor="middle">1878</text><text x="212" y="96" font-size="8" font-weight="800" text-anchor="middle">दंगा आयोग</text>
  <text x="130" y="124" font-size="8.5" font-weight="800" fill="#065f46" text-anchor="middle">बही-खाते • परिसीमन कानून (1859) • ऋण-पाश</text>
</svg>`;

async function run() {
  fs.mkdirSync(outDir, { recursive: true });
  const liveUrl = 'https://nextsem-ncert-2403.web.app/class12_history_ch1_part4_workbook.pdf';
  const qrSvg = await QRCode.toString(liveUrl, { type: 'svg', margin: 1, width: 56 });

  const html = `<!DOCTYPE html>
<html lang="hi">
<head>
<meta charset="UTF-8"/>
<title>Spiral Cover — Class 12 History Theme 10</title>
<link href="https://fonts.googleapis.com/css2?family=Nunito:wght@700;800;900&family=Noto+Sans+Devanagari:wght@600;700;800;900&display=swap" rel="stylesheet">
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
  .hero { text-align: center; padding: 8px 0; }
  .ch-tag { font-size: 11.5pt; font-weight: 900; color: #04AA6D; letter-spacing: 0.06em; text-transform: uppercase; margin-bottom: 5px; }
  .title { font-size: 24pt; font-weight: 900; color: #0f172a; line-height: 1.15; margin: 0; }
  .title-en { font-size: 14pt; font-weight: 800; color: #334155; margin-top: 5px; }
  .sub { font-size: 10pt; font-weight: 800; color: #475569; margin-top: 7px; }
  .visual-box { margin: 6px auto; padding: 10px 14px; border: 2px solid #04AA6D; background: #f8fafc; border-radius: 10px; display: flex; align-items: center; justify-content: space-between; gap: 12px; }
  .formula-list { text-align: left; font-size: 9.3pt; font-weight: 800; color: #0f172a; line-height: 1.62; }
  .index-box { border: 1.5px solid #334155; border-radius: 8px; padding: 8px 12px; background: #fff; }
  .index-title { font-size: 9.5pt; font-weight: 900; text-transform: uppercase; color: #0f172a; border-bottom: 1.5px solid #e2e8f0; padding-bottom: 4px; margin-bottom: 6px; }
  .index-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 4px 16px; font-size: 8.7pt; font-weight: 800; color: #1e293b; }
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
          <span class="pill">Class 12 History (भारतीय इतिहास भाग-3)</span>
          <span class="pill pill-green">Theme 10 • Part 3 &amp; 4 • NEP 2026</span>
        </div>
      </div>

      <div class="hero">
        <div class="ch-tag">अध्याय 10 (उप-भाग 3 एवं 4) • 26-Page Interleaved Workbook</div>
        <h1 class="title">देहात में विद्रोह: दक्कन दंगा आयोग रिपोर्ट</h1>
        <div class="title-en">Colonialism and the Countryside (Revolt in the Deccan)</div>
        <div class="sub">बायां पृष्ठ: मूल NCERT पाठ (P. 246–257) • दायां पृष्ठ: 150-शब्द दीर्घ उत्तरीय अभ्यास (12 फेसिंग पेयर्स)</div>
      </div>

      <div class="visual-box">
        ${timelineSvg}
        <div class="formula-list">
          <div>• <strong>रयतवाड़ी व्यवस्था:</strong> बंबई दक्कन में सीधा राजस्व</div>
          <div>• <strong>कपास तेज़ी (1861):</strong> अमेरिकी गृहयुद्ध का प्रभाव</div>
          <div>• <strong>कपास मंदी (1865):</strong> ऋणदाताओं का ऋण बंद करना</div>
          <div>• <strong>परिसीमन कानून (1859):</strong> 3 वर्ष बॉन्ड नवीनीकरण चक्र</div>
          <div>• <strong>सूपा विद्रोह (12 मई 1875):</strong> बही-खातों का जलाया जाना</div>
          <div>• <strong>दक्कन दंगा आयोग (1878):</strong> ब्रिटिश संसद में रिपोर्ट</div>
        </div>
      </div>

      <div class="index-box">
        <div class="index-title">📚 इस स्पायरल कार्यपुस्तिका की संरचना (26 Pages Total)</div>
        <div class="index-grid">
          <div>✓ Page 1: Spiral-Binding Front Cover</div>
          <div>✓ Page 2: Live Content Tracker &amp; Progress Index</div>
          <div>✓ Pages 3–26: 12 Pairs (Left NCERT + Right Worksheet)</div>
          <div>✓ हर प्रश्न में मुख्य बिंदु (Hints) एवं 18 रूल्ड लाइनें</div>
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

  const htmlPath = path.join(outDir, 'hist12_spiral_front_cover.html');
  const coverPdfPath = path.join(outDir, 'class12_history_ch10_spiral_cover.pdf');
  fs.writeFileSync(htmlPath, html, 'utf8');
  cp.execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--no-pdf-header-footer', '--print-to-pdf=' + coverPdfPath, 'file:///' + htmlPath.replace(/\\/g, '/')]);

  // Replace Page 1 of class12_history_ch1_part4_workbook.pdf keeping Pages 2..end intact
  const coverDoc = await PDFDocument.load(fs.readFileSync(coverPdfPath));
  const origDoc = await PDFDocument.load(fs.readFileSync(targetPdf));
  const merged = await PDFDocument.create();
  const [newCover] = await merged.copyPages(coverDoc, [0]);
  merged.addPage(newCover);
  const restIndices = origDoc.getPageIndices().slice(1);
  const restPages = await merged.copyPages(origDoc, restIndices);
  restPages.forEach((p) => merged.addPage(p));
  const outBytes = await merged.save();
  fs.writeFileSync(targetPdf, outBytes);
  console.log('Updated History 12 workbook:', merged.getPageCount(), 'pages,', outBytes.length, 'bytes');
}

run();
