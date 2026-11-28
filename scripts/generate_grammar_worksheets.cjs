const fs = require('fs');
const path = require('path');

const grammarBase = 'c:\\Users\\Manoj\\nextsemorg\\worksheet.nextsem.online\\worksheets\\grammar';

// Reusable Password Lock Overlay
function getTeacherModal(title) {
  return `
  <!-- TEACHER PASSWORD PROTECTION MODAL -->
  <div id="teacherLockOverlay" style="position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background: rgba(15, 23, 42, 0.95); backdrop-filter: blur(8px); z-index: 999999; display: flex; align-items: center; justify-content: center; font-family: 'Nunito', sans-serif;">
    <div style="background: #ffffff; width: 90%; max-width: 440px; padding: 28px; border-radius: 16px; box-shadow: 0 25px 50px -12px rgba(0,0,0,0.5); text-align: center; border: 2px solid #3b82f6;">
      <div style="font-size: 42px; margin-bottom: 12px;">🔒</div>
      <h2 style="font-size: 21px; font-weight: 900; color: #0f172a; margin: 0 0 6px 0;">Teacher's Solution Key</h2>
      <p style="font-size: 13px; color: #64748b; margin: 0 0 20px 0;">${title}<br>Enter teacher passcode to view answers and model solutions.</p>
      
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

function getGrammarCss(isTeacher = false) {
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
  .sub-title { font-size: 8.5pt; font-weight: 700; color: #334155; }
  .day-placeholder { display: inline-block; border: 1.5px dashed #0f172a; padding: 1px 8px; border-radius: 4px; background: #ffffff; font-weight: 800; color: #0f172a; font-size: 8.5pt; }
  .meta-row { display: flex; justify-content: space-between; background: #f8fafc; padding: 2px 8px; border-radius: 4px; font-size: 8.5pt; font-weight: 800; color: #1e293b; margin-bottom: 3px; border: 1.5px solid #cbd5e1; }
  .rule-tag { font-size: 8.5pt; font-weight: 900; color: #1e40af; background: #dbeafe; padding: 2px 7px; border-radius: 4px; display: inline-block; margin-bottom: 3px; border: 1px solid #93c5fd; }
  .rule-tag.hw-tag { color: #065f46; background: #d1fae5; border-color: #6ee7b7; }
  .content-box { border: 2px solid #0f172a; border-radius: 8px; padding: 4px 8px; background: #ffffff; flex: 1; display: flex; flex-direction: column; justify-content: space-around; }
  .footer-row { display: flex; justify-content: space-between; align-items: center; font-size: 8pt; font-weight: 800; color: #475569; padding-top: 2px; border-top: 1.5px solid #cbd5e1; }
  .page-indicator { font-weight: 900; color: #0f172a; background: #e2e8f0; padding: 1px 7px; border-radius: 4px; }
  .punct-rule-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; margin-bottom: 4px; }
  .punct-card { border: 1.5px solid #0f172a; border-radius: 6px; padding: 3px 6px; text-align: center; background: #f8fafc; }
  .punct-sym { font-size: 18pt; font-weight: 900; color: #2563eb; line-height: 1; }
  .punct-name { font-size: 8.5pt; font-weight: 900; color: #0f172a; }
  .punct-desc { font-size: 7pt; color: #475569; }
  .task-list { display: flex; flex-direction: column; gap: 4px; }
  .task-row { display: flex; align-items: center; justify-content: space-between; padding: 3px 6px; border-bottom: 1px dashed #cbd5e1; font-size: 9.5pt; font-weight: 800; }
  .task-row:last-child { border-bottom: none; }
  .q-badge { background: #0f172a; color: #ffffff; padding: 1px 6px; border-radius: 3px; font-size: 8pt; margin-right: 6px; }
  .punct-box { width: 34px; height: 34px; border: 2px dashed #0f172a; border-radius: 6px; background: #f8fafc; display: flex; align-items: center; justify-content: center; font-size: 16pt; font-weight: 900; color: #2563eb; }
  .homo-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; margin-bottom: 4px; }
  .homo-pair-card { border: 1.5px solid #0f172a; border-radius: 6px; padding: 4px; text-align: center; background: #f8fafc; }
  .pair-words { font-size: 11pt; font-weight: 900; color: #2563eb; }
  .pair-mean { font-size: 7.5pt; font-weight: 700; color: #475569; }
  .choice-pills { display: flex; gap: 8px; }
  .pill { border: 1.5px solid #0f172a; background: #ffffff; padding: 2px 10px; border-radius: 12px; font-weight: 900; font-size: 9pt; }
  .pill.highlight { background: #dbeafe; color: #1e40af; border-color: #2563eb; }
  .format-box { background: #f8fafc; border: 1.5px solid #0f172a; border-radius: 6px; padding: 4px 8px; font-family: monospace; font-size: 8.5pt; font-weight: 700; line-height: 1.3; }
  .word-bank { display: flex; gap: 8px; flex-wrap: wrap; background: #fefce8; border: 1px solid #eab308; padding: 3px 8px; border-radius: 4px; font-size: 8pt; font-weight: 800; color: #854d0e; margin-bottom: 3px; }
  .app-write-area { display: flex; flex-direction: column; gap: 8px; margin: 3px 0; }
  .app-line { border-bottom: 1.5px dashed #94a3b8; height: 1px; width: 100%; }
  .verb-table { width: 100%; border-collapse: collapse; font-size: 8.5pt; text-align: left; }
  .verb-table th { background: #0f172a; color: #ffffff; padding: 3px 6px; font-weight: 900; border: 1px solid #0f172a; }
  .verb-table td { padding: 3px 6px; border: 1px solid #cbd5e1; font-weight: 800; }
  .verb-table tr:nth-child(even) { background: #f8fafc; }
  .blank-write { display: inline-block; width: 85%; height: 18px; border: 1.5px dashed #0f172a; background: #ffffff; border-radius: 3px; }
  .teacher-ans-text { color: #dc2626; font-weight: 900; }
  `;
}

// -------------------------------------------------------------
// 1. PUNCTUATION: Student (Clean) vs Teacher (Answers in Red)
// -------------------------------------------------------------
function buildPunctuationHtml(isTeacher = false) {
  const ansQ1 = isTeacher ? '?' : '';
  const ansQ2 = isTeacher ? '.' : '';
  const ansQ3 = isTeacher ? '!' : '';
  const ansQ4 = isTeacher ? '.' : '';

  const rewrite1 = isTeacher ? `<span class="teacher-ans-text">Rohit lives in Delhi with his brother Amit.</span>` : `____________________________________________________________________`;
  const rewrite2 = isTeacher ? `<span class="teacher-ans-text">How many days are there in the month of March?</span>` : `____________________________________________________________________`;
  const rewrite3 = isTeacher ? `<span class="teacher-ans-text">Ouch! That sharp needle hurts my finger.</span>` : `____________________________________________________________________`;
  const rewrite4 = isTeacher ? `<span class="teacher-ans-text">We will visit Taj Mahal in Agra on Sunday.</span>` : `____________________________________________________________________`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>Grammar - Punctuation Marks (${isTeacher ? "Teacher Key • Password 24031989" : "Student Worksheet"})</title>
<link href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;700;800;900&family=Nunito:wght@700;800;900&display=swap" rel="stylesheet">
<style>${getGrammarCss(isTeacher)}</style>
</head>
<body>
${isTeacher ? getTeacherModal("Punctuation Marks Teacher Key") : ''}

<div class="sheet-a4">
  <div class="half-worksheet">
    <div>
      <div class="header-band ${isTeacher ? 'teacher-band' : 'cw-band'}">
        <span class="badge-ws ${isTeacher ? 'teacher-badge' : ''}">WS 01 (PART A)${isTeacher ? ' • TEACHER KEY' : ''}</span>
        <div class="title-cluster">
          <div class="main-title">Punctuation Marks & Capital Letters</div>
          <div class="sub-title">Full Stop ( . ) • Comma ( , ) • Question Mark ( ? ) • Exclamation Mark ( ! )</div>
        </div>
        <div class="day-placeholder">${isTeacher ? 'KEY: 24031989' : 'Date: [ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ]'}</div>
      </div>
      <div class="meta-row">
        <span><strong>Student Name:</strong> _______________________</span>
        <span><strong>Class / Sec:</strong> ______</span>
        <span><strong>Roll No:</strong> ______</span>
      </div>
      <div class="rule-tag">CLASSWORK • Read the rule cards, then fill the missing punctuation mark in each sentence:</div>
    </div>

    <div class="punct-rule-grid">
      <div class="punct-card"><div class="punct-sym">.</div><div class="punct-name">Full Stop</div><div class="punct-desc">Ends a statement</div></div>
      <div class="punct-card"><div class="punct-sym">,</div><div class="punct-name">Comma</div><div class="punct-desc">Short pause / list</div></div>
      <div class="punct-card"><div class="punct-sym">?</div><div class="punct-name">Question Mark</div><div class="punct-desc">Asking something</div></div>
      <div class="punct-card"><div class="punct-sym">!</div><div class="punct-name">Exclamation</div><div class="punct-desc">Strong feeling / joy</div></div>
    </div>

    <div class="content-box">
      <div class="task-list">
        <div class="task-row">
          <div><span class="q-badge">Q1</span> Where is your English grammar notebook <span style="color:#64748b;">(Ask question)</span></div>
          <div class="punct-box">${ansQ1}</div>
        </div>
        <div class="task-row">
          <div><span class="q-badge">Q2</span> The sun rises in the east every morning <span style="color:#64748b;">(Statement)</span></div>
          <div class="punct-box">${ansQ2}</div>
        </div>
        <div class="task-row">
          <div><span class="q-badge">Q3</span> Wow <span style="display:inline-block;border:1.5px dashed #0f172a;width:22px;height:22px;text-align:center;">${ansQ3}</span> What a beautiful peacock it is <span style="color:#64748b;">(Joy)</span></div>
          <div class="punct-box">${ansQ3}</div>
        </div>
        <div class="task-row">
          <div><span class="q-badge">Q4</span> I bought apples <span style="display:inline-block;border:1.5px dashed #0f172a;width:22px;height:22px;text-align:center;">${isTeacher ? ',' : ''}</span> bananas <span style="display:inline-block;border:1.5px dashed #0f172a;width:22px;height:22px;text-align:center;">${isTeacher ? ',' : ''}</span> and milk <span style="color:#64748b;">(List items)</span></div>
          <div class="punct-box">${ansQ4}</div>
        </div>
      </div>
    </div>

    <div class="footer-row">
      <span>Teacher Feedback: ★ ★ ★ ★ ★ &nbsp;&nbsp;|&nbsp;&nbsp; Remarks: Excellent / Good / Needs Practice</span>
      <span class="page-indicator">Grammar • Sheet 1 of 4 (Top Half • WS-A)</span>
    </div>
  </div>

  <div class="cut-divider">
    <span>✂ - - - - - - - - - - - - - - - CUT HERE FOR 2 SEPARATE WORKSHEETS (यहाँ से काटें) - - - - - - - - - - - - - - - ✂</span>
  </div>

  <div class="half-worksheet">
    <div>
      <div class="header-band ${isTeacher ? 'teacher-band' : 'hw-band'}">
        <span class="badge-ws ${isTeacher ? 'teacher-badge' : 'hw-badge'}">WS 01 (PART B)${isTeacher ? ' • TEACHER KEY' : ''}</span>
        <div class="title-cluster">
          <div class="main-title">Punctuation & Capitalization Mastery</div>
          <div class="sub-title">Rewrite Sentences with Capital Letters & Correct Punctuation</div>
        </div>
        <div class="day-placeholder">${isTeacher ? 'KEY: 24031989' : 'Date: [ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ]'}</div>
      </div>
      <div class="meta-row">
        <span><strong>Student Name:</strong> _______________________</span>
        <span><strong>Class / Sec:</strong> ______</span>
        <span><strong>Roll No:</strong> ______</span>
      </div>
      <div class="rule-tag hw-tag">HOMEWORK / PRACTICE • Rewrite correctly (Always start with a CAPITAL letter & add correct end mark):</div>
    </div>

    <div class="content-box">
      <div class="task-list">
        <div style="font-size:9pt;font-weight:800;">1. rohit lives in delhi with his brother amit <br><span style="font-size:8pt;color:#2563eb;">Rewrite ➔ </span>${rewrite1}</div>
        <div style="font-size:9pt;font-weight:800;">2. how many days are there in the month of march <br><span style="font-size:8pt;color:#2563eb;">Rewrite ➔ </span>${rewrite2}</div>
        <div style="font-size:9pt;font-weight:800;">3. ouch that sharp needle hurts my finger <br><span style="font-size:8pt;color:#2563eb;">Rewrite ➔ </span>${rewrite3}</div>
        <div style="font-size:9pt;font-weight:800;">4. we will visit taj mahal in agra on sunday <br><span style="font-size:8pt;color:#2563eb;">Rewrite ➔ </span>${rewrite4}</div>
      </div>
    </div>

    <div class="footer-row">
      <span>Parent / Tutor Sign: _____________________ &nbsp;&nbsp;|&nbsp;&nbsp; Score: [ &nbsp;&nbsp; / 10 ]</span>
      <span class="page-indicator">Grammar • Sheet 1 of 4 (Bottom Half • WS-B)</span>
    </div>
  </div>
</div>

</body>
</html>`;
}

// -------------------------------------------------------------
// 2. HOMOPHONES: Student (Clean) vs Teacher (Answers in Red)
// -------------------------------------------------------------
function buildHomophonesHtml(isTeacher = false) {
  const q1Pill = isTeacher ? `<span class="pill highlight">Sun (Ans)</span> <span class="pill">Son</span>` : `<span class="pill">Sun</span> <span class="pill">Son</span>`;
  const q2Pill = isTeacher ? `<span class="pill">See</span> <span class="pill highlight">Sea (Ans)</span>` : `<span class="pill">See</span> <span class="pill">Sea</span>`;
  const q3Pill = isTeacher ? `<span class="pill">Hear</span> <span class="pill highlight">Here (Ans)</span>` : `<span class="pill">Hear</span> <span class="pill">Here</span>`;
  const q4Pill = isTeacher ? `<span class="pill">Right</span> <span class="pill highlight">Write (Ans)</span>` : `<span class="pill">Right</span> <span class="pill">Write</span>`;

  const h1 = isTeacher ? `<span class="teacher-ans-text">tail</span> ... <span class="teacher-ans-text">tale</span>` : `____________ ... ____________`;
  const h2 = isTeacher ? `<span class="teacher-ans-text">blew</span> ... <span class="teacher-ans-text">blue</span>` : `____________ ... ____________`;
  const h3 = isTeacher ? `<span class="teacher-ans-text">hole</span> ... <span class="teacher-ans-text">whole</span>` : `____________ ... ____________`;
  const h4 = isTeacher ? `<span class="teacher-ans-text">piece</span> ... <span class="teacher-ans-text">peace</span>` : `____________ ... ____________`;
  const h5 = isTeacher ? `<span class="teacher-ans-text">won</span> ... <span class="teacher-ans-text">one</span>` : `____________ ... ____________`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>Grammar - Homophones (${isTeacher ? "Teacher Key • Password 24031989" : "Student Worksheet"})</title>
<link href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;700;800;900&family=Nunito:wght@700;800;900&display=swap" rel="stylesheet">
<style>${getGrammarCss(isTeacher)}</style>
</head>
<body>
${isTeacher ? getTeacherModal("Homophones Teacher Key") : ''}

<div class="sheet-a4">
  <div class="half-worksheet">
    <div>
      <div class="header-band ${isTeacher ? 'teacher-band' : 'cw-band'}">
        <span class="badge-ws ${isTeacher ? 'teacher-badge' : ''}">WS 02 (PART A)${isTeacher ? ' • TEACHER KEY' : ''}</span>
        <div class="title-cluster">
          <div class="main-title">Homophones (Words that Sound the Same)</div>
          <div class="sub-title">Same Sound • Different Spellings • Different Meanings (समोच्चरित शब्द)</div>
        </div>
        <div class="day-placeholder">${isTeacher ? 'KEY: 24031989' : 'Date: [ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ]'}</div>
      </div>
      <div class="meta-row">
        <span><strong>Student Name:</strong> _______________________</span>
        <span><strong>Class / Sec:</strong> ______</span>
        <span><strong>Roll No:</strong> ______</span>
      </div>
      <div class="rule-tag">CLASSWORK • Read the pairs, then choose & tick (✓) the correct homophone:</div>
    </div>

    <div class="homo-grid">
      <div class="homo-pair-card"><div class="pair-words">Sun / Son</div><div class="pair-mean">Star / Child</div></div>
      <div class="homo-pair-card"><div class="pair-words">See / Sea</div><div class="pair-mean">Look / Ocean</div></div>
      <div class="homo-pair-card"><div class="pair-words">Hear / Here</div><div class="pair-mean">Listen / Place</div></div>
      <div class="homo-pair-card"><div class="pair-words">Right / Write</div><div class="pair-mean">Correct / Pen</div></div>
    </div>

    <div class="content-box">
      <div class="task-list">
        <div class="task-row">
          <div><span class="q-badge">Q1</span> The bright ____________ is shining in the sky today.</div>
          <div class="choice-pills">${q1Pill}</div>
        </div>
        <div class="task-row">
          <div><span class="q-badge">Q2</span> Large ships and dolphins swim in the deep ____________.</div>
          <div class="choice-pills">${q2Pill}</div>
        </div>
        <div class="task-row">
          <div><span class="q-badge">Q3</span> Please sit down ____________ and open your notebook.</div>
          <div class="choice-pills">${q3Pill}</div>
        </div>
        <div class="task-row">
          <div><span class="q-badge">Q4</span> Did you ____________ with a sharp blue pencil?</div>
          <div class="choice-pills">${q4Pill}</div>
        </div>
      </div>
    </div>

    <div class="footer-row">
      <span>Teacher Feedback: ★ ★ ★ ★ ★ &nbsp;&nbsp;|&nbsp;&nbsp; Remarks: Excellent / Good / Needs Practice</span>
      <span class="page-indicator">Grammar • Sheet 2 of 4 (Top Half • WS-A)</span>
    </div>
  </div>

  <div class="cut-divider">
    <span>✂ - - - - - - - - - - - - - - - CUT HERE FOR 2 SEPARATE WORKSHEETS (यहाँ से काटें) - - - - - - - - - - - - - - - ✂</span>
  </div>

  <div class="half-worksheet">
    <div>
      <div class="header-band ${isTeacher ? 'teacher-band' : 'hw-band'}">
        <span class="badge-ws ${isTeacher ? 'teacher-badge' : 'hw-badge'}">WS 02 (PART B)${isTeacher ? ' • TEACHER KEY' : ''}</span>
        <div class="title-cluster">
          <div class="main-title">Advanced Homophones Practice</div>
          <div class="sub-title">Fill in the Blanks with the Correct Homophone Pair</div>
        </div>
        <div class="day-placeholder">${isTeacher ? 'KEY: 24031989' : 'Date: [ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ]'}</div>
      </div>
      <div class="meta-row">
        <span><strong>Student Name:</strong> _______________________</span>
        <span><strong>Class / Sec:</strong> ______</span>
        <span><strong>Roll No:</strong> ______</span>
      </div>
      <div class="rule-tag hw-tag">HOMEWORK / PRACTICE • Fill both blanks using the correct homophone pair:</div>
    </div>

    <div class="content-box">
      <div class="task-list">
        <div style="font-size:9.5pt;font-weight:800;border-bottom:1px dashed #cbd5e1;padding-bottom:3px;">
          1. <strong>[ Tale / Tail ]</strong>: The monkey has a long ${h1.split(' ... ')[0]}, and grandmother told an interesting fairy ${h1.split(' ... ')[1]}.
        </div>
        <div style="font-size:9.5pt;font-weight:800;border-bottom:1px dashed #cbd5e1;padding-bottom:3px;">
          2. <strong>[ Blue / Blew ]</strong>: The cold winter wind ${h2.split(' ... ')[0]} strongly, and the boy wore a warm ${h2.split(' ... ')[1]} jacket.
        </div>
        <div style="font-size:9.5pt;font-weight:800;border-bottom:1px dashed #cbd5e1;padding-bottom:3px;">
          3. <strong>[ Whole / Hole ]</strong>: The little mouse made a deep ${h3.split(' ... ')[0]} in the wall and ate the ${h3.split(' ... ')[1]} cheese.
        </div>
        <div style="font-size:9.5pt;font-weight:800;border-bottom:1px dashed #cbd5e1;padding-bottom:3px;">
          4. <strong>[ Peace / Piece ]</strong>: Please give me one ${h4.split(' ... ')[0]} of birthday cake so we can celebrate in ${h4.split(' ... ')[1]}.
        </div>
        <div style="font-size:9.5pt;font-weight:800;">
          5. <strong>[ One / Won ]</strong>: Our school cricket team ${h5.split(' ... ')[0]} the final match by only ${h5.split(' ... ')[1]} run!
        </div>
      </div>
    </div>

    <div class="footer-row">
      <span>Parent / Tutor Sign: _____________________ &nbsp;&nbsp;|&nbsp;&nbsp; Score: [ &nbsp;&nbsp; / 10 ]</span>
      <span class="page-indicator">Grammar • Sheet 2 of 4 (Bottom Half • WS-B)</span>
    </div>
  </div>
</div>

</body>
</html>`;
}

// -------------------------------------------------------------
// 3. APPLICATION: Student (Clean) vs Teacher (Answers in Red)
// -------------------------------------------------------------
function buildApplicationHtml(isTeacher = false) {
  const b1 = isTeacher ? `<span class="teacher-ans-text">Principal</span>` : `______________`;
  const b2 = isTeacher ? `<span class="teacher-ans-text">leave</span>` : `______________`;
  const b3 = isTeacher ? `<span class="teacher-ans-text">marriage</span>` : `______________`;
  const b4 = isTeacher ? `<span class="teacher-ans-text">attend</span>` : `______________`;
  const b5 = isTeacher ? `<span class="teacher-ans-text">grant</span>` : `______________`;
  const b6 = isTeacher ? `<span class="teacher-ans-text">obliged</span>` : `______________`;
  const b7 = isTeacher ? `<span class="teacher-ans-text">obediently</span>` : `______________`;

  const modelLetter = isTeacher ? `
    <div style="font-family:monospace;font-size:8pt;line-height:1.25;color:#1e3a8a;background:#eff6ff;padding:4px 6px;border-radius:4px;">
      <strong>MODEL APPLICATION KEY:</strong><br>
      To, The Principal, Model Public School, Delhi.<br>
      Subject: Application for leave for brother's marriage.<br>
      Respected Sir,<br>
      With due respect, I state that my elder brother's marriage is fixed for 28th Nov. Hence I cannot attend school from 27th to 29th Nov. Kindly grant me leave for 3 days.<br>
      Thanking you. Yours obediently, [Student Name], Class 7-A.
    </div>
  ` : `
    <div class="app-write-area">
      <div class="app-line"></div>
      <div class="app-line"></div>
      <div class="app-line"></div>
      <div class="app-line"></div>
      <div class="app-line"></div>
      <div class="app-line"></div>
      <div class="app-line"></div>
    </div>
  `;

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>Grammar - Application on Brother's Marriage (${isTeacher ? "Teacher Key • Password 24031989" : "Student Worksheet"})</title>
<link href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;700;800;900&family=Nunito:wght@700;800;900&display=swap" rel="stylesheet">
<style>${getGrammarCss(isTeacher)}</style>
</head>
<body>
${isTeacher ? getTeacherModal("Application Writing Teacher Key") : ''}

<div class="sheet-a4">
  <div class="half-worksheet">
    <div>
      <div class="header-band ${isTeacher ? 'teacher-band' : 'cw-band'}">
        <span class="badge-ws ${isTeacher ? 'teacher-badge' : ''}">WS 03 (PART A)${isTeacher ? ' • TEACHER KEY' : ''}</span>
        <div class="title-cluster">
          <div class="main-title">Application for Leave (Brother's Marriage)</div>
          <div class="sub-title">Formal Letter to The Principal / Headmaster (प्रधानाचार्य को अवकाश हेतु प्रार्थना-पत्र)</div>
        </div>
        <div class="day-placeholder">${isTeacher ? 'KEY: 24031989' : 'Date: [ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ]'}</div>
      </div>
      <div class="meta-row">
        <span><strong>Student Name:</strong> _______________________</span>
        <span><strong>Class / Sec:</strong> ______</span>
        <span><strong>Roll No:</strong> ______</span>
      </div>
      <div class="word-bank">
        <strong>Box Words:</strong> [ Principal • marriage • attend • leave • grant • obliged • obediently ]
      </div>
    </div>

    <div class="content-box" style="padding: 6px 10px;">
      <div class="format-box">
        To,<br>
        The <strong>[ 1. ${b1} ]</strong>,<br>
        NextSem Model School, New Delhi.<br><br>
        <strong>Subject:</strong> Application for 3 days' <strong>[ 2. ${b2} ]</strong> for brother's marriage.<br><br>
        Respected Sir / Madam,<br>
        With due respect, I beg to state that my elder brother's <strong>[ 3. ${b3} ]</strong> is going to take place on 28th November. There are many preparations at home, so I will not be able to <strong>[ 4. ${b4} ]</strong> school from 27th to 29th November.<br>
        Kindly <strong>[ 5. ${b5} ]</strong> me leave for three days only. I shall be highly <strong>[ 6. ${b6} ]</strong> to you.<br><br>
        Yours <strong>[ 7. ${b7} ]</strong>,<br>
        Name: _____________________ | Class: _______ | Roll No: _____
      </div>
    </div>

    <div class="footer-row">
      <span>Teacher Feedback: ★ ★ ★ ★ ★ &nbsp;&nbsp;|&nbsp;&nbsp; Remarks: Format / Grammar / Neatness</span>
      <span class="page-indicator">Letter Writing • Sheet 3 of 4 (Top Half • WS-A)</span>
    </div>
  </div>

  <div class="cut-divider">
    <span>✂ - - - - - - - - - - - - - - - CUT HERE FOR 2 SEPARATE WORKSHEETS (यहाँ से काटें) - - - - - - - - - - - - - - - ✂</span>
  </div>

  <div class="half-worksheet">
    <div>
      <div class="header-band ${isTeacher ? 'teacher-band' : 'hw-band'}">
        <span class="badge-ws ${isTeacher ? 'teacher-badge' : 'hw-badge'}">WS 03 (PART B)${isTeacher ? ' • TEACHER KEY' : ''}</span>
        <div class="title-cluster">
          <div class="main-title">Independent Formal Application Writing</div>
          <div class="sub-title">Write Complete 3-Days Marriage Leave Application Independently</div>
        </div>
        <div class="day-placeholder">${isTeacher ? 'KEY: 24031989' : 'Date: [ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ]'}</div>
      </div>
      <div class="meta-row">
        <span><strong>Student Name:</strong> _______________________</span>
        <span><strong>Class / Sec:</strong> ______</span>
        <span><strong>Roll No:</strong> ______</span>
      </div>
      <div class="rule-tag hw-tag">HOMEWORK / TEST • Write the complete formal application in clean handwriting:</div>
    </div>

    <div class="content-box">
      <div style="font-size:8.5pt;font-weight:800;color:#0f172a;margin-bottom:2px;">
        To, The Principal, [ Your School Name ], [ City ] • Subject: Leave for Brother's Marriage
      </div>
      ${modelLetter}
      <div style="display:flex;justify-content:space-between;font-size:8pt;font-weight:800;color:#334155;">
        <span>Dated: _______________</span>
        <span>Yours obediently, ________________________</span>
      </div>
    </div>

    <div class="footer-row">
      <span>Parent / Tutor Sign: _____________________ &nbsp;&nbsp;|&nbsp;&nbsp; Score: [ &nbsp;&nbsp; / 10 ]</span>
      <span class="page-indicator">Letter Writing • Sheet 3 of 4 (Bottom Half • WS-B)</span>
    </div>
  </div>
</div>

</body>
</html>`;
}

// -------------------------------------------------------------
// 4. VERB FORMS: Student (Clean) vs Teacher (Answers in Red)
// -------------------------------------------------------------
function buildVerbFormsHtml(isTeacher = false) {
  const v1 = isTeacher ? `<span class="teacher-ans-text">Gone</span>` : `<span class="blank-write"></span>`;
  const v2 = isTeacher ? `<span class="teacher-ans-text">Ate</span>` : `<span class="blank-write"></span>`;
  const v3 = isTeacher ? `<span class="teacher-ans-text">Written</span>` : `<span class="blank-write"></span>`;
  const v4 = isTeacher ? `<span class="teacher-ans-text">Played</span>` : `<span class="blank-write"></span>`;
  const v5 = isTeacher ? `<span class="teacher-ans-text">Saw</span>` : `<span class="blank-write"></span>`;
  const v6 = isTeacher ? `<span class="teacher-ans-text">Sung</span>` : `<span class="blank-write"></span>`;

  const s1 = isTeacher ? `<span class="teacher-ans-text">bought</span>` : `__________________`;
  const s2 = isTeacher ? `<span class="teacher-ans-text">finished</span>` : `__________________`;
  const s3 = isTeacher ? `<span class="teacher-ans-text">fly</span>` : `__________________`;
  const s4 = isTeacher ? `<span class="teacher-ans-text">broke</span>` : `__________________`;
  const s5 = isTeacher ? `<span class="teacher-ans-text">drunk</span>` : `__________________`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>Grammar - Three Forms of Verbs (${isTeacher ? "Teacher Key • Password 24031989" : "Student Worksheet"})</title>
<link href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;700;800;900&family=Nunito:wght@700;800;900&display=swap" rel="stylesheet">
<style>${getGrammarCss(isTeacher)}</style>
</head>
<body>
${isTeacher ? getTeacherModal("Verb Forms Teacher Key") : ''}

<div class="sheet-a4">
  <div class="half-worksheet">
    <div>
      <div class="header-band ${isTeacher ? 'teacher-band' : 'cw-band'}">
        <span class="badge-ws ${isTeacher ? 'teacher-badge' : ''}">WS 04 (PART A)${isTeacher ? ' • TEACHER KEY' : ''}</span>
        <div class="title-cluster">
          <div class="main-title">Forms of Verbs: V1 (Present) • V2 (Past) • V3 (Past Participle)</div>
          <div class="sub-title">Regular & Irregular Verb Conjugation (क्रिया के तीन रूप)</div>
        </div>
        <div class="day-placeholder">${isTeacher ? 'KEY: 24031989' : 'Date: [ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ]'}</div>
      </div>
      <div class="meta-row">
        <span><strong>Student Name:</strong> _______________________</span>
        <span><strong>Class / Sec:</strong> ______</span>
        <span><strong>Roll No:</strong> ______</span>
      </div>
      <div class="rule-tag">CLASSWORK • Fill in the missing forms of verbs in the table below:</div>
    </div>

    <div class="content-box" style="padding: 4px;">
      <table class="verb-table">
        <thead>
          <tr>
            <th>Base Form (V1)<br><span class="tense-hint">Present</span></th>
            <th>Past Form (V2)<br><span class="tense-hint">Simple Past</span></th>
            <th>Past Participle (V3)<br><span class="tense-hint">Perfect Tenses</span></th>
            <th>Meaning (अर्थ)</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>1. Go</td><td>Went</td><td>${v1}</td><td>जाना</td></tr>
          <tr><td>2. Eat</td><td>${v2}</td><td>Eaten</td><td>खाना</td></tr>
          <tr><td>3. Write</td><td>Wrote</td><td>${v3}</td><td>लिखना</td></tr>
          <tr><td>4. Play</td><td>Played</td><td>${v4}</td><td>खेलना</td></tr>
          <tr><td>5. See</td><td>${v5}</td><td>Seen</td><td>देखना</td></tr>
          <tr><td>6. Sing</td><td>Sang</td><td>${v6}</td><td>गाना</td></tr>
        </tbody>
      </table>
    </div>

    <div class="footer-row">
      <span>Teacher Feedback: ★ ★ ★ ★ ★ &nbsp;&nbsp;|&nbsp;&nbsp; Remarks: Excellent / Good / Needs Practice</span>
      <span class="page-indicator">Verb Forms • Sheet 4 of 4 (Top Half • WS-A)</span>
    </div>
  </div>

  <div class="cut-divider">
    <span>✂ - - - - - - - - - - - - - - - CUT HERE FOR 2 SEPARATE WORKSHEETS (यहाँ से काटें) - - - - - - - - - - - - - - - ✂</span>
  </div>

  <div class="half-worksheet">
    <div>
      <div class="header-band ${isTeacher ? 'teacher-band' : 'hw-band'}">
        <span class="badge-ws ${isTeacher ? 'teacher-badge' : 'hw-badge'}">WS 04 (PART B)${isTeacher ? ' • TEACHER KEY' : ''}</span>
        <div class="title-cluster">
          <div class="main-title">Verbs in Sentences: Fill Correct Form</div>
          <div class="sub-title">Apply V1, V2 or V3 according to the tense of the sentence</div>
        </div>
        <div class="day-placeholder">${isTeacher ? 'KEY: 24031989' : 'Date: [ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ]'}</div>
      </div>
      <div class="meta-row">
        <span><strong>Student Name:</strong> _______________________</span>
        <span><strong>Class / Sec:</strong> ______</span>
        <span><strong>Roll No:</strong> ______</span>
      </div>
      <div class="rule-tag hw-tag">HOMEWORK / PRACTICE • Fill with correct form of verb given in brackets ( ):</div>
    </div>

    <div class="content-box">
      <div style="display:flex;flex-direction:column;gap:5px;font-size:9pt;font-weight:800;">
        <div style="border-bottom:1px dashed #cbd5e1;padding-bottom:3px;">
          1. Yesterday, I ${s1} [ buy ] a new storybook from the market.
        </div>
        <div style="border-bottom:1px dashed #cbd5e1;padding-bottom:3px;">
          2. She has ${s2} [ finish ] all her homework on time.
        </div>
        <div style="border-bottom:1px dashed #cbd5e1;padding-bottom:3px;">
          3. The birds ${s3} [ fly ] high in the sky every morning.
        </div>
        <div style="border-bottom:1px dashed #cbd5e1;padding-bottom:3px;">
          4. Rohan ${s4} [ break ] his pencil during the exam.
        </div>
        <div>
          5. They have ${s5} [ drink ] fresh mango juice.
        </div>
      </div>
    </div>

    <div class="footer-row">
      <span>Parent / Tutor Sign: _____________________ &nbsp;&nbsp;|&nbsp;&nbsp; Score: [ &nbsp;&nbsp; / 10 ]</span>
      <span class="page-indicator">Verb Forms • Sheet 4 of 4 (Bottom Half • WS-B)</span>
    </div>
  </div>
</div>

</body>
</html>`;
}

// 1. Generate Student Worksheets (Clean - No answers)
fs.writeFileSync(path.join(grammarBase, 'punctuation-marks', 'punctuation_marks_2up_a4_worksheet.html'), buildPunctuationHtml(false), 'utf8');
fs.writeFileSync(path.join(grammarBase, 'homophones', 'homophones_2up_a4_worksheet.html'), buildHomophonesHtml(false), 'utf8');
fs.writeFileSync(path.join(grammarBase, 'letter-application-writing', 'application_brother_marriage_2up_a4_worksheet.html'), buildApplicationHtml(false), 'utf8');
fs.writeFileSync(path.join(grammarBase, 'verb-forms', 'verbs_three_forms_2up_a4_worksheet.html'), buildVerbFormsHtml(false), 'utf8');

// 2. Generate Teachers Worksheets (Protected with Password 24031989)
fs.writeFileSync(path.join(grammarBase, 'punctuation-marks', 'teacher_punctuation_marks_key_24031989.html'), buildPunctuationHtml(true), 'utf8');
fs.writeFileSync(path.join(grammarBase, 'homophones', 'teacher_homophones_key_24031989.html'), buildHomophonesHtml(true), 'utf8');
fs.writeFileSync(path.join(grammarBase, 'letter-application-writing', 'teacher_application_brother_marriage_key_24031989.html'), buildApplicationHtml(true), 'utf8');
fs.writeFileSync(path.join(grammarBase, 'verb-forms', 'teacher_verbs_three_forms_key_24031989.html'), buildVerbFormsHtml(true), 'utf8');

// 3. Generate Master Student & Teacher 4-Sheet Workbooks
const masterStudent = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>NextSem Grammar Master Workbook (Student Edition - No Answers)</title>
<link href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;700;800;900&family=Nunito:wght@700;800;900&display=swap" rel="stylesheet">
<style>${getGrammarCss(false)}</style>
</head>
<body>
${buildPunctuationHtml(false).substring(buildPunctuationHtml(false).indexOf('<div class="sheet-a4">'), buildPunctuationHtml(false).lastIndexOf('</div>\n\n</body>'))}
${buildHomophonesHtml(false).substring(buildHomophonesHtml(false).indexOf('<div class="sheet-a4">'), buildHomophonesHtml(false).lastIndexOf('</div>\n\n</body>'))}
${buildApplicationHtml(false).substring(buildApplicationHtml(false).indexOf('<div class="sheet-a4">'), buildApplicationHtml(false).lastIndexOf('</div>\n\n</body>'))}
${buildVerbFormsHtml(false).substring(buildVerbFormsHtml(false).indexOf('<div class="sheet-a4">'), buildVerbFormsHtml(false).lastIndexOf('</div>\n\n</body>'))}
</body>
</html>`;
fs.writeFileSync(path.join(grammarBase, 'master_grammar_4topics_student_2up_a4_workbook.html'), masterStudent, 'utf8');

const masterTeacher = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>NextSem Grammar Master Teacher Key (Passcode: 24031989)</title>
<link href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;700;800;900&family=Nunito:wght@700;800;900&display=swap" rel="stylesheet">
<style>${getGrammarCss(true)}</style>
</head>
<body>
${getTeacherModal("Master Grammar Workbook (4 Sheets)")}
${buildPunctuationHtml(true).substring(buildPunctuationHtml(true).indexOf('<div class="sheet-a4">'), buildPunctuationHtml(true).lastIndexOf('</div>\n\n</body>'))}
${buildHomophonesHtml(true).substring(buildHomophonesHtml(true).indexOf('<div class="sheet-a4">'), buildHomophonesHtml(true).lastIndexOf('</div>\n\n</body>'))}
${buildApplicationHtml(true).substring(buildApplicationHtml(true).indexOf('<div class="sheet-a4">'), buildApplicationHtml(true).lastIndexOf('</div>\n\n</body>'))}
${buildVerbFormsHtml(true).substring(buildVerbFormsHtml(true).indexOf('<div class="sheet-a4">'), buildVerbFormsHtml(true).lastIndexOf('</div>\n\n</body>'))}
</body>
</html>`;
fs.writeFileSync(path.join(grammarBase, 'master_grammar_4topics_teacher_key_24031989.html'), masterTeacher, 'utf8');

console.log('Successfully generated clean Student worksheets and Password-Protected Teacher solution keys for all Grammar topics!');
