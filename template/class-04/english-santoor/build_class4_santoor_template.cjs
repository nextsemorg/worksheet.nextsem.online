const fs = require('fs');
const path = require('path');
const cp = require('child_process');
const QRCode = require('c:\\Users\\Manoj\\nextsemorg\\ncert.nextsem.online\\node_modules\\qrcode');
let CURRENT_QR_SVG = '';

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const templateDir = __dirname;
const schemaPath = path.join(templateDir, 'santoor_template_schema.json');
const schema = JSON.parse(fs.readFileSync(schemaPath, 'utf8'));

const logoSvg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="18" height="18" style="vertical-align: middle; flex-shrink: 0;">
  <rect x="6" y="6" width="88" height="88" rx="20" fill="#0f172a" stroke="#04AA6D" stroke-width="4" />
  <path d="M 26 72 V 28 L 48 72 V 28" fill="none" stroke="#04AA6D" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M 76 38 C 76 27, 56 27, 56 39 C 56 50, 76 50, 76 62 C 76 73, 56 73, 56 64" fill="none" stroke="#FFFFFF" stroke-width="9" stroke-linecap="round" />
</svg>`;

const ICONS = {
  read: `<svg viewBox="0 0 48 48" width="24" height="24"><rect x="6" y="10" width="17" height="28" rx="3" fill="#fef08a" stroke="#b45309" stroke-width="2"/><rect x="25" y="10" width="17" height="28" rx="3" fill="#fde68a" stroke="#b45309" stroke-width="2"/><line x1="10" y1="18" x2="19" y2="18" stroke="#92400e" stroke-width="2"/><line x1="10" y1="24" x2="19" y2="24" stroke="#92400e" stroke-width="2"/></svg>`,
  think: `<svg viewBox="0 0 48 48" width="24" height="24"><circle cx="24" cy="26" r="16" fill="#fde68a" stroke="#b45309" stroke-width="2"/><circle cx="19" cy="24" r="2" fill="#1e293b"/><circle cx="29" cy="24" r="2" fill="#1e293b"/><path d="M19 31 Q24 35 29 31" fill="none" stroke="#b45309" stroke-width="2" stroke-linecap="round"/></svg>`,
  speak: `<svg viewBox="0 0 48 48" width="24" height="24"><circle cx="20" cy="26" r="15" fill="#fed7aa" stroke="#c2410c" stroke-width="2"/><polygon points="28,22 44,14 44,32 28,26" fill="#38bdf8" stroke="#0369a1" stroke-width="1.8"/></svg>`,
  learn: `<svg viewBox="0 0 48 48" width="24" height="24"><circle cx="24" cy="20" r="13" fill="#fde68a" stroke="#b45309" stroke-width="2"/><path d="M10 28 L24 34 L38 28 L38 40 L24 44 L10 40 Z" fill="#4ade80" stroke="#15803d" stroke-width="2"/></svg>`,
  test: `<svg viewBox="0 0 48 48" width="24" height="24"><rect x="9" y="6" width="30" height="36" rx="4" fill="#e0f2fe" stroke="#0369a1" stroke-width="2"/><path d="M16 24 L22 30 L33 17" fill="none" stroke="#15803d" stroke-width="3.5" stroke-linecap="round"/></svg>`,
  sticks: `<svg viewBox="0 0 90 48" width="72" height="38"><g stroke="#92400e" stroke-width="4.5" stroke-linecap="round"><line x1="12" y1="16" x2="76" y2="11"/><line x1="14" y1="24" x2="78" y2="19"/><line x1="12" y1="32" x2="76" y2="27"/></g><rect x="40" y="10" width="8" height="25" rx="3" fill="#fbbf24" stroke="#b45309" stroke-width="1.5"/></svg>`,
  sheep: `<svg viewBox="0 0 90 48" width="72" height="38"><ellipse cx="26" cy="26" rx="13" ry="9" fill="#f8fafc" stroke="#64748b" stroke-width="1.8"/><circle cx="15" cy="23" r="5" fill="#fecdd3" stroke="#64748b" stroke-width="1.5"/><ellipse cx="56" cy="24" rx="14" ry="10" fill="#f8fafc" stroke="#64748b" stroke-width="1.8"/><circle cx="44" cy="21" r="5" fill="#fecdd3" stroke="#64748b" stroke-width="1.5"/></svg>`,
  wolves: `<svg viewBox="0 0 90 48" width="72" height="38"><rect x="4" y="3" width="82" height="42" rx="7" fill="#1e293b"/><circle cx="45" cy="13" r="5" fill="#fef9c3"/><path d="M22 40 L28 26 L34 30 L38 40 Z M44 40 L50 24 L56 28 L60 40 Z M64 40 L68 29 L74 33 L76 40 Z" fill="#94a3b8"/></svg>`,
  bouquet: `<svg viewBox="0 0 90 48" width="72" height="38"><polygon points="35,23 55,23 45,44" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/><circle cx="36" cy="16" r="6" fill="#fb7185"/><circle cx="46" cy="11" r="6" fill="#f43f5e"/><circle cx="56" cy="16" r="6" fill="#f59e0b"/></svg>`,
  grove: `<svg viewBox="0 0 90 48" width="72" height="38"><rect x="20" y="25" width="6" height="17" fill="#92400e"/><rect x="42" y="23" width="6" height="19" fill="#92400e"/><rect x="64" y="25" width="6" height="17" fill="#92400e"/><circle cx="23" cy="18" r="10" fill="#84cc16"/><circle cx="45" cy="15" r="11" fill="#65a30d"/><circle cx="67" cy="18" r="10" fill="#84cc16"/></svg>`,
  bees: `<svg viewBox="0 0 90 48" width="72" height="38"><ellipse cx="26" cy="22" rx="10" ry="11" fill="#d97706" stroke="#78350f" stroke-width="1.8"/><ellipse cx="52" cy="15" rx="5.5" ry="3.5" fill="#facc15" stroke="#1e293b" stroke-width="1.2"/><ellipse cx="68" cy="23" rx="5.5" ry="3.5" fill="#facc15" stroke="#1e293b" stroke-width="1.2"/></svg>`,
  choir: `<svg viewBox="0 0 90 48" width="72" height="38"><g stroke="#1e293b" stroke-width="1.2"><circle cx="20" cy="15" r="4.5" fill="#fed7aa"/><rect x="15" y="20" width="10" height="13" rx="2" fill="#fde047"/><circle cx="37" cy="13" r="4.5" fill="#fed7aa"/><rect x="32" y="18" width="10" height="15" rx="2" fill="#fde047"/><circle cx="54" cy="15" r="4.5" fill="#fed7aa"/><rect x="49" y="20" width="10" height="13" rx="2" fill="#fde047"/></g></svg>`,
  keys: `<svg viewBox="0 0 90 48" width="72" height="38"><circle cx="45" cy="12" r="6" fill="none" stroke="#b91c1c" stroke-width="2"/><circle cx="34" cy="22" r="4.5" fill="#fde047" stroke="#ca8a04"/><line x1="34" y1="27" x2="28" y2="40" stroke="#ca8a04" stroke-width="3.5"/><circle cx="54" cy="22" r="4.5" fill="#cbd5e1" stroke="#475569"/><line x1="54" y1="27" x2="58" y2="40" stroke="#475569" stroke-width="3.5"/></svg>`,
  friends: `<svg viewBox="0 0 160 64" width="120" height="48"><path d="M16 50 A64 42 0 0 1 144 50" fill="none" stroke="#ef4444" stroke-width="3.5"/><path d="M22 50 A58 36 0 0 1 138 50" fill="none" stroke="#f59e0b" stroke-width="3.5"/><path d="M28 50 A52 30 0 0 1 132 50" fill="none" stroke="#22c55e" stroke-width="3.5"/><circle cx="64" cy="32" r="6" fill="#fed7aa" stroke="#1e293b" stroke-width="1.4"/><rect x="58" y="39" width="12" height="15" rx="2.5" fill="#38bdf8"/><circle cx="96" cy="32" r="6" fill="#fed7aa" stroke="#1e293b" stroke-width="1.4"/><rect x="90" y="39" width="12" height="15" rx="2.5" fill="#f472b6"/><line x1="70" y1="45" x2="90" y2="45" stroke="#1e293b" stroke-width="2"/></svg>`,
  // Colouring Outlines (for Daily 10-Min Draw & Colour!)
  outlineTrophy: `<svg viewBox="0 0 90 64" width="84" height="58"><path d="M26 12 H64 V28 C64 40 54 46 45 46 C36 46 26 40 26 28 Z" fill="#fff" stroke="#0f172a" stroke-width="2"/><path d="M26 16 H16 C14 16 14 28 26 28 M64 16 H74 C76 16 76 28 64 28" fill="none" stroke="#0f172a" stroke-width="2"/><rect x="41" y="46" width="8" height="8" fill="#fff" stroke="#0f172a" stroke-width="2"/><rect x="30" y="54" width="30" height="6" rx="2" fill="#fff" stroke="#0f172a" stroke-width="2"/><polygon points="45,19 47,25 53,25 48,29 50,35 45,31 40,35 42,29 37,25 43,25" fill="#fff" stroke="#0f172a" stroke-width="1.5"/></svg>`,
  outlineHands: `<svg viewBox="0 0 90 64" width="84" height="58"><circle cx="45" cy="32" r="22" fill="#fff" stroke="#0f172a" stroke-width="2"/><path d="M26 30 Q35 20 45 28 Q55 20 64 30" fill="none" stroke="#0f172a" stroke-width="2"/><circle cx="33" cy="20" r="5" fill="#fff" stroke="#0f172a" stroke-width="1.8"/><circle cx="57" cy="20" r="5" fill="#fff" stroke="#0f172a" stroke-width="1.8"/><path d="M35 42 Q45 50 55 42" fill="none" stroke="#0f172a" stroke-width="2"/></svg>`,
  outlineFlower: `<svg viewBox="0 0 90 64" width="84" height="58"><circle cx="45" cy="26" r="7" fill="#fff" stroke="#0f172a" stroke-width="2"/><circle cx="45" cy="14" r="7" fill="#fff" stroke="#0f172a" stroke-width="1.8"/><circle cx="56" cy="22" r="7" fill="#fff" stroke="#0f172a" stroke-width="1.8"/><circle cx="52" cy="34" r="7" fill="#fff" stroke="#0f172a" stroke-width="1.8"/><circle cx="38" cy="34" r="7" fill="#fff" stroke="#0f172a" stroke-width="1.8"/><circle cx="34" cy="22" r="7" fill="#fff" stroke="#0f172a" stroke-width="1.8"/><line x1="45" y1="36" x2="45" y2="58" stroke="#0f172a" stroke-width="2.5"/><ellipse cx="36" cy="48" rx="8" ry="4" fill="#fff" stroke="#0f172a" stroke-width="1.8"/></svg>`,
  outlineRainbow: `<svg viewBox="0 0 110 64" width="100" height="58"><path d="M12 52 A43 38 0 0 1 98 52" fill="none" stroke="#0f172a" stroke-width="2"/><path d="M20 52 A35 30 0 0 1 90 52" fill="none" stroke="#0f172a" stroke-width="2"/><path d="M28 52 A27 22 0 0 1 82 52" fill="none" stroke="#0f172a" stroke-width="2"/><circle cx="18" cy="52" r="8" fill="#fff" stroke="#0f172a" stroke-width="1.8"/><circle cx="92" cy="52" r="8" fill="#fff" stroke="#0f172a" stroke-width="1.8"/></svg>`,
  outlineBee: `<svg viewBox="0 0 90 64" width="84" height="58"><ellipse cx="45" cy="36" rx="18" ry="13" fill="#fff" stroke="#0f172a" stroke-width="2"/><ellipse cx="37" cy="20" rx="8" ry="11" fill="#fff" stroke="#0f172a" stroke-width="1.8"/><ellipse cx="53" cy="20" rx="8" ry="11" fill="#fff" stroke="#0f172a" stroke-width="1.8"/><line x1="38" y1="24" x2="38" y2="48" stroke="#0f172a" stroke-width="2"/><line x1="48" y1="24" x2="48" y2="48" stroke="#0f172a" stroke-width="2"/><circle cx="62" cy="34" r="2" fill="#0f172a"/></svg>`,
  pencil: `<svg viewBox="0 0 64 64" width="54" height="54"><polygon points="14,50 22,48 52,18 46,12 16,42" fill="#fde047" stroke="#b45309" stroke-width="2"/><polygon points="14,50 16,42 22,48" fill="#fed7aa" stroke="#92400e" stroke-width="1.5"/><rect x="46" y="10" width="8" height="8" transform="rotate(45 50 14)" fill="#fb7185" stroke="#be185d" stroke-width="1.5"/></svg>`,
  medal: `<svg viewBox="0 0 64 64" width="54" height="54"><polygon points="22,8 30,28 18,28" fill="#3b82f6"/><polygon points="42,8 34,28 46,28" fill="#ef4444"/><circle cx="32" cy="40" r="16" fill="#fde047" stroke="#ca8a04" stroke-width="2.5"/><polygon points="32,29 35,36 42,36 36,41 38,48 32,44 26,48 28,41 22,36 29,36" fill="#fff" stroke="#b45309" stroke-width="1.5"/></svg>`
};

const TEMPLATE_CSS = `
  @page { size: A4 portrait; margin: 0; }
  * { box-sizing: border-box; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
  body { margin: 0; padding: 0; background: #ffffff; font-family: 'Noto Serif', Georgia, serif; font-size: 10pt; line-height: 1.36; color: #1e293b; }
  .sheet-a4 { width: 210mm; height: 297mm; margin: 0 auto; background: #ffffff; display: flex; flex-direction: column; justify-content: space-between; page-break-after: always; page-break-inside: avoid; overflow: hidden; }
  .half-ws { width: 210mm; height: 145.5mm; padding: 3.5mm 9mm 3mm 15mm; display: flex; flex-direction: column; justify-content: space-between; background: #ffffff; overflow: hidden; }
  .ws-main { flex: 1; display: flex; flex-direction: column; justify-content: space-between; min-height: 0; }
  .ws-body { flex: 1; display: flex; flex-direction: column; justify-content: space-evenly; min-height: 0; padding: 2px 0; }
  .cut-line { height: 6mm; width: 210mm; padding-left: 15mm; padding-right: 9mm; display: flex; align-items: center; justify-content: space-between; border-top: 1.5px dashed #475569; border-bottom: 1.5px dashed #475569; background: #f1f5f9; font-family: 'Nunito', sans-serif; font-size: 7.4pt; font-weight: 800; color: #334155; }
  .pg-badge { background: #0f172a; color: #ffffff; padding: 1.5px 8px; border-radius: 4px; font-size: 7.8pt; font-weight: 900; font-family: 'Nunito', sans-serif; }
  .ws-topbar { display: flex; justify-content: space-between; align-items: center; border-bottom: 1.5px solid #cbd5e1; padding-bottom: 2.5px; margin-bottom: 3px; font-family: 'Nunito', sans-serif; }
  .hdr-title { font-size: 9pt; font-weight: 900; color: #0f172a; }
  .mode-pill { font-size: 7.5pt; font-weight: 900; padding: 2px 8px; border-radius: 10px; color: #ffffff; background: #0369a1; }
  .mode-pill.hw { background: #7c3aed; }
  .mode-pill.teacher { background: #b91c1c; }
  .meta-strip { display: flex; justify-content: space-between; font-family: 'Nunito', sans-serif; font-size: 7.6pt; font-weight: 700; color: #334155; background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 5px; padding: 2px 8px; margin-bottom: 3px; }
  .santoor-banner { display: flex; align-items: center; gap: 6px; margin: 2px 0 3px 0; }
  .santoor-pill { background: linear-gradient(90deg, #fcd34d 0%, #fde68a 82%, transparent 100%); padding: 2px 22px 2px 10px; border-radius: 14px; font-size: 10.5pt; font-weight: 800; color: #7c2d12; }
  .blue-prompt { color: #0284c7; font-size: 9.8pt; font-weight: 700; margin: 2px 0; }
  .poem-box { background: #fffbeb; border-left: 4px solid #f59e0b; border-radius: 5px; padding: 4px 10px; font-size: 9.6pt; font-style: italic; margin: 2px 0 4px 0; }
  .scaffold-line { margin: 3px 0; padding: 3.5px 8px; background: #f8fafc; border-radius: 5px; border: 1px dashed #cbd5e1; font-size: 9.6pt; }
  .starter { font-weight: 700; color: #0f172a; }
  .blank-fill { display: inline-block; min-width: 180px; border-bottom: 1.4px dotted #475569; color: #b91c1c; font-weight: 700; padding: 0 4px; }
  .write-line { border-bottom: 1.4px dotted #64748b; height: 21px; margin-top: 2px; }
  .dict-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 4px 14px; background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 6px; padding: 5px 10px; margin: 3px 0; }
  .dict-item { border-bottom: 1.3px dotted #475569; height: 20px; font-size: 9.4pt; color: #475569; }
  .word-bank { background: #f5f3eb; border: 1px solid #e2dcc8; border-radius: 8px; padding: 3px 10px; margin: 2px auto 3px auto; width: 92%; display: flex; justify-content: space-around; font-size: 9.8pt; font-weight: 600; }
  .pic-row { display: flex; align-items: center; justify-content: space-between; gap: 10px; border-bottom: 1px dashed #e2e8f0; padding: 2px 6px; }
  .pic-text { font-size: 10pt; }
  .dot-blank { display: inline-block; min-width: 78px; border-bottom: 1.4px dotted #475569; text-align: center; font-weight: 700; color: #7e22ce; padding: 0 4px; }
  .dialogue-wrap { display: flex; gap: 10px; margin: 3px 0; }
  .bubble { flex: 1; border: 1.3px solid #334155; border-radius: 12px; padding: 5px 9px; font-size: 9pt; background: #ffffff; }
  .do-you-know { border: 2px solid #f59e0b; border-radius: 22px; padding: 4px 12px; text-align: center; font-size: 9pt; background: #fffbeb; margin-top: 3px; }
  .dyk-tag { color: #991b1b; font-weight: 900; font-size: 9.2pt; }
  .draw-area { border: 1.5px dashed #f59e0b; border-radius: 8px; background: #fffdf7; padding: 5px 10px; display: flex; align-items: center; justify-content: space-between; gap: 10px; margin: 3px 0; }
  .snip-layout { display: flex; gap: 9px; align-items: stretch; flex: 1; }
  .snip-box { width: 35%; flex-shrink: 0; border: 1.5px solid #94a3b8; border-radius: 6px; padding: 2px; background: #ffffff; display: flex; flex-direction: column; align-items: center; justify-content: center; }
  .book-snip { width: 100%; max-height: 98mm; object-fit: contain; border-radius: 4px; display: block; image-rendering: -webkit-optimize-contrast; }
  .snip-cap { font-family: 'Nunito', sans-serif; font-size: 6.8pt; font-weight: 800; color: #475569; margin-top: 1px; }
  .snip-work { flex: 1; display: flex; flex-direction: column; justify-content: space-evenly; }
  .vis-row { display: flex; gap: 10px; align-items: center; flex: 1; }
  .vis-art { width: 88px; flex-shrink: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; border: 1.5px dashed #cbd5e1; border-radius: 8px; padding: 4px; background: #fffdf7; }
  .vis-cap { font-family: 'Nunito', sans-serif; font-size: 6.6pt; font-weight: 800; color: #64748b; text-align: center; margin-top: 2px; }
  .vis-content { flex: 1; display: flex; flex-direction: column; justify-content: space-evenly; }
  .colour-card { border: 1.8px dashed #f59e0b; border-radius: 8px; background: #ffffff; padding: 5px 10px; display: flex; align-items: center; justify-content: space-between; gap: 10px; }
  .page-ftr { display: flex; justify-content: space-between; align-items: center; border-top: 1.5px solid #cbd5e1; padding-top: 2.5px; font-family: 'Nunito', sans-serif; font-size: 7.2pt; font-weight: 800; color: #334155; }
  .ftr-brand { display: flex; align-items: center; gap: 5px; }
`;

function halfTop(meta, dayLabel, mode, isTeacher, halfId, bookPage, showNameStrip) {
  const pillClass = isTeacher ? 'teacher' : (mode === 'HOMEWORK' ? 'hw' : '');
  const pillText = isTeacher ? `${dayLabel} • ${mode} KEY` : `${dayLabel} • ${mode}`;
  const nameBar = showNameStrip
    ? `<div class="meta-strip"><span><strong>Student Name:</strong> _________________________</span><span><strong>Roll No:</strong> ________</span><span><strong>Date:</strong> ___/___/2026</span></div>`
    : '';
  return `
    <div class="ws-topbar">
      <div class="hdr-title">${meta.class} • ${meta.subject} • Ch ${meta.chapterNumber}: ${meta.chapterTitle}</div>
      <div style="display:flex;align-items:center;gap:5px;"><span class="mode-pill ${pillClass}">${pillText}</span><span class="pg-badge">${halfId} • P.${bookPage}</span></div>
    </div>
    ${nameBar}
  `;
}

function halfFooter(halfId, bookPage, totalPages, signLabel) {
  return `
    <div class="page-ftr">
      <div class="ftr-brand">${logoSvg}<span><strong>NextSem Academy</strong> • Built by <strong>Er. Manoj Kumar</strong></span></div>
      <div style="display:flex;align-items:center;gap:6px;">
        <span>${halfId} • Sheet ${bookPage} of ${totalPages} • ${signLabel}: _________</span>
        <div style="width:20px;height:20px;border:1px solid #cbd5e1;padding:1px;background:#fff;border-radius:3px;flex-shrink:0;" title="Scan for exact PDF">${CURRENT_QR_SVG}</div>
      </div>
    </div>
  `;
}

function withSnip(pageNo, workHtml) {
  return `<div class="snip-layout">
    <div class="snip-box"><img class="book-snip" src="snips/desa101_p${pageNo}.png" alt="NCERT Page ${pageNo}"/><div class="snip-cap">NCERT Textbook P. ${pageNo}</div></div>
    <div class="snip-work">${workHtml}</div>
  </div>`;
}

function withVisual(iconSvg, cap, workHtml) {
  return `<div class="vis-row">
    <div class="vis-art">${iconSvg}<div class="vis-cap">${cap}</div></div>
    <div class="vis-content">${workHtml}</div>
  </div>`;
}

function sheetPair(meta, bookPage, totalPages, dayLabel, isDayStart, cwTitle, cwIcon, cwBody, hwTitle, hwIcon, hwBody, isTeacher) {
  const aId = `${bookPage}A`;
  const bId = `${bookPage}B`;
  const ensureVisual = (html, icon, cap) =>
    (html.includes('book-snip') || html.includes('colour-card') || html.includes('pic-row'))
      ? html
      : withVisual(icon, cap, html);
  const cwFinal = ensureVisual(cwBody, dayLabel === 'DAY 5' ? ICONS.medal : ICONS.pencil, dayLabel);
  const hwFinal = ensureVisual(hwBody, dayLabel === 'DAY 5' ? ICONS.medal : ICONS.friends, 'Practice');
  return `
  <div class="sheet-a4">
    <div class="half-ws">
      <div class="ws-main">
        <div>
          ${halfTop(meta, dayLabel, 'CLASSWORK', isTeacher, aId, bookPage, isDayStart)}
          <div class="santoor-banner">${cwIcon}<div class="santoor-pill">${cwTitle}</div></div>
        </div>
        <div class="ws-body">${cwFinal}</div>
      </div>
      ${halfFooter(aId, bookPage, totalPages, 'Teacher Sign')}
    </div>
    <div class="cut-line"><span>✂️ CUT HERE (IF A5) • SPIRAL MARGIN: 15mm</span><span>WORKBOOK SHEET ${bookPage} OF ${totalPages} (${aId} + ${bId} • 50-PAGE OPTION A)</span></div>
    <div class="half-ws">
      <div class="ws-main">
        <div>
          ${halfTop(meta, dayLabel, 'HOMEWORK', isTeacher, bId, bookPage, false)}
          <div class="santoor-banner">${hwIcon}<div class="santoor-pill">${hwTitle}</div></div>
        </div>
        <div class="ws-body">${hwFinal}</div>
      </div>
      ${halfFooter(bId, bookPage, totalPages, 'Parent Sign')}
    </div>
  </div>`;
}

function render50PageWorkbookHtml(isTeacher = false) {
  const { meta } = schema;
  const T = 25;
  const k = (ans, fallback = '') => isTeacher ? ans : fallback;

  const sheets = [
    // DAY 1 (Sheets 1-5 -> 10 Worksheets)
    sheetPair(meta, 1, T, 'DAY 1', true,
      'Day 1 CW (1/5): Poem Stanza 1 Reading & Fluency', ICONS.read,
      withSnip(1, `<div class="blue-prompt">Read the attached poem (P. 1) &amp; copy Stanza 1 neatly:</div>
       <div class="scaffold-line">Together we stand, <span class="blank-fill">${k('strong and tall,')}</span></div>
       <div class="scaffold-line">Helping each other, <span class="blank-fill">${k('we never fall.')}</span></div>
       <div class="scaffold-line">Teamwork can <span class="blank-fill">${k('overcome anything.')}</span></div>`),
      'Day 1 HW (1/5): Poem Stanza 1 Mirror Practice', ICONS.read,
      `<div class="blue-prompt">Complete Stanza 1 from memory &amp; write 1 line on teamwork:</div>
       <div class="scaffold-line">Helping each other, we <span class="blank-fill">${k('never fall.')}</span></div>
       <div class="scaffold-line">Cheering aloud, we <span class="blank-fill">${k('shout and sing.')}</span></div>
       <div class="scaffold-line">Teamwork is good because <span class="blank-fill">${k('we help and support each other.')}</span></div>`, isTeacher),

    sheetPair(meta, 2, T, 'DAY 1', false,
      'Day 1 CW (2/5): Poem Stanza 2–3 Reading & Fluency', ICONS.read,
      `<div class="poem-box">"Win or lose, we always share, / Our bond of trust is always there.<br/>With each hand joined, the goal is near, / Team spirit fills the air with cheer."</div>
       <div class="blue-prompt">Copy &amp; complete key lines:</div>
       <div class="scaffold-line">Win or lose, we <span class="blank-fill">${k('always share, our bond of trust is always there.')}</span></div>
       <div class="scaffold-line">Together we shine, <span class="blank-fill">${k('our hearts as one.')}</span></div>`,
      'Day 1 HW (2/5): Poem Stanza 2–3 Mirror Practice', ICONS.read,
      `<div class="blue-prompt">Complete the lines &amp; write what you share with friends:</div>
       <div class="scaffold-line">With each hand joined, <span class="blank-fill">${k('the goal is near.')}</span></div>
       <div class="scaffold-line">Team spirit fills <span class="blank-fill">${k('the air with cheer.')}</span></div>
       <div class="scaffold-line">I like to share <span class="blank-fill">${k('my books, lunch, and toys with friends.')}</span></div>`, isTeacher),

    sheetPair(meta, 3, T, 'DAY 1', false,
      'Day 1 CW (3/5): Word Meanings from Poem (P. 1)', ICONS.read,
      `<div class="blue-prompt">Complete Word Meanings (Starter hints given):</div>
       <div class="scaffold-line"><span class="starter">1. Overcome:</span> To succeed in solving or <span class="blank-fill">${k('defeating a difficulty')}</span>.</div>
       <div class="scaffold-line"><span class="starter">2. Bond of trust:</span> A strong feeling of <span class="blank-fill">${k('believing in each other')}</span>.</div>
       <div class="scaffold-line"><span class="starter">3. Team spirit:</span> Working happily with <span class="blank-fill">${k('joy and cooperation')}</span>.</div>
       <div class="scaffold-line"><span class="starter">4. Cheer:</span> A joyful shout of <span class="blank-fill">${k('happiness and support')}</span>.</div>`,
      'Day 1 HW (3/5): Word Meanings Sentence Practice', ICONS.read,
      `<div class="blue-prompt">Use each word in a simple sentence at home:</div>
       <div class="scaffold-line"><span class="starter">1. Overcome:</span> Teamwork helps us <span class="blank-fill">${k('overcome hard tasks.')}</span></div>
       <div class="scaffold-line"><span class="starter">2. Bond of trust:</span> Friends share a <span class="blank-fill">${k('strong bond of trust.')}</span></div>
       <div class="scaffold-line"><span class="starter">3. Team spirit:</span> Players showed <span class="blank-fill">${k('great team spirit.')}</span></div>
       <div class="scaffold-line"><span class="starter">4. Cheer:</span> We cheered when <span class="blank-fill">${k('our class won the race.')}</span></div>`, isTeacher),

    sheetPair(meta, 4, T, 'DAY 1', false,
      'Day 1 CW (4/5): Teacher Dictation Space (Poem P. 1)', ICONS.read,
      `<div class="blue-prompt">Write 8 words dictated by your teacher:</div>
       <div class="dict-grid">
         <div class="dict-item">1. ${k('<span style="color:#b91c1c;font-weight:700;">Together</span>')}</div>
         <div class="dict-item">2. ${k('<span style="color:#b91c1c;font-weight:700;">Teamwork</span>')}</div>
         <div class="dict-item">3. ${k('<span style="color:#b91c1c;font-weight:700;">Overcome</span>')}</div>
         <div class="dict-item">4. ${k('<span style="color:#b91c1c;font-weight:700;">Cheering</span>')}</div>
         <div class="dict-item">5. ${k('<span style="color:#b91c1c;font-weight:700;">Sharing</span>')}</div>
         <div class="dict-item">6. ${k('<span style="color:#b91c1c;font-weight:700;">Spirit</span>')}</div>
         <div class="dict-item">7. ${k('<span style="color:#b91c1c;font-weight:700;">Anything</span>')}</div>
         <div class="dict-item">8. ${k('<span style="color:#b91c1c;font-weight:700;">Joyful</span>')}</div>
       </div>`,
      'Day 1 HW (4/5): Dictation Spelling Revision', ICONS.read,
      `<div class="blue-prompt">Revise &amp; write the 8 spellings neatly at home:</div>
       <div class="dict-grid">
         <div class="dict-item">1. ${k('<span style="color:#b91c1c;">Together</span>')}</div>
         <div class="dict-item">2. ${k('<span style="color:#b91c1c;">Teamwork</span>')}</div>
         <div class="dict-item">3. ${k('<span style="color:#b91c1c;">Overcome</span>')}</div>
         <div class="dict-item">4. ${k('<span style="color:#b91c1c;">Cheering</span>')}</div>
         <div class="dict-item">5. ${k('<span style="color:#b91c1c;">Sharing</span>')}</div>
         <div class="dict-item">6. ${k('<span style="color:#b91c1c;">Spirit</span>')}</div>
         <div class="dict-item">7. ${k('<span style="color:#b91c1c;">Anything</span>')}</div>
         <div class="dict-item">8. ${k('<span style="color:#b91c1c;">Joyful</span>')}</div>
       </div>`, isTeacher),

    sheetPair(meta, 5, T, 'DAY 1', false,
      'Day 1 CW (5/5): Poem Rhyming Words Practice', ICONS.read,
      `<div class="blue-prompt">Find the rhyming words from the poem:</div>
       <div class="scaffold-line">1. tall → <span class="blank-fill" style="min-width:110px;">${k('fall')}</span> &nbsp;&nbsp; 2. sing → <span class="blank-fill" style="min-width:110px;">${k('anything')}</span></div>
       <div class="scaffold-line">3. share → <span class="blank-fill" style="min-width:110px;">${k('there')}</span> &nbsp;&nbsp; 4. near → <span class="blank-fill" style="min-width:110px;">${k('cheer')}</span></div>
       <div class="scaffold-line">5. one → <span class="blank-fill" style="min-width:110px;">${k('begun')}</span></div>`,
      'Day 1 HW (5/5): Rhyming + 10-Min Draw & Colour', ICONS.read,
      `<div class="blue-prompt">Write 1 new rhyming word &amp; colour the Team Trophy (10 Min):</div>
       <div class="scaffold-line">1. tall → <span class="blank-fill" style="min-width:90px;">${k('ball')}</span> &nbsp; 2. sing → <span class="blank-fill" style="min-width:90px;">${k('king')}</span> &nbsp; 3. share → <span class="blank-fill" style="min-width:90px;">${k('care')}</span></div>
       <div class="colour-card">
         <div><strong>🎨 10-Min Draw &amp; Colour:</strong> Colour this Team Trophy brightly &amp; write <em>"Together We Win!"</em> inside.</div>
         ${ICONS.outlineTrophy}
       </div>`, isTeacher),

    // DAY 2 (Sheets 6-10 -> 10 Worksheets)
    sheetPair(meta, 6, T, 'DAY 2', true,
      'Day 2 CW (1/5): Let us Think — A.1 (Textbook P. 2)', ICONS.think,
      withSnip(2, `<div class="blue-prompt">A.1 What happens when you join hands with your team?</div>
       <div class="scaffold-line"><span class="starter">Ans:</span> When we join hands, <span class="blank-fill" style="min-width:170px;">${k('the goal comes near')}</span>
         <div class="write-line">${k('<span style="color:#b91c1c;">and we shine together as one.</span>')}</div>
         <div class="write-line"></div>
       </div>`),
      'Day 2 HW (1/5): A.1 Rewrite + Similar Question', ICONS.think,
      `<div class="scaffold-line"><strong>A.1 Rewrite:</strong> When we join hands, <span class="blank-fill" style="min-width:250px;">${k('our goal comes near & we shine.')}</span></div>
       <div class="scaffold-line"><strong>Similar Q: What happens when a team does NOT work together?</strong><br/><span class="starter">Ans:</span> Without teamwork, <span class="blank-fill" style="min-width:260px;">${k('work gets delayed and people argue.')}</span></div>`, isTeacher),

    sheetPair(meta, 7, T, 'DAY 2', false,
      'Day 2 CW (2/5): Let us Think — A.2 (Textbook P. 2)', ICONS.think,
      `<div class="blue-prompt">A.2 Why is helping each other important?</div>
       <div class="scaffold-line"><span class="starter">Ans:</span> Helping each other is important because <span class="blank-fill" style="min-width:200px;">${k('it keeps us strong')}</span>
         <div class="write-line">${k('<span style="color:#b91c1c;">and ensures that we never fall.</span>')}</div>
         <div class="write-line"></div>
       </div>`,
      'Day 2 HW (2/5): A.2 Rewrite + Similar Question', ICONS.think,
      `<div class="scaffold-line"><strong>A.2 Rewrite:</strong> Helping each other keeps us <span class="blank-fill" style="min-width:240px;">${k('strong so we never fall.')}</span></div>
       <div class="scaffold-line"><strong>Similar Q: How did you help a friend or family member this week?</strong><br/><span class="starter">Ans:</span> I helped by <span class="blank-fill" style="min-width:280px;">${k('sharing notes / helping clean the room.')}</span></div>`, isTeacher),

    sheetPair(meta, 8, T, 'DAY 2', false,
      'Day 2 CW (3/5): Think & Discuss — B.1 & B.2 (P. 2)', ICONS.think,
      `<div class="blue-prompt">B.1 What makes you feel joyful? &amp; B.2 Good activity with a friend:</div>
       <div class="scaffold-line"><strong>1.</strong> I feel joyful when <span class="blank-fill" style="min-width:260px;">${k('I play, learn, and share with friends.')}</span></div>
       <div class="scaffold-line"><strong>2.</strong> With my friend, I can <span class="blank-fill" style="min-width:250px;">${k('plant saplings or make a craft model.')}</span></div>`,
      'Day 2 HW (3/5): B.1 & B.2 Mirror Reflection', ICONS.think,
      `<div class="blue-prompt">Write 2 joyful moments at school &amp; 1 group game you enjoy:</div>
       <div class="scaffold-line"><strong>1.</strong> At school, I enjoy <span class="blank-fill" style="min-width:260px;">${k('group art, sports, and storytelling.')}</span></div>
       <div class="scaffold-line"><strong>2.</strong> My favourite team game is <span class="blank-fill" style="min-width:220px;">${k('Lagori / Kho-Kho / Cricket.')}</span></div>`, isTeacher),

    sheetPair(meta, 9, T, 'DAY 2', false,
      'Day 2 CW (4/5): Think & Discuss — B.3 (P. 2)', ICONS.think,
      `<div class="blue-prompt">B.3 Have you ever lost a game? How did you feel?</div>
       <div class="scaffold-line"><span class="starter">Ans:</span> Once I lost a game and felt <span class="blank-fill" style="min-width:230px;">${k('a little sad, but I cheered my team')}</span>
         <div class="write-line">${k('<span style="color:#b91c1c;">and promised to practice harder next time.</span>')}</div>
       </div>`,
      'Day 2 HW (4/5): B.3 Similar Sportsmanship Question', ICONS.think,
      `<div class="blue-prompt">Similar Q: What should we do when our friend loses a game?</div>
       <div class="scaffold-line"><span class="starter">Ans:</span> When a friend loses, we should <span class="blank-fill" style="min-width:230px;">${k('shake hands, encourage them, and smile.')}</span></div>
       <div class="scaffold-line"><strong>True Sportsmanship means:</strong> <span class="blank-fill" style="min-width:240px;">${k('playing fairly and respecting everyone.')}</span></div>`, isTeacher),

    sheetPair(meta, 10, T, 'DAY 2', false,
      'Day 2 CW (5/5): Think & Discuss — B.4 (P. 2)', ICONS.think,
      `<div class="blue-prompt">B.4 Two teammates disagreed in a group project. How will you unite them?</div>
       <div class="scaffold-line"><span class="starter">Ans:</span> As team leader, I would <span class="blank-fill" style="min-width:240px;">${k('listen calmly to both teammates')}</span>
         <div class="write-line">${k('<span style="color:#b91c1c;">and combine their best ideas for the team.</span>')}</div>
       </div>`,
      'Day 2 HW (5/5): Leadership + 10-Min Draw & Colour', ICONS.think,
      `<div class="blue-prompt">List 2 qualities of a good team leader &amp; colour the Unity Globe (10 Min):</div>
       <div class="scaffold-line">1. <span class="blank-fill" style="min-width:120px;">${k('Patient listener')}</span> &nbsp; 2. <span class="blank-fill" style="min-width:120px;">${k('Kind & fair')}</span></div>
       <div class="colour-card">
         <div><strong>🎨 10-Min Draw &amp; Colour:</strong> Colour the smiling Unity Globe &amp; write <em>"Stand in Unity!"</em></div>
         ${ICONS.outlineHands}
       </div>`, isTeacher),

    // DAY 3 (Sheets 11-15 -> 10 Worksheets)
    sheetPair(meta, 11, T, 'DAY 3', true,
      'Day 3 CW (1/5): Let us Learn — Picture Nouns 1–2 (P. 3–4)', ICONS.learn,
      withSnip(3, `<div class="word-bank" style="width:100%;font-size:8.6pt;"><span>choir</span><span>pack</span><span>grove</span><span>herd</span><span>swarm</span><span>bunch</span><span>bouquet</span></div>
       <div class="pic-row"><div class="pic-text">1. a <span class="dot-blank">bundle</span> of sticks</div>${ICONS.sticks}</div>
       <div class="pic-row"><div class="pic-text">2. a <span class="dot-blank">${k('herd')}</span> of sheep</div>${ICONS.sheep}</div>`),
      'Day 3 HW (1/5): Picture Nouns 1–2 Sentences', ICONS.learn,
      `<div class="blue-prompt">Write 1 sentence each for 1 &amp; 2:</div>
       <div class="scaffold-line">1. <span class="starter">bundle of sticks:</span> The farmer carried a <span class="blank-fill">${k('bundle of sticks.')}</span></div>
       <div class="scaffold-line">2. <span class="starter">herd of sheep:</span> A <span class="blank-fill">${k('herd of sheep grazed on the hill.')}</span></div>`, isTeacher),

    sheetPair(meta, 12, T, 'DAY 3', false,
      'Day 3 CW (2/5): Let us Learn — Picture Nouns 3–4 (P. 4)', ICONS.learn,
      `<div class="blue-prompt">Fill in the blanks using the word box (Textbook P. 4):</div>
       <div class="pic-row"><div class="pic-text">3. a <span class="dot-blank">${k('pack')}</span> of wolves</div>${ICONS.wolves}</div>
       <div class="pic-row"><div class="pic-text">4. a <span class="dot-blank">${k('bouquet')}</span> of flowers</div>${ICONS.bouquet}</div>`,
      'Day 3 HW (2/5): Picture Nouns 3–4 Sentences', ICONS.learn,
      `<div class="blue-prompt">Write 1 sentence each for 3 &amp; 4:</div>
       <div class="scaffold-line">3. <span class="starter">pack of wolves:</span> A <span class="blank-fill">${k('pack of wolves howled at night.')}</span></div>
       <div class="scaffold-line">4. <span class="starter">bouquet of flowers:</span> Riya gave a <span class="blank-fill">${k('bouquet of flowers to her teacher.')}</span></div>`, isTeacher),

    sheetPair(meta, 13, T, 'DAY 3', false,
      'Day 3 CW (3/5): Let us Learn — Picture Nouns 5–6 (P. 4)', ICONS.learn,
      `<div class="blue-prompt">Fill in the blanks using the word box (Textbook P. 4):</div>
       <div class="pic-row"><div class="pic-text">5. a <span class="dot-blank">${k('grove')}</span> of trees</div>${ICONS.grove}</div>
       <div class="pic-row"><div class="pic-text">6. a <span class="dot-blank">${k('swarm')}</span> of bees</div>${ICONS.bees}</div>`,
      'Day 3 HW (3/5): Picture Nouns 5–6 Sentences', ICONS.learn,
      `<div class="blue-prompt">Write 1 sentence each for 5 &amp; 6:</div>
       <div class="scaffold-line">5. <span class="starter">grove of trees:</span> Birds sang in the <span class="blank-fill">${k('grove of trees.')}</span></div>
       <div class="scaffold-line">6. <span class="starter">swarm of bees:</span> A <span class="blank-fill">${k('swarm of bees flew near the hive.')}</span></div>`, isTeacher),

    sheetPair(meta, 14, T, 'DAY 3', false,
      'Day 3 CW (4/5): Let us Learn — Picture Nouns 7–8 (P. 4)', ICONS.learn,
      `<div class="blue-prompt">Fill in the blanks using the word box (Textbook P. 4):</div>
       <div class="pic-row"><div class="pic-text">7. a <span class="dot-blank">${k('choir')}</span> of boys</div>${ICONS.choir}</div>
       <div class="pic-row"><div class="pic-text">8. a <span class="dot-blank">${k('bunch')}</span> of keys</div>${ICONS.keys}</div>`,
      'Day 3 HW (4/5): Picture Nouns 7–8 Sentences', ICONS.learn,
      `<div class="blue-prompt">Write 1 sentence each for 7 &amp; 8:</div>
       <div class="scaffold-line">7. <span class="starter">choir of boys:</span> The <span class="blank-fill">${k('choir of boys sang in assembly.')}</span></div>
       <div class="scaffold-line">8. <span class="starter">bunch of keys:</span> Dadaji kept the <span class="blank-fill">${k('bunch of keys on the table.')}</span></div>`, isTeacher),

    sheetPair(meta, 15, T, 'DAY 3', false,
      'Day 3 CW (5/5): Collective Nouns Mixed Practice', ICONS.learn,
      `<div class="blue-prompt">Match each Collective Noun to its group:</div>
       <div class="scaffold-line">1. herd → <span class="dot-blank">${k('sheep/cows')}</span> &nbsp; 2. pack → <span class="dot-blank">${k('wolves')}</span> &nbsp; 3. bouquet → <span class="dot-blank">${k('flowers')}</span></div>
       <div class="scaffold-line">4. grove → <span class="dot-blank">${k('trees')}</span> &nbsp; 5. swarm → <span class="dot-blank">${k('bees')}</span> &nbsp; 6. bunch → <span class="dot-blank">${k('keys')}</span></div>`,
      'Day 3 HW (5/5): Similar Nouns + 10-Min Draw & Colour', ICONS.learn,
      `<div class="blue-prompt">Complete similar group names &amp; colour the Flower (10 Min):</div>
       <div class="scaffold-line">1. a <span class="dot-blank">${k('flock')}</span> of birds &nbsp;&nbsp; 2. a <span class="dot-blank">${k('team')}</span> of players &nbsp;&nbsp; 3. a <span class="dot-blank">${k('pride')}</span> of lions</div>
       <div class="colour-card">
         <div><strong>🎨 10-Min Draw &amp; Colour:</strong> Colour the flower &amp; draw 2 more flowers to make a <em>bouquet</em>!</div>
         ${ICONS.outlineFlower}
       </div>`, isTeacher),

    // DAY 4 (Sheets 16-20 -> 10 Worksheets)
    sheetPair(meta, 16, T, 'DAY 4', true,
      'Day 4 CW (1/5): Let us Speak — Dialogue (P. 2)', ICONS.speak,
      `<div class="dialogue-wrap">
         <div class="bubble"><em>"We have different traditions, food, festivals, and languages, but stand in unity."</em> — <strong>Bokali</strong></div>
         <div class="bubble"><em>"Yes! Bokali, together we stand in unity."</em> — <strong>Darsana</strong></div>
       </div>
       <div class="scaffold-line"><span class="starter">1. Unity:</span> Standing together as <span class="blank-fill">${k('one strong family.')}</span></div>
       <div class="scaffold-line"><span class="starter">2. Traditions:</span> Customs followed by <span class="blank-fill">${k('people over generations.')}</span></div>`,
      'Day 4 HW (1/5): Let us Speak — Word & Dictation', ICONS.speak,
      `<div class="blue-prompt">Write 4 key words from Bokali &amp; Darsana’s dialogue:</div>
       <div class="dict-grid">
         <div class="dict-item">1. ${k('<span style="color:#b91c1c;">Traditions</span>')}</div>
         <div class="dict-item">2. ${k('<span style="color:#b91c1c;">Festivals</span>')}</div>
         <div class="dict-item">3. ${k('<span style="color:#b91c1c;">Languages</span>')}</div>
         <div class="dict-item">4. ${k('<span style="color:#b91c1c;">Unity</span>')}</div>
       </div>`, isTeacher),

    sheetPair(meta, 17, T, 'DAY 4', false,
      'Day 4 CW (2/5): Personal Dialogue Completion (P. 3)', ICONS.speak,
      `<div class="blue-prompt">Complete the conversation lines about yourself (Textbook P. 3):</div>
       <div class="scaffold-line">Hello, I am <span class="blank-fill">${k('(Student Name)')}</span>.</div>
       <div class="scaffold-line">My favourite food is <span class="blank-fill">${k('Dal-Chawal / Idli / Roti-Sabzi')}</span>.</div>
       <div class="scaffold-line">My favourite festival is <span class="blank-fill">${k('Diwali / Holi / Eid')}</span>.</div>`,
      'Day 4 HW (2/5): Festival & Friend Dialogue Practice', ICONS.speak,
      `<div class="blue-prompt">Write 2 lines about your favourite festival &amp; your friend’s:</div>
       <div class="scaffold-line">In this festival, <span class="blank-fill" style="min-width:260px;">${k('we wear new clothes, share sweets, and celebrate.')}</span></div>
       <div class="scaffold-line">My friend likes <span class="blank-fill" style="min-width:260px;">${k('Holi and Pongal.')}</span></div>`, isTeacher),

    sheetPair(meta, 18, T, 'DAY 4', false,
      'Day 4 CW (3/5): Do You Know — Bees & Ants (P. 4)', ICONS.read,
      withSnip(4, `<div class="blue-prompt">Look at "Do You Know" (P. 4) &amp; answer:</div>
       <div class="scaffold-line"><strong>Q1. How do honeybees communicate?</strong><br/><span class="starter">Ans:</span> They use a <span class="blank-fill" style="min-width:160px;">${k('waggle dance.')}</span></div>
       <div class="scaffold-line"><strong>Q2. How do ants work together?</strong><br/><span class="starter">Ans:</span> They use <span class="blank-fill" style="min-width:170px;">${k('signals to find food.')}</span></div>`),
      'Day 4 HW (3/5): Nature Teamwork Mirror Practice', ICONS.read,
      `<div class="blue-prompt">Complete these lines on teamwork in nature:</div>
       <div class="scaffold-line">1. Honeybees share the location of <span class="blank-fill">${k('flowers, nectar, pollen, or water.')}</span></div>
       <div class="scaffold-line">2. Ants defend their <span class="blank-fill">${k('colony and build complex nests.')}</span></div>`, isTeacher),

    sheetPair(meta, 19, T, 'DAY 4', false,
      'Day 4 CW (4/5): Do You Know — Word Meanings & Dictation', ICONS.read,
      `<div class="blue-prompt">Word Meanings &amp; 4-Word Dictation (P. 4):</div>
       <div class="scaffold-line"><span class="starter">Nectar:</span> Sweet liquid inside <span class="blank-fill">${k('flowers')}</span>. &nbsp; <span class="starter">Colony:</span> A group of <span class="blank-fill" style="min-width:110px;">${k('ants/bees')}</span>.</div>
       <div class="dict-grid">
         <div class="dict-item">1. ${k('<span style="color:#b91c1c;">Honeybees</span>')}</div>
         <div class="dict-item">2. ${k('<span style="color:#b91c1c;">Waggle</span>')}</div>
         <div class="dict-item">3. ${k('<span style="color:#b91c1c;">Pollen</span>')}</div>
         <div class="dict-item">4. ${k('<span style="color:#b91c1c;">Colony</span>')}</div>
       </div>`,
      'Day 4 HW (4/5): Same Spelling & Meaning Revision', ICONS.read,
      `<div class="blue-prompt">Revise the 4 spellings &amp; meanings at home:</div>
       <div class="dict-grid">
         <div class="dict-item">1. ${k('<span style="color:#b91c1c;">Honeybees</span>')}</div>
         <div class="dict-item">2. ${k('<span style="color:#b91c1c;">Waggle</span>')}</div>
         <div class="dict-item">3. ${k('<span style="color:#b91c1c;">Pollen</span>')}</div>
         <div class="dict-item">4. ${k('<span style="color:#b91c1c;">Colony</span>')}</div>
       </div>
       <div class="scaffold-line">Honeybees collect <span class="blank-fill">${k('nectar and pollen from flowers.')}</span></div>`, isTeacher),

    sheetPair(meta, 20, T, 'DAY 4', false,
      'Day 4 CW (5/5): 10-Min Draw & Colour — Rainbow & Friends', ICONS.learn,
      `<div class="colour-card">
         <div style="flex:1;"><div class="blue-prompt" style="margin:0;">🎨 10-Min Draw &amp; Colour: Colour the Rainbow &amp; draw 2 friends below it!</div>
           <div class="scaffold-line" style="margin-top:5px;">Slogan: <span class="blank-fill">${k('Together We Stand, Together We Shine!')}</span></div>
         </div>
         ${ICONS.outlineRainbow}
       </div>`,
      'Day 4 HW (5/5): Draw & Describe Your Team', ICONS.learn,
      `<div class="blue-prompt">Write 3 lines about your best friends / school team:</div>
       <div class="scaffold-line">1. My team friends are <span class="blank-fill">${k('(Friend names)')}</span>.</div>
       <div class="scaffold-line">2. Together we like to <span class="blank-fill">${k('study, play, and help others.')}</span></div>`, isTeacher),

    // DAY 5 (Sheets 21-25 -> 10 Worksheets: Revision & 20-Mark Mock Test)
    sheetPair(meta, 21, T, 'DAY 5', true,
      'Day 5 CW (1/5): Chapter Vocabulary & Opposites', ICONS.learn,
      `<div class="blue-prompt">Write the opposites of these chapter words:</div>
       <div class="scaffold-line">1. strong × <span class="dot-blank">${k('weak')}</span> &nbsp;&nbsp; 2. win × <span class="dot-blank">${k('lose')}</span> &nbsp;&nbsp; 3. near × <span class="dot-blank">${k('far')}</span></div>
       <div class="scaffold-line">4. together × <span class="dot-blank">${k('alone')}</span> &nbsp;&nbsp; 5. joyful × <span class="dot-blank">${k('sad')}</span> &nbsp;&nbsp; 6. always × <span class="dot-blank">${k('never')}</span></div>`,
      'Day 5 HW (1/5): Opposites Sentence Practice', ICONS.learn,
      `<div class="blue-prompt">Use 2 pairs of opposites in simple sentences:</div>
       <div class="scaffold-line">1. (win / lose): <span class="blank-fill" style="min-width:280px;">${k('Win or lose, we always share with our team.')}</span></div>
       <div class="scaffold-line">2. (together / alone): <span class="blank-fill" style="min-width:260px;">${k('Together we are strong; alone we are weak.')}</span></div>`, isTeacher),

    sheetPair(meta, 22, T, 'DAY 5', false,
      'Day 5 CW (2/5): True / False Revision (Ch 1)', ICONS.think,
      `<div class="blue-prompt">Write [ T ] for True or [ F ] for False:</div>
       <div class="scaffold-line">1. Teamwork can overcome anything. [ ${k('<strong style="color:#b91c1c;">T</strong>', '&nbsp;&nbsp;')} ] &nbsp; 2. Share only when we win. [ ${k('<strong style="color:#b91c1c;">F</strong>', '&nbsp;&nbsp;')} ]</div>
       <div class="scaffold-line">3. India stands in unity despite different languages. [ ${k('<strong style="color:#b91c1c;">T</strong>', '&nbsp;&nbsp;')} ] &nbsp; 4. Bees use a waggle dance. [ ${k('<strong style="color:#b91c1c;">T</strong>', '&nbsp;&nbsp;')} ]</div>`,
      'Day 5 HW (2/5): Correct the False Statement', ICONS.think,
      `<div class="blue-prompt">Rewrite false statements correctly &amp; revise:</div>
       <div class="scaffold-line">1. Correct: Win or lose, we <span class="blank-fill">${k('always share.')}</span></div>
       <div class="scaffold-line">2. Ants work as a team using <span class="blank-fill">${k('signals to find food.')}</span></div>`, isTeacher),

    sheetPair(meta, 23, T, 'DAY 5', false,
      'Day 5 CW (3/5): Complete Chapter Collective Nouns Review', ICONS.learn,
      `<div class="blue-prompt">Quick Match (All 8 Textbook Pairs):</div>
       <div class="scaffold-line">1. <span class="dot-blank">${k('bundle')}</span> of sticks &nbsp; 2. <span class="dot-blank">${k('herd')}</span> of sheep &nbsp; 3. <span class="dot-blank">${k('pack')}</span> of wolves &nbsp; 4. <span class="dot-blank">${k('bouquet')}</span> of flowers</div>
       <div class="scaffold-line">5. <span class="dot-blank">${k('grove')}</span> of trees &nbsp; 6. <span class="dot-blank">${k('swarm')}</span> of bees &nbsp; 7. <span class="dot-blank">${k('choir')}</span> of boys &nbsp; 8. <span class="dot-blank">${k('bunch')}</span> of keys</div>`,
      'Day 5 HW (3/5): Memory Drill (No Word Bank)', ICONS.learn,
      `<div class="blue-prompt">Write the correct collective noun from memory:</div>
       <div class="scaffold-line">1. A <span class="dot-blank">${k('swarm')}</span> of bees &nbsp; 2. A <span class="dot-blank">${k('bunch')}</span> of keys &nbsp; 3. A <span class="dot-blank">${k('grove')}</span> of trees</div>
       <div class="scaffold-line">4. A <span class="dot-blank">${k('choir')}</span> of boys &nbsp; 5. A <span class="dot-blank">${k('herd')}</span> of sheep &nbsp; 6. A <span class="dot-blank">${k('pack')}</span> of wolves</div>`, isTeacher),

    sheetPair(meta, 24, T, 'DAY 5', false,
      'Day 5 CW (4/5): Chapter Mock Test — Part A (10 Marks)', ICONS.test,
      `<div class="blue-prompt">Q1. Word Meanings (4 Marks): (a) Overcome: <span class="blank-fill" style="min-width:150px;">${k('Defeat a difficulty')}</span> (b) Cheer: <span class="blank-fill" style="min-width:130px;">${k('Joyful shout')}</span></div>
       <div class="scaffold-line">Q2. Fill Blanks (4 Marks): (a) a <span class="dot-blank">${k('bouquet')}</span> of flowers (b) a <span class="dot-blank">${k('herd')}</span> of sheep</div>
       <div class="scaffold-line">Q3. Rhyming (2 Marks): (a) tall → <span class="dot-blank">${k('fall')}</span> (b) near → <span class="dot-blank">${k('cheer')}</span></div>`,
      'Day 5 HW (4/5): Mock Test Corrections (Part A)', ICONS.test,
      `<div class="blue-prompt">Write any misspelled words from Part A 3 times cleanly:</div>
       <div class="dict-grid">
         <div class="dict-item">1. ${k('<span style="color:#b91c1c;">bouquet</span>')}</div>
         <div class="dict-item">2. ${k('<span style="color:#b91c1c;">overcome</span>')}</div>
         <div class="dict-item">3. ${k('<span style="color:#b91c1c;">traditions</span>')}</div>
         <div class="dict-item">4. ${k('<span style="color:#b91c1c;">choir</span>')}</div>
       </div>`, isTeacher),

    sheetPair(meta, 25, T, 'DAY 5', false,
      'Day 5 CW (5/5): Chapter Mock Test — Part B (10 Marks)', ICONS.test,
      `<div class="blue-prompt">Q4. Answer in 1–2 sentences (10 Marks):</div>
       <div class="scaffold-line">1. What happens when you join hands with your team? <span class="blank-fill" style="min-width:220px;">${k('The goal comes near & we shine.')}</span></div>
       <div class="scaffold-line">2. How do honeybees share flower locations? <span class="blank-fill" style="min-width:230px;">${k('By doing a waggle dance.')}</span></div>`,
      'Day 5 HW (5/5): 10-Min Colouring + 50-Page Mastery Sign-Off', ICONS.test,
      `<div class="colour-card">
         <div><strong>🎨 10-Min Colouring:</strong> Colour the Honeybee &amp; celebrate completing all 50 pages!</div>
         ${ICONS.outlineBee}
       </div>
       <div class="do-you-know">
         <span class="dyk-tag">★ 50-PAGE CHAPTER WORKBOOK COMPLETED! (25 CW + 25 HW) ★</span><br/>
         <strong>Mock Test Score:</strong> _____ / 20 &nbsp;|&nbsp; <strong>Teacher Remarks:</strong> ______________________
       </div>`, isTeacher),
  ];

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>Class 4 Santoor Ch 1 - 50-Page Option A Workbook (${isTeacher ? 'Teacher Key' : 'Student Workbook'})</title>
<link href="https://fonts.googleapis.com/css2?family=Noto+Serif:wght@400;600;700&family=Nunito:wght@700;800;900&display=swap" rel="stylesheet">
<style>${TEMPLATE_CSS}</style>
</head>
<body>${sheets.join('\n')}</body>
</html>`;
}

async function buildOptionASample() {
  const studentUrl = 'https://worksheet.nextsem.online/class-04/english-santoor/class04_english_santoor_ch01_together_we_can_workbook.pdf';
  const teacherUrl = 'https://worksheet.nextsem.online/class-04/english-santoor/class04_english_santoor_ch01_together_we_can_teacher_key.pdf';
  const studentQr = await QRCode.toString(studentUrl, { type: 'svg', margin: 0, width: 18 });
  const teacherQr = await QRCode.toString(teacherUrl, { type: 'svg', margin: 0, width: 18 });

  const studentHtml = path.join(templateDir, 'santoor_student_worksheet_template.html');
  const teacherHtml = path.join(templateDir, 'santoor_teacher_solutions_template.html');
  const studentPdf = path.join(templateDir, 'santoor_student_worksheet_sample.pdf');
  const teacherPdf = path.join(templateDir, 'santoor_teacher_solutions_sample.pdf');

  CURRENT_QR_SVG = studentQr;
  fs.writeFileSync(studentHtml, render50PageWorkbookHtml(false), 'utf8');
  CURRENT_QR_SVG = teacherQr;
  fs.writeFileSync(teacherHtml, render50PageWorkbookHtml(true), 'utf8');

  cp.execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--no-pdf-header-footer', '--print-to-pdf=' + studentPdf, 'file:///' + studentHtml.replace(/\\/g, '/')]);
  cp.execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--no-pdf-header-footer', '--print-to-pdf=' + teacherPdf, 'file:///' + teacherHtml.replace(/\\/g, '/')]);

  console.log('Option A 50-Page (25 A4 2-up) Santoor PDFs with Permanent QR Code built successfully.');
}

buildOptionASample();
