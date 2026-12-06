const fs = require('fs');
const path = require('path');
const cp = require('child_process');
const QRCode = require('c:\\Users\\Manoj\\nextsemorg\\ncert.nextsem.online\\node_modules\\qrcode');

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const outDir = path.join(__dirname, 'class-12', 'history', 'ch10-rebels-and-the-raj');

const logoSvg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="36" height="36" style="vertical-align: middle; flex-shrink: 0;">
  <rect x="6" y="6" width="88" height="88" rx="20" fill="#0f172a" stroke="#04AA6D" stroke-width="4" />
  <path d="M 26 72 V 28 L 48 72 V 28" fill="none" stroke="#04AA6D" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M 76 38 C 76 27, 56 27, 56 39 C 56 50, 76 50, 76 62 C 76 73, 56 73, 56 64" fill="none" stroke="#FFFFFF" stroke-width="9" stroke-linecap="round" />
</svg>`;

const revoltSvg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 150" width="240" height="138">
  <rect x="8" y="8" width="244" height="134" rx="10" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5"/>
  <rect x="20" y="18" width="220" height="24" rx="6" fill="#0f172a"/>
  <text x="130" y="34" font-family="Nunito,Noto Sans Devanagari,sans-serif" font-size="10.5" font-weight="900" fill="#fff" text-anchor="middle">1857 क्रांति — प्रमुख घटनाक्रम</text>
  <line x1="28" y1="78" x2="232" y2="78" stroke="#04AA6D" stroke-width="3"/>
  <circle cx="45" cy="78" r="6" fill="#0f172a"/><text x="45" y="64" font-size="8.5" font-weight="900" text-anchor="middle">10 मई</text><text x="45" y="96" font-size="8" font-weight="800" text-anchor="middle">मेरठ विद्रोह</text>
  <circle cx="100" cy="78" r="6" fill="#04AA6D"/><text x="100" y="64" font-size="8.5" font-weight="900" text-anchor="middle">11 मई</text><text x="100" y="96" font-size="8" font-weight="800" text-anchor="middle">लाल क़िला</text>
  <circle cx="158" cy="78" r="6" fill="#0f172a"/><text x="158" y="64" font-size="8.5" font-weight="900" text-anchor="middle">23 जून</text><text x="158" y="96" font-size="8" font-weight="800" text-anchor="middle">प्लासी 100 वर्ष</text>
  <circle cx="215" cy="78" r="6" fill="#04AA6D"/><text x="215" y="64" font-size="8.5" font-weight="900" text-anchor="middle">1858</text><text x="215" y="96" font-size="8" font-weight="800" text-anchor="middle">दमन एवं चित्र</text>
  <text x="130" y="124" font-size="8.5" font-weight="800" fill="#065f46" text-anchor="middle">बहादुर शाह • रानी लक्ष्मीबाई • नाना साहिब • शाह मल</text>
</svg>`;

async function run() {
  fs.mkdirSync(outDir, { recursive: true });
  const folderUrl = 'https://drive.google.com/drive/folders/1QzrINOwDZfxehhHs5D26Qgn45K6RaDwR';
  const qrSvg = await QRCode.toString(folderUrl, { type: 'svg', margin: 1, width: 56 });

  const html = `<!DOCTYPE html>
<html lang="hi">
<head>
<meta charset="UTF-8"/>
<title>Spiral Cover — Class 12 History Ch 10 (1857)</title>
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
          <span class="pill pill-green">अध्याय 10 • 1857 का आंदोलन</span>
        </div>
      </div>

      <div class="hero">
        <div class="ch-tag">अध्याय 10 • सम्पूर्ण पृष्ठ-वार कार्यपुस्तिका</div>
        <h1 class="title">विद्रोही और राज: 1857 का आंदोलन और उसके व्याख्यान</h1>
        <div class="title-en">Rebels and the Raj — The Revolt of 1857 and its Representations</div>
        <div class="sub">NCERT Pages 258–285 • हर स्रोत, चित्र एवं अभ्यास प्रश्न के लिए 1 हल उदाहरण + 5 अभ्यास प्रश्न</div>
      </div>

      <div class="visual-box">
        ${revoltSvg}
        <div class="formula-list">
          <div>• <strong>10 मई 1857:</strong> मेरठ छावनी में सिपाही विद्रोह</div>
          <div>• <strong>11 मई 1857:</strong> लाल क़िला, बहादुर शाह ज़फ़र का नेतृत्व</div>
          <div>• <strong>प्रमुख नेता:</strong> नाना साहिब, रानी लक्ष्मीबाई, कुँवर सिंह, शाह मल</div>
          <div>• <strong>अफ़वाहें:</strong> एनफ़ील्ड कारतूस, हड्डियों का चूर्ण, चपाती</div>
          <div>• <strong>अवध अधिग्रहण:</strong> 1856, सहायक संधि एवं ताल्लुक़दार</div>
          <div>• <strong>इश्तहार एवं चित्र:</strong> आज़मगढ़ उद्घोषणा व ब्रिटिश छवियाँ</div>
        </div>
      </div>

      <div class="index-box">
        <div class="index-title">📚 इस स्पायरल कार्यपुस्तिका का पाठ्यक्रम</div>
        <div class="index-grid">
          <div>✓ 1. विद्रोह का ढर्रा, संचार व नेता</div>
          <div>✓ 2. अवध में विद्रोह (ताल्लुक़दार व सिपाही)</div>
          <div>✓ 3. विद्रोही क्या चाहते थे? (इश्तहार)</div>
          <div>✓ 4. दमन एवं 5. विद्रोह की छवियाँ</div>
          <div>✓ सभी स्रोत (Source Boxes) के हल</div>
          <div>✓ बोर्ड परीक्षा हेतु लघु एवं दीर्घ प्रश्न</div>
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

  const htmlPath = path.join(outDir, 'ch10_spiral_front_cover.html');
  const pdfPath = path.join(outDir, 'class12_hist_ch10_rebels_spiral_cover.pdf');
  fs.writeFileSync(htmlPath, html, 'utf8');
  cp.execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--no-pdf-header-footer', '--print-to-pdf=' + pdfPath, 'file:///' + htmlPath.replace(/\\/g, '/')]);
  console.log('Cover PDF:', fs.statSync(pdfPath).size, 'bytes');
}

run();
