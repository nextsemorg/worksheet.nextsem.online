const path = require('path');
const fs = require('fs');
const { generateInterleavedPdf } = require('./worksheet_engine.cjs');

// Example: Running on Chapter 2
const sampleDataPath = path.join(__dirname, 'sample_chapter_data.json');
let questions = [];
if (fs.existsSync(sampleDataPath)) {
  questions = JSON.parse(fs.readFileSync(sampleDataPath, 'utf8'));
}

async function runCli() {
  const args = process.argv.slice(2);
  const inputPdf = args[0] || 'C:\\Users\\Manoj\\nextsemorg\\ncert.nextsem.online\\public\\pdf\\Class 07\\7th SST part-2\\gees202.pdf';
  const outputPdf = args[1] || 'C:\\Users\\Manoj\\nextsemorg\\ncert.nextsem.online\\public\\worksheet_ch-2.pdf';
  const dataFile = args[2] || 'C:\\Users\\Manoj\\nextsemorg\\ncert.nextsem.online\\src\\data\\class7_sst_part2_ch2_32pages_workbook.json';

  let customData = questions;
  if (fs.existsSync(dataFile)) {
    customData = JSON.parse(fs.readFileSync(dataFile, 'utf8'));
  }

  console.log('--- NEXTSEM IN-SITU WORKSHEET GENERATOR CLI ---');
  console.log('Input PDF  :', inputPdf);
  console.log('Output PDF :', outputPdf);
  console.log('Data File  :', dataFile);

  await generateInterleavedPdf({
    inputPdfPath: inputPdf,
    outputPdfPath: outputPdf,
    worksheetData: customData,
    meta: {
      classGrade: "Class 7",
      subject: "Social Science",
      chapter: "Part 2 Chapter 2",
      title: "India and Her Neighbours"
    }
  });
}

runCli().catch(err => {
  console.error('Error running worksheet generator:', err);
  process.exit(1);
});
