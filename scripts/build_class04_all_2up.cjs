const path = require('path');
const { buildSubjectPdfs } = require('./lib/class04_renderer.cjs');

const englishChapters = require('./data/class04_english_santoor.cjs');
const mathChapters = require('./data/class04_math_mela.cjs');
const evsChapters = require('./data/class04_evs_wondrous.cjs');

const BASE_OUT = 'C:\\Users\\Manoj\\.gemini\\antigravity\\brain\\82ed8e40-6c21-44fe-908f-c0bff1383ed0\\scratch\\class04_pdfs';

const jobs = [
  { key: 'english_santoor', label: 'English (Santoor)', chapters: englishChapters },
  { key: 'math_mela', label: 'Mathematics (Math Mela)', chapters: mathChapters },
  { key: 'our_wondrous_world', label: 'EVS (Our Wondrous World)', chapters: evsChapters },
];

let total = 0;
for (const job of jobs) {
  const outDir = path.join(BASE_OUT, job.key);
  const res = buildSubjectPdfs(job.chapters, job.label, outDir);
  console.log(`${job.label}: generated ${res.length} PDFs in ${outDir}`);
  total += res.length;
}
console.log(`TOTAL_PDFS=${total}`);
