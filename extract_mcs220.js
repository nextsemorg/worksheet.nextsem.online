const fs = require('fs');
const { PDFParse } = require('pdf-parse');

const pdfPath = 'C:\\Users\\Manoj\\nextsemorg\\NextSemMCA\\public\\assignments\\MCS-220-JULY-2026-27.pdf';
const outPath = 'C:\\Users\\Manoj\\nextsemorg\\NextSemMCA\\public\\assignments\\mcs220_text.txt';

async function run() {
  const buf = fs.readFileSync(pdfPath);
  const uint8 = new Uint8Array(buf);
  const parser = new PDFParse(uint8);
  const result = await parser.getText();
  fs.writeFileSync(outPath, result.text || JSON.stringify(result), 'utf8');
  console.log('Success! Saved length:', (result.text || '').length);
}

run().catch(console.error);
