const fs = require("fs");
const path = require("path");
const http = require("http");
const cp = require("child_process");
const sharp = require(require.resolve("sharp", {
  paths: ["c:/Users/Manoj/nextsemorg/worksheet.nextsem.online"],
}));
const pdfjsLib = require(require.resolve("pdfjs-dist/legacy/build/pdf.js", {
  paths: ["c:/Users/Manoj/nextsemorg/worksheet.nextsem.online"],
}));

const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const SCRATCH = "C:\\Users\\Manoj\\.gemini\\antigravity\\brain\\3ae888fe-e94b-4467-b784-ad5deda772d5\\scratch";
const IMG_DIR = path.join(SCRATCH, "begla136_imgs");
fs.mkdirSync(IMG_DIR, { recursive: true });

const PDFJS_DIR = path.dirname(require.resolve("pdfjs-dist/package.json", {
  paths: ["c:/Users/Manoj/nextsemorg/worksheet.nextsem.online"],
}));

function startServer() {
  return new Promise((resolve) => {
    const srv = http.createServer((req, res) => {
      const urlObj = new URL(req.url, "http://127.0.0.1");
      const urlPath = decodeURIComponent(urlObj.pathname);
      if (req.method === "POST" && urlPath === "/save") {
        const name = urlObj.searchParams.get("name");
        const chunks = [];
        req.on("data", (c) => chunks.push(c));
        req.on("end", () => {
          const b64 = Buffer.concat(chunks).toString("utf8").replace(/^data:image\/png;base64,/, "");
          fs.writeFileSync(path.join(IMG_DIR, name), Buffer.from(b64, "base64"));
          res.writeHead(200);
          res.end("OK");
        });
        return;
      }
      let filePath;
      if (urlPath.startsWith("/pdfjs/")) {
        filePath = path.join(PDFJS_DIR, urlPath.slice("/pdfjs/".length));
      } else if (urlPath.startsWith("/imgs/")) {
        filePath = path.join(IMG_DIR, urlPath.slice("/imgs/".length));
      } else if (urlPath.startsWith("/pdfs/")) {
        filePath = path.join(SCRATCH, urlPath.slice("/pdfs/".length));
      }
      if (!filePath || !fs.existsSync(filePath)) {
        res.writeHead(404);
        return res.end("Not found");
      }
      const ext = path.extname(filePath).toLowerCase();
      const mime = ext === ".html" ? "text/html" : ext === ".js" ? "application/javascript" : ext === ".pdf" ? "application/pdf" : "application/octet-stream";
      res.writeHead(200, { "Content-Type": mime });
      fs.createReadStream(filePath).pipe(res);
    });
    srv.listen(0, "127.0.0.1", () => resolve(srv));
  });
}

async function renderAndInspect(pdfName, prefix, port) {
  const pdfPath = path.join(SCRATCH, pdfName);
  const data = new Uint8Array(fs.readFileSync(pdfPath));
  const doc = await pdfjsLib.getDocument({ data, verbosity: 0 }).promise;
  console.log(`\n=== ${pdfName} (${doc.numPages} pages) ===`);

  const prof = path.join(process.env.TEMP, `chrome_crop_${prefix}_${Date.now()}`);
  for (let p = 1; p <= doc.numPages; p++) {
    const page = await doc.getPage(p);
    const vp = page.getViewport({ scale: 1 });
    const aspect = vp.height / vp.width;
    const W = 1000;
    const H = Math.round(W * aspect);

    const html = `<!DOCTYPE html><html><body style="margin:0;padding:0;background:#fff;overflow:hidden;">
      <canvas id="c" width="${W}" height="${H}"></canvas>
      <script src="http://127.0.0.1:${port}/pdfjs/legacy/build/pdf.min.js"></script>
      <script>
        pdfjsLib.GlobalWorkerOptions.workerSrc = "http://127.0.0.1:${port}/pdfjs/legacy/build/pdf.worker.min.js";
        (async () => {
          const pdf = await pdfjsLib.getDocument({
            url: "http://127.0.0.1:${port}/pdfs/${pdfName}",
            standardFontDataUrl: "http://127.0.0.1:${port}/pdfjs/standard_fonts/",
            cMapUrl: "http://127.0.0.1:${port}/pdfjs/cmaps/",
            cMapPacked: true
          }).promise;
          const pg = await pdf.getPage(${p});
          const vp0 = pg.getViewport({ scale: 1 });
          const scale = ${W} / vp0.width;
          const vp = pg.getViewport({ scale });
          const c = document.getElementById("c");
          const ctx = c.getContext("2d");
          ctx.fillStyle = "#fff";
          ctx.fillRect(0, 0, c.width, c.height);
          await pg.render({ canvasContext: ctx, viewport: vp }).promise;
          await fetch("http://127.0.0.1:${port}/save?name=${prefix}_p${p}.png", {
            method: "POST",
            body: c.toDataURL("image/png")
          });
          document.title = "DONE";
        })();
      </script></body></html>`;

    const htmlPath = path.join(IMG_DIR, `render_${prefix}_p${p}.html`);
    const outPng = path.join(IMG_DIR, `${prefix}_p${p}.png`);
    if (fs.existsSync(outPng)) fs.unlinkSync(outPng);
    fs.writeFileSync(htmlPath, html, "utf8");
    const child = cp.spawn(CHROME, [
      "--headless=new",
      "--disable-gpu",
      `--user-data-dir=${prof}`,
      "--no-first-run",
      `http://127.0.0.1:${port}/imgs/render_${prefix}_p${p}.html`,
    ], { stdio: "ignore" });
    for (let w = 0; w < 60 && !fs.existsSync(outPng); w++) {
      await new Promise((r) => setTimeout(r, 150));
    }
    try { child.kill(); } catch {}

    const scale = W / vp.width;
    const textContent = await page.getTextContent();
    const lines = textContent.items
      .filter((it) => it.str.trim())
      .map((it) => ({
        y: Math.round((vp.height - it.transform[5]) * scale),
        str: it.str.trim(),
      }))
      .sort((a, b) => a.y - b.y);
    console.log(`Page ${p} (${W}x${H}):`);
    for (const ln of lines) {
      if (/^(1\.|2\.|3\.|4\.|5\.|6\.|7\.|Section|Note|\(a\)|\(b\)|\(e\)|×)/.test(ln.str)) {
        console.log(`  y=${ln.y}: ${ln.str}`);
      }
    }
  }
  fs.rmSync(prof, { recursive: true, force: true });
}

(async () => {
  const srv = await startServer();
  const port = srv.address().port;
  await renderAndInspect("BEGLA-136-June-2026.pdf", "j26", port);
  await renderAndInspect("BEGLA-136-Dec-2025.pdf", "d25", port);
  srv.close();
  console.log("Rendered all 8 pages via HTTP+pdfjs!");
  process.exit(0);
})();
