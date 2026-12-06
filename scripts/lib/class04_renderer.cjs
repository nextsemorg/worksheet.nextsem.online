const fs = require('fs');
const path = require('path');
const cp = require('child_process');

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

const BASE_CSS = `
  @page { size: A4 portrait; margin: 0; }
  * { box-sizing: border-box; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
  body { margin: 0; padding: 0; background: #e2e8f0; font-family: 'Segoe UI', 'Noto Sans', system-ui, sans-serif; color: #0f172a; line-height: 1.25; }
  .sheet-a4 { width: 210mm; height: 297mm; margin: 0 auto 8mm auto; background: #fff; display: flex; flex-direction: column; justify-content: space-between; page-break-after: always; overflow: hidden; }
  @media print { body { background: #fff; } .sheet-a4 { margin: 0; } }
  .half-ws { width: 210mm; height: 145.5mm; padding: 4.5mm 8.5mm 3.5mm 8.5mm; display: flex; flex-direction: column; justify-content: space-between; background: #fff; overflow: hidden; }
  .cut-line { height: 6mm; width: 210mm; display: flex; align-items: center; justify-content: center; border-top: 1.5px dashed #475569; border-bottom: 1.5px dashed #475569; background: #f1f5f9; font-size: 7.8pt; font-weight: 800; color: #334155; letter-spacing: 0.4px; }
  .hdr { display: flex; align-items: center; justify-content: space-between; padding: 3.5px 8px; border-radius: 6px; border: 2px solid #0f172a; margin-bottom: 3px; background: #eff6ff; }
  .hdr.teacher { background: #fef2f2; border-color: #b91c1c; }
  .badge { background: #1e3a8a; color: #fff; font-weight: 900; font-size: 8.2pt; padding: 2px 7px; border-radius: 4px; white-space: nowrap; }
  .badge.teacher { background: #b91c1c; }
  .title-box { flex: 1; text-align: center; padding: 0 6px; }
  .title-main { font-size: 10.5pt; font-weight: 900; color: #0f172a; }
  .title-sub { font-size: 7.5pt; font-weight: 700; color: #334155; }
  .lvl { font-size: 7.4pt; font-weight: 900; padding: 2px 6px; border-radius: 4px; border: 1.5px solid #0f172a; background: #fff; white-space: nowrap; }
  .meta { display: flex; justify-content: space-between; font-size: 7.5pt; font-weight: 700; background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 4px; padding: 2.5px 8px; margin-bottom: 3px; }
  .box { border: 1.5px solid #0f172a; border-radius: 7px; padding: 5px 8px; flex: 1; display: flex; flex-direction: column; justify-content: space-evenly; font-size: 8.1pt; overflow: hidden; }
  .q { border-bottom: 1px dashed #cbd5e1; padding: 2.5px 0; }
  .q:last-child { border-bottom: none; }
  .ans { color: #b91c1c; font-weight: 800; font-size: 7.8pt; margin-top: 1px; }
  .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 6px 10px; }
  table.tbl { width: 100%; border-collapse: collapse; font-size: 7.9pt; }
  table.tbl th, table.tbl td { border: 1px solid #94a3b8; padding: 2.5px 6px; text-align: left; }
  table.tbl th { background: #f1f5f9; font-weight: 800; }
  .write-line { border-bottom: 1px dashed #64748b; height: 15px; margin-top: 2px; }
  .draw-box { border: 1.5px dashed #475569; border-radius: 6px; height: 42px; margin-top: 3px; background: #f8fafc; display: flex; align-items: center; justify-content: center; font-size: 7.4pt; color: #64748b; font-weight: 700; }
  .ftr { display: flex; justify-content: space-between; font-size: 7pt; font-weight: 700; color: #475569; border-top: 1px solid #cbd5e1; padding-top: 2px; margin-top: 2px; }
`;

function halfHeader(tag, title, sub, level, metaMid, isTeacher) {
  return `<div>
    <div class="hdr ${isTeacher ? 'teacher' : ''}">
      <span class="badge ${isTeacher ? 'teacher' : ''}">${isTeacher ? 'KEY • ' : ''}${tag}</span>
      <div class="title-box"><div class="title-main">${title}</div><div class="title-sub">${sub}</div></div>
      <span class="lvl">${level}</span>
    </div>
    <div class="meta"><span><strong>Name:</strong> _____________________</span><span><strong>${metaMid}</strong></span><span><strong>Date:</strong> ___/___/2026</span></div>
  </div>`;
}

function renderChapterHtml(ch, subjectLabel, isTeacher) {
  const metaMid = `Class IV • ${subjectLabel} • Ch ${ch.num}`;
  const sub = `${ch.title} • NCERT Class 4 (${subjectLabel})`;

  return `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"/><title>Class 4 ${subjectLabel} Ch ${ch.num} - ${ch.title} (${isTeacher ? 'Teacher Key' : 'Student Worksheet'})</title><style>${BASE_CSS}</style></head><body>

<div class="sheet-a4">
  <div class="half-ws">
    ${halfHeader('WS-01', `${ch.title} — True / False (10 Qs)`, sub, 'Level: Easy', metaMid, isTeacher)}
    <div class="box"><div class="grid-2">${ch.tf.map(([q, a], i) => `<div class="q"><strong>${i + 1}.</strong> ${q} ${isTeacher ? `<div class="ans">Ans: ${a}</div>` : '<strong>[ T / F ]</strong>'}</div>`).join('')}</div></div>
    <div class="ftr"><span>Worksheet by NextSem • worksheet.nextsem@gmail.com</span><span>A4 Sheet 1 • Part A (True / False)</span></div>
  </div>
  <div class="cut-line">✂️ CUT HERE • 2-UP A4 WORKSHEET • CLASS IV ✂️</div>
  <div class="half-ws">
    ${halfHeader('WS-02', `${ch.title} — Fill in the Blanks (10 Qs)`, sub, 'Level: Easy', metaMid, isTeacher)}
    <div class="box"><div class="grid-2">${ch.fib.map(([q, a], i) => `<div class="q"><strong>${i + 1}.</strong> ${q} ${isTeacher ? `<div class="ans">Ans: ${a}</div>` : ''}</div>`).join('')}</div></div>
    <div class="ftr"><span>Worksheet by NextSem • worksheet.nextsem@gmail.com</span><span>A4 Sheet 1 • Part B (Fill in the Blanks)</span></div>
  </div>
</div>

<div class="sheet-a4">
  <div class="half-ws">
    ${halfHeader('WS-03', `${ch.title} — Tick the Correct / MCQs (10 Qs)`, sub, 'Level: Moderate', metaMid, isTeacher)}
    <div class="box"><div class="grid-2">${ch.mcq.map(([q, a], i) => `<div class="q"><strong>${i + 1}.</strong> ${q} ${isTeacher ? `<div class="ans">Ans: ${a}</div>` : ''}</div>`).join('')}</div></div>
    <div class="ftr"><span>Worksheet by NextSem • worksheet.nextsem@gmail.com</span><span>A4 Sheet 2 • Part A (Tick / MCQs)</span></div>
  </div>
  <div class="cut-line">✂️ CUT HERE • 2-UP A4 WORKSHEET • CLASS IV ✂️</div>
  <div class="half-ws">
    ${halfHeader('WS-04', `${ch.title} — Match the Following & Draw/Color`, sub, 'Level: Moderate', metaMid, isTeacher)}
    <div class="box">
      <table class="tbl">
        <tr><th>Column A</th><th>Column B</th>${isTeacher ? '<th>Answer</th>' : '<th>Match</th>'}</tr>
        ${ch.match.map(([a, b, ans]) => `<tr><td>${a}</td><td>${b}</td><td>${isTeacher ? `<span class="ans">${ans}</span>` : '_____'}</td></tr>`).join('')}
      </table>
      <div class="q" style="margin-top:3px;"><strong>Draw &amp; Color / Write:</strong> ${ch.draw[0]} ${isTeacher ? `<div class="ans">Key: ${ch.draw[1]}</div>` : '<div class="draw-box">Draw &amp; Color neatly in this box</div>'}</div>
    </div>
    <div class="ftr"><span>Worksheet by NextSem • worksheet.nextsem@gmail.com</span><span>A4 Sheet 2 • Part B (Match &amp; Draw)</span></div>
  </div>
</div>

<div class="sheet-a4">
  <div class="half-ws">
    ${halfHeader('WS-05', `${ch.title} — Short Answer Questions`, sub, 'Level: Difficult', metaMid, isTeacher)}
    <div class="box">
      ${ch.shortQs.map(([q, a], i) => `<div class="q"><div><strong>S${i + 1}.</strong> ${q}</div>${isTeacher ? `<div class="ans">Ans: ${a}</div>` : '<div class="write-line"></div><div class="write-line"></div>'}</div>`).join('')}
    </div>
    <div class="ftr"><span>Worksheet by NextSem • worksheet.nextsem@gmail.com</span><span>A4 Sheet 3 • Part A (Short Answers)</span></div>
  </div>
  <div class="cut-line">✂️ CUT HERE • 2-UP A4 WORKSHEET • CLASS IV ✂️</div>
  <div class="half-ws">
    ${halfHeader('WS-06', `${ch.title} — Long Answer & HOTS Challenge`, sub, 'Level: Most Difficult', metaMid, isTeacher)}
    <div class="box">
      ${ch.longQs.map(([q, a], i) => `<div class="q"><div><strong>L${i + 1}.</strong> ${q}</div>${isTeacher ? `<div class="ans">Ans: ${a}</div>` : '<div class="write-line"></div><div class="write-line"></div><div class="write-line"></div>'}</div>`).join('')}
    </div>
    <div class="ftr"><span>Worksheet by NextSem • worksheet.nextsem@gmail.com</span><span>A4 Sheet 3 • Part B (Long Answers &amp; HOTS)</span></div>
  </div>
</div>

</body></html>`;
}

function buildSubjectPdfs(chapters, subjectLabel, outDir) {
  fs.mkdirSync(outDir, { recursive: true });
  const generated = [];
  for (const ch of chapters) {
    const base = `class04_${ch.slug}`;
    for (const isTeacher of [false, true]) {
      const suffix = isTeacher ? 'teacher_key' : 'student_2up_a4';
      const htmlPath = path.join(outDir, `${base}_${suffix}.html`);
      const pdfPath = path.join(outDir, `${base}_${suffix}.pdf`);
      fs.writeFileSync(htmlPath, renderChapterHtml(ch, subjectLabel, isTeacher), 'utf8');
      cp.execFileSync(CHROME, [
        '--headless=new',
        '--disable-gpu',
        '--no-pdf-header-footer',
        '--print-to-pdf=' + pdfPath,
        'file:///' + htmlPath.replace(/\\/g, '/')
      ]);
      fs.unlinkSync(htmlPath);
      generated.push({ pdfPath, name: `${base}_${suffix}.pdf`, size: fs.statSync(pdfPath).size });
    }
  }
  return generated;
}

module.exports = { buildSubjectPdfs };
