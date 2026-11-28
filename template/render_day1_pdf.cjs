const cp = require('child_process');
const fs = require('fs');

const chrome = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const htmlUrl = 'file:///C:/Users/Manoj/nextsemorg/worksheet.nextsem.online/template/day1_bridge_worksheet.html';
const pdfOut = 'C:/Users/Manoj/nextsemorg/worksheet.nextsem.online/template/day1_bridge_worksheet_2up_A4.pdf';
const pngOut = 'C:/Users/Manoj/.gemini/antigravity/brain/4ffb9970-bf86-40bf-b98e-141112f899df/day1_bridge_preview.png';

console.log('1. Generating PDF via Chrome headless...');
cp.execFileSync(chrome, [
  '--headless=new',
  '--disable-gpu',
  '--no-pdf-header-footer',
  '--print-to-pdf=' + pdfOut,
  htmlUrl
]);
console.log('PDF generated successfully! Bytes:', fs.statSync(pdfOut).size);

console.log('2. Generating High-Res Preview Screenshot...');
cp.execFileSync(chrome, [
  '--headless=new',
  '--disable-gpu',
  '--window-size=1600,1130',
  '--screenshot=' + pngOut,
  htmlUrl
]);
console.log('PNG screenshot generated successfully! Bytes:', fs.statSync(pngOut).size);

// Also copy PDF to public folder so it can be previewed or downloaded directly
const publicPdf = 'C:/Users/Manoj/nextsemorg/ncert.nextsem.online/public/worksheets/day1_bridge_worksheet_2up_A4.pdf';
fs.copyFileSync(pdfOut, publicPdf);
console.log('Copied PDF to public worksheets directory for instant link access!');
