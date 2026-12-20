const path = require("path");
const sharp = require(require.resolve("sharp", {
  paths: ["c:/Users/Manoj/nextsemorg/worksheet.nextsem.online"],
}));

const IMG_DIR = "C:\\Users\\Manoj\\.gemini\\antigravity\\brain\\3ae888fe-e94b-4467-b784-ad5deda772d5\\scratch\\begla136_imgs";

async function crop(srcName, top, bottom, outName) {
  const src = path.join(IMG_DIR, srcName);
  const out = path.join(IMG_DIR, outName);
  const t = Math.max(0, top - 36);
  const b = Math.min(1545, bottom);
  await sharp(src).extract({ left: 85, top: t, width: 830, height: b - t }).toFile(out);
}

async function stitch(src1, top1, bot1, src2, top2, bot2, outName) {
  const b1 = await sharp(path.join(IMG_DIR, src1))
    .extract({ left: 85, top: top1 - 36, width: 830, height: bot1 - (top1 - 36) })
    .toBuffer();
  const b2 = await sharp(path.join(IMG_DIR, src2))
    .extract({ left: 85, top: top2 - 36, width: 830, height: bot2 - (top2 - 36) })
    .toBuffer();
  const h1 = bot1 - (top1 - 36);
  const h2 = bot2 - (top2 - 36);
  await sharp({ create: { width: 830, height: h1 + h2, channels: 3, background: "#ffffff" } })
    .composite([
      { input: b1, top: 0, left: 0 },
      { input: b2, top: h1, left: 0 },
    ])
    .png()
    .toFile(path.join(IMG_DIR, outName));
}

(async () => {
  // June 2026 (11 questions)
  await stitch("j26_p1.png", 1205, 1385, "j26_p2.png", 221, 435, "j26_q01.png");
  await crop("j26_p2.png", 455, 695, "j26_q02.png");
  await crop("j26_p2.png", 718, 830, "j26_q03.png");
  await crop("j26_p2.png", 849, 965, "j26_q04.png");
  await crop("j26_p2.png", 1202, 1360, "j26_q05.png");
  await crop("j26_p3.png", 221, 435, "j26_q06.png");
  await crop("j26_p3.png", 456, 670, "j26_q07.png");
  await crop("j26_p3.png", 690, 965, "j26_q08.png");
  await crop("j26_p3.png", 991, 1320, "j26_q09.png");
  await crop("j26_p4.png", 221, 420, "j26_q10.png");
  await crop("j26_p4.png", 441, 645, "j26_q11.png");

  // Dec 2025 (11 questions)
  await stitch("d25_p1.png", 1203, 1385, "d25_p2.png", 221, 465, "d25_q01.png");
  await crop("d25_p2.png", 490, 745, "d25_q02.png");
  await crop("d25_p2.png", 769, 865, "d25_q03.png");
  await crop("d25_p2.png", 883, 1065, "d25_q04.png");
  await crop("d25_p2.png", 1275, 1395, "d25_q05.png");
  await crop("d25_p3.png", 221, 345, "d25_q06.png");
  await crop("d25_p3.png", 366, 705, "d25_q07.png");
  await crop("d25_p3.png", 731, 1070, "d25_q08.png");
  await crop("d25_p3.png", 1096, 1315, "d25_q09.png");
  await crop("d25_p4.png", 221, 430, "d25_q10.png");
  await crop("d25_p4.png", 452, 690, "d25_q11.png");

  console.log("Cropped all 22 question screenshots!");
})();
