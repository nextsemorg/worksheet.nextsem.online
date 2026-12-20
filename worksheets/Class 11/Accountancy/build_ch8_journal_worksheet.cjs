/**
 * Class 11 Accountancy — TS Grewal Chapter 8: Journal
 * Complete Practical Problems (Q1 to End)
 * Duplex-Ready A4 Student Workbook + Teacher Key (1 Question = 1 Full A4 Page)
 */

const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");

const OUT_DIR = __dirname;
const DATA_DIR =
  "C:/Users/Manoj/.gemini/antigravity/brain/3ae888fe-e94b-4467-b784-ad5deda772d5/scratch/ts_grewal_ch8_data";
const SCRATCH_DIR =
  "C:/Users/Manoj/.gemini/antigravity/brain/3ae888fe-e94b-4467-b784-ad5deda772d5/scratch";

const STUDENT_PDF = path.join(SCRATCH_DIR, "class11_acc_ch08_journal_student_workbook.pdf");
const TEACHER_PDF = path.join(SCRATCH_DIR, "class11_acc_ch08_journal_teacher_key.pdf");
const STUDENT_HTML = path.join(OUT_DIR, "ch8_journal_student.html");
const TEACHER_HTML = path.join(OUT_DIR, "ch8_journal_teacher.html");

const BATCH_FILES = ["batch1_q1_11.json", "batch2_q12_22.json", "batch3_q23_end.json"];
let allQuestions = [];
for (const bf of BATCH_FILES) {
  const fp = path.join(DATA_DIR, bf);
  if (!fs.existsSync(fp)) throw new Error("Missing batch: " + fp);
  allQuestions = allQuestions.concat(JSON.parse(fs.readFileSync(fp, "utf8")));
}
allQuestions.sort((a, b) => Number(a.qNo) - Number(b.qNo));

function parseEntryLine(line) {
  const parts = String(line).split("|").map((s) => s.trim());
  return { label: parts[0] || "", amount: parts[1] || "" };
}

function buildHtml(isTeacher) {
  const totalPages = allQuestions.length + 2;

  const indexRows = allQuestions
    .map(
      (q, i) => `
      <tr>
        <td>Q${q.qNo}</td>
        <td><strong>${q.topic || "Journal Entries"}</strong></td>
        <td>${(q.transactions || []).length} txns</td>
        <td>Page ${i + 3}</td>
      </tr>`
    )
    .join("");

  const qPages = allQuestions
    .map((q, idx) => {
      const pageNo = idx + 3;
      const txns = q.transactions || [];
      const entries = q.entries || [];
      const isDense = txns.length > 10 || entries.length > 10;
      const isUltra = txns.length > 15 || entries.length > 14;
      const dClass = isUltra ? "dense-2" : isDense ? "dense-1" : "";

      const txnRows = txns
        .map(
          (t) => `
        <tr>
          <td class="td-date">${t.date || ""}</td>
          <td class="td-text">${t.text || ""}</td>
          <td class="td-amt">${t.amount || ""}</td>
        </tr>`
        )
        .join("");

      let journalBodyHtml = "";
      if (isTeacher) {
        const entryRows = entries
          .map((e) => {
            const drList = (e.dr || []).map(parseEntryLine);
            const crList = (e.cr || []).map(parseEntryLine);
            const drLines = drList
              .map(
                (d, di) => `
              <tr>
                <td class="j-date">${di === 0 ? e.date || "" : ""}</td>
                <td class="j-part">${d.label}</td>
                <td class="j-lf"></td>
                <td class="j-amt">${d.amount}</td>
                <td class="j-amt"></td>
              </tr>`
              )
              .join("");
            const crLines = crList
              .map(
                (c) => `
              <tr>
                <td class="j-date"></td>
                <td class="j-part cr-indent">${c.label}</td>
                <td class="j-lf"></td>
                <td class="j-amt"></td>
                <td class="j-amt">${c.amount}</td>
              </tr>`
              )
              .join("");
            const narrRow = e.narration
              ? `<tr class="narr-row"><td class="j-date"></td><td class="j-part narr">${e.narration}</td><td class="j-lf"></td><td class="j-amt"></td><td class="j-amt"></td></tr>`
              : "";
            return drLines + crLines + narrRow;
          })
          .join("");

        journalBodyHtml = `
        <table class="j-table">
          <thead>
            <tr>
              <th style="width:14%">Date</th>
              <th style="width:52%">Particulars</th>
              <th style="width:6%">L.F.</th>
              <th style="width:14%">Dr. (₹)</th>
              <th style="width:14%">Cr. (₹)</th>
            </tr>
          </thead>
          <tbody>${entryRows}</tbody>
        </table>
        ${q.workingNote ? `<div class="wn-box"><strong>Working Note:</strong> ${q.workingNote}</div>` : ""}`;
      } else {
        const blankCount = Math.min(20, Math.max(12, txns.length + 4));
        const blankRows = Array.from({ length: blankCount })
          .map(
            () => `
          <tr class="blank-row">
            <td class="j-date"></td>
            <td class="j-part"></td>
            <td class="j-lf"></td>
            <td class="j-amt"></td>
            <td class="j-amt"></td>
          </tr>`
          )
          .join("");
        journalBodyHtml = `
        <table class="j-table blank-table">
          <thead>
            <tr>
              <th style="width:14%">Date</th>
              <th style="width:52%">Particulars</th>
              <th style="width:6%">L.F.</th>
              <th style="width:14%">Dr. (₹)</th>
              <th style="width:14%">Cr. (₹)</th>
            </tr>
          </thead>
          <tbody>${blankRows}</tbody>
        </table>`;
      }

      return `
      <section class="a4-page ${dClass}">
        <header class="q-head">
          <div class="q-head-left">
            <span class="pill-ch">TS GREWAL · CH-8 JOURNAL</span>
            <span class="pill-q">Question ${q.qNo}</span>
            <span class="pill-topic">${q.topic || "Journal"}</span>
          </div>
          <div class="q-head-right">${isTeacher ? "TEACHER SOLUTION KEY" : "STUDENT WORKBOOK"}</div>
        </header>

        <div class="q-box">
          <div class="q-prompt">${q.qNo}. ${q.prompt || "Pass Journal entries for the following transactions:"}</div>
          <table class="txn-table">
            <thead>
              <tr><th style="width:18%">Date / Ref</th><th>Transactions</th><th style="width:15%;text-align:right">Amount (₹)</th></tr>
            </thead>
            <tbody>${txnRows}</tbody>
          </table>
        </div>

        <div class="sol-wrap">
          <div class="sol-label">JOURNAL</div>
          ${journalBodyHtml}
        </div>

        <footer class="foot">
          <span>NextSem Academy · accountancy.nextsem.online</span>
          <span>Duplex Print Ready · Page ${pageNo} of ${totalPages}</span>
        </footer>
      </section>`;
    })
    .join("\n");

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<title>Class 11 Accountancy Ch-8 Journal (TS Grewal)</title>
<style>
  @page { size: A4 portrait; margin: 0; }
  * { box-sizing: border-box; }
  html, body {
    margin: 0; padding: 0; font-family: "Segoe UI", Arial, sans-serif;
    color: #0f172a; background: #fff; -webkit-print-color-adjust: exact; print-color-adjust: exact;
  }
  .a4-page {
    width: 210mm; height: 297mm; padding: 9mm 12mm 8mm;
    page-break-after: always; overflow: hidden; display: flex; flex-direction: column;
  }
  .a4-page:last-child { page-break-after: auto; }
  .cover-head { display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid #0f172a; padding-bottom: 4mm; margin-bottom: 5mm; }
  .brand { font-size: 15pt; font-weight: 900; }
  .sub { font-size: 8.5pt; color: #475569; }
  .badge { background: #0f172a; color: #fff; font-size: 8pt; font-weight: 800; padding: 1.5mm 3.5mm; border-radius: 1.5mm; }
  .hero { border: 1.5px solid #0f172a; border-radius: 3mm; padding: 5mm; background: #f8fafc; margin-bottom: 4mm; }
  .hero h1 { margin: 0 0 1.5mm; font-size: 19pt; font-weight: 900; }
  .hero p { margin: 0; font-size: 9.5pt; color: #334155; }
  .idx-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 3mm; font-size: 8pt; }
  .idx-table { width: 100%; border-collapse: collapse; font-size: 8pt; }
  .idx-table th { background: #0f172a; color: #fff; padding: 1.5mm 2.2mm; text-align: left; }
  .idx-table td { padding: 1.2mm 2.2mm; border-bottom: 1px solid #e2e8f0; }

  .rule-card { border: 1px solid #cbd5e1; border-radius: 2mm; padding: 3mm 4mm; background: #f8fafc; margin-bottom: 3mm; font-size: 9pt; line-height: 1.4; }
  .rule-card h3 { margin: 0 0 1.5mm; font-size: 10pt; color: #0369a1; border-bottom: 1px solid #e2e8f0; padding-bottom: 1mm; }

  .q-head { display: flex; justify-content: space-between; align-items: center; border-bottom: 1.5px solid #0f172a; padding-bottom: 1.5mm; margin-bottom: 2.2mm; }
  .q-head-left { display: flex; align-items: center; gap: 2mm; }
  .pill-ch { background: #0f172a; color: #fff; font-size: 7.5pt; font-weight: 800; padding: 0.7mm 2mm; border-radius: 1.2mm; }
  .pill-q { background: #0369a1; color: #fff; font-size: 8pt; font-weight: 800; padding: 0.7mm 2.2mm; border-radius: 1.2mm; }
  .pill-topic { background: #fef3c7; color: #92400e; border: 1px solid #fcd34d; font-size: 7.5pt; font-weight: 700; padding: 0.5mm 2mm; border-radius: 1.2mm; }
  .q-head-right { font-size: 7.5pt; font-weight: 800; color: #059669; }

  .q-box { border: 1px solid #94a3b8; border-left: 3.5px solid #0f172a; border-radius: 1.8mm; padding: 2mm 3mm; background: #f8fafc; margin-bottom: 2.2mm; }
  .q-prompt { font-size: 8.8pt; font-weight: 800; margin-bottom: 1.2mm; }
  .txn-table { width: 100%; border-collapse: collapse; font-size: 7.8pt; line-height: 1.22; }
  .txn-table th { background: #e2e8f0; text-align: left; padding: 0.8mm 1.5mm; border: 1px solid #cbd5e1; font-weight: 700; }
  .txn-table td { padding: 0.7mm 1.5mm; border: 1px solid #e2e8f0; }
  .td-amt { text-align: right; font-variant-numeric: tabular-nums; font-weight: 600; }

  .sol-wrap { flex: 1; display: flex; flex-direction: column; overflow: hidden; }
  .sol-label { text-align: center; font-size: 9pt; font-weight: 900; letter-spacing: 1px; margin-bottom: 1mm; color: #0f172a; }
  .j-table { width: 100%; border-collapse: collapse; font-size: 8pt; line-height: 1.22; }
  .j-table th { background: #0f172a; color: #fff; padding: 1mm 1.5mm; border: 1px solid #0f172a; text-align: left; }
  .j-table td { border: 1px solid #cbd5e1; padding: 0.7mm 1.5mm; vertical-align: top; }
  .j-part.cr-indent { padding-left: 6mm; }
  .j-part.narr { font-style: italic; color: #475569; font-size: 7.4pt; border-bottom: 1.5px solid #94a3b8; }
  .j-amt { text-align: right; font-variant-numeric: tabular-nums; font-weight: 600; }
  .blank-table { flex: 1; }
  .blank-row td { height: 7.2mm; }
  .wn-box { margin-top: 1.5mm; padding: 1.5mm 2.5mm; background: #ecfdf5; border: 1px solid #86efac; border-radius: 1.2mm; font-size: 7.6pt; line-height: 1.28; }

  .dense-1 .txn-table { font-size: 7.2pt; line-height: 1.15; }
  .dense-1 .txn-table td { padding: 0.45mm 1.2mm; }
  .dense-1 .j-table { font-size: 7.3pt; line-height: 1.14; }
  .dense-1 .j-table td { padding: 0.45mm 1.2mm; }
  .dense-2 .txn-table { font-size: 6.6pt; line-height: 1.1; }
  .dense-2 .txn-table td { padding: 0.35mm 1mm; }
  .dense-2 .j-table { font-size: 6.6pt; line-height: 1.1; }
  .dense-2 .j-table td { padding: 0.35mm 1mm; }

  .foot { margin-top: auto; padding-top: 1.5mm; border-top: 1px solid #cbd5e1; display: flex; justify-content: space-between; font-size: 7.2pt; font-weight: 600; color: #64748b; }
</style>
</head>
<body>
  <!-- PAGE 1: COVER -->
  <section class="a4-page">
    <div class="cover-head">
      <div>
        <div class="brand">NextSem Academy · Class 11 Accountancy</div>
        <div class="sub">T.S. Grewal Double Entry Book Keeping · Chapter 8: Journal</div>
      </div>
      <div class="badge">${isTeacher ? "TEACHER SOLUTION KEY" : "STUDENT WORKBOOK"} · DUPLEX A4</div>
    </div>
    <div class="hero">
      <h1>Chapter 8: Journal — Complete Practical Problems (${allQuestions.length} Questions)</h1>
      <p>1 Question = 1 Full A4 Page · Exact T.S. Grewal Illustration Method (Simple, Compound, Bad Debts, Banking, Goods, Fixed Assets, Adjustments &amp; Opening Entries).</p>
    </div>
    <table class="idx-table">
      <thead><tr><th>Q.No</th><th>Topic</th><th>Transactions</th><th>Page</th></tr></thead>
      <tbody>${indexRows}</tbody>
    </table>
    <footer class="foot">
      <span>NextSem Academy · accountancy.nextsem.online</span>
      <span>Duplex Print Ready (Flip on Long Edge) · Page 1 of ${totalPages}</span>
    </footer>
  </section>

  <!-- PAGE 2: GOLDEN RULES & JOURNAL FORMAT -->
  <section class="a4-page">
    <header class="q-head">
      <div class="q-head-left"><span class="pill-ch">QUICK REFERENCE</span><span class="pill-q">Rules of Debit &amp; Credit</span></div>
      <div class="q-head-right">Back of Cover · Duplex Alignment Page</div>
    </header>
    <div class="rule-card">
      <h3>1. Traditional Approach (Golden Rules of Accounting)</h3>
      <ul>
        <li><strong>Personal Account:</strong> Debit the receiver, Credit the giver.</li>
        <li><strong>Real Account (Assets):</strong> Debit what comes in, Credit what goes out.</li>
        <li><strong>Nominal Account (Expenses/Losses &amp; Incomes/Gains):</strong> Debit all expenses and losses, Credit all incomes and gains.</li>
      </ul>
    </div>
    <div class="rule-card">
      <h3>2. Modern Approach (Accounting Equation Rules)</h3>
      <ul>
        <li><strong>Assets &amp; Expenses:</strong> Increase → <strong>Debit</strong> | Decrease → <strong>Credit</strong></li>
        <li><strong>Liabilities, Capital &amp; Revenue:</strong> Increase → <strong>Credit</strong> | Decrease → <strong>Debit</strong></li>
      </ul>
    </div>
    <div class="rule-card">
      <h3>3. T.S. Grewal Key Journal Rules (Exact Illustration Method)</h3>
      <ul>
        <li><strong>Trade Discount:</strong> Deducted directly from list price; <strong>never recorded</strong> in the Journal.</li>
        <li><strong>Cash Discount:</strong> Recorded in <em>Discount Allowed A/c (Dr.)</em> or <em>Discount Received A/c (Cr.)</em> alongside Cash/Bank.</li>
        <li><strong>Goods Distributed/Withdrawn/Lost:</strong> Credit <em>Purchases A/c</em> (not Sales A/c) at cost price.</li>
        <li><strong>Purchase of Fixed Asset:</strong> Freight, cartage &amp; installation wages are debited to the <em>Asset A/c</em> (capitalised).</li>
      </ul>
    </div>
    <footer class="foot">
      <span>NextSem Academy · accountancy.nextsem.online</span>
      <span>Duplex Print Ready · Page 2 of ${totalPages}</span>
    </footer>
  </section>

  ${qPages}
</body>
</html>`;
}

const edgePath = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
const edgeAlt = "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe";
const browser = fs.existsSync(edgePath) ? edgePath : edgeAlt;

fs.writeFileSync(STUDENT_HTML, buildHtml(false), "utf8");
execSync(`"${browser}" --headless --disable-gpu --no-pdf-header-footer --print-to-pdf="${STUDENT_PDF}" "file:///${STUDENT_HTML.replace(/\\/g, "/")}"`, { stdio: "inherit" });

fs.writeFileSync(TEACHER_HTML, buildHtml(true), "utf8");
execSync(`"${browser}" --headless --disable-gpu --no-pdf-header-footer --print-to-pdf="${TEACHER_PDF}" "file:///${TEACHER_HTML.replace(/\\/g, "/")}"`, { stdio: "inherit" });

console.log("GENERATED:", STUDENT_PDF, TEACHER_PDF);
