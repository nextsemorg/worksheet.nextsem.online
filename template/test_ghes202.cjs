const fs = require('fs');
const { PDFDocument } = require('pdf-lib');

async function testPdf() {
  const filePath = 'C:\\Users\\Manoj\\nextsemorg\\ncert.nextsem.online\\public\\pdf\\Class 07\\Samaj Ka Aadhyan Bharat or uske aage Part-II\\ghes202.pdf';
  const data = fs.readFileSync(filePath);
  const doc = await PDFDocument.load(data);
  console.log('GHES202 TOTAL PAGES:', doc.getPageCount());
  for (let i = 0; i < Math.min(5, doc.getPageCount()); i++) {
    const page = doc.getPage(i);
    console.log(`Page ${i + 1}: width=${page.getWidth()}, height=${page.getHeight()}`);
  }
}

testPdf().catch(console.error);
