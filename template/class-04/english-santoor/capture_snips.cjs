const fs = require('fs');
const path = require('path');
const http = require('http');
const cp = require('child_process');

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const pdfPath = 'c:\\Users\\Manoj\\nextsemorg\\ncert.nextsem.online\\public\\pdf\\Class 04\\English_Santoor\\desa101.pdf';
const pdfjsDir = 'c:\\Users\\Manoj\\nextsemorg\\worksheet.nextsem.online\\node_modules\\pdfjs-dist\\legacy\\build';
const outDir = path.join(__dirname, 'snips');
fs.mkdirSync(outDir, { recursive: true });

const server = http.createServer((req, res) => {
  const url = req.url.split('?')[0];
  if (url === '/pdf.mjs') {
    res.writeHead(200, { 'Content-Type': 'application/javascript' });
    return fs.createReadStream(path.join(pdfjsDir, 'pdf.mjs')).pipe(res);
  }
  if (url === '/pdf.worker.mjs') {
    res.writeHead(200, { 'Content-Type': 'application/javascript' });
    return fs.createReadStream(path.join(pdfjsDir, 'pdf.worker.mjs')).pipe(res);
  }
  if (url === '/book.pdf') {
    res.writeHead(200, { 'Content-Type': 'application/pdf' });
    return fs.createReadStream(pdfPath).pipe(res);
  }
  const pMatch = url.match(/^\/render\/(\d+)$/);
  if (pMatch) {
    const p = pMatch[1];
    res.writeHead(200, { 'Content-Type': 'text/html' });
    return res.end(`<!DOCTYPE html><html><body style="margin:0;padding:0;background:#fff;">
      <canvas id="c"></canvas>
      <script type="module">
        import * as pdfjsLib from '/pdf.mjs';
        pdfjsLib.GlobalWorkerOptions.workerSrc = '/pdf.worker.mjs';
        const pdf = await pdfjsLib.getDocument('/book.pdf').promise;
        const page = await pdf.getPage(${p});
        const vp = page.getViewport({ scale: 1.5 });
        const c = document.getElementById('c');
        c.width = vp.width; c.height = vp.height;
        await page.render({ canvasContext: c.getContext('2d'), viewport: vp }).promise;
      </script></body></html>`);
  }
  res.writeHead(404); res.end();
});

server.listen(0, '127.0.0.1', () => {
  const port = server.address().port;
  for (let p = 1; p <= 4; p++) {
    const pngPath = path.join(outDir, `desa101_p${p}.png`);
    cp.execFileSync(CHROME, [
      '--headless=new',
      '--disable-gpu',
      '--run-all-compositor-stages-before-draw',
      '--virtual-time-budget=8000',
      '--window-size=880,1220',
      '--screenshot=' + pngPath,
      `http://127.0.0.1:${port}/render/${p}`
    ]);
    console.log(`Captured page ${p}:`, fs.statSync(pngPath).size, 'bytes');
  }
  process.exit(0);
});
