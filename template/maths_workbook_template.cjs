/**
 * Reusable Maths Workbook Builder Template (All Classes 1–12 & All Chapters)
 * Usage:
 *   const { buildMathsWorkbook } = require('./maths_workbook_template.cjs');
 *   buildMathsWorkbook({
 *     classLabel: 'Class 9 Mathematics',
 *     chapterTitle: 'Ch 13: Two Variables, One Line (दो चर, एक रेखा)',
 *     pdfCode: 'iemh205',
 *     templateDir: path.join(__dirname, 'class-09', 'maths', 'linear-equations-in-two-variables'),
 *     outPrefix: 'class09_maths_ch13',
 *     studentDriveUrl: 'https://drive.google.com/file/d/<STUDENT_ID>/view',
 *     teacherDriveUrl: 'https://drive.google.com/file/d/<TEACHER_ID>/view',
 *     units: [ { bookPage, snipPage, section, exampleQ, exampleSteps, practice: [[q, a], ...] }, ... ]
 *   });
 */
const fs = require('fs');
const path = require('path');
const cp = require('child_process');
const QRCode = require('c:\\Users\\Manoj\\nextsemorg\\ncert.nextsem.online\\node_modules\\qrcode');

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

const logoSvg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="20" height="20" style="vertical-align: middle; flex-shrink: 0;">
  <rect x="6" y="6" width="88" height="88" rx="20" fill="#0f172a" stroke="#04AA6D" stroke-width="4" />
  <path d="M 26 72 V 28 L 48 72 V 28" fill="none" stroke="#04AA6D" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M 76 38 C 76 27, 56 27, 56 39 C 56 50, 76 50, 76 62 C 76 73, 56 73, 56 64" fill="none" stroke="#FFFFFF" stroke-width="9" stroke-linecap="round" />
</svg>`;

const printSvg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="#0f172a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: middle; flex-shrink: 0;">
  <polyline points="6 9 6 2 18 2 18 9"/>
  <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/>
  <rect x="6" y="14" width="12" height="8"/>
</svg>`;

const CSS = `
  @page { size: A4 portrait; margin: 0; }
  * { box-sizing: border-box; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
  body { margin: 0; padding: 0; background: #fff; font-family: 'Nunito', 'Noto Sans Devanagari', sans-serif; color: #0f172a; }
  .sheet-page {
    width: 210mm; height: 297mm; margin: 0 auto; padding: 6mm 9mm 5mm 15mm;
    background: #fff; page-break-after: always; page-break-inside: avoid; overflow: hidden;
    display: flex; flex-direction: column; justify-content: space-between;
  }
  .hdr { display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid #0f172a; padding-bottom: 3px; margin-bottom: 4px; }
  .badge { border: 1.5px solid #0f172a; padding: 2px 8px; border-radius: 4px; font-size: 8pt; font-weight: 900; background: #f8fafc; }
  .badge.teacher { background: #0f172a; color: #fff; }
  .meta-row { display: flex; justify-content: space-between; font-size: 8pt; font-weight: 800; background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 4px; padding: 2.5px 8px; margin-bottom: 4px; }
  .sec-bar { background: #0f172a; color: #fff; padding: 3.5px 9px; border-radius: 4px; font-size: 9pt; font-weight: 800; margin-bottom: 5px; display: flex; justify-content: space-between; }
  .top-split { display: flex; gap: 8px; align-items: stretch; margin-bottom: 5px; }
  .snip-box { width: 34%; flex-shrink: 0; border: 1.5px solid #94a3b8; border-radius: 5px; padding: 2px; background: #fff; display: flex; flex-direction: column; align-items: center; justify-content: center; }
  .book-snip { width: 100%; max-height: 76mm; object-fit: contain; border-radius: 3px; display: block; image-rendering: -webkit-optimize-contrast; }
  .snip-cap { font-size: 6.8pt; font-weight: 800; color: #475569; margin-top: 1px; }
  .ex-card { flex: 1; border: 2px solid #04AA6D; background: #f0fdf4; border-radius: 6px; padding: 6px 9px; display: flex; flex-direction: column; justify-content: center; }
  .ex-tag { font-size: 8.2pt; font-weight: 900; color: #065f46; text-transform: uppercase; margin-bottom: 2px; }
  .ex-q { font-size: 9.3pt; font-weight: 800; color: #0f172a; margin-bottom: 3px; }
  .ex-steps { font-size: 8.6pt; font-weight: 700; color: #1e293b; line-height: 1.35; border-top: 1px dashed #86efac; padding-top: 3px; }
  .prac-wrap { flex: 1; display: flex; flex-direction: column; gap: 4px; min-height: 0; }
  .p-card { border: 1.5px solid #334155; border-radius: 5px; padding: 4px 8px; background: #fff; display: flex; flex-direction: column; }
  .p-q { font-size: 8.9pt; font-weight: 800; color: #0f172a; margin-bottom: 3px; }
  .work-box { width: 100%; flex: 1; min-height: 26px; border: 1px dashed #94a3b8; border-radius: 4px; background: #fafafa; }
  .t-sol { font-size: 8.4pt; font-weight: 800; color: #b91c1c; background: #fef2f2; border: 1px solid #fecaca; border-radius: 4px; padding: 3px 7px; }
  .ftr { display: flex; justify-content: space-between; align-items: center; border-top: 1.5px solid #0f172a; padding-top: 3px; margin-top: 4px; font-size: 7.6pt; font-weight: 800; color: #334155; }
  .ftr-left { display: flex; align-items: center; gap: 6px; }
`;

function renderWorkbookHtml(cfg, isTeacher, qrSvg) {
  const total = cfg.units.length;
  const pages = cfg.units.map((u, idx) => {
    const sheetNo = idx + 1;
    const showName = idx % 3 === 0;
    const imgIndex = u.snipPage || sheetNo;
    const cleanPage = String(u.bookPage).replace(/\s*\(PDF[^)]*\)/gi, '').trim();
    return `
    <div class="sheet-page">
      <div>
        <div class="hdr">
          <div style="display:flex;align-items:center;gap:7px;">
            ${logoSvg}
            <div>
              <div style="font-size:10.5pt;font-weight:900;color:#0f172a;line-height:1.1;">NCERT WS by NextSem</div>
              <div style="font-size:8pt;font-weight:800;color:#475569;">${cfg.classLabel} • ${cfg.chapterTitle}</div>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:7px;">
            <span class="badge ${isTeacher ? 'teacher' : ''}">${isTeacher ? 'KEY • ' : ''}WS ${sheetNo} of ${total}</span>
            <div style="width:48px;height:48px;border:1.5px solid #0f172a;padding:2px;background:#fff;border-radius:4px;flex-shrink:0;" title="Scan to open exact PDF">${qrSvg}</div>
          </div>
        </div>
        ${showName ? `<div class="meta-row"><span><strong>Student Name:</strong> _______________________</span><span><strong>Roll No:</strong> ______</span><span><strong>Date:</strong> ___/___/2026</span></div>` : ''}
        <div class="sec-bar"><span>${u.section}</span><span>NCERT Page ${cleanPage}</span></div>
        <div class="top-split">
          <div class="snip-box">
            <img class="book-snip" src="snips/${cfg.pdfCode}_p${imgIndex}.png" alt="NCERT Page ${cleanPage}"/>
            <div class="snip-cap">NCERT Page ${cleanPage}</div>
          </div>
          <div class="ex-card">
            <div class="ex-tag">✓ Solved Example (Study Steps First)</div>
            <div class="ex-q">${u.exampleQ}</div>
            <div class="ex-steps">${u.exampleSteps}</div>
          </div>
        </div>
      </div>

      <div class="prac-wrap">
        ${u.practice.map(([pq, pa]) => {
          const isMulti = /solutions|two|both|and represent|temperature|Fahrenheit|Celsius|prove|graph/i.test(pq);
          const isMedium = /Check if|Find k|Find a|Find m|Find p|standard form|intercepts|charges|Solve/i.test(pq);
          const weight = isMulti ? 1.45 : (isMedium ? 1.15 : 0.85);
          return `
          <div class="p-card" style="flex: ${isTeacher ? 'none' : weight};">
            <div class="p-q">${pq}</div>
            ${isTeacher ? `<div class="t-sol">✓ Ans: ${pa}</div>` : `<div class="work-box"></div>`}
          </div>`;
        }).join('')}
      </div>

      <div class="ftr">
        <div class="ftr-left">${logoSvg}<span><strong>NCERT WS by NextSem</strong></span>${printSvg}</div>
        <span>Sheet ${sheetNo}/${total} (NCERT P.${cleanPage}) | Score: ___/5 | Sign: ______</span>
      </div>
    </div>`;
  }).join('\n');

  return `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"/><title>${cfg.classLabel} (${isTeacher ? 'Teacher Key' : 'Student Worksheet'})</title><link href="https://fonts.googleapis.com/css2?family=Nunito:wght@700;800;900&family=Noto+Sans+Devanagari:wght@600;700;800&display=swap" rel="stylesheet"><style>${CSS}</style></head><body>${pages}</body></html>`;
}

async function buildMathsWorkbook(cfg) {
  fs.mkdirSync(cfg.templateDir, { recursive: true });
  const studentQr = await QRCode.toString(cfg.studentDriveUrl, { type: 'svg', margin: 1, width: 42 });
  const teacherQr = await QRCode.toString(cfg.teacherDriveUrl, { type: 'svg', margin: 1, width: 42 });

  const sHtml = path.join(cfg.templateDir, `${cfg.outPrefix}_student_a4.html`);
  const tHtml = path.join(cfg.templateDir, `${cfg.outPrefix}_teacher_key.html`);
  const sPdf = path.join(cfg.templateDir, `${cfg.outPrefix}_student_a4.pdf`);
  const tPdf = path.join(cfg.templateDir, `${cfg.outPrefix}_teacher_key.pdf`);

  fs.writeFileSync(sHtml, renderWorkbookHtml(cfg, false, studentQr), 'utf8');
  fs.writeFileSync(tHtml, renderWorkbookHtml(cfg, true, teacherQr), 'utf8');

  cp.execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--no-pdf-header-footer', '--print-to-pdf=' + sPdf, 'file:///' + sHtml.replace(/\\/g, '/')]);
  cp.execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--no-pdf-header-footer', '--print-to-pdf=' + tPdf, 'file:///' + tHtml.replace(/\\/g, '/')]);

  console.log('Student A4 PDF:', fs.statSync(sPdf).size, 'bytes');
  console.log('Teacher Key PDF:', fs.statSync(tPdf).size, 'bytes');
}

module.exports = { buildMathsWorkbook };
