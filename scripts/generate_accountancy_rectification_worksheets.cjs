const fs = require('fs');
const path = require('path');

const targetDir = 'c:\\Users\\Manoj\\nextsemorg\\worksheet.nextsem.online\\worksheets\\class-11\\accountancy\\rectification-of-errors';

// 10 Standard TS Grewal Class 11 Rectification of Errors Questions
// Split across 2 Sheets (5 questions on Sheet 1, 5 questions on Sheet 2) in 2-Up A4 Printable format
const questionsData = [
  // SHEET 1 (Q1 to Q5)
  {
    sheetNum: 1,
    title: "Rectification of Errors (Two-Sided & One-Sided Before Trial Balance)",
    subtitle: "T.S. Grewal Edition • Class 11 Accountancy • Unit: Accounting Process",
    cw: {
      tag: "CLASSWORK • PART A",
      instr: "Pass necessary Rectifying Journal Entries for the following errors:",
      questions: [
        {
          num: "Q1",
          text: "Credit sale of goods to Mohan for ₹ 5,000 was entered in the Purchases Book by mistake.",
          type: "Error of Commission / Subsidary Book Misposting",
          wrongEntry: "Purchases A/c Dr. 5,000 to Mohan 5,000",
          correctEntry: "Mohan Dr. 5,000 to Sales A/c 5,000",
          rectEntry: "Mohan Dr. ₹ 10,000<br>&nbsp;&nbsp;To Sales A/c ₹ 5,000<br>&nbsp;&nbsp;To Purchases A/c ₹ 5,000",
          narration: "(Being correction of credit sale wrongly recorded in Purchases Book)"
        },
        {
          num: "Q2",
          text: "Credit purchase of furniture for office use worth ₹ 8,000 from M/s Modern Furniture was entered in the Purchases Day Book.",
          type: "Error of Principle (Capital expenditure treated as Revenue)",
          wrongEntry: "Purchases A/c Dr. 8,000 to Modern Furniture 8,000",
          correctEntry: "Furniture A/c Dr. 8,000 to Modern Furniture 8,000",
          rectEntry: "Furniture A/c Dr. ₹ 8,000<br>&nbsp;&nbsp;To Purchases A/c ₹ 8,000",
          narration: "(Being purchase of furniture wrongly debited to Purchases Account now rectified)"
        },
        {
          num: "Q3",
          text: "An amount of ₹ 3,200 paid to Suresh was debited to Ramesh's Account as ₹ 2,300.",
          type: "Error of Commission in Account and Amount",
          wrongEntry: "Ramesh Dr. 2,300 to Cash 3,200",
          correctEntry: "Suresh Dr. 3,200 to Cash 3,200",
          rectEntry: "Suresh Dr. ₹ 3,200<br>&nbsp;&nbsp;To Ramesh A/c ₹ 2,300<br>&nbsp;&nbsp;To Suspense A/c ₹ 900",
          narration: "(Being payment to Suresh wrongly debited to Ramesh with incorrect amount now rectified)"
        }
      ]
    },
    hw: {
      tag: "HOMEWORK / PRACTICE • PART B",
      instr: "Pass the rectifying entries and state the nature of error:",
      questions: [
        {
          num: "Q4",
          text: "Goods returned by customer Radha amounting to ₹ 2,500 were taken into stock, but no entry was passed in the books.",
          type: "Error of Complete Omission",
          wrongEntry: "No entry made",
          correctEntry: "Return Inwards (Sales Return) A/c Dr. 2,500 to Radha 2,500",
          rectEntry: "Return Inwards (Sales Return) A/c Dr. ₹ 2,500<br>&nbsp;&nbsp;To Radha ₹ 2,500",
          narration: "(Being sales return omitted to be recorded now entered)"
        },
        {
          num: "Q5",
          text: "Wages paid for the construction of an additional office room amounting to ₹ 15,000 were debited to the Wages Account.",
          type: "Error of Principle",
          wrongEntry: "Wages A/c Dr. 15,000 to Cash 15,000",
          correctEntry: "Building A/c Dr. 15,000 to Cash 15,000",
          rectEntry: "Building A/c Dr. ₹ 15,000<br>&nbsp;&nbsp;To Wages A/c ₹ 15,000",
          narration: "(Being capital wages for building construction wrongly debited to revenue Wages Account)"
        }
      ]
    }
  },

  // SHEET 2 (Q6 to Q10)
  {
    sheetNum: 2,
    title: "Rectification of Errors (Suspense Account & Disagreement of Trial Balance)",
    subtitle: "T.S. Grewal Edition • Class 11 Accountancy • Trial Balance Suspense Adjustments",
    cw: {
      tag: "CLASSWORK • PART A",
      instr: "Pass necessary Rectifying Journal Entries using Suspense Account where required:",
      questions: [
        {
          num: "Q6",
          text: "Sales Return Book was undercast (short-totalled) by ₹ 1,000.",
          type: "One-Sided Casting Error (Rectified via Suspense Account)",
          wrongEntry: "Sales Return total understated by ₹ 1,000",
          correctEntry: "Debit side should have ₹ 1,000 more",
          rectEntry: "Sales Return (Return Inwards) A/c Dr. ₹ 1,000<br>&nbsp;&nbsp;To Suspense A/c ₹ 1,000",
          narration: "(Being correction of undercasting in Sales Return Book)"
        },
        {
          num: "Q7",
          text: "A cheque of ₹ 7,500 received from debtor Vikram was dishonoured and debited to 'Discount Allowed Account'.",
          type: "Error of Commission",
          wrongEntry: "Discount Allowed Dr. 7,500 to Bank 7,500",
          correctEntry: "Vikram Dr. 7,500 to Bank 7,500",
          rectEntry: "Vikram Dr. ₹ 7,500<br>&nbsp;&nbsp;To Discount Allowed A/c ₹ 7,500",
          narration: "(Being dishonour of debtor's cheque wrongly debited to discount now rectified)"
        },
        {
          num: "Q8",
          text: "An old machine sold on credit for ₹ 6,000 to Sharma Bros. was recorded in the Sales Book as ₹ 9,000.",
          type: "Error of Principle + Error of Commission (Wrong Book & Wrong Amount)",
          wrongEntry: "Sharma Bros. Dr. 9,000 to Sales A/c 9,000",
          correctEntry: "Sharma Bros. Dr. 6,000 to Machinery A/c 6,000",
          rectEntry: "Sales A/c Dr. ₹ 9,000<br>&nbsp;&nbsp;To Machinery A/c ₹ 6,000<br>&nbsp;&nbsp;To Sharma Bros. ₹ 3,000",
          narration: "(Being sale of old machinery wrongly entered in Sales Book with excess amount now rectified)"
        }
      ]
    },
    hw: {
      tag: "HOMEWORK / PRACTICE • PART B",
      instr: "Solve the comprehensive errors and pass rectifying entries:",
      questions: [
        {
          num: "Q9",
          text: "Rent paid ₹ 4,000 to the landlord Mr. Gupta was debited to his personal account.",
          type: "Error of Principle (Nominal Account vs Personal Account)",
          wrongEntry: "Gupta's Personal A/c Dr. 4,000 to Cash 4,000",
          correctEntry: "Rent A/c Dr. 4,000 to Cash 4,000",
          rectEntry: "Rent A/c Dr. ₹ 4,000<br>&nbsp;&nbsp;To Gupta's Personal A/c ₹ 4,000",
          narration: "(Being rent paid wrongly debited to landlord's personal account now rectified)"
        },
        {
          num: "Q10",
          text: "Purchases Book total of ₹ 14,800 was carried forward to the next page as ₹ 18,400.",
          type: "One-Sided Overcasting / Carrying Forward Error",
          wrongEntry: "Purchases debited in excess by ₹ 3,600 (18,400 - 14,800)",
          correctEntry: "Purchases debit must be reduced by ₹ 3,600",
          rectEntry: "Suspense A/c Dr. ₹ 3,600<br>&nbsp;&nbsp;To Purchases A/c ₹ 3,600",
          narration: "(Being excess debit in Purchases Book due to wrong carry forward rectified)"
        }
      ]
    }
  }
];

function getTeacherModal(title) {
  return `
  <!-- TEACHER PASSWORD PROTECTION MODAL -->
  <div id="teacherLockOverlay" style="position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background: rgba(15, 23, 42, 0.95); backdrop-filter: blur(8px); z-index: 999999; display: flex; align-items: center; justify-content: center; font-family: 'Nunito', sans-serif;">
    <div style="background: #ffffff; width: 90%; max-width: 440px; padding: 28px; border-radius: 16px; box-shadow: 0 25px 50px -12px rgba(0,0,0,0.5); text-align: center; border: 2px solid #3b82f6;">
      <div style="font-size: 42px; margin-bottom: 12px;">🔒</div>
      <h2 style="font-size: 21px; font-weight: 900; color: #0f172a; margin: 0 0 6px 0;">Teacher's Solution Key</h2>
      <p style="font-size: 13px; color: #64748b; margin: 0 0 20px 0;">${title}<br>Enter teacher passcode to view detailed Journal entries & solutions.</p>
      
      <div style="margin-bottom: 16px;">
        <input type="password" id="teacherPassInput" placeholder="Enter Teacher Passcode" style="width: 100%; padding: 12px 16px; border: 2px solid #cbd5e1; border-radius: 8px; font-size: 16px; font-weight: 800; text-align: center; letter-spacing: 2px; outline: none; box-sizing: border-box;" onkeypress="if(event.key === 'Enter') unlockTeacherKey();" autofocus>
      </div>

      <div id="lockErrorMsg" style="color: #ef4444; font-size: 13px; font-weight: 800; min-height: 20px; margin-bottom: 12px;"></div>

      <button onclick="unlockTeacherKey()" style="width: 100%; background: #2563eb; color: #ffffff; padding: 12px; border: none; border-radius: 8px; font-size: 15px; font-weight: 900; cursor: pointer; transition: all 0.2s;">
        Unlock Solution Key
      </button>

      <div style="margin-top: 16px; font-size: 11px; font-weight: 700; color: #94a3b8;">
        Protected NextSem Pedagogical Resource • Passcode: 24031989
      </div>
    </div>
  </div>

  <script>
    document.body.classList.add('locked-mode');
    function unlockTeacherKey() {
      const input = document.getElementById('teacherPassInput').value.trim();
      const err = document.getElementById('lockErrorMsg');
      if (input === '24031989' || input.toLowerCase() === 'password 24031989') {
        document.getElementById('teacherLockOverlay').style.display = 'none';
        document.body.classList.remove('locked-mode');
        sessionStorage.setItem('teacher_auth_24031989', 'true');
      } else {
        err.innerText = 'Incorrect passcode! Please check and try again.';
        document.getElementById('teacherPassInput').select();
      }
    }
    if (sessionStorage.getItem('teacher_auth_24031989') === 'true') {
      document.getElementById('teacherLockOverlay').style.display = 'none';
      document.body.classList.remove('locked-mode');
    }
  </script>
  `;
}

function getAccountancyCss(isTeacher) {
  return `
  @page { size: A4 portrait; margin: 0; }
  * { box-sizing: border-box; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
  body { margin: 0; padding: 0; background: #e2e8f0; font-family: 'Nunito', 'Baloo 2', -apple-system, sans-serif; color: #0f172a; line-height: 1.25; }
  .sheet-a4 { width: 210mm; height: 297mm; margin: 0 auto 10mm auto; background: #ffffff; box-shadow: 0 10px 30px rgba(0,0,0,0.18); position: relative; overflow: hidden; display: flex; flex-direction: column; justify-content: space-between; page-break-after: always; }
  @media print { body { background: #ffffff; } .sheet-a4 { margin: 0; box-shadow: none; } }
  .half-worksheet { width: 210mm; height: 145.5mm; padding: 5mm 9mm 4mm 9mm; display: flex; flex-direction: column; justify-content: space-between; box-sizing: border-box; background: #ffffff; }
  .cut-divider { height: 6mm; width: 210mm; display: flex; align-items: center; justify-content: center; border-top: 2px dashed #334155; border-bottom: 2px dashed #334155; background: #f1f5f9; color: #0f172a; font-size: 8.5pt; font-weight: 900; letter-spacing: 0.8px; user-select: none; }
  .header-band { display: flex; align-items: center; justify-content: space-between; padding: 3px 8px; border-radius: 6px; border: 2px solid #0f172a; margin-bottom: 3px; }
  .cw-band { background: #eff6ff; }
  .hw-band { background: #f0fdf4; }
  .teacher-band { background: #fef2f2 !important; border-color: #dc2626 !important; }
  .badge-ws { background: #1e3a8a; color: #ffffff; font-weight: 900; font-size: 10pt; padding: 2px 8px; border-radius: 4px; white-space: nowrap; }
  .hw-badge { background: #065f46; }
  .teacher-badge { background: #dc2626 !important; }
  .title-cluster { flex: 1; text-align: center; padding: 0 8px; }
  .main-title { font-family: 'Baloo 2', sans-serif; font-size: 12pt; font-weight: 900; color: #0f172a; line-height: 1.1; }
  .sub-title { font-size: 8pt; font-weight: 700; color: #334155; }
  .day-placeholder { display: inline-block; border: 1.5px dashed #0f172a; padding: 1px 8px; border-radius: 4px; background: #ffffff; font-weight: 800; color: #0f172a; font-size: 8.5pt; }
  .meta-row { display: flex; justify-content: space-between; background: #f8fafc; padding: 2px 8px; border-radius: 4px; font-size: 8pt; font-weight: 800; color: #1e293b; margin-bottom: 3px; border: 1.5px solid #cbd5e1; }
  .rule-tag { font-size: 8pt; font-weight: 900; color: #1e40af; background: #dbeafe; padding: 2px 7px; border-radius: 4px; display: inline-block; margin-bottom: 3px; border: 1px solid #93c5fd; }
  .rule-tag.hw-tag { color: #065f46; background: #d1fae5; border-color: #6ee7b7; }
  .content-box { border: 2px solid #0f172a; border-radius: 8px; padding: 4px 8px; background: #ffffff; flex: 1; display: flex; flex-direction: column; justify-content: space-around; }
  .q-item { padding: 3px 0; border-bottom: 1px dashed #cbd5e1; }
  .q-item:last-child { border-bottom: none; }
  .q-header-line { display: flex; align-items: baseline; gap: 6px; font-size: 8.5pt; font-weight: 800; color: #0f172a; }
  .q-num { background: #0f172a; color: #ffffff; padding: 1px 6px; border-radius: 3px; font-size: 7.5pt; font-weight: 900; }
  .journal-grid { margin-top: 2px; width: 100%; border-collapse: collapse; font-size: 8pt; font-family: monospace; }
  .journal-grid td { border: 1px solid #cbd5e1; padding: 2px 6px; }
  .student-box { height: 26px; border: 1.5px dashed #94a3b8; background: #f8fafc; border-radius: 4px; margin-top: 2px; display: flex; align-items: center; padding-left: 8px; font-size: 7.5pt; color: #94a3b8; }
  .teacher-solution-card { background: #fef2f2; border: 1px solid #f87171; border-radius: 4px; padding: 3px 6px; margin-top: 2px; font-size: 8pt; color: #991b1b; line-height: 1.25; }
  .footer-row { display: flex; justify-content: space-between; align-items: center; font-size: 8pt; font-weight: 800; color: #475569; padding-top: 2px; border-top: 1.5px solid #cbd5e1; }
  .page-indicator { font-weight: 900; color: #0f172a; background: #e2e8f0; padding: 1px 7px; border-radius: 4px; }
  `;
}

function buildSheetHtml(sheetData, isTeacher) {
  const s = sheetData;
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>Class 11 Accountancy - Rectification of Errors Sheet ${s.sheetNum} (${isTeacher ? 'Teacher Key • Password 24031989' : 'Student Worksheet'})</title>
<link href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;700;800;900&family=Nunito:wght@700;800;900&display=swap" rel="stylesheet">
<style>${getAccountancyCss(isTeacher)}</style>
</head>
<body>
${isTeacher ? getTeacherModal(`Class 11 Accountancy • Rectification of Errors Sheet ${s.sheetNum}`) : ''}

<div class="sheet-a4">
  <!-- TOP HALF: CLASSWORK PART A -->
  <div class="half-worksheet">
    <div>
      <div class="header-band ${isTeacher ? 'teacher-band' : 'cw-band'}">
        <span class="badge-ws ${isTeacher ? 'teacher-badge' : ''}">SHEET ${s.sheetNum} (PART A)${isTeacher ? ' • TEACHER KEY' : ''}</span>
        <div class="title-cluster">
          <div class="main-title">${s.title}</div>
          <div class="sub-title">${s.subtitle}</div>
        </div>
        <div class="day-placeholder">${isTeacher ? 'KEY: 24031989' : 'Date: [ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ]'}</div>
      </div>
      <div class="meta-row">
        <span><strong>Student Name:</strong> _______________________</span>
        <span><strong>Roll No:</strong> ______</span>
        <span><strong>Teacher Evaluator:</strong> __________________</span>
      </div>
      <div class="rule-tag">${s.cw.tag} • ${s.cw.instr}</div>
    </div>

    <div class="content-box">
      ${s.cw.questions.map(q => `
        <div class="q-item">
          <div class="q-header-line">
            <span class="q-num">${q.num}</span>
            <span>${q.text}</span>
          </div>
          ${isTeacher ? `
            <div class="teacher-solution-card">
              <strong>Rectifying Journal Entry:</strong><br>
              <div style="font-family:monospace;margin:2px 0;">${q.rectEntry}</div>
              <em>${q.narration}</em> • <span style="color:#0f172a;font-weight:700;">Type: ${q.type}</span>
            </div>
          ` : `
            <div class="student-box">Rectifying Entry: ____________________________________________________________________</div>
          `}
        </div>
      `).join('')}
    </div>

    <div class="footer-row">
      <span>Teacher Feedback: ★ ★ ★ ★ ★ &nbsp;&nbsp;|&nbsp;&nbsp; Remarks: Excellent / Satisfactory / Needs Practice</span>
      <span class="page-indicator">Class 11 Accounts • Sheet ${s.sheetNum} of 2 (Top Half • WS-A)</span>
    </div>
  </div>

  <!-- CUT DIVIDER -->
  <div class="cut-divider">
    <span>✂ - - - - - - - - - - - - - - - CUT HERE FOR 2 SEPARATE WORKSHEETS (यहाँ से काटें) - - - - - - - - - - - - - - - ✂</span>
  </div>

  <!-- BOTTOM HALF: HOMEWORK PART B -->
  <div class="half-worksheet">
    <div>
      <div class="header-band ${isTeacher ? 'teacher-band' : 'hw-band'}">
        <span class="badge-ws ${isTeacher ? 'teacher-badge' : 'hw-badge'}">SHEET ${s.sheetNum} (PART B)${isTeacher ? ' • TEACHER KEY' : ''}</span>
        <div class="title-cluster">
          <div class="main-title">${s.title}</div>
          <div class="sub-title">${s.subtitle}</div>
        </div>
        <div class="day-placeholder">${isTeacher ? 'KEY: 24031989' : 'Date: [ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ]'}</div>
      </div>
      <div class="meta-row">
        <span><strong>Student Name:</strong> _______________________</span>
        <span><strong>Roll No:</strong> ______</span>
        <span><strong>Score:</strong> [ &nbsp;&nbsp;&nbsp; / 10 ]</span>
      </div>
      <div class="rule-tag hw-tag">${s.hw.tag} • ${s.hw.instr}</div>
    </div>

    <div class="content-box">
      ${s.hw.questions.map(q => `
        <div class="q-item">
          <div class="q-header-line">
            <span class="q-num" style="background:#065f46;">${q.num}</span>
            <span>${q.text}</span>
          </div>
          ${isTeacher ? `
            <div class="teacher-solution-card">
              <strong>Rectifying Journal Entry:</strong><br>
              <div style="font-family:monospace;margin:2px 0;">${q.rectEntry}</div>
              <em>${q.narration}</em> • <span style="color:#0f172a;font-weight:700;">Type: ${q.type}</span>
            </div>
          ` : `
            <div class="student-box" style="height:32px;">Rectifying Entry: ____________________________________________________________________</div>
          `}
        </div>
      `).join('')}
    </div>

    <div class="footer-row">
      <span>Parent / Evaluator Sign: _____________________ &nbsp;&nbsp;|&nbsp;&nbsp; Date: ____________</span>
      <span class="page-indicator">Class 11 Accounts • Sheet ${s.sheetNum} of 2 (Bottom Half • WS-B)</span>
    </div>
  </div>
</div>

</body>
</html>`;
}

// 1. Generate Individual Student Worksheets (Clean - No answers)
questionsData.forEach(s => {
  const fName = `ts_grewal_class11_rectification_sheet0${s.sheetNum}_student_2up_a4.html`;
  fs.writeFileSync(path.join(targetDir, fName), buildSheetHtml(s, false), 'utf8');
  console.log(`Generated Student Sheet: ${fName}`);
});

// 2. Generate Individual Teacher Keys (Password 24031989 Protected)
questionsData.forEach(s => {
  const fName = `teacher_ts_grewal_rectification_sheet0${s.sheetNum}_key_24031989.html`;
  fs.writeFileSync(path.join(targetDir, fName), buildSheetHtml(s, true), 'utf8');
  console.log(`Generated Teacher Key: ${fName}`);
});

// 3. Generate Master 10-Question Student & Teacher Workbooks (2 Sheets = 10 Questions)
const masterStudentHtml = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>Class 11 Accountancy - Rectification of Errors 10 Questions Master (Student Edition)</title>
<link href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;700;800;900&family=Nunito:wght@700;800;900&display=swap" rel="stylesheet">
<style>${getAccountancyCss(false)}</style>
</head>
<body>
${questionsData.map(s => {
  const h = buildSheetHtml(s, false);
  return h.substring(h.indexOf('<div class="sheet-a4">'), h.lastIndexOf('</div>\n\n</body>'));
}).join('\n')}
</body>
</html>`;
fs.writeFileSync(path.join(targetDir, 'master_ts_grewal_rectification_10questions_student_2up_a4.html'), masterStudentHtml, 'utf8');

const masterTeacherHtml = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>Class 11 Accountancy - Rectification of Errors 10 Questions Master (Teacher Key • 24031989)</title>
<link href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;700;800;900&family=Nunito:wght@700;800;900&display=swap" rel="stylesheet">
<style>${getAccountancyCss(true)}</style>
</head>
<body>
${getTeacherModal("Class 11 Accountancy • 10 Questions Rectification of Errors Master Key")}
${questionsData.map(s => {
  const h = buildSheetHtml(s, true);
  return h.substring(h.indexOf('<div class="sheet-a4">'), h.lastIndexOf('</div>\n\n</body>'));
}).join('\n')}
</body>
</html>`;
fs.writeFileSync(path.join(targetDir, 'master_ts_grewal_rectification_10questions_teacher_key_24031989.html'), masterTeacherHtml, 'utf8');

console.log('Successfully generated all Student worksheets and Password-Protected Teacher solution keys for Class 11 Rectification of Errors!');
