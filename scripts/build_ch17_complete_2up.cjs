const fs = require('fs');
const path = require('path');
const cp = require('child_process');

const OUT_DIR = path.resolve(
  __dirname,
  '../worksheets/class-11/accountancy/rectification-of-errors'
);
fs.mkdirSync(OUT_DIR, { recursive: true });

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

const BASE_CSS = `
  @page { size: A4 portrait; margin: 0; }
  * { box-sizing: border-box; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
  body { margin: 0; padding: 0; background: #e2e8f0; font-family: 'Segoe UI', system-ui, -apple-system, sans-serif; color: #0f172a; line-height: 1.25; }
  .sheet-a4 { width: 210mm; height: 297mm; margin: 0 auto 8mm auto; background: #ffffff; position: relative; overflow: hidden; display: flex; flex-direction: column; justify-content: space-between; page-break-after: always; }
  @media print { body { background: #ffffff; } .sheet-a4 { margin: 0; } }
  .half-ws { width: 210mm; height: 145.5mm; padding: 4.5mm 8.5mm 3.5mm 8.5mm; display: flex; flex-direction: column; justify-content: space-between; background: #ffffff; }
  .cut-line { height: 6mm; width: 210mm; display: flex; align-items: center; justify-content: center; border-top: 1.5px dashed #475569; border-bottom: 1.5px dashed #475569; background: #f1f5f9; font-size: 8pt; font-weight: 800; color: #334155; letter-spacing: 0.6px; }
  .hdr { display: flex; align-items: center; justify-content: space-between; padding: 3px 8px; border-radius: 6px; border: 2px solid #0f172a; margin-bottom: 3px; background: #eff6ff; }
  .hdr.teacher { background: #fef2f2; border-color: #b91c1c; }
  .badge { background: #1e3a8a; color: #fff; font-weight: 900; font-size: 8.5pt; padding: 2px 7px; border-radius: 4px; white-space: nowrap; }
  .badge.teacher { background: #b91c1c; }
  .title-box { flex: 1; text-align: center; padding: 0 6px; }
  .title-main { font-size: 11pt; font-weight: 900; color: #0f172a; }
  .title-sub { font-size: 7.5pt; font-weight: 700; color: #334155; }
  .lvl { font-size: 7.5pt; font-weight: 900; padding: 2px 6px; border-radius: 4px; border: 1.5px solid #0f172a; background: #fff; white-space: nowrap; }
  .meta { display: flex; justify-content: space-between; font-size: 7.5pt; font-weight: 700; background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 4px; padding: 2px 8px; margin-bottom: 3px; }
  .box { border: 1.5px solid #0f172a; border-radius: 7px; padding: 5px 8px; flex: 1; display: flex; flex-direction: column; justify-content: space-evenly; font-size: 8pt; }
  .q { border-bottom: 1px dashed #cbd5e1; padding: 2px 0; }
  .q:last-child { border-bottom: none; }
  .ans { color: #b91c1c; font-weight: 800; font-size: 7.8pt; }
  .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }
  table.tbl { width: 100%; border-collapse: collapse; font-size: 7.5pt; }
  table.tbl th, table.tbl td { border: 1px solid #94a3b8; padding: 2.5px 5px; text-align: left; }
  table.tbl th { background: #f1f5f9; font-weight: 800; }
  .write-box { border: 1px dashed #64748b; border-radius: 4px; height: 18px; margin-top: 2px; background: #f8fafc; }
  .ftr { display: flex; justify-content: space-between; font-size: 7.2pt; font-weight: 700; color: #475569; border-top: 1px solid #cbd5e1; padding-top: 2px; margin-top: 2px; }
`;

function halfHeader(sheetTag, title, sub, level, isTeacher) {
  return `
  <div>
    <div class="hdr ${isTeacher ? 'teacher' : ''}">
      <span class="badge ${isTeacher ? 'teacher' : ''}">${isTeacher ? 'TEACHER KEY • ' : ''}${sheetTag}</span>
      <div class="title-box">
        <div class="title-main">${title}</div>
        <div class="title-sub">${sub}</div>
      </div>
      <span class="lvl">${level}</span>
    </div>
    <div class="meta">
      <span><strong>Name:</strong> ______________________</span>
      <span><strong>Class XI • Accountancy</strong></span>
      <span><strong>Date:</strong> ___/___/2026</span>
    </div>
  </div>`;
}

function halfFooter(pageLabel) {
  return `<div class="ftr"><span>NextSem Worksheets • worksheet.nextsem.online</span><span>${pageLabel}</span></div>`;
}

function buildHtml(isTeacher) {
  const tfItems = [
    ['A matched Trial Balance is conclusive proof of accuracy of books.', 'False'],
    ['Complete omission of a transaction affects the Trial Balance.', 'False'],
    ['Partial omission of posting affects the Trial Balance.', 'True'],
    ['Error of Principle does not affect the agreement of Trial Balance.', 'True'],
    ['Repair of an old machine on purchase is debited to Repairs A/c.', 'False (Machinery A/c)'],
    ['Compensating errors nullify the effect of each other.', 'True'],
    ['Undercasting of Purchases Book is a one-sided error.', 'True'],
    ['Suspense Account is used to rectify two-sided errors.', 'False'],
    ['Sale of old furniture is credited to Office Furniture A/c.', 'True'],
    ['When all one-sided errors are rectified, Suspense A/c balance becomes Nil.', 'True'],
  ];

  const fibItems = [
    ['An error committed by violating accounting principles is an Error of ________.', 'Principle'],
    ['If Purchases Book is overcast by ₹ 1,000, Purchases A/c is ________ by ₹ 1,000.', 'Credited'],
    ['Difference in Trial Balance is temporarily placed in ________ Account.', 'Suspense'],
    ['Bad debts recovered from a debtor is credited to ________ Account.', 'Bad Debts Recovered'],
    ['Wages paid for installation of machinery should be debited to ________ A/c.', 'Machinery'],
    ['________ Omission does not affect the matching of Trial Balance.', 'Complete'],
    ['If Sales Book is undercast by ₹ 5,000, Sales A/c is ________ by ₹ 5,000.', 'Credited'],
    ['Goods taken by proprietor for personal use are debited to ________ A/c.', 'Drawings'],
    ['A debit item wrongly credited in an account is rectified by debiting ________ the amount.', 'Double'],
    ['Error in ________ (totalling) of Subsidiary Books affects only one account.', 'Casting'],
  ];

  const mcqItems = [
    ['₹ 10,000 wages for installing a machine debited to Wages A/c. Rectify: (a) Dr. Machinery Cr. Bank (b) Dr. Machinery Cr. Wages (c) Dr. Wages Cr. Bank (d) None', '(b) Dr. Machinery Cr. Wages'],
    ['Repairs ₹ 5,000 on purchase of old furniture is debited to: (a) Repairs A/c (b) Furniture A/c (c) Cash A/c (d) None', '(b) Furniture A/c'],
    ['Errors of omission permit: (a) correct Balance Sheet (b) correct TB total (c) Trial Balance to match (d) None', '(c) Trial Balance to match'],
    ['Trial Balance is prepared to identify: (a) Error of Principle (b) Complete Omission (c) Compensating Error (d) None of these', '(d) None of these'],
    ['₹ 5,000 received from Sahil (earlier written off as Bad Debt) is credited to: (a) Bad Debts Recovered A/c (b) Sahil A/c (c) Cash A/c (d) None', '(a) Bad Debts Recovered A/c'],
    ['Office furniture ₹ 1,200 debited to General Expenses A/c is: (a) Clerical error (b) Error of Principle (c) Omission (d) None', '(b) Error of Principle'],
    ['Sale of office furniture is credited to: (a) Sales A/c (b) Office Furniture A/c (c) Cash A/c (d) None', '(b) Office Furniture A/c'],
    ['Suspense Account will have: (a) Debit balance (b) Credit balance (c) Debit or Credit balance (d) None', '(c) Debit or Credit balance'],
    ['Errors not shown by Trial Balance: (a) Principle (b) Compensating (c) Complete Omission (d) All of these', '(d) All of these'],
    ['Debit side of TB is higher by ₹ 1,000. Reason may be: (a) Received ₹ 500 from A, debited in his A/c (b) Received ₹ 1,000 from Kumar, credited (c) Salary ₹ 10,000 in Building A/c (d) ₹ 1,000 omitted', '(a) Received ₹ 500 from A, debited'],
  ];

  const matchPairs = [
    ['1. Error of Principle', 'A. Omitted from Subsidiary Book', '1 → C'],
    ['2. Complete Omission', 'B. Wrong casting of Sales Book', '2 → A'],
    ['3. One-Sided Error', 'C. Capital treated as Revenue', '3 → B'],
    ['4. Compensating Error', 'D. Opposite errors cancel out', '4 → D'],
    ['5. Suspense Account', 'E. Temporary TB difference account', '5 → E'],
    ['6. Installation Wages', 'F. Debited to Machinery A/c', '6 → F'],
    ['7. Drawings of Goods', 'G. Credited to Purchases A/c', '7 → G'],
    ['8. Bad Debts Recovered', 'H. Credited to Bad Debts Recovered A/c', '8 → H'],
    ['9. Dishonoured Cheque', 'I. Debited to Customer A/c', '9 → I'],
    ['10. Sale of Old Asset', 'J. Credited to Asset A/c', '10 → J'],
  ];

  const beforeTbQs = [
    ['Q1. Purchases Book undercast by ₹ 5,000.', 'Purchases A/c (Dr. side): "To Undercasting of Purchases Book... ₹ 5,000"'],
    ['Q2. Credit sale of ₹ 1,510 to Hari posted as ₹ 1,150.', 'Hari A/c (Dr. side): "To Difference in amount posted... ₹ 360"'],
    ['Q3. ₹ 5,000 received from Ravi recorded on debit of Ravi A/c.', 'Ravi A/c (Cr. side): "By Posting on wrong side... ₹ 10,000"'],
    ['Q4. Machinery purchased on credit from Mohan ₹ 50,000 entered in Purchases Book.', 'Machinery A/c Dr. 50,000 / To Purchases A/c 50,000'],
    ['Q5. Furniture sold on credit to Ajit ₹ 10,000 passed through Sales Book.', 'Sales A/c Dr. 10,000 / To Furniture A/c 10,000'],
    ['Q6. Credit sale ₹ 2,700 to Gurman recorded in Sales Book as ₹ 7,200.', 'Sales A/c Dr. 4,500 / To Gurman 4,500'],
    ['Q7. Credit sale ₹ 1,700 to Sohan recorded in Purchases Book.', 'Sohan Dr. 3,400 / To Purchases A/c 1,700 / To Sales A/c 1,700'],
    ['Q8. ₹ 10,000 electricity bill of proprietor residence debited to Electricity Exp.', 'Drawings A/c Dr. 10,000 / To Electricity Expenses A/c 10,000'],
    ['Q9. ₹ 8,000 salary paid to Varun debited to his personal account.', 'Salary A/c Dr. 8,000 / To Varun 8,000'],
    ['Q10. Goods costing ₹ 2,000 (Sale price ₹ 2,400) taken by proprietor not recorded.', 'Drawings A/c Dr. 2,000 / To Purchases A/c 2,000'],
  ];

  const drawWriteQs = [
    ['DW1. Cash sale of ₹ 5,000 omitted from Cash Book.', 'Cash A/c Dr. 5,000 | To Sales A/c 5,000'],
    ['DW2. Purchase of goods ₹ 1,500 from Anil passed through Sales Book.', 'Purchases A/c Dr. 1,500; Sales A/c Dr. 1,500 | To Anil 3,000'],
    ['DW3. Cheque ₹ 5,000 from Manmohan dishonoured, debited to Sales Return A/c.', 'Manmohan Dr. 5,000 | To Sales Return A/c 5,000'],
    ['DW4. ₹ 1,000 received from Kamal Kishore credited to Krishna Kishore.', 'Krishna Kishore Dr. 1,000 | To Kamal Kishore 1,000'],
    ['DW5. Return of goods ₹ 2,000 to Sohan passed through Sales Return Book.', 'Sohan Dr. 4,000 | To Sales Return A/c 2,000; To Purchases Return A/c 2,000'],
  ];

  const afterTbQs = [
    ['S1. Sales Book totalled ₹ 8,000 short.', 'Suspense A/c Dr. 8,000 / To Sales A/c 8,000'],
    ['S2. Purchases Book overcast by ₹ 800.', 'Suspense A/c Dr. 800 / To Purchases A/c 800'],
    ['S3. Returns Inward Book cast ₹ 240 short.', 'Returns Inward A/c Dr. 240 / To Suspense A/c 240'],
    ['S4. Discount received ₹ 400 posted to debit of Discount Allowed A/c.', 'Suspense A/c Dr. 800 / To Discount Allowed 400 / To Discount Received 400'],
    ['S5. Goods ₹ 1,000 sold to Mohan posted to Mohan A/c as ₹ 10,000.', 'Suspense A/c Dr. 9,000 / To Mohan 9,000'],
    ['S6. ₹ 10,800 received from Mohan posted to debit of his account.', 'Suspense A/c Dr. 21,600 / To Mohan 21,600'],
    ['S7. Purchase return ₹ 2,000 posted to debit of Purchase A/c.', 'Suspense A/c Dr. 4,000 / To Purchases A/c 2,000 / To Purchases Return 2,000'],
    ['S8. Repairs to Motor Car ₹ 11,480 debited to Motor Car A/c as ₹ 1,480.', 'Repairs Dr. 11,480 / To Motor Car 1,480 / To Suspense A/c 10,000'],
    ['S9. Debit balance ₹ 2,500 in Pawan A/c written on credit side.', 'Pawan Dr. 5,000 / To Suspense A/c 5,000'],
    ['S10. Debit balance ₹ 5,000 on Mr. John A/c omitted from Trial Balance.', 'Sundry Debtors (John) A/c Dr. 5,000 / To Suspense A/c 5,000'],
  ];

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<title>Class 11 Accountancy Ch 17 Rectification of Errors - 2up A4 (${isTeacher ? 'Teacher Key' : 'Student'})</title>
<style>${BASE_CSS}</style>
</head>
<body>
<!-- A4 SHEET 1: EASY (TRUE/FALSE + FILL IN THE BLANKS) -->
<div class="sheet-a4">
  <div class="half-ws">
    ${halfHeader('WS-01', 'Rectification of Errors — True / False (10 Qs)', 'TS Grewal Ch. 17 • Class 11 Accountancy', 'Level: Easy', isTeacher)}
    <div class="box">
      <div class="grid-2">
        ${tfItems.map(([q, a], i) => `<div class="q"><strong>${i + 1}.</strong> ${q} ${isTeacher ? `<div class="ans">Ans: ${a}</div>` : '<strong>[ T / F ]</strong>'}</div>`).join('')}
      </div>
    </div>
    ${halfFooter('A4 Sheet 1 • Top Half (WS-01)')}
  </div>
  <div class="cut-line">✂️ CUT ALONG DOTTED LINE • 2-UP A4 WORKSHEET ✂️</div>
  <div class="half-ws">
    ${halfHeader('WS-02', 'Rectification of Errors — Fill in the Blanks (10 Qs)', 'TS Grewal Ch. 17 • Class 11 Accountancy', 'Level: Easy', isTeacher)}
    <div class="box">
      <div class="grid-2">
        ${fibItems.map(([q, a], i) => `<div class="q"><strong>${i + 1}.</strong> ${q} ${isTeacher ? `<div class="ans">Ans: ${a}</div>` : ''}</div>`).join('')}
      </div>
    </div>
    ${halfFooter('A4 Sheet 1 • Bottom Half (WS-02)')}
  </div>
</div>

<!-- A4 SHEET 2: MODERATE (TICK THE CORRECT / MCQs + MATCH THE FOLLOWING) -->
<div class="sheet-a4">
  <div class="half-ws">
    ${halfHeader('WS-03', 'Tick the Correct Option / MCQs (TS Grewal P. 17.36)', 'TS Grewal Ch. 17 • 10 Board-Pattern Questions', 'Level: Moderate', isTeacher)}
    <div class="box">
      <div class="grid-2">
        ${mcqItems.map(([q, a], i) => `<div class="q"><strong>${i + 1}.</strong> ${q} ${isTeacher ? `<div class="ans">Ans: ${a}</div>` : ''}</div>`).join('')}
      </div>
    </div>
    ${halfFooter('A4 Sheet 2 • Top Half (WS-03)')}
  </div>
  <div class="cut-line">✂️ CUT ALONG DOTTED LINE • 2-UP A4 WORKSHEET ✂️</div>
  <div class="half-ws">
    ${halfHeader('WS-04', 'Match the Following (10 Pairs)', 'TS Grewal Ch. 17 • Concepts & Accounting Treatment', 'Level: Moderate', isTeacher)}
    <div class="box">
      <table class="tbl">
        <thead><tr><th>Column A (Error / Item)</th><th>Column B (Treatment / Nature)</th><th>${isTeacher ? 'Answer Key' : 'Match'}</th></tr></thead>
        <tbody>
          ${matchPairs.map(([a, b, ans]) => `<tr><td>${a}</td><td>${b}</td><td>${isTeacher ? `<span class="ans">${ans}</span>` : '_______'}</td></tr>`).join('')}
        </tbody>
      </table>
    </div>
    ${halfFooter('A4 Sheet 2 • Bottom Half (WS-04)')}
  </div>
</div>

<!-- A4 SHEET 3: DIFFICULT (BEFORE TRIAL BALANCE + DRAW & WRITE JOURNAL) -->
<div class="sheet-a4">
  <div class="half-ws">
    ${halfHeader('WS-05', 'Rectification Before Trial Balance (10 Qs)', 'One-Sided Explanatory Notes & Two-Sided Entries', 'Level: Difficult', isTeacher)}
    <div class="box">
      <div class="grid-2">
        ${beforeTbQs.map(([q, a]) => `<div class="q"><div>${q}</div>${isTeacher ? `<div class="ans">${a}</div>` : '<div class="write-box"></div>'}</div>`).join('')}
      </div>
    </div>
    ${halfFooter('A4 Sheet 3 • Top Half (WS-05)')}
  </div>
  <div class="cut-line">✂️ CUT ALONG DOTTED LINE • 2-UP A4 WORKSHEET ✂️</div>
  <div class="half-ws">
    ${halfHeader('WS-06', 'Draw & Write: Rectifying Journal Proper (5 Qs)', 'Draw Dr./Cr. columns and pass exact Journal Entries', 'Level: Difficult', isTeacher)}
    <div class="box">
      ${drawWriteQs.map(([q, a]) => `<div class="q"><strong>${q}</strong>${isTeacher ? `<div class="ans">${a}</div>` : '<div class="write-box" style="height:24px;"></div>'}</div>`).join('')}
    </div>
    ${halfFooter('A4 Sheet 3 • Bottom Half (WS-06)')}
  </div>
</div>

<!-- A4 SHEET 4: MOST DIFFICULT (AFTER TRIAL BALANCE & LONG SUSPENSE A/C) -->
<div class="sheet-a4">
  <div class="half-ws">
    ${halfHeader('WS-07', 'Short Answers: After Trial Balance (Suspense A/c — 10 Qs)', 'Pass Rectifying Entries using Suspense Account', 'Level: Most Difficult', isTeacher)}
    <div class="box">
      <div class="grid-2">
        ${afterTbQs.map(([q, a]) => `<div class="q"><div>${q}</div>${isTeacher ? `<div class="ans">${a}</div>` : '<div class="write-box"></div>'}</div>`).join('')}
      </div>
    </div>
    ${halfFooter('A4 Sheet 4 • Top Half (WS-07)')}
  </div>
  <div class="cut-line">✂️ CUT ALONG DOTTED LINE • 2-UP A4 WORKSHEET ✂️</div>
  <div class="half-ws">
    ${halfHeader('WS-08', 'Long Answer: Complete Suspense Account Ledger (Ill. 18)', 'Prepare Suspense A/c & ascertain Trial Balance Difference', 'Level: Most Difficult', isTeacher)}
    <div class="box">
      <div style="font-size:7.8pt; margin-bottom:4px;">
        <strong>Problem (TS Grewal Ill. 18):</strong> Using entries S6, S7, S4, S8, and S9 from WS-07 above (plus Sale ₹ 23,500 entered as ₹ 25,300), prepare the <strong>Suspense Account</strong> and find the original Trial Balance difference.
      </div>
      <table class="tbl">
        <thead><tr><th>Dr. Particulars</th><th>₹</th><th>Cr. Particulars</th><th>₹</th></tr></thead>
        <tbody>
          ${isTeacher ? `
          <tr><td>To Mohan</td><td>21,600</td><td>By Difference in Trial Balance (Bal. Fig.)</td><td class="ans">11,400</td></tr>
          <tr><td>To Purchases A/c</td><td>2,000</td><td>By Repairs to Motor Car A/c</td><td>10,000</td></tr>
          <tr><td>To Purchases Return A/c</td><td>2,000</td><td>By Pawan</td><td>5,000</td></tr>
          <tr><td>To Discount Allowed / Received</td><td>800</td><td></td><td></td></tr>
          <tr><th>Total</th><th>26,400</th><th>Total</th><th>26,400</th></tr>
          ` : `
          <tr><td style="height:22px;"></td><td></td><td></td><td></td></tr>
          <tr><td style="height:22px;"></td><td></td><td></td><td></td></tr>
          <tr><td style="height:22px;"></td><td></td><td></td><td></td></tr>
          <tr><td style="height:22px;"></td><td></td><td></td><td></td></tr>
          <tr><th>Total</th><th></th><th>Total</th><th></th></tr>
          `}
        </tbody>
      </table>
    </div>
    ${halfFooter('A4 Sheet 4 • Bottom Half (WS-08)')}
  </div>
</div>
</body>
</html>`;
}

const studentHtmlPath = path.join(OUT_DIR, 'ts_grewal_ch17_complete_master_student_2up_a4.html');
const teacherHtmlPath = path.join(OUT_DIR, 'ts_grewal_ch17_complete_master_teacher_key_24031989.html');
const studentPdfPath = path.join(OUT_DIR, 'ts_grewal_ch17_complete_master_student_2up_a4.pdf');
const teacherPdfPath = path.join(OUT_DIR, 'ts_grewal_ch17_complete_master_teacher_key.pdf');

fs.writeFileSync(studentHtmlPath, buildHtml(false), 'utf8');
fs.writeFileSync(teacherHtmlPath, buildHtml(true), 'utf8');

cp.execFileSync(CHROME, [
  '--headless=new',
  '--disable-gpu',
  '--no-pdf-header-footer',
  '--print-to-pdf=' + studentPdfPath,
  'file:///' + studentHtmlPath.replace(/\\/g, '/'),
]);

cp.execFileSync(CHROME, [
  '--headless=new',
  '--disable-gpu',
  '--no-pdf-header-footer',
  '--print-to-pdf=' + teacherPdfPath,
  'file:///' + teacherHtmlPath.replace(/\\/g, '/'),
]);

console.log('STUDENT_PDF_BYTES=' + fs.statSync(studentPdfPath).size);
console.log('TEACHER_PDF_BYTES=' + fs.statSync(teacherPdfPath).size);
