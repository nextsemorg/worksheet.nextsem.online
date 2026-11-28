const path = require('path');
const fs = require('fs');
const { generateInterleavedPdf } = require('../../worksheet_engine.cjs');

/**
 * Class 7 Social Science Part-2 Interleaved Worksheet Generator
 * Creates textbook + workbook interleaved PDF.
 *
 * Usage:
 *   node generate_worksheet.cjs [chNum] [inputPdf] [dataFile] [outputPdf]
 */

async function main() {
  const args = process.argv.slice(2);
  const chNum = args[0] || '2';
  
  const defaultInput = 'C:\\Users\\Manoj\\nextsemorg\\ncert.nextsem.online\\public\\pdf\\Class 07\\7th SST part-2\\gees202.pdf';
  const defaultData = path.join(__dirname, `ch-0${chNum}_data.json`);
  const defaultOutput = path.join(__dirname, `worksheet_ch-${chNum}.pdf`);

  const inputPdf = args[1] || defaultInput;
  const dataFile = args[2] || defaultData;
  const outputPdf = args[3] || defaultOutput;

  console.log(`=======================================================`);
  console.log(`Class 7 Social Science (Part-2) Worksheet Generator`);
  console.log(`Chapter: ${chNum}`);
  console.log(`Input Textbook PDF : ${inputPdf}`);
  console.log(`Worksheet Data     : ${dataFile}`);
  console.log(`Output Target PDF  : ${outputPdf}`);
  console.log(`=======================================================`);

  if (!fs.existsSync(inputPdf)) {
    console.error(`Error: Textbook PDF not found at ${inputPdf}`);
    process.exit(1);
  }

  if (!fs.existsSync(dataFile)) {
    console.error(`Error: Data JSON not found at ${dataFile}`);
    process.exit(1);
  }

  const worksheetData = JSON.parse(fs.readFileSync(dataFile, 'utf8'));

  await generateInterleavedPdf({
    inputPdfPath: inputPdf,
    outputPdfPath: outputPdf,
    worksheetData: worksheetData,
    meta: {
      classGrade: "Class 7",
      subject: "Social Science",
      book: "Part-2 (Exploring Society: India and Beyond)",
      chapter: `Chapter ${chNum}`,
      title: "India and Her Neighbours (भारत और उसके पड़ोसी)"
    }
  });

  console.log(`\nSUCCESS: Generated ${outputPdf}`);
}

main().catch(err => {
  console.error("Generator failed:", err);
  process.exit(1);
});
