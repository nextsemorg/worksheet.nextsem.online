const fs = require('fs');
const path = require('path');
const pdfjsLib = require('pdfjs-dist/legacy/build/pdf.js');

async function extractHeaders(filePath) {
  const data = new Uint8Array(fs.readFileSync(filePath));
  const doc = await pdfjsLib.getDocument({ data }).promise;
  console.log(`\n=================== FILE: ${path.basename(filePath)} (${doc.numPages} pages) ===================`);
  for (let i = 1; i <= Math.min(3, doc.numPages); i++) {
    const page = await doc.getPage(i);
    const textContent = await page.getTextContent();
    const str = textContent.items.map(it => it.str).join(' ').replace(/\s+/g, ' ').trim();
    console.log(`--- Page ${i} ---:`, str.slice(0, 350));
  }
}

async function run() {
  const base = 'C:/Users/Manoj/nextsemorg/bca.nextsem.online/public/BCA_NEW_Books/1st Semester/BCS-012 Basic Mathematics/Block-3 Calculus';
  for (let u = 1; u <= 4; u++) {
    await extractHeaders(`${base}/UNIT ${u}.pdf`);
  }
}
run().catch(console.error);
