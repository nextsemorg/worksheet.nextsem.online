const fs = require("fs");
const path = require("path");
const cp = require("child_process");
const QRCode = require("c:\\Users\\Manoj\\nextsemorg\\ncert.nextsem.online\\node_modules\\qrcode");

const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const OUT_DIR = "C:\\Users\\Manoj\\.gemini\\antigravity\\brain\\3ae888fe-e94b-4467-b784-ad5deda772d5\\scratch";
const DRIVE_FOLDER_URL = "https://drive.google.com/drive/folders/1ktWE0zhOpFpPMnAXostjai-o8Zs45nCr";

const logoSvg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="18" height="18" style="vertical-align: middle; flex-shrink: 0;">
  <rect x="6" y="6" width="88" height="88" rx="20" fill="#0f172a" stroke="#04AA6D" stroke-width="4" />
  <path d="M 26 72 V 28 L 48 72 V 28" fill="none" stroke="#04AA6D" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M 76 38 C 76 27, 56 27, 56 39 C 56 50, 76 50, 76 62 C 76 73, 56 73, 56 64" fill="none" stroke="#FFFFFF" stroke-width="9" stroke-linecap="round" />
</svg>`;

const QUESTIONS = [
  {
    qNo: "Q1",
    typeEn: "Answer in 100–150 words",
    typeHi: "उत्तर दीजिए (लगभग 100 से 150 शब्दों में)",
    qEn: "What were the ideals expressed in the Objectives Resolution?",
    qHi: "उद्देश्य प्रस्ताव में किन आदर्शों पर ज़ोर दिया गया था?"
  },
  {
    qNo: "Q2",
    typeEn: "Answer in 100–150 words",
    typeHi: "उत्तर दीजिए (लगभग 100 से 150 शब्दों में)",
    qEn: "How was the term minority defined by different groups?",
    qHi: "विभिन्न समूह ‘अल्पसंख्यक’ शब्द को किस तरह परिभाषित कर रहे थे?"
  },
  {
    qNo: "Q3",
    typeEn: "Answer in 100–150 words",
    typeHi: "उत्तर दीजिए (लगभग 100 से 150 शब्दों में)",
    qEn: "What were the arguments in favour of greater power to the provinces?",
    qHi: "प्रांतों के लिए ज़्यादा शक्तियों के पक्ष में क्या तर्क दिए गए?"
  },
  {
    qNo: "Q4",
    typeEn: "Answer in 100–150 words",
    typeHi: "उत्तर दीजिए (लगभग 100 से 150 शब्दों में)",
    qEn: "Why did Mahatma Gandhi think Hindustani should be the national language?",
    qHi: "महात्मा गाँधी को ऐसा क्यों लगता था कि हिंदुस्तानी राष्ट्रीय भाषा होनी चाहिए?"
  },
  {
    qNo: "Q5",
    typeEn: "Write a short essay (250–300 words)",
    typeHi: "लघु निबंध लिखिए (लगभग 250 से 300 शब्दों में)",
    qEn: "What historical forces shaped the vision of the Constitution?",
    qHi: "वे कौन सी ऐतिहासिक ताकतें थीं जिन्होंने संविधान का स्वरूप तय किया?"
  },
  {
    qNo: "Q6",
    typeEn: "Write a short essay (250–300 words)",
    typeHi: "लघु निबंध लिखिए (लगभग 250 से 300 शब्दों में)",
    qEn: "Discuss the different arguments made in favour of protection of the oppressed groups.",
    qHi: "दमित समूहों की सुरक्षा के पक्ष में किए गए विभिन्न दावों पर चर्चा कीजिए।"
  },
  {
    qNo: "Q7",
    typeEn: "Write a short essay (250–300 words)",
    typeHi: "लघु निबंध लिखिए (लगभग 250 से 300 शब्दों में)",
    qEn: "What connection did some of the members of the Constituent Assembly make between the political situation of the time and the need for a strong Centre?",
    qHi: "संविधान सभा के कुछ सदस्यों ने उस समय की राजनीतिक परिस्थिति और एक मज़बूत केंद्र सरकार की ज़रूरत के बीच क्या संबंध देखा?"
  },
  {
    qNo: "Q8",
    typeEn: "Write a short essay (250–300 words)",
    typeHi: "लघु निबंध लिखिए (लगभग 250 से 300 शब्दों में)",
    qEn: "How did the Constituent Assembly seek to resolve the language controversy?",
    qHi: "संविधान सभा ने भाषा के विवाद को हल करने के लिए क्या रास्ता निकाला?"
  },
  {
    qNo: "Q9",
    typeEn: "Map Work",
    typeHi: "मानचित्र कार्य",
    qEn: "On a present-day political map of India, indicate the different languages spoken in each state and mark out the one that is designated as the language for official communication. Compare the present map with a map of the early 1950s. What differences do you find? Do the differences tell you anything about the relationship between language and the organisation of the states?",
    qHi: "वर्तमान भारत के राजनीतिक मानचित्र पर यह दिखाइए कि प्रत्येक राज्य में कौन-कौन सी भाषाएँ बोली जाती हैं। इन राज्यों की राजभाषा को चिह्नित कीजिए। इस मानचित्र की तुलना 1950 के दशक के प्रारंभ के मानचित्र से कीजिए। दोनों मानचित्रों में आप क्या अंतर पाते हैं? क्या इन अंतरों से आपको भाषा और राज्यों के आयोजन के संबंधों के बारे में कुछ पता चलता है?"
  },
  {
    qNo: "Q10",
    typeEn: "Project Work",
    typeHi: "परियोजना कार्य",
    qEn: "Choose any one important constitutional change that has happened in recent years. Find out why the change was made, what different arguments were put forward for the change, and the historical background to the change. Look at the Constituent Assembly Debates to see how the issue was discussed at that time. Write about your findings.",
    qHi: "हाल के वर्षों के किसी एक महत्वपूर्ण संवैधानिक परिवर्तन को चुनिए। पता लगाइए कि यह परिवर्तन क्यों हुआ, परिवर्तन के पीछे कौन-कौन से तर्क दिए गए और परिवर्तन की ऐतिहासिक पृष्ठभूमि क्या थी? संविधान सभा की चर्चाओं को देखकर पता लगाइए कि मुद्दे पर उस वक्त कैसे चर्चा की गई। अपनी खोज पर संक्षिप्त रिपोर्ट लिखिए।"
  },
  {
    qNo: "Q11",
    typeEn: "Project Work",
    typeHi: "परियोजना कार्य",
    qEn: "Compare the Constitution of America, France or South Africa with the Indian Constitution, focusing on any two of the following themes: secularism, minority rights, relations between the Centre and the states. Find out how these differences and similarities are linked to the histories of the regions.",
    qHi: "भारतीय संविधान की तुलना संयुक्त राज्य अमेरिका अथवा फ्रांस अथवा दक्षिणी अफ्रीका के संविधान से कीजिए। ऐसा करते हुए निम्नलिखित में से किन्हीं दो विषयों पर गौर कीजिए: धर्मनिरपेक्षता, अल्पसंख्यक समुदायों के अधिकार और केंद्र एवं राज्यों के बीच संबंध। यह पता लगाइए कि इन संविधानों में अंतर और समानताएँ किस तरह से उनके क्षेत्रों के इतिहासों से जुड़ी हुई हैं।"
  }
];

const CSS = `
  @page { size: A4 portrait; margin: 0; }
  * { box-sizing: border-box; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
  body { margin: 0; padding: 0; background: #fff; font-family: 'Plus Jakarta Sans', 'Noto Sans Devanagari', 'Nirmala UI', Arial, sans-serif; color: #0f172a; }
  .sheet-page {
    width: 210mm; height: 297mm; margin: 0 auto; padding: 6mm 9mm 5mm 16mm;
    background: #fff; page-break-after: always; page-break-inside: avoid; overflow: hidden;
    display: flex; flex-direction: column; justify-content: space-between;
    position: relative;
  }
  .punch { position: absolute; left: 5mm; top: 8mm; bottom: 8mm; width: 6mm; border-right: 1.5px dashed #94a3b8; }

  .hdr { display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid #0f172a; padding-bottom: 4px; margin-bottom: 6px; }
  .badge { border: 1.5px solid #0f172a; padding: 2px 8px; border-radius: 4px; font-size: 7.5pt; font-weight: 900; background: #f0fdf4; color: #065f46; }
  .cov-hero { border: 2px solid #0f172a; border-left: 5px solid #04AA6D; border-radius: 8px; padding: 13px 15px; margin: 10px 0; background: #f8fafc; display: flex; justify-content: space-between; align-items: center; gap: 12px; }
  .cov-idx { border: 1.5px solid #0f172a; border-radius: 6px; padding: 10px 12px; }
  .cov-idx h3 { margin: 0 0 6px 0; font-size: 10pt; font-weight: 900; text-transform: uppercase; }
  .cov-list { display: grid; gap: 4px; font-size: 8.2pt; font-weight: 700; }
  .cov-own { border: 1.5px solid #0f172a; border-radius: 6px; padding: 10px 14px; display: grid; grid-template-columns: 1fr 1fr; gap: 8px 18px; font-size: 9pt; font-weight: 800; margin-top: 8px; }
  .ln { border-bottom: 1px solid #0f172a; height: 16px; }

  .half-block {
    height: 134mm;
    display: flex;
    flex-direction: column;
    gap: 5px;
    padding: 3px 0;
  }
  .half-divider {
    border-top: 2px dashed #475569;
    position: relative;
    margin: 2px 0;
    text-align: center;
  }
  .half-divider span {
    position: relative;
    top: -8px;
    background: #fff;
    padding: 0 8px;
    font-size: 7pt;
    font-weight: 800;
    color: #475569;
    letter-spacing: 0.05em;
  }
  .sec-bar {
    background: #0f172a; color: #fff; padding: 3.5px 9px; border-radius: 4px;
    font-size: 8.3pt; font-weight: 800; display: flex; justify-content: space-between; align-items: center;
  }
  .sec-bar.hi { background: #1e3a8a; }
  .lang-pill { background: #10b981; color: #0f172a; padding: 1px 6px; border-radius: 3px; font-size: 7pt; font-weight: 900; }
  .lang-pill.hi { background: #fde047; color: #0f172a; }

  .q-card {
    border: 1.5px solid #0f172a;
    border-radius: 5px;
    padding: 6px 10px;
    background: #f8fafc;
    font-size: 9.2pt;
    font-weight: 800;
    line-height: 1.38;
  }
  .q-card.hi {
    border-color: #1e3a8a;
    background: #eff6ff;
  }
  .ans-space {
    flex: 1;
    border: 1.2px dashed #64748b;
    border-radius: 5px;
    padding: 5px 9px;
    font-size: 7.5pt;
    font-weight: 700;
    color: #64748b;
    background-image: repeating-linear-gradient(to bottom, transparent, transparent 7.2mm, #cbd5e1 7.2mm, #cbd5e1 7.5mm);
  }
  .ftr { display: flex; justify-content: space-between; align-items: center; border-top: 1.5px solid #0f172a; padding-top: 2px; font-size: 7.2pt; font-weight: 800; color: #334155; }
`;

function renderCover(qrSvg) {
  const totalPages = QUESTIONS.length + 1;
  const rows = QUESTIONS.map((q, i) => `<div>• <strong>P.${i + 2} (${q.qNo}):</strong> ${q.qEn}</div>`).join("");
  return `
  <div class="sheet-page">
    <div class="punch"></div>
    <div>
      <div class="hdr">
        <div style="display:flex;align-items:center;gap:8px;">
          ${logoSvg}
          <div>
            <div style="font-size:13pt;font-weight:900;">NCERT WS by NextSem</div>
            <div style="font-size:8.5pt;font-weight:800;color:#475569;">Class 12 History (Part III • Chapter 4) • Bilingual Practice Workbook</div>
          </div>
        </div>
        <span class="badge">TOP: ENGLISH • BOTTOM: हिन्दी</span>
      </div>

      <div class="cov-hero">
        <div>
          <div style="font-size:9pt;font-weight:900;color:#065f46;letter-spacing:0.05em;">CLASS 12 HISTORY PART III • CH 4 (lehs304 / lhhs304) • QUESTIONS + ANSWER SPACE</div>
          <h1 style="margin:4px 0 6px 0;font-size:19pt;font-weight:900;line-height:1.15;">Framing the Constitution / संविधान का निर्माण</h1>
          <div style="font-size:9pt;font-weight:700;color:#334155;">Each A4 Page Divided Horizontally: Top Half in English • Bottom Half in हिन्दी — Official NCERT Questions Only with Ruled Space for Answers (${QUESTIONS.length} Questions)</div>
        </div>
        <div style="width:74px;height:74px;border:1.5px solid #0f172a;padding:3px;background:#fff;border-radius:6px;flex-shrink:0;">${qrSvg}</div>
      </div>

      <div class="cov-idx">
        <h3>Master Index — ${QUESTIONS.length} Bilingual Question Sheets (Page 2 to Page ${totalPages})</h3>
        <div class="cov-list">${rows}</div>
      </div>
    </div>

    <div>
      <div class="cov-own">
        <div>Student Name / नाम: <div class="ln"></div></div>
        <div>Class / Roll No: <div class="ln"></div></div>
        <div>Subject: Class 12 History (Part III, Ch 4)</div>
        <div>Author: Er. Manoj Kumar • NextSem Academy</div>
      </div>
      <div class="ftr" style="margin-top:8px;">
        <span>NCERT WS by NextSem • Spiral Margin: 16mm • Full A4 (English + हिन्दी)</span>
        <span>Page 1 of ${totalPages}</span>
      </div>
    </div>
  </div>`;
}

function renderPages() {
  const totalPages = QUESTIONS.length + 1;
  return QUESTIONS.map((q, idx) => {
    const pageNo = idx + 2;
    return `
    <div class="sheet-page">
      <div class="punch"></div>

      <!-- TOP HALF: ENGLISH -->
      <div class="half-block">
        <div class="sec-bar">
          <span>${logoSvg} &nbsp; Class 12 History (Part III • Ch 4) • ${q.qNo} (${q.typeEn})</span>
          <span class="lang-pill">ENGLISH</span>
        </div>
        <div class="q-card">${q.qNo}. ${q.qEn}</div>
        <div class="ans-space">Answer Space (Write your answer in English here)</div>
      </div>

      <div class="half-divider"><span>ENGLISH (TOP) &nbsp;▲&nbsp;|&nbsp;▼&nbsp; हिन्दी (BOTTOM)</span></div>

      <!-- BOTTOM HALF: HINDI -->
      <div class="half-block">
        <div class="sec-bar hi">
          <span>कक्षा 12 इतिहास (भाग 3 • अध्याय 4) • ${q.qNo} (${q.typeHi})</span>
          <span class="lang-pill hi">हिन्दी</span>
        </div>
        <div class="q-card hi">${q.qNo}. ${q.qHi}</div>
        <div class="ans-space">उत्तर लिखने का स्थान (अपना उत्तर हिन्दी में यहाँ लिखें)</div>
      </div>

      <div class="ftr">
        <span>NCERT WS by NextSem • Class 12 History Part III Ch 4 • English + हिन्दी</span>
        <span>Page ${pageNo} of ${totalPages}</span>
      </div>
    </div>`;
  }).join("");
}

(async () => {
  const qrSvg = await QRCode.toString(DRIVE_FOLDER_URL, { type: "svg", margin: 0 });
  const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${CSS}</style></head><body>${renderCover(qrSvg)}${renderPages()}</body></html>`;
  const htmlPath = path.join(OUT_DIR, "class12_history_part3_ch4_bilingual_questions_a4.html");
  const pdfPath = path.join(OUT_DIR, "class12_history_part3_ch4_bilingual_questions_a4.pdf");
  fs.writeFileSync(htmlPath, html, "utf8");
  const prof = path.join(process.env.TEMP, "chrome_c12h4_" + Date.now());
  cp.execFileSync(CHROME, ["--headless=new", "--disable-gpu", `--user-data-dir=${prof}`, "--no-pdf-header-footer", `--print-to-pdf=${pdfPath}`, "file:///" + htmlPath.replace(/\\/g, "/")], { stdio: "inherit" });
  fs.rmSync(prof, { recursive: true, force: true });
  console.log("Built Class 12 History Ch 4:", pdfPath, fs.statSync(pdfPath).size, "bytes");
})();
