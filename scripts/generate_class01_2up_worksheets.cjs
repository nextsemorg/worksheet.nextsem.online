const fs = require('fs');
const path = require('path');

const targetDir = 'c:\\Users\\Manoj\\nextsemorg\\worksheet.nextsem.online\\worksheets\\class-01\\mathematics';

function getTeacherModal(title) {
  return `
  <!-- TEACHER PASSWORD PROTECTION MODAL -->
  <div id="teacherLockOverlay" style="position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background: rgba(15, 23, 42, 0.95); backdrop-filter: blur(8px); z-index: 999999; display: flex; align-items: center; justify-content: center; font-family: 'Nunito', sans-serif;">
    <div style="background: #ffffff; width: 90%; max-width: 440px; padding: 28px; border-radius: 16px; box-shadow: 0 25px 50px -12px rgba(0,0,0,0.5); text-align: center; border: 2px solid #3b82f6;">
      <div style="font-size: 42px; margin-bottom: 12px;">🔒</div>
      <h2 style="font-size: 21px; font-weight: 900; color: #0f172a; margin: 0 0 6px 0;">Teacher's Solution Key</h2>
      <p style="font-size: 13px; color: #64748b; margin: 0 0 20px 0;">${title}<br>Enter teacher passcode to view answers and step-by-step solutions.</p>
      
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

const class1Worksheets = [
  {
    num: "01",
    filePrefix: "worksheet_01_two_digit_addition_no_carry",
    title: "2-Digit Addition (दो अंकों का जोड़)",
    subtitle: "Tens & Ones Place Value • Adding Ones first, then Tens",
    cw: {
      tag: "CLASSWORK • PART A",
      rule: "Golden Rule: First add the ONES (O), then add the TENS (T)!",
      problems: [
        { t1: "1", o1: "2", t2: "2", o2: "3", op: "+", ansT: "3", ansO: "5", q: "12 + 23" },
        { t1: "3", o1: "4", t2: "1", o2: "2", op: "+", ansT: "4", ansO: "6", q: "34 + 12" },
        { t1: "2", o1: "5", t2: "3", o2: "1", op: "+", ansT: "5", ansO: "6", q: "25 + 31" },
        { t1: "4", o1: "0", t2: "2", o2: "7", op: "+", ansT: "6", ansO: "7", q: "40 + 27" }
      ]
    },
    hw: {
      tag: "HOMEWORK / PRACTICE • PART B",
      rule: "Solve column addition and word story:",
      problems: [
        { t1: "5", o1: "1", t2: "2", o2: "4", op: "+", ansT: "7", ansO: "5", q: "51 + 24" },
        { t1: "1", o1: "6", t2: "4", o2: "2", op: "+", ansT: "5", ansO: "8", q: "16 + 42" },
        { t1: "6", o1: "3", t2: "1", o2: "5", op: "+", ansT: "7", ansO: "8", q: "63 + 15" },
        { t1: "3", o1: "0", t2: "5", o2: "0", op: "+", ansT: "8", ansO: "0", q: "30 + 50" }
      ],
      story: "Aman has 14 blue marbles and 21 red marbles. Total marbles = [ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ]",
      storyAns: "14 + 21 = 35 marbles"
    }
  },
  {
    num: "02",
    filePrefix: "worksheet_02_two_digit_subtraction_no_borrow",
    title: "2-Digit Subtraction (दो अंकों का घटाव)",
    subtitle: "Taking Away Tens & Ones • Subtract Ones first, then Tens",
    cw: {
      tag: "CLASSWORK • PART A",
      rule: "Golden Rule: First subtract ONES (O), then subtract TENS (T)!",
      problems: [
        { t1: "3", o1: "8", t2: "1", o2: "4", op: "-", ansT: "2", ansO: "4", q: "38 - 14" },
        { t1: "4", o1: "7", t2: "2", o2: "3", op: "-", ansT: "2", ansO: "4", q: "47 - 23" },
        { t1: "5", o1: "9", t2: "3", o2: "5", op: "-", ansT: "2", ansO: "4", q: "59 - 35" },
        { t1: "6", o1: "5", t2: "4", o2: "1", op: "-", ansT: "2", ansO: "4", q: "65 - 41" }
      ]
    },
    hw: {
      tag: "HOMEWORK / PRACTICE • PART B",
      rule: "Solve column subtractions and answer word puzzle:",
      problems: [
        { t1: "7", o1: "6", t2: "3", o2: "2", op: "-", ansT: "4", ansO: "4", q: "76 - 32" },
        { t1: "8", o1: "4", t2: "5", o2: "0", op: "-", ansT: "3", ansO: "4", q: "84 - 50" },
        { t1: "9", o1: "8", t2: "4", o2: "6", op: "-", ansT: "5", ansO: "2", q: "98 - 46" },
        { t1: "4", o1: "5", t2: "2", o2: "5", op: "-", ansT: "2", ansO: "0", q: "45 - 25" }
      ],
      story: "A tree had 48 green apples. 16 apples dropped. Left on tree = [ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ]",
      storyAns: "48 - 16 = 32 apples"
    }
  },
  {
    num: "03",
    filePrefix: "worksheet_03_tens_and_ones_place_value",
    title: "Tens & Ones Place Value (इकाई और दहाई)",
    subtitle: "10 Ones make 1 TEN bundle 📦 • Expanded Form",
    cw: {
      tag: "CLASSWORK • PART A",
      rule: "Break each number into Tens (T) and Ones (O):",
      items: [
        { num: "24", text: "2 Bundles + 4 Sticks", tens: "2 Tens", ones: "4 Ones", expanded: "20 + 4 = 24" },
        { num: "37", text: "3 Bundles + 7 Sticks", tens: "3 Tens", ones: "7 Ones", expanded: "30 + 7 = 37" },
        { num: "56", text: "5 Bundles + 6 Sticks", tens: "5 Tens", ones: "6 Ones", expanded: "50 + 6 = 56" },
        { num: "70", text: "7 Bundles + 0 Sticks", tens: "7 Tens", ones: "0 Ones", expanded: "70 + 0 = 70" }
      ]
    },
    hw: {
      tag: "HOMEWORK / PRACTICE • PART B",
      rule: "Fill in the blanks with correct numbers:",
      tasks: [
        { prompt: "In number 58: How many Tens? [ ___ ] &nbsp;&nbsp;|&nbsp;&nbsp; How many Ones? [ ___ ]", ans: "5 Tens, 8 Ones" },
        { prompt: "Write standard form: 7 Tens + 2 Ones = [ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ]", ans: "= 72" },
        { prompt: "Write expanded form: 83 = [ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ] + [ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ]", ans: "= 80 + 3" },
        { prompt: "Which digit is at Ones place in 96? Digit = [ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ]", ans: "Digit = 6" }
      ]
    }
  },
  {
    num: "04",
    filePrefix: "worksheet_04_skip_counting_and_number_patterns",
    title: "Skip Counting by 2s, 5s & 10s (कूद गिनती)",
    subtitle: "Rhythmic Number Sequences • Patterns on the Number Line",
    cw: {
      tag: "CLASSWORK • PART A",
      rule: "Hop forward and fill the missing numbers:",
      patterns: [
        { title: "Skip count by 2s (Bunny Hops 🐇):", seq: "2, 4, 6, [ &nbsp;&nbsp;&nbsp; ], 10, [ &nbsp;&nbsp;&nbsp; ], 14, 16, [ &nbsp;&nbsp;&nbsp; ], 20", fill: "Fill: 8, 12, 18" },
        { title: "Skip count by 5s (Frog Jumps 🐸):", seq: "5, 10, [ &nbsp;&nbsp;&nbsp; ], 20, [ &nbsp;&nbsp;&nbsp; ], 30, 35, [ &nbsp;&nbsp;&nbsp; ], 45, 50", fill: "Fill: 15, 25, 40" },
        { title: "Skip count by 10s (Kangaroo Leaps 🦘):", seq: "10, 20, 30, [ &nbsp;&nbsp;&nbsp; ], 50, [ &nbsp;&nbsp;&nbsp; ], 70, 80, [ &nbsp;&nbsp;&nbsp; ], 100", fill: "Fill: 40, 60, 90" }
      ]
    },
    hw: {
      tag: "HOMEWORK / PRACTICE • PART B",
      rule: "Complete the number tracks:",
      tasks: [
        { prompt: "Track 2s: 12, 14, 16, [ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ], [ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ], 22", ans: "Fill: 18, 20" },
        { prompt: "Petals 5s: 25, 30, 35, [ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ], [ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ], 50", ans: "Fill: 40, 45" },
        { prompt: "Coins 10s: 30, 40, 50, [ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ], 70, [ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ]", ans: "Fill: 60, 80" },
        { prompt: "Backward 10s: 60, 50, 40, [ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ], 20, 10", ans: "Fill: 30" }
      ]
    }
  },
  {
    num: "05",
    filePrefix: "worksheet_05_comparing_and_ordering_numbers",
    title: "Comparing Numbers: < , > , = (संख्याओं की तुलना)",
    subtitle: "The Hungry Alligator 🐊 always eats the BIGGER number!",
    cw: {
      tag: "CLASSWORK • PART A",
      rule: "Write < , > or = in the large box:",
      pairs: [
        { a: "34", b: "21", hint: "34 is greater than 21", signAns: ">" },
        { a: "45", b: "62", hint: "62 is greater than 45", signAns: "<" },
        { a: "78", b: "78", hint: "Both are equal", signAns: "=" },
        { a: "89", b: "98", hint: "9 Tens > 8 Tens", signAns: "<" }
      ]
    },
    hw: {
      tag: "HOMEWORK / PRACTICE • PART B",
      rule: "Compare with signs and arrange numbers:",
      tasks: [
        { prompt: "Put correct sign (< , > , =): &nbsp;&nbsp; 56 [ &nbsp;&nbsp;&nbsp; ] 65 &nbsp;&nbsp;|&nbsp;&nbsp; 90 [ &nbsp;&nbsp;&nbsp; ] 19 &nbsp;&nbsp;|&nbsp;&nbsp; 44 [ &nbsp;&nbsp;&nbsp; ] 44", ans: "Signs: < , > , =" },
        { prompt: "Ascending Order (छोटा से बड़ा): 35, 12, 68, 24 ➔ [ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ]", ans: "12, 24, 35, 68" },
        { prompt: "Descending Order (बड़ा से छोटा): 47, 89, 23, 71 ➔ [ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ]", ans: "89, 71, 47, 23" },
        { prompt: "Circle the greatest number: &nbsp;&nbsp; ( 67 ) &nbsp;&nbsp;&nbsp; ( 92 ) &nbsp;&nbsp;&nbsp; ( 49 ) &nbsp;&nbsp;&nbsp; ( 81 )", ans: "Greatest = ( 92 )" }
      ]
    }
  }
];

function buildColumnMathGrid(prob, isTeacher) {
  const ansContent = isTeacher
    ? `<span class="box-write" style="color:#dc2626;font-weight:900;text-align:center;line-height:28px;">${prob.ansT}</span><span class="box-write" style="color:#dc2626;font-weight:900;text-align:center;line-height:28px;">${prob.ansO}</span>`
    : `<span class="box-write"></span><span class="box-write"></span>`;

  return `
    <div class="col-math-card">
      <div class="col-header"><span class="to-t">T</span><span class="to-o">O</span></div>
      <div class="col-row"><span class="digit">${prob.t1}</span><span class="digit">${prob.o1}</span></div>
      <div class="col-row"><span class="op">${prob.op}</span><span class="digit">${prob.t2}</span><span class="digit">${prob.o2}</span></div>
      <div class="col-line"></div>
      <div class="col-ans">${ansContent}</div>
    </div>
  `;
}

function buildHtml(ws, sheetIdx, totalSheets, isTeacher = false) {
  return `<!DOCTYPE html>
<html lang="hi">
<head>
<meta charset="UTF-8">
<title>Class 1 Math - Worksheet ${ws.num}: ${ws.title} (${isTeacher ? 'Teacher Key • Password 24031989' : 'Student Worksheet'})</title>
<link href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;700;800;900&family=Nunito:wght@700;800;900&display=swap" rel="stylesheet">
<style>
  @page { size: A4 portrait; margin: 0; }
  * { box-sizing: border-box; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
  body { margin: 0; padding: 0; background: #e2e8f0; font-family: 'Nunito', 'Baloo 2', -apple-system, sans-serif; color: #0f172a; }
  .sheet-a4 { width: 210mm; height: 297mm; margin: 0 auto; background: #ffffff; box-shadow: 0 10px 30px rgba(0,0,0,0.18); position: relative; overflow: hidden; display: flex; flex-direction: column; justify-content: space-between; page-break-after: always; }
  .half-worksheet { width: 210mm; height: 145.5mm; padding: 6mm 10mm 4mm 10mm; display: flex; flex-direction: column; justify-content: space-between; box-sizing: border-box; background: #ffffff; }
  .cut-divider { height: 6mm; width: 210mm; display: flex; align-items: center; justify-content: center; border-top: 2px dashed #334155; border-bottom: 2px dashed #334155; background: #f1f5f9; color: #0f172a; font-size: 9pt; font-weight: 900; letter-spacing: 1px; user-select: none; }
  .header-band { display: flex; align-items: center; justify-content: space-between; padding: 4px 10px; border-radius: 6px; border: 2px solid #0f172a; margin-bottom: 4px; }
  .cw-band { background: #eff6ff; }
  .hw-band { background: #f0fdf4; }
  .teacher-band { background: #fef2f2 !important; border-color: #dc2626 !important; }
  .badge-ws { background: #1e3a8a; color: #ffffff; font-weight: 900; font-size: 11pt; padding: 3px 10px; border-radius: 5px; white-space: nowrap; }
  .hw-badge { background: #065f46; }
  .teacher-badge { background: #dc2626 !important; }
  .title-cluster { flex: 1; text-align: center; padding: 0 8px; }
  .main-title { font-family: 'Baloo 2', sans-serif; font-size: 13pt; font-weight: 900; color: #0f172a; line-height: 1.1; }
  .sub-title { font-size: 9pt; font-weight: 700; color: #334155; }
  .day-placeholder { display: inline-block; border: 2px dashed #0f172a; padding: 2px 10px; border-radius: 4px; background: #ffffff; font-weight: 900; color: #0f172a; font-size: 10pt; }
  .meta-row { display: flex; justify-content: space-between; background: #f8fafc; padding: 3px 10px; border-radius: 4px; font-size: 9pt; font-weight: 800; color: #1e293b; margin-bottom: 4px; border: 1.5px solid #cbd5e1; }
  .rule-tag { font-size: 9pt; font-weight: 900; color: #1e40af; background: #dbeafe; padding: 3px 8px; border-radius: 4px; display: inline-block; margin-bottom: 4px; border: 1px solid #93c5fd; }
  .rule-tag.hw-tag { color: #065f46; background: #d1fae5; border-color: #6ee7b7; }
  .compare-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin: 4px 0; }
  .compare-card { border: 2.5px solid #0f172a; border-radius: 10px; padding: 10px 14px; background: #f8fafc; display: flex; flex-direction: column; align-items: center; justify-content: center; box-shadow: 0 2px 4px rgba(0,0,0,0.05); }
  .compare-expr { display: flex; align-items: center; justify-content: center; gap: 18px; font-size: 24pt; font-weight: 900; color: #0f172a; font-family: monospace; }
  .compare-box { width: 48px; height: 48px; border: 3px dashed #0f172a; border-radius: 8px; background: #ffffff; display: flex; align-items: center; justify-content: center; font-size: 24pt; font-weight: 900; color: #2563eb; }
  .compare-hint { margin-top: 4px; font-size: 9.5pt; font-weight: 800; color: #475569; }
  .grid-4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; margin-bottom: 4px; }
  .col-math-card { border: 2px solid #0f172a; border-radius: 8px; padding: 6px 10px; background: #f8fafc; text-align: right; font-family: monospace; }
  .col-header { display: flex; justify-content: flex-end; gap: 20px; font-weight: 900; font-size: 11pt; color: #2563eb; border-bottom: 2px dashed #94a3b8; padding-bottom: 2px; margin-bottom: 4px; }
  .col-row { display: flex; justify-content: flex-end; align-items: center; gap: 20px; font-size: 16pt; font-weight: 900; color: #0f172a; line-height: 1.2; }
  .col-row .op { font-size: 16pt; font-weight: 900; color: #dc2626; margin-right: auto; }
  .col-line { border-top: 2.5px solid #0f172a; margin: 4px 0 6px 0; }
  .col-ans { display: flex; justify-content: flex-end; gap: 16px; }
  .box-write { width: 26px; height: 28px; border: 2px dashed #0f172a; background: #ffffff; display: inline-block; border-radius: 4px; }
  .list-box { border: 2px solid #0f172a; border-radius: 8px; padding: 6px 10px; background: #ffffff; display: flex; flex-direction: column; justify-content: space-around; flex: 1; }
  .list-row { display: flex; align-items: center; justify-content: space-between; padding: 4px 6px; border-bottom: 1.5px dashed #cbd5e1; font-size: 10.5pt; font-weight: 800; }
  .list-row:last-child { border-bottom: none; }
  .badge-mini { background: #0f172a; color: #ffffff; padding: 2px 7px; border-radius: 4px; font-size: 9pt; font-weight: 900; margin-right: 8px; }
  .ans-badge { border: 1.5px solid #0f172a; background: #f1f5f9; padding: 3px 10px; border-radius: 6px; font-weight: 900; font-size: 10pt; color: #1e3a8a; }
  .teacher-ans { color: #dc2626 !important; font-weight: 900; }
  .story-box { background: #fefce8; border: 1.5px solid #ca8a04; padding: 4px 8px; border-radius: 6px; font-size: 9pt; font-weight: 800; color: #854d0e; margin-top: 3px; }
  .footer-row { display: flex; justify-content: space-between; align-items: center; font-size: 8.5pt; font-weight: 800; color: #475569; padding-top: 3px; border-top: 1.5px solid #cbd5e1; }
  .page-indicator { font-weight: 900; color: #0f172a; background: #e2e8f0; padding: 2px 8px; border-radius: 4px; }
</style>
</head>
<body>
${isTeacher ? getTeacherModal(`Class 1 Math - Worksheet ${ws.num} Key`) : ''}

<div class="sheet-a4">
  <div class="half-worksheet">
    <div>
      <div class="header-band ${isTeacher ? 'teacher-band' : 'cw-band'}">
        <span class="badge-ws ${isTeacher ? 'teacher-badge' : ''}">WORKSHEET ${ws.num} (PART A)${isTeacher ? ' • TEACHER KEY' : ''}</span>
        <div class="title-cluster">
          <div class="main-title">Class 1 Mathematics • ${ws.title}</div>
          <div class="sub-title">${ws.subtitle}</div>
        </div>
        <div class="day-placeholder">${isTeacher ? 'KEY: 24031989' : 'Day: [ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ]'}</div>
      </div>
      <div class="meta-row">
        <span><strong>Student Name:</strong> _______________________</span>
        <span><strong>Roll No:</strong> ______</span>
        <span><strong>Date:</strong> ____________</span>
      </div>
      <div class="rule-tag">${ws.cw.tag} • ${ws.cw.rule}</div>
    </div>

    ${ws.cw.problems ? `
      <div class="grid-4">
        ${ws.cw.problems.map(p => buildColumnMathGrid(p, isTeacher)).join('')}
      </div>
    ` : ''}

    ${ws.cw.items ? `
      <div class="list-box">
        ${ws.cw.items.map(it => `
          <div class="list-row">
            <div><span class="badge-mini">${it.num}</span> <strong>${it.text}</strong></div>
            <div class="ans-badge">${it.tens} + ${it.ones} = <strong>${isTeacher ? `<span class="teacher-ans">${it.expanded}</span>` : '[ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ]'}</strong></div>
          </div>
        `).join('')}
      </div>
    ` : ''}

    ${ws.cw.patterns ? `
      <div class="list-box">
        ${ws.cw.patterns.map(p => `
          <div class="list-row">
            <div><strong>${p.title}</strong><br><span style="font-family:monospace;font-size:11pt;font-weight:900;">${p.seq}</span></div>
            <div class="ans-badge">${isTeacher ? `<span class="teacher-ans">${p.fill}</span>` : 'Fill in the blanks'}</div>
          </div>
        `).join('')}
      </div>
    ` : ''}

    ${ws.cw.pairs ? `
      <div class="compare-grid">
        ${ws.cw.pairs.map(pr => `
          <div class="compare-card">
            <div class="compare-expr">
              <span>${pr.a}</span>
              <div class="compare-box">${isTeacher ? `<span class="teacher-ans">${pr.signAns}</span>` : ''}</div>
              <span>${pr.b}</span>
            </div>
            <div class="compare-hint">${isTeacher ? `Key: ${pr.a} ${pr.signAns} ${pr.b}` : pr.hint}</div>
          </div>
        `).join('')}
      </div>
    ` : ''}

    <div class="footer-row">
      <span>Teacher Feedback: ★ ★ ★ ★ ★ &nbsp;&nbsp;|&nbsp;&nbsp; Remarks: Excellent / Good / Needs Practice</span>
      <span class="page-indicator">Worksheet ${ws.num} • Page ${sheetIdx} of ${totalSheets} (Top Half • WS-A)</span>
    </div>
  </div>

  <div class="cut-divider">
    <span>✂ - - - - - - - - - - - - - - - CUT HERE FOR 2 SEPARATE WORKSHEETS (यहाँ से काटें) - - - - - - - - - - - - - - - ✂</span>
  </div>

  <div class="half-worksheet">
    <div>
      <div class="header-band ${isTeacher ? 'teacher-band' : 'hw-band'}">
        <span class="badge-ws ${isTeacher ? 'teacher-badge' : 'hw-badge'}">WORKSHEET ${ws.num} (PART B)${isTeacher ? ' • TEACHER KEY' : ''}</span>
        <div class="title-cluster">
          <div class="main-title">Class 1 Mathematics • ${ws.title}</div>
          <div class="sub-title">${ws.subtitle}</div>
        </div>
        <div class="day-placeholder">${isTeacher ? 'KEY: 24031989' : 'Day: [ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ]'}</div>
      </div>
      <div class="meta-row">
        <span><strong>Student Name:</strong> _______________________</span>
        <span><strong>Roll No:</strong> ______</span>
        <span><strong>Date:</strong> ____________</span>
      </div>
      <div class="rule-tag hw-tag">${ws.hw.tag} • ${ws.hw.rule}</div>
    </div>

    ${ws.hw.problems ? `
      <div class="grid-4">
        ${ws.hw.problems.map(p => buildColumnMathGrid(p, isTeacher)).join('')}
      </div>
      ${ws.hw.story ? `<div class="story-box">📖 <strong>Story Problem:</strong> ${ws.hw.story} ${isTeacher ? `<strong class="teacher-ans">(Ans: ${ws.hw.storyAns})</strong>` : ''}</div>` : ''}
    ` : ''}

    ${ws.hw.tasks ? `
      <div class="list-box">
        ${ws.hw.tasks.map((t, idx) => `
          <div class="list-row">
            <div><span class="badge-mini" style="background:#065f46;">Q${idx + 1}</span> ${t.prompt}</div>
            <div class="ans-badge">${isTeacher ? `<span class="teacher-ans">${t.ans}</span>` : 'Answer: [ &nbsp;&nbsp;&nbsp;&nbsp; ]'}</div>
          </div>
        `).join('')}
      </div>
    ` : ''}

    <div class="footer-row">
      <span>Parent / Tutor Sign: _____________________ &nbsp;&nbsp;|&nbsp;&nbsp; Score: [ &nbsp;&nbsp; / 10 ]</span>
      <span class="page-indicator">Worksheet ${ws.num} • Page ${sheetIdx} of ${totalSheets} (Bottom Half • WS-B)</span>
    </div>
  </div>
</div>

</body>
</html>`;
}

// 1. Generate clean Student Worksheets
class1Worksheets.forEach((ws, idx) => {
  const sheetIdx = idx + 1;
  const totalSheets = class1Worksheets.length;
  fs.writeFileSync(path.join(targetDir, `${ws.filePrefix}_2up_a4.html`), buildHtml(ws, sheetIdx, totalSheets, false), 'utf8');
  // Generate Teacher Key (Protected with passcode 24031989)
  fs.writeFileSync(path.join(targetDir, `teacher_${ws.filePrefix}_key_24031989.html`), buildHtml(ws, sheetIdx, totalSheets, true), 'utf8');
});

// Master Student Workbook
let masterStudentHtml = `<!DOCTYPE html>
<html lang="hi">
<head>
<meta charset="UTF-8">
<title>Class 1 Math - Master Workbook (Student Edition - No Answers)</title>
<link href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;700;800;900&family=Nunito:wght@700;800;900&display=swap" rel="stylesheet">
</head>
<body>
${class1Worksheets.map((ws, idx) => {
  const h = buildHtml(ws, idx + 1, class1Worksheets.length, false);
  return h.substring(h.indexOf('<div class="sheet-a4">'), h.lastIndexOf('</div>\n\n</body>'));
}).join('\n')}
</body>
</html>`;
fs.writeFileSync(path.join(targetDir, 'master_class01_mathematics_5sheets_student_2up_a4.html'), masterStudentHtml, 'utf8');

// Master Teacher Key
let masterTeacherHtml = `<!DOCTYPE html>
<html lang="hi">
<head>
<meta charset="UTF-8">
<title>Class 1 Math - Master Teacher Key (Passcode: 24031989)</title>
<link href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;700;800;900&family=Nunito:wght@700;800;900&display=swap" rel="stylesheet">
</head>
<body>
${getTeacherModal("Class 1 Mathematics Master Solution Key (5 Sheets)")}
${class1Worksheets.map((ws, idx) => {
  const h = buildHtml(ws, idx + 1, class1Worksheets.length, true);
  return h.substring(h.indexOf('<div class="sheet-a4">'), h.lastIndexOf('</div>\n\n</body>'));
}).join('\n')}
</body>
</html>`;
fs.writeFileSync(path.join(targetDir, 'master_class01_mathematics_5sheets_teacher_key_24031989.html'), masterTeacherHtml, 'utf8');

console.log('Successfully generated clean Student worksheets and Password-Protected Teacher Keys for Class 1 Mathematics!');
