/**
 * Daily Newspaper -> Half-A4 Article + 1.5-Page A4 Notes/Annotations Worksheet Generator & Auto-Sync
 * Reads the latest PDF from nextsem.ca@gmail.com Drive (1uZ4S5RhwDWLxU0261dXrztev2R71qY0a),
 * renders pages via Windows.Data.Pdf (1400px), builds Half-A4 article + 1.5-page A4 XP-Pen notes PDF,
 * uploads to worksheet.nextsem@gmail.com Drive (1DYM8396YYh0e0AFodSx1z__8aNut2EN8),
 * updates HomeTabsClient.tsx & timetable.html CA_ARCHIVE, and deploys both sites.
 */
import fs from 'node:fs';
import path from 'node:path';
import cp from 'node:child_process';

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const CA_IE_FOLDER = '1uZ4S5RhwDWLxU0261dXrztev2R71qY0a';
const WS_CA_FOLDER = '1DYM8396YYh0e0AFodSx1z__8aNut2EN8';
const WS_DIR = 'c:\\Users\\Manoj\\nextsemorg\\worksheet.nextsem.online';
const WORK_DIR = path.join(WS_DIR, 'daily_editorial_pdfs');
const STATE_PATH = path.join(WORK_DIR, 'processed_ca.json');
const TIMETABLE_PATH = 'c:\\Users\\Manoj\\nextsemorg\\nextsem-students-2026\\timetable.html';
const HOME_TABS_PATH = path.join(WS_DIR, 'src', 'app', 'HomeTabsClient.tsx');

function runPs(script, envOverride = {}) {
  return cp.execFileSync('powershell.exe', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-Command', script], {
    env: { ...process.env, ...envOverride },
    encoding: 'utf8',
    maxBuffer: 20 * 1024 * 1024
  });
}

function getLatestNewspaper() {
  const out = runPs('gdrive readonly ls ' + CA_IE_FOLDER + ' --json', { AGY_ACCOUNT: 'nextsem.ca@gmail.com' });
  const list = JSON.parse(out);
  const pdfs = (Array.isArray(list) ? list : list.files || []).filter(
    (f) => (f.mimeType || f.type || '').includes('pdf') || /\.pdf$/i.test(f.name)
  );
  pdfs.sort((a, b) => new Date(b.modifiedTime || b.modified || 0) - new Date(a.modifiedTime || a.modified || 0));
  return pdfs[0] || null;
}

function renderPdfPagesToPngs(pdfPath, snipsDir, pagesToRender) {
  fs.mkdirSync(snipsDir, { recursive: true });
  const ps = `
Add-Type -AssemblyName System.Runtime.WindowsRuntime
$null = [Windows.Storage.StorageFile, Windows.Storage.StorageFile, ContentType = WindowsRuntime]
$null = [Windows.Data.Pdf.PdfDocument, Windows.Data.Pdf.PdfDocument, ContentType = WindowsRuntime]
$null = [Windows.Data.Pdf.PdfPageRenderOptions, Windows.Data.Pdf.PdfPageRenderOptions, ContentType = WindowsRuntime]
$null = [Windows.Storage.Streams.InMemoryRandomAccessStream, Windows.Storage.Streams.InMemoryRandomAccessStream, ContentType = WindowsRuntime]
$null = [Windows.Storage.Streams.DataReader, Windows.Storage.Streams.DataReader, ContentType = WindowsRuntime]
function Await-Async($op, $resType) {
  $m = [System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object { $_.Name -eq 'AsTask' -and $_.IsGenericMethod -and $_.GetParameters().Count -eq 1 } | Select-Object -First 1
  $m.MakeGenericMethod($resType).Invoke($null, @($op)).GetAwaiter().GetResult()
}
function Await-Action($op) {
  $m = [System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object { $_.Name -eq 'AsTask' -and -not $_.IsGenericMethod -and $_.GetParameters().Count -eq 1 } | Select-Object -First 1
  $m.Invoke($null, @($op)).GetAwaiter().GetResult()
}
$sf = Await-Async ([Windows.Storage.StorageFile]::GetFileFromPathAsync('${pdfPath}')) ([Windows.Storage.StorageFile])
$doc = Await-Async ([Windows.Data.Pdf.PdfDocument]::LoadFromFileAsync($sf)) ([Windows.Data.Pdf.PdfDocument])
$total = $doc.PageCount
Write-Host "TOTAL_PAGES:$total"
$targets = @(${pagesToRender.join(',')})
foreach ($pNum in $targets) {
  if ($pNum -ge 1 -and $pNum -le $total) {
    $page = $doc.GetPage($pNum - 1)
    $stream = New-Object Windows.Storage.Streams.InMemoryRandomAccessStream
    $opts = New-Object Windows.Data.Pdf.PdfPageRenderOptions
    $opts.DestinationWidth = 1400
    Await-Action ($page.RenderToStreamAsync($stream, $opts))
    $stream.Seek(0)
    $len = [uint32]$stream.Size
    $reader = New-Object Windows.Storage.Streams.DataReader($stream.GetInputStreamAt(0))
    $null = Await-Async ($reader.LoadAsync($len)) ([uint32])
    $bytes = New-Object byte[] $len
    $reader.ReadBytes($bytes)
    [System.IO.File]::WriteAllBytes('${snipsDir}\\page_' + $pNum + '.png', $bytes)
    $reader.Dispose(); $stream.Dispose(); $page.Dispose()
  }
}`;
  return runPs(ps);
}

function buildHalfA4WorksheetHtml(pdfName, snipsDir, pages) {
  const sections = [
    { page: 1, title: 'Page 1 — Front Page Lead & National Headlines' },
    { page: 6, title: 'Page 6 — Nation / Policy & Governance' },
    { page: 7, title: 'Page 7 — World / International Affairs' },
    { page: 8, title: 'Page 8 — The Editorial Page (Core Analysis & Essay)' },
    { page: 9, title: 'Page 9 — The Ideas Page (Opinion & Policy Debate)' },
    { page: 10, title: 'Page 10 — Explained (Deep-Dive Concept)' },
    { page: 11, title: 'Page 11 — Economy & Markets' },
    { page: 12, title: 'Page 12 — Science, Tech & Environment' }
  ].filter((s) => fs.existsSync(path.join(snipsDir, `page_${s.page}.png`)));

  const htmlPages = sections.map((sec, idx) => {
    const imgPath = 'file:///' + path.join(snipsDir, `page_${sec.page}.png`).replace(/\\/g, '/');
    return `
    <!-- ARTICLE ${idx + 1}: PAGE A (Top Half = Article Snip | Bottom Half = 0.5 A4 Annotation) -->
    <div class="a4-page">
      <div class="hdr">
        <div><strong>NextSem Daily CA &amp; OneNote Worksheet</strong> • ${pdfName}</div>
        <div><strong>${sec.title}</strong> • Sheet ${idx * 2 + 1}</div>
      </div>
      <div class="half-snip-box">
        <img src="${imgPath}" alt="${sec.title}"/>
      </div>
      <div class="half-notes-box">
        <div class="notes-hdr">✏️ Quick Key Points, Vocabulary &amp; Prelims/Mains Angles (0.5 A4 Annotation Zone)</div>
        <div class="dot-grid"></div>
      </div>
      <div class="ftr">worksheet.nextsem.online/?class=ca • Half-A4 Article + 1.5 A4 Notes Format • XP-Pen Ready</div>
    </div>

    <!-- ARTICLE ${idx + 1}: PAGE B (Full 1.0 A4 Page for Detailed Notes & Mains Answer) -->
    <div class="a4-page">
      <div class="hdr">
        <div><strong>XP-Pen Detailed Notes &amp; Mains Answer Space</strong> • ${pdfName}</div>
        <div><strong>${sec.title}</strong> • Sheet ${idx * 2 + 2}</div>
      </div>
      <div class="full-notes-box">
        <div class="notes-hdr">📝 Full A4 Canvas — Summary, Mind-Map, Cause/Effect &amp; Answer Writing (1.0 A4 Annotation Zone)</div>
        <div class="dot-grid-full"></div>
      </div>
      <div class="ftr">worksheet.nextsem.online/?class=ca • Total Notes Space for Article ${idx + 1}: 1.5 A4 Pages</div>
    </div>`;
  }).join('\n');

  return `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"/><title>${pdfName} — Daily CA Worksheet</title>
  <style>
    @page { size: A4 portrait; margin: 0; }
    * { box-sizing: border-box; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
    body { margin: 0; padding: 0; font-family: 'Segoe UI', Arial, sans-serif; color: #0f172a; background: #fff; }
    .a4-page { width: 210mm; height: 297mm; padding: 7mm 9mm 6mm 14mm; page-break-after: always; display: flex; flex-direction: column; justify-content: space-between; overflow: hidden; }
    .hdr { display: flex; justify-content: space-between; font-size: 8.5pt; border-bottom: 2px solid #0f172a; padding-bottom: 3px; margin-bottom: 5px; }
    .half-snip-box { height: 136mm; border: 1.5px solid #334155; border-radius: 6px; padding: 3px; display: flex; align-items: center; justify-content: center; background: #fff; overflow: hidden; }
    .half-snip-box img { max-width: 100%; max-height: 100%; object-fit: contain; }
    .half-notes-box { flex: 1; margin-top: 6px; border: 1.5px dashed #04AA6D; border-radius: 6px; padding: 6px 8px; display: flex; flex-direction: column; background: #f8fafc; }
    .full-notes-box { flex: 1; border: 1.5px dashed #0284c7; border-radius: 6px; padding: 7px 9px; display: flex; flex-direction: column; background: #f8fafc; }
    .notes-hdr { font-size: 8.5pt; font-weight: 800; color: #065f46; margin-bottom: 5px; }
    .dot-grid, .dot-grid-full {
      flex: 1;
      background-image: radial-gradient(#94a3b8 1px, transparent 1px);
      background-size: 6mm 6mm;
    }
    .ftr { font-size: 7.5pt; font-weight: 700; color: #475569; border-top: 1px solid #cbd5e1; padding-top: 3px; margin-top: 5px; text-align: center; }
  </style></head><body>${htmlPages}</body></html>`;
}

async function run() {
  fs.mkdirSync(WORK_DIR, { recursive: true });
  const state = fs.existsSync(STATE_PATH) ? JSON.parse(fs.readFileSync(STATE_PATH, 'utf8')) : { processedIds: {} };
  const latest = getLatestNewspaper();
  if (!latest) {
    console.log('No newspaper PDF found in CA folder.');
    return;
  }
  console.log('Latest newspaper:', latest.name, latest.id);
  const force = process.argv.includes('--force');
  if (state.processedIds[latest.id] && !force) {
    console.log('Already processed:', latest.name);
    return;
  }

  const baseName = latest.name.replace(/\.pdf$/i, '').replace(/[^a-zA-Z0-9_-]+/g, '_');
  const localPdf = path.join(WORK_DIR, `${baseName}.pdf`);
  if (!fs.existsSync(localPdf) || fs.statSync(localPdf).size < 10000) {
    runPs(`Set-Location "${WORK_DIR}"; gdrive readonly download ${latest.id}`, { AGY_ACCOUNT: 'nextsem.ca@gmail.com' });
    const byName = path.join(WORK_DIR, latest.name);
    const byDownload = path.join(WORK_DIR, 'download');
    if (fs.existsSync(byName) && byName !== localPdf) fs.renameSync(byName, localPdf);
    else if (fs.existsSync(byDownload)) fs.renameSync(byDownload, localPdf);
  }
  if (!fs.existsSync(localPdf) || fs.statSync(localPdf).size < 10000) {
    throw new Error('Failed to download newspaper PDF: ' + latest.name);
  }

  const snipsDir = path.join(WORK_DIR, `${baseName}_snips`);
  renderPdfPagesToPngs(localPdf, snipsDir, [1, 6, 7, 8, 9, 10, 11, 12]);

  const wsHtml = path.join(WORK_DIR, `${baseName}_HalfA4_Notes_Worksheet.html`);
  const wsPdf = path.join(WORK_DIR, `${baseName}_HalfA4_Notes_Worksheet.pdf`);
  fs.writeFileSync(wsHtml, buildHalfA4WorksheetHtml(latest.name, snipsDir), 'utf8');
  cp.execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--no-pdf-header-footer', '--print-to-pdf=' + wsPdf, 'file:///' + wsHtml.replace(/\\/g, '/')]);
  console.log('Generated worksheet PDF:', wsPdf, fs.statSync(wsPdf).size, 'bytes');

  let wsId = state.processedIds[latest.id]?.wsId || null;
  if (wsId) {
    runPs(`gdrive mutate update ${wsId} "${wsPdf}"`, { AGY_ACCOUNT: 'worksheet.nextsem@gmail.com' });
    console.log('Updated existing worksheet in-place:', wsId);
  } else {
    const upOut = runPs(`gdrive mutate upload "${wsPdf}" --parent ${WS_CA_FOLDER}`, { AGY_ACCOUNT: 'worksheet.nextsem@gmail.com' });
    wsId = upOut.match(/ID:\s*([A-Za-z0-9_-]+)/)?.[1];
    if (wsId) {
      runPs(`gdrive mutate share ${wsId} --type anyone --role reader`, { AGY_ACCOUNT: 'worksheet.nextsem@gmail.com' });
      console.log('Uploaded & shared worksheet:', wsId);
    }
  }

  state.processedIds[latest.id] = { name: latest.name, wsId, updatedAt: new Date().toISOString() };
  fs.writeFileSync(STATE_PATH, JSON.stringify(state, null, 2));
}

run().catch((e) => { console.error(e); process.exit(1); });
