const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");

const QR_PATH =
  "C:/Users/Manoj/.gemini/antigravity/brain/3ae888fe-e94b-4467-b784-ad5deda772d5/scratch/bcs054_portal_qr.png";
const HTML_OUT = path.join(__dirname, "bcs054_front_cover_standalone.html");
const PDF_OUT = "D:/onenote-nextsemorg@gmail.com/BCS-054_Front_Cover_Page_NextSem.pdf";

const qrUri = fs.existsSync(QR_PATH) ? `file:///${QR_PATH.replace(/\\/g, "/")}` : "";

const SESSIONS = [
  ["June 2026 TEE", "18 Questions", "Pages 3 – 20"],
  ["Dec 2025 TEE", "18 Questions", "Pages 21 – 38"],
  ["June 2025 TEE", "17 Questions", "Pages 39 – 55"],
  ["Dec 2024 TEE", "21 Questions", "Pages 56 – 76"],
  ["June 2024 TEE", "20 Questions", "Pages 77 – 96"],
  ["Dec 2023 TEE", "18 Questions", "Pages 97 – 114"],
  ["June 2023 TEE", "18 Questions", "Pages 115 – 132"],
  ["Dec 2022 TEE", "18 Questions", "Pages 133 – 150"],
  ["June 2022 TEE", "18 Questions", "Pages 151 – 168"],
  ["Dec 2021 TEE", "21 Questions", "Pages 169 – 189"],
];

const rowsHtml = SESSIONS.map(
  ([sess, count, range], idx) => `
  <tr>
    <td>${idx + 1}</td>
    <td><strong>${sess}</strong></td>
    <td>${count} (Q1–Q5 Complete)</td>
    <td>${range}</td>
    <td><span class="pill-ok">Solved</span></td>
  </tr>`
).join("");

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<title>BCS-054 Front Cover Page</title>
<style>
  @page { size: A4 portrait; margin: 0; }
  * { box-sizing: border-box; }
  html, body {
    margin: 0; padding: 0;
    font-family: "Segoe UI", Arial, sans-serif;
    color: #0f172a;
    background: #ffffff;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  .page {
    width: 210mm;
    height: 297mm;
    padding: 12mm 14mm;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    border: 0;
    position: relative;
  }
  .top-bar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 2.5px solid #0f172a;
    padding-bottom: 4.5mm;
    margin-bottom: 5mm;
  }
  .brand { display: flex; align-items: center; gap: 3.5mm; }
  .logo {
    width: 13mm; height: 13mm; border-radius: 3mm;
    background: #0f172a; color: #34d399;
    font-size: 15pt; font-weight: 900;
    display: flex; align-items: center; justify-content: center;
  }
  .brand-name { font-size: 16pt; font-weight: 900; letter-spacing: -0.3px; }
  .brand-sub { font-size: 8.8pt; color: #475569; font-weight: 600; }
  .edition-badge {
    background: #0f172a; color: #f8fafc;
    font-size: 8.2pt; font-weight: 800; letter-spacing: 0.6px;
    padding: 2mm 4mm; border-radius: 2mm;
  }

  .hero {
    border: 1.8px solid #0f172a;
    border-radius: 4mm;
    padding: 6mm;
    background: linear-gradient(135deg, #f8fafc 0%, #eff6ff 100%);
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 5mm;
    margin-bottom: 5mm;
  }
  .code-pill {
    display: inline-block;
    background: #0369a1; color: #ffffff;
    font-size: 10pt; font-weight: 900; letter-spacing: 0.8px;
    padding: 1.2mm 3.5mm; border-radius: 1.8mm;
    margin-bottom: 2.5mm;
  }
  .hero h1 {
    margin: 0 0 2mm;
    font-size: 21pt; font-weight: 900; line-height: 1.15;
    color: #0f172a;
  }
  .hero p {
    margin: 0 0 3.5mm;
    font-size: 10.2pt; font-weight: 600; color: #334155;
  }
  .chips { display: flex; flex-wrap: wrap; gap: 2mm; }
  .chip {
    font-size: 8.2pt; font-weight: 700;
    padding: 1.1mm 2.8mm; border-radius: 1.5mm;
    background: #0f172a; color: #ffffff;
  }
  .chip.emerald { background: #dcfce7; color: #166534; border: 1px solid #86efac; }
  .chip.amber { background: #fef3c7; color: #92400e; border: 1px solid #fcd34d; }

  .qr-card {
    background: #ffffff;
    border: 1.5px solid #cbd5e1;
    border-radius: 2.5mm;
    padding: 2.5mm;
    text-align: center;
    shrink: 0;
  }
  .qr-card img { width: 26mm; height: 26mm; display: block; margin-bottom: 1mm; }
  .qr-card span { font-size: 7pt; font-weight: 800; color: #0f172a; letter-spacing: 0.3px; }

  .section-title {
    font-size: 9.5pt; font-weight: 900; text-transform: uppercase;
    letter-spacing: 0.5px; color: #0f172a;
    margin: 0 0 2.5mm;
    display: flex; align-items: center; gap: 2mm;
  }
  .section-title::before {
    content: ""; width: 3.5mm; height: 3.5mm; border-radius: 0.8mm; background: #0369a1; display: inline-block;
  }

  table {
    width: 100%; border-collapse: collapse; font-size: 8.8pt;
    margin-bottom: 4.5mm;
    border: 1px solid #cbd5e1;
  }
  th {
    background: #0f172a; color: #ffffff;
    text-align: left; padding: 2.1mm 3mm; font-weight: 700;
  }
  td {
    padding: 2mm 3mm; border-bottom: 1px solid #e2e8f0;
  }
  tr:nth-child(even) td { background: #f8fafc; }
  .pill-ok {
    background: #dcfce7; color: #166534; font-weight: 800; font-size: 7.5pt;
    padding: 0.5mm 2.2mm; border-radius: 99px;
  }

  .syllabus-box {
    border: 1px solid #cbd5e1;
    border-radius: 2.5mm;
    padding: 3.2mm 4mm;
    background: #f8fafc;
    margin-bottom: 4.5mm;
  }
  .syllabus-grid {
    display: grid; grid-template-columns: 1fr 1fr; gap: 1.5mm 5mm;
    font-size: 8.4pt; color: #334155;
  }

  .student-card {
    margin-top: auto;
    border: 1.5px solid #0f172a;
    border-radius: 3mm;
    padding: 3.8mm 4.5mm;
    display: grid;
    grid-template-columns: 1.4fr 1fr 1fr;
    gap: 4mm;
    background: #ffffff;
  }
  .field-label { font-size: 7.2pt; font-weight: 800; color: #64748b; text-transform: uppercase; margin-bottom: 3.5mm; }
  .field-line { border-bottom: 1.2px dashed #94a3b8; height: 4mm; }

  .footer {
    margin-top: 3.5mm;
    display: flex; justify-content: space-between;
    font-size: 7.8pt; font-weight: 600; color: #64748b;
  }
</style>
</head>
<body>
  <div class="page">
    <header class="top-bar">
      <div class="brand">
        <div class="logo">NS</div>
        <div>
          <div class="brand-name">NextSem Academy</div>
          <div class="brand-sub">IGNOU · SOCIS · Bachelor of Computer Applications (BCA · Sem 5)</div>
        </div>
      </div>
      <div class="edition-badge">SPIRAL &amp; DUPLEX A4 EDITION</div>
    </header>

    <section class="hero">
      <div>
        <div class="code-pill">BCS-054</div>
        <h1>Computer Oriented<br/>Numerical Techniques</h1>
        <p>10-Session Complete Term-End Exam Question Bank &amp; Detailed Step-by-Step Solutions</p>
        <div class="chips">
          <span class="chip">June 2026 – Dec 2021</span>
          <span class="chip emerald">187 Complete Questions</span>
          <span class="chip amber">1 Question = 1 Full A4 Page</span>
        </div>
      </div>
      ${qrUri ? `<div class="qr-card"><img src="${qrUri}" alt="QR Code" /><span>SCAN FOR MASTER PDF</span></div>` : ""}
    </section>

    <div class="section-title">Master Index — 10 IGNOU Term-End Exam Sessions</div>
    <table>
      <thead>
        <tr>
          <th>#</th>
          <th>Exam Session</th>
          <th>Coverage</th>
          <th>Combined Page Range</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        ${rowsHtml}
      </tbody>
    </table>

    <div class="syllabus-box">
      <div class="section-title" style="margin-bottom: 2mm;">Core Units Covered</div>
      <div class="syllabus-grid">
        <div><strong>Block 1:</strong> Floating Point, Errors, Bisection, Regula-Falsi, Secant, Newton-Raphson</div>
        <div><strong>Block 2:</strong> Gauss Elimination, Gauss-Jordan, Gauss-Jacobi, Gauss-Seidel</div>
        <div><strong>Block 3:</strong> Forward/Backward/Divided Differences, Newton &amp; Lagrange Interpolation</div>
        <div><strong>Block 4:</strong> Numerical Differentiation, Trapezoidal, Simpson 1/3 &amp; 3/8, Euler, RK-2 &amp; RK-4</div>
      </div>
    </div>

    <div class="student-card">
      <div>
        <div class="field-label">Student Name</div>
        <div class="field-line"></div>
      </div>
      <div>
        <div class="field-label">Enrollment No.</div>
        <div class="field-line"></div>
      </div>
      <div>
        <div class="field-label">Study Centre / Batch</div>
        <div class="field-line"></div>
      </div>
    </div>

    <footer class="footer">
      <span>Prepared by NextSem Academy · https://bca.nextsem.online</span>
      <span>Duplex Print Ready (Flip on Long Edge)</span>
    </footer>
  </div>
</body>
</html>`;

fs.writeFileSync(HTML_OUT, html, "utf8");
const edgePath = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
const edgeAlt = "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe";
const browser = fs.existsSync(edgePath) ? edgePath : edgeAlt;
execSync(
  `"${browser}" --headless --disable-gpu --no-pdf-header-footer --print-to-pdf="${PDF_OUT}" "file:///${HTML_OUT.replace(/\\/g, "/")}"`,
  { stdio: "inherit" }
);
console.log("FRONT_COVER_CREATED:", PDF_OUT);
