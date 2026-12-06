const fs = require('fs');
const path = require('path');
const { PDFDocument } = require('c:\\Users\\Manoj\\nextsemorg\\ncert.nextsem.online\\node_modules\\pdf-lib');

const WORKBOOKS = [
  {
    name: 'Class 9 Maths Ch 13',
    dir: path.join(__dirname, 'class-09', 'maths', 'linear-equations-in-two-variables'),
    cover: 'class09_maths_ch13_spiral_cover.pdf',
    targets: [
      { file: 'class09_maths_ch13_student_a4.pdf', driveId: '1ml8eXZwbURVHwDEFx3sNe6CEve6sdKiu' },
      { file: 'class09_maths_ch13_teacher_key.pdf', driveId: '109juImPHmwrT2g79uVc67zlVzr7QgJgm' }
    ]
  },
  {
    name: 'Class 11 Accountancy Ch 1',
    dir: path.join(__dirname, 'class-11', 'accountancy', 'ch01-introduction-to-accounting'),
    cover: 'class11_acc_ch01_spiral_cover.pdf',
    targets: [
      { file: 'class11_acc_ch01_student_a4.pdf', driveId: '1q7rd6auDuS9Tdxwa6bqvntCo_u3mcjj4' },
      { file: 'class11_acc_ch01_teacher_key.pdf', driveId: '1rQF1x8qVrxPLCxS3yk968gMxj3pPErb0' }
    ]
  },
  {
    name: 'Class 11 Accountancy Ch 2',
    dir: path.join(__dirname, 'class-11', 'accountancy', 'ch02-theory-base-of-accounting'),
    cover: 'class11_acc_ch02_spiral_cover.pdf',
    targets: [
      { file: 'class11_acc_ch02_student_a4.pdf', driveId: '1SyUyQv0eQwbwo3IMYVPn-0E4oWeOwC9-' },
      { file: 'class11_acc_ch02_teacher_key.pdf', driveId: '1pdw01YjbOwABHlqb6_TmhC0_d-ZgRGJl' }
    ]
  },
  {
    name: 'Class 12 History Ch 10 (1857 Revolt)',
    dir: path.join(__dirname, 'class-12', 'history', 'ch10-rebels-and-the-raj'),
    cover: 'class12_hist_ch10_rebels_spiral_cover.pdf',
    targets: [
      { file: 'class12_hist_ch10_rebels_student_a4.pdf', driveId: '1VjjvLVltgbmV-WD3MQ7jzO6S3H9tx0k3' },
      { file: 'class12_hist_ch10_rebels_teacher_key.pdf', driveId: '1gPGvs12NJSFWcFnakm9O3br2DcyBpvBF' }
    ]
  }
];

async function prependCoverIfNeeded(coverBytes, targetPath) {
  const coverDoc = await PDFDocument.load(coverBytes);
  const targetBytes = fs.readFileSync(targetPath);
  const targetDoc = await PDFDocument.load(targetBytes);

  // Guard against double-prepending if already attached (marker in PDF Subject)
  const subj = targetDoc.getSubject() || '';
  if (subj.includes('WITH_SPIRAL_COVER_P1')) {
    console.log('Already has cover P1:', path.basename(targetPath), `(${targetDoc.getPageCount()} pages)`);
    return;
  }

  const merged = await PDFDocument.create();
  const [coverPage] = await merged.copyPages(coverDoc, [0]);
  merged.addPage(coverPage);
  const bodyIndices = targetDoc.getPageIndices();
  const bodyPages = await merged.copyPages(targetDoc, bodyIndices);
  bodyPages.forEach((p) => merged.addPage(p));
  merged.setSubject('WITH_SPIRAL_COVER_P1');

  const outBytes = await merged.save();
  fs.writeFileSync(targetPath, outBytes);
  console.log('Attached Cover P1 ->', path.basename(targetPath), `(${merged.getPageCount()} pages, ${outBytes.length} bytes)`);
}

async function run() {
  for (const wb of WORKBOOKS) {
    const coverPath = path.join(wb.dir, wb.cover);
    const coverBytes = fs.readFileSync(coverPath);
    for (const t of wb.targets) {
      await prependCoverIfNeeded(coverBytes, path.join(wb.dir, t.file));
    }
  }
}

run();
