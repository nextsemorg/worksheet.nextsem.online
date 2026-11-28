const fs = require('fs');
const { PDFDocument } = require('pdf-lib');

async function check() {
  const buf = fs.readFileSync('C:/Users/Manoj/nextsemorg/ncert.nextsem.online/public/worksheet_ch-2.pdf');
  const doc = await PDFDocument.load(buf);
  console.log('Total pages:', doc.getPageCount());
  const p1 = doc.getPage(0);
  const p2 = doc.getPage(1);
  console.log('Page 1:', p1.getWidth(), 'x', p1.getHeight());
  console.log('Page 2:', p2.getWidth(), 'x', p2.getHeight());
}

check().catch(console.error);
