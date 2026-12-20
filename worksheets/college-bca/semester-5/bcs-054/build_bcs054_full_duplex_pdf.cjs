/**
 * BCS-054 Complete 10-Session (June 2026 - Dec 2021) Full-Paper Duplex-Ready A4 PDF
 * - Page 1: Cover + Master Session Index (Front)
 * - Page 2: BCS-054 Complete Formula Quick-Reference Sheet (Back of Cover)
 * - Pages 3..N: 1 Question + Complete Detailed Step-by-Step Solution = 1 Full A4 Page
 */

const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");

const katex = require(require.resolve("katex", {
  paths: [
    "c:/Users/Manoj/nextsemorg/bca.nextsem.online",
    "c:/Users/Manoj/nextsemorg/worksheet.nextsem.online",
  ],
}));
const katexCssPath = require.resolve("katex/dist/katex.min.css", {
  paths: [
    "c:/Users/Manoj/nextsemorg/bca.nextsem.online",
    "c:/Users/Manoj/nextsemorg/worksheet.nextsem.online",
  ],
});
const katexCssUri = `file:///${katexCssPath.replace(/\\/g, "/")}`;

const handwritingCssPath = path.resolve(
  __dirname,
  "../../../template/bca-mca-spiral-handwritten/handwriting.css"
);
const handwritingCss = fs.existsSync(handwritingCssPath)
  ? fs.readFileSync(handwritingCssPath, "utf8")
  : "";

const FILTER_SESSION = process.env.BCS054_SESSION || "";
const DATA_DIR =
  "C:/Users/Manoj/.gemini/antigravity/brain/3ae888fe-e94b-4467-b784-ad5deda772d5/scratch/bcs054_full_data";
const SCRATCH_OUT =
  process.env.BCS054_PDF_OUT ||
  "C:/Users/Manoj/.gemini/antigravity/brain/3ae888fe-e94b-4467-b784-ad5deda772d5/scratch/BCS-054_Teacher_Handwritten_Key_NextSem.pdf";
const HTML_OUT = path.join(
  __dirname,
  FILTER_SESSION ? "bcs054_session_duplex_bundle.html" : "bcs054_full_duplex_bundle.html"
);
const QR_PATH =
  "C:/Users/Manoj/.gemini/antigravity/brain/3ae888fe-e94b-4467-b784-ad5deda772d5/scratch/bcs054_portal_qr.png";

function renderMathText(str) {
  if (!str) return "";
  return String(str)
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\$\$([\s\S]*?)\$\$/g, (_, expr) =>
      `<div class="katex-block">${katex.renderToString(expr.trim(), { throwOnError: false, displayMode: true })}</div>`
    )
    .replace(/\$([^$]+?)\$/g, (_, expr) =>
      katex.renderToString(expr.trim(), { throwOnError: false, displayMode: false })
    );
}

const BATCH_FILES = [
  "batch1_j26_d25.json",
  "batch2_j25_d24_j24.json",
  "batch3_d23_j23_d22.json",
  "batch4_j22_d21.json",
];

let allItems = [];
for (const file of BATCH_FILES) {
  const fullPath = path.join(DATA_DIR, file);
  if (!fs.existsSync(fullPath)) {
    throw new Error("Missing batch file: " + fullPath);
  }
  const parsed = JSON.parse(fs.readFileSync(fullPath, "utf8"));
  allItems = allItems.concat(parsed);
}
if (FILTER_SESSION) {
  allItems = allItems.filter((it) => it.session.toLowerCase() === FILTER_SESSION.toLowerCase());
}

// Compute session summary & page numbers (Page 1 = Cover, Page 2 = Formula Sheet, Page 3+ = Questions)
const sessionStats = [];
const seenSess = new Map();
allItems.forEach((item, idx) => {
  const pageNo = idx + 3;
  if (!seenSess.has(item.session)) {
    const entry = { session: item.session, count: 0, startPage: pageNo, endPage: pageNo };
    seenSess.set(item.session, entry);
    sessionStats.push(entry);
  }
  const entry = seenSess.get(item.session);
  entry.count += 1;
  entry.endPage = pageNo;
});

const totalPages = allItems.length + 2;
const qrUri = fs.existsSync(QR_PATH) ? `file:///${QR_PATH.replace(/\\/g, "/")}` : "";

const indexRowsHtml = sessionStats
  .map(
    (s, i) => `
    <tr>
      <td>${i + 1}</td>
      <td><strong>${s.session} TEE</strong></td>
      <td>${s.count} Questions (Complete Paper)</td>
      <td>Pages ${s.startPage} – ${s.endPage}</td>
      <td><span class="badge-ok">100% Solved</span></td>
    </tr>`
  )
  .join("");

const questionPagesHtml = allItems
  .map((item, idx) => {
    const pageNo = idx + 3;
    const stepsTextLen = (item.steps || []).join(" ").length + (item.questionHtml || "").length;
    const displayBlocks = ((item.steps || []).join(" ").match(/\$\$/g) || []).length / 2;
    const isDense = stepsTextLen > 1200 || (item.steps || []).length > 7 || displayBlocks >= 3;
    const isUltraDense = stepsTextLen > 1750 || (item.steps || []).length > 10 || displayBlocks >= 5;
    const densityClass = isUltraDense ? "dense-2" : isDense ? "dense-1" : "";

    const stepsHtml = (item.steps || [])
      .map((step, sIdx) => {
        const isFinal = sIdx === item.steps.length - 1;
        const cleanStep = String(step).replace(/^\s*\d+\.\s+/, "");
        return `<div class="step-row ${isFinal ? "final-step" : ""}">
          <span class="step-num">${sIdx + 1}.</span>
          <div class="step-body">${renderMathText(cleanStep)}</div>
        </div>`;
      })
      .join("");

    return `
    <section class="a4-page q-page ${densityClass}">
      <header class="q-header">
        <div class="q-header-left">
          <span class="pill-session">${item.session.toUpperCase()}</span>
          <span class="pill-q">${item.q}</span>
          ${item.marks ? `<span class="pill-marks">${item.marks} Marks</span>` : ""}
        </div>
        <div class="q-header-right">IGNOU BCS-054 · Computer Oriented Numerical Techniques</div>
      </header>

      <div class="q-box">
        <div class="q-box-label">OFFICIAL IGNOU QUESTION</div>
        <div class="q-box-text">${renderMathText(item.questionHtml)}</div>
      </div>

      <div class="sol-box">
        <div class="sol-title">${renderMathText(item.solTitle || "Complete Step-by-Step Solution")}</div>
        <div class="sol-steps">${stepsHtml}</div>
      </div>

      <footer class="q-footer">
        <span>NextSem Academy · https://bca.nextsem.online</span>
        <span>Duplex Print Ready · Page ${pageNo} of ${totalPages}</span>
      </footer>
    </section>`;
  })
  .join("\n");

const fullHtml = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<title>BCS-054 Complete 10-Session PYQ Solutions (Duplex A4)</title>
<link rel="stylesheet" href="${katexCssUri}" />
<style>
  ${handwritingCss}
  @page { size: A4 portrait; margin: 0; }
  * { box-sizing: border-box; }
  html, body {
    margin: 0;
    padding: 0;
    font-family: "Segoe UI", Arial, sans-serif;
    color: #0f172a;
    background: #ffffff;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  .a4-page {
    width: 210mm;
    height: 297mm;
    padding: 11mm 13mm;
    page-break-after: always;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    position: relative;
    background: #ffffff;
  }
  .a4-page:last-child { page-break-after: auto; }

  /* Cover Page */
  .cover-top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 2px solid #0f172a;
    padding-bottom: 6mm;
    margin-bottom: 6mm;
  }
  .brand-row { display: flex; align-items: center; gap: 3.5mm; }
  .brand-badge {
    width: 12mm; height: 12mm; border-radius: 2.5mm;
    background: #0f172a; color: #34d399; font-weight: 900;
    display: flex; align-items: center; justify-content: center; font-size: 14pt;
  }
  .brand-title { font-size: 15pt; font-weight: 800; color: #0f172a; }
  .brand-sub { font-size: 9pt; color: #475569; }
  .cover-pill {
    background: #0f172a; color: #ffffff; font-size: 8.5pt; font-weight: 700;
    padding: 2mm 4mm; border-radius: 2mm; letter-spacing: 0.4px;
  }
  .hero-card {
    border: 1.5px solid #cbd5e1;
    border-radius: 3mm;
    padding: 5.5mm;
    display: flex;
    justify-content: space-between;
    align-items: center;
    background: #f8fafc;
    margin-bottom: 6mm;
  }
  .hero-eyebrow { font-size: 8.5pt; font-weight: 800; color: #0369a1; letter-spacing: 0.5px; }
  .hero-h1 { font-size: 20pt; font-weight: 900; margin: 1.5mm 0 2.5mm; line-height: 1.15; }
  .hero-meta { display: flex; gap: 2.5mm; flex-wrap: wrap; }
  .meta-chip {
    font-size: 8.5pt; font-weight: 700; padding: 1.2mm 3mm;
    border-radius: 1.5mm; background: #0f172a; color: #fff;
  }
  .meta-chip.green { background: #dcfce7; color: #166534; border: 1px solid #86efac; }
  .qr-box { text-align: center; border: 1px solid #cbd5e1; padding: 2mm; border-radius: 2mm; background: #fff; }
  .qr-box img { width: 24mm; height: 24mm; display: block; }
  .qr-box span { font-size: 7pt; font-weight: 800; color: #0f172a; }

  .idx-heading { font-size: 10pt; font-weight: 800; margin: 0 0 2.5mm; text-transform: uppercase; letter-spacing: 0.4px; }
  .idx-table { width: 100%; border-collapse: collapse; font-size: 9pt; }
  .idx-table th {
    background: #0f172a; color: #fff; text-align: left;
    padding: 2.2mm 3mm; font-weight: 700;
  }
  .idx-table td {
    padding: 2.2mm 3mm; border-bottom: 1px solid #e2e8f0;
  }
  .badge-ok {
    background: #dcfce7; color: #166534; font-weight: 700; font-size: 8pt;
    padding: 0.6mm 2.2mm; border-radius: 99px;
  }
  .cover-note {
    margin-top: auto;
    border: 1px dashed #94a3b8;
    border-radius: 2.5mm;
    padding: 3.5mm 4mm;
    font-size: 8.8pt;
    background: #f8fafc;
    color: #334155;
    line-height: 1.45;
  }

  /* Page 2 Formula Sheet */
  .formula-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 3.5mm;
    flex: 1;
  }
  .f-card {
    border: 1px solid #cbd5e1;
    border-radius: 2.5mm;
    padding: 3mm 3.5mm;
    background: #f8fafc;
    font-size: 8.8pt;
    line-height: 1.42;
  }
  .f-card h3 {
    margin: 0 0 1.8mm;
    font-size: 9.5pt;
    color: #0369a1;
    border-bottom: 1px solid #e2e8f0;
    padding-bottom: 1mm;
  }
  .f-card ul { margin: 0; padding-left: 4mm; }
  .f-card li { margin-bottom: 1.2mm; }

  /* Question Page */
  .q-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1.5px solid #0f172a;
    padding-bottom: 2mm;
    margin-bottom: 3mm;
  }
  .q-header-left { display: flex; align-items: center; gap: 2mm; }
  .pill-session {
    background: #0f172a; color: #fff; font-size: 8pt; font-weight: 800;
    padding: 0.9mm 2.5mm; border-radius: 1.5mm;
  }
  .pill-q {
    background: #0369a1; color: #fff; font-size: 8.5pt; font-weight: 800;
    padding: 0.9mm 2.5mm; border-radius: 1.5mm;
  }
  .pill-marks {
    background: #fef3c7; color: #92400e; border: 1px solid #fcd34d;
    font-size: 8pt; font-weight: 700; padding: 0.7mm 2.2mm; border-radius: 1.5mm;
  }
  .q-header-right { font-size: 8pt; font-weight: 700; color: #475569; }

  .q-box {
    border: 1.2px solid #94a3b8;
    border-left: 4px solid #0f172a;
    border-radius: 2mm;
    padding: 2.8mm 3.5mm;
    background: #f8fafc;
    margin-bottom: 3mm;
  }
  .q-box-label {
    font-size: 7.2pt; font-weight: 800; color: #475569;
    letter-spacing: 0.5px; margin-bottom: 1mm;
  }
  .q-box-text { font-size: 10.2pt; line-height: 1.42; color: #0f172a; }
  .q-box-text table {
    border-collapse: collapse; margin: 2mm 0; font-size: 9pt; width: auto;
  }
  .q-box-text th, .q-box-text td {
    border: 1px solid #64748b; padding: 1mm 2.5mm; text-align: center;
  }
  .q-box-text th { background: #e2e8f0; font-weight: 700; }

  .sol-box {
    flex: 1;
    border: 1px solid #cbd5e1;
    border-radius: 2.5mm;
    padding: 3.2mm 4mm;
    background-image: linear-gradient(to bottom, transparent 96%, #eef2f7 96%);
    background-size: 100% 7.2mm;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }
  .sol-title {
    font-size: 10.5pt;
    font-weight: 800;
    color: #1e3a8a;
    border-bottom: 1.5px solid #93c5fd;
    padding-bottom: 1.5mm;
    margin-bottom: 2.5mm;
  }
  .sol-steps {
    display: flex;
    flex-direction: column;
    gap: 2.2mm;
    font-size: 10pt;
    line-height: 1.46;
  }
  .step-row { display: flex; gap: 2mm; align-items: flex-start; }
  .step-num { font-weight: 800; color: #0369a1; min-width: 5mm; }
  .step-body { flex: 1; }
  .step-body table { border-collapse: collapse; margin: 1.5mm 0; font-size: 8.8pt; }
  .step-body th, .step-body td { border: 1px solid #94a3b8; padding: 0.8mm 2mm; text-align: center; }
  .katex-block { margin: 1.5mm 0; text-align: left; overflow-x: hidden; }
  .katex { font-size: 1.02em; }

  .final-step {
    margin-top: 1.5mm;
    padding: 2mm 3mm;
    background: #ecfdf5;
    border: 1px solid #6ee7b7;
    border-left: 3.5px solid #059669;
    border-radius: 1.5mm;
  }

  .q-page.dense-1 .q-box { padding: 2mm 3mm; margin-bottom: 2mm; }
  .q-page.dense-1 .q-box-text { font-size: 9pt; line-height: 1.28; }
  .q-page.dense-1 .q-box-text p { margin: 0.8mm 0; }
  .q-page.dense-1 .sol-box { padding: 2.5mm 3.5mm; }
  .q-page.dense-1 .sol-steps { font-size: 8.8pt; line-height: 1.3; gap: 1.2mm; }
  .q-page.dense-1 .katex-block { margin: 0.8mm 0; }
  .q-page.dense-2 .q-box { padding: 1.8mm 2.8mm; margin-bottom: 1.8mm; }
  .q-page.dense-2 .q-box-text { font-size: 8.4pt; line-height: 1.24; }
  .q-page.dense-2 .q-box-text p { margin: 0.5mm 0; }
  .q-page.dense-2 .sol-box { padding: 2mm 3mm; }
  .q-page.dense-2 .sol-steps { font-size: 8.1pt; line-height: 1.24; gap: 0.9mm; }
  .q-page.dense-2 .katex-block { margin: 0.5mm 0; }

  .q-footer {
    margin-top: 2.5mm;
    padding-top: 1.5mm;
    border-top: 1px solid #cbd5e1;
    display: flex;
    justify-content: space-between;
    font-size: 7.8pt;
    color: #64748b;
    font-weight: 600;
  }
</style>
</head>
<body>

  <!-- PAGE 1: COVER & MASTER INDEX (FRONT) -->
  <section class="a4-page">
    <div class="cover-top">
      <div class="brand-row">
        <div class="brand-badge">NS</div>
        <div>
          <div class="brand-title">NextSem Academy</div>
          <div class="brand-sub">IGNOU · SOCIS · BCA (Semester 5) · Complete PYQ Solution Bank</div>
        </div>
      </div>
      <div class="cover-pill">DUPLEX A4 PRINT EDITION</div>
    </div>

    <div class="hero-card">
      <div>
        <div class="hero-eyebrow">BCS-054 : COMPUTER ORIENTED NUMERICAL TECHNIQUES</div>
        <div class="hero-h1">${FILTER_SESSION ? `${FILTER_SESSION} Complete PYQs` : "10-Session Complete PYQs"}<br/>&amp; Step-by-Step Solutions</div>
        <div class="hero-meta">
          <span class="meta-chip">${FILTER_SESSION ? `${FILTER_SESSION} TEE` : "June 2026 – Dec 2021"}</span>
          <span class="meta-chip green">${allItems.length} Complete Questions · 1 Question / Full A4 Page</span>
        </div>
      </div>
      ${qrUri ? `<div class="qr-box"><img src="${qrUri}" alt="QR" /><span>SCAN FOR PDF</span></div>` : ""}
    </div>

    <div class="idx-heading">Master Index — All 10 IGNOU Term-End Exam Sessions</div>
    <table class="idx-table">
      <thead>
        <tr>
          <th>#</th>
          <th>TEE Exam Session</th>
          <th>Coverage</th>
          <th>Page Range</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        ${indexRowsHtml}
      </tbody>
    </table>

    <div class="cover-note">
      <strong>Duplex Printing Guide:</strong> Print double-sided (<strong>Flip on Long Edge</strong>) on standard A4 paper.
      Page 1 is the Cover and Page 2 (back of cover) is the Quick Formula Sheet, so every Question (<code>Q1(a)</code> onwards) starts cleanly on Page 3 with 1 full A4 page per question and complete university-level step-by-step calculations.
    </div>
  </section>

  <!-- PAGE 2: FORMULA QUICK-REFERENCE SHEET (BACK OF COVER) -->
  <section class="a4-page">
    <header class="q-header">
      <div class="q-header-left">
        <span class="pill-session">QUICK REVISION</span>
        <span class="pill-q">BCS-054 Formula Sheet</span>
      </div>
      <div class="q-header-right">Back of Cover · Duplex Alignment Page</div>
    </header>

    <div class="formula-grid">
      ${renderMathText(`
      <div class="f-card">
        <h3>1. Errors &amp; Floating Point</h3>
        <ul>
          <li>Absolute Error: $E_a = |x - x^*|$</li>
          <li>Relative Error: $E_r = \\frac{|x - x^*|}{|x|}$</li>
          <li>Normalized Form: $\\pm 0.d_1 d_2 \\dots d_k \\times 10^e$ ($d_1 \\neq 0$)</li>
          <li>Chopping bound: $|E_r| &lt; 10^{1-k}$; Rounding bound: $|E_r| \\le \\frac{1}{2} 10^{1-k}$</li>
        </ul>
      </div>
      <div class="f-card">
        <h3>2. Roots of Equations $f(x)=0$</h3>
        <ul>
          <li><strong>Bisection:</strong> $x_{n+1} = \\frac{a+b}{2}$ (Order $= 1$)</li>
          <li><strong>Regula-Falsi:</strong> $x_{n+1} = \\frac{a f(b) - b f(a)}{f(b) - f(a)}$</li>
          <li><strong>Secant:</strong> $x_{n+1} = x_n - f(x_n)\\frac{x_n - x_{n-1}}{f(x_n) - f(x_{n-1})}$ (Order $\\approx 1.618$)</li>
          <li><strong>Newton-Raphson:</strong> $x_{n+1} = x_n - \\frac{f(x_n)}{f'(x_n)}$ (Order $= 2$)</li>
        </ul>
      </div>
      <div class="f-card">
        <h3>3. Linear Systems ($AX = B$)</h3>
        <ul>
          <li><strong>Gauss Elimination:</strong> Reduce $[A \\mid B]$ to upper triangular form + back-substitution.</li>
          <li><strong>Gauss-Jordan:</strong> Reduce $[A \\mid B]$ to $[I \\mid X]$.</li>
          <li><strong>Gauss-Jacobi:</strong> Use $x^{(k)}$ for all variables in $(k+1)$-th iteration.</li>
          <li><strong>Gauss-Seidel:</strong> Use latest updated values immediately (requires diagonal dominance).</li>
        </ul>
      </div>
      <div class="f-card">
        <h3>4. Differences &amp; Interpolation</h3>
        <ul>
          <li>$\\Delta y_i = y_{i+1} - y_i$, $\\nabla y_i = y_i - y_{i-1}$, $E y_i = y_{i+1}$, $\\Delta = E - 1$</li>
          <li><strong>Newton Forward:</strong> $y_p = y_0 + p\\Delta y_0 + \\frac{p(p-1)}{2!}\\Delta^2 y_0 + \\dots$</li>
          <li><strong>Newton Backward:</strong> $y_p = y_n + p\\nabla y_n + \\frac{p(p+1)}{2!}\\nabla^2 y_n + \\dots$</li>
          <li><strong>Lagrange:</strong> $P(x) = \\sum y_i \\prod_{j\\neq i} \\frac{x - x_j}{x_i - x_j}$</li>
        </ul>
      </div>
      <div class="f-card">
        <h3>5. Numerical Differentiation &amp; Integration</h3>
        <ul>
          <li>$f'(x_0) = \\frac{1}{h}\\left(\\Delta y_0 - \\frac{1}{2}\\Delta^2 y_0 + \\frac{1}{3}\\Delta^3 y_0 - \\dots\\right)$</li>
          <li><strong>Trapezoidal ($n$ strips):</strong> $\\frac{h}{2}[(y_0 + y_n) + 2(y_1 + \\dots + y_{n-1})]$</li>
          <li><strong>Simpson 1/3 ($n$ even):</strong> $\\frac{h}{3}[(y_0 + y_n) + 4(\\text{odd}) + 2(\\text{even})]$</li>
          <li><strong>Simpson 3/8 ($3 \\mid n$):</strong> $\\frac{3h}{8}[(y_0 + y_n) + 3(y_1+y_2+y_4+\\dots) + 2(y_3+y_6+\\dots)]$</li>
        </ul>
      </div>
      <div class="f-card">
        <h3>6. ODEs: $y' = f(x, y),\\; y(x_0)=y_0$</h3>
        <ul>
          <li><strong>Euler:</strong> $y_{n+1} = y_n + h f(x_n, y_n)$</li>
          <li><strong>Modified Euler / RK-2:</strong> $k_1 = h f(x_n, y_n),\\; k_2 = h f(x_n+h, y_n+k_1),\\; y_{n+1} = y_n + \\frac{k_1+k_2}{2}$</li>
          <li><strong>RK-4:</strong> $k_1=h f(x_n,y_n),\\; k_2=h f(x_n+\\frac{h}{2},y_n+\\frac{k_1}{2}),\\; k_3=h f(x_n+\\frac{h}{2},y_n+\\frac{k_2}{2}),\\; k_4=h f(x_n+h,y_n+k_3)$</li>
          <li>$y_{n+1} = y_n + \\frac{1}{6}(k_1 + 2k_2 + 2k_3 + k_4)$</li>
        </ul>
      </div>
      `)}
    </div>

    <footer class="q-footer">
      <span>NextSem Academy · https://bca.nextsem.online</span>
      <span>Duplex Print Ready · Page 2 of ${totalPages}</span>
    </footer>
  </section>

  ${questionPagesHtml}

</body>
</html>`;

fs.writeFileSync(HTML_OUT, fullHtml, "utf8");
console.log(`Wrote ${HTML_OUT} (${allItems.length} questions, ${totalPages} pages)`);

const edgePath = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
const edgeAlt = "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe";
const browser = fs.existsSync(edgePath) ? edgePath : edgeAlt;
const htmlUri = `file:///${HTML_OUT.replace(/\\/g, "/")}`;

execSync(
  `"${browser}" --headless --disable-gpu --no-pdf-header-footer --print-to-pdf="${SCRATCH_OUT}" "${htmlUri}"`,
  { stdio: "inherit" }
);
console.log("Generated PDF:", SCRATCH_OUT);
