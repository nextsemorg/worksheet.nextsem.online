const fs = require('fs');
const pdf = require('pdf-parse');

async function testParse() {
  const filePath = 'C:\\Users\\Manoj\\nextsemorg\\ncert.nextsem.online\\public\\pdf\\Class 09\\Ganita manjaro part 2\\iemh2dd\\iemh205.pdf';
  const dataBuffer = fs.readFileSync(filePath);
  
  // check what pdf export is
  console.log('pdf export keys:', Object.keys(pdf));
  const parseFn = typeof pdf === 'function' ? pdf : (pdf.default || pdf.PDFParser);
  
  if (typeof parseFn === 'function') {
    const data = await parseFn(dataBuffer);
    console.log('Parsed total pages:', data.numpages);
    console.log('Info:', data.info);
    fs.writeFileSync('C:\\Users\\Manoj\\nextsemorg\\worksheet.nextsem.online\\template\\iemh205_raw_text.txt', data.text, 'utf8');
    console.log('First 600 chars:\n', data.text.substring(0, 600));
  } else {
    console.log('Type of pdf is:', typeof pdf);
  }
}

testParse().catch(console.error);
