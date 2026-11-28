const fs = require('fs');
const path = require('path');

// Source data for Class 7 SST Part-2 Chapter 2: India and Her Neighbours
const engDataFile = 'c:\\Users\\Manoj\\nextsemorg\\ncert.nextsem.online\\src\\data\\class7_sst_part2_ch2_32pages_workbook.json';
const engData = JSON.parse(fs.readFileSync(engDataFile, 'utf8'));

const outDir = 'c:\\Users\\Manoj\\nextsemorg\\worksheet.nextsem.online\\worksheets\\class-07\\social-science\\sst-part-2-ch-2';

// Hindi translations for key topics of Chapter 2
const hindiTopics = [
  {
    topic: "प्रस्तावना: भारत और उसके पड़ोसी देश",
    summary: "भारत और उसके पड़ोसी देशों का इतिहास, भूगोल, नदी घाटियां और संस्कृति सदियों से एक-दूसरे से जुड़ी हुई हैं। क्षेत्रीय शांति और साझा समृद्धि एक-दूसरे पर निर्भर हैं।",
    mcq: {
      q: "अध्याय 2 के अनुसार, भारत और उसके पड़ोसी देशों का भविष्य एक-दूसरे से अटूट रूप से क्यों जुड़ा हुआ है?",
      options: [
        "A) केवल आधुनिक राजमार्गों के कारण",
        "B) साझा भूगोल, नदी घाटियों, संस्कृति, व्यापार और पारिस्थितिकी के कारण",
        "C) समान आधुनिक भाषा बोलने के कारण",
        "D) एक समान सैन्य बलों के कारण"
      ],
      ans: "B) साझा भूगोल, नदी घाटियों, संस्कृति, व्यापार और पारिस्थितिकी के कारण"
    },
    fill: {
      q: "प्रस्तावना के अनुसार भारत और उसके पड़ोसियों का भविष्य ____________ रूप से आपस में जुड़ा हुआ है।",
      hint: "अटूट / गहराई से (Inextricably)",
      ans: "अटूट / गहराई से"
    },
    desc: {
      q: "प्राकृतिक भौगोलिक विशेषताएं (जैसे नदियाँ और पर्वत) भारत को पड़ोसी देशों से अलग करने के बजाय कैसे जोड़ती हैं?",
      ans: "सिंधु, गंगा, ब्रह्मपुत्र जैसी नदियाँ सीमाओं के पार बहती हैं और कृषि व जल संसाधन साझा करती हैं; खैबर व नाथू ला जैसे दर्रे ऐतिहासिक रूप से व्यापार और तीर्थयात्रा के साधन रहे हैं।"
    }
  },
  {
    topic: "पड़ोस का स्वरूप: स्थलीय बनाम समुद्री पड़ोसी",
    summary: "भारत के दो प्रकार के पड़ोसी हैं: स्थलीय सीमा साझा करने वाले (पाकिस्तान, चीन, नेपाल, भूटान, बांग्लादेश, म्यांमार, अफगानिस्तान) और समुद्री पड़ोसी (श्रीलंका, मालदीव)।",
    mcq: {
      q: "निम्न में से कौन-सा देश भारत का केवल एक समुद्री (Maritime) पड़ोसी है, जो कोई जमीनी सीमा साझा नहीं करता?",
      options: [
        "A) भूटान",
        "B) नेपाल",
        "C) मालदीव",
        "D) म्यांमार"
      ],
      ans: "C) मालदीव"
    },
    fill: {
      q: "भूमि सीमा साझा करने वाले देशों को स्थलीय पड़ोसी और समुद्र पार स्थित देशों को ____________ पड़ोसी कहते हैं।",
      hint: "सागरीय / समुद्री",
      ans: "समुद्री"
    },
    desc: {
      q: "स्थलीय और समुद्री दोनों पड़ोसियों के साथ मैत्रीपूर्ण और सहयोगात्मक संबंध बनाए रखना भारत के लिए क्यों महत्वपूर्ण है?",
      ans: "सीमा सुरक्षा, व्यापार प्रवाह, हिंद महासागर में समुद्री मार्गों की सुरक्षा, आतंकवाद नियंत्रण और क्षेत्रीय आर्थिक विकास के लिए दोनों तरह के पड़ोसियों का सहयोग अनिवार्य है।"
    }
  },
  {
    topic: "सांस्कृतिक एवं ऐतिहासिक संबंध: साझी विरासत",
    summary: "प्राचीन काल से बौद्ध धर्म, सूफी परंपराएं, व्यापारिक मार्ग (सिल्क रूट), भाषा और खानपान ने दक्षिण एशिया के देशों को एक साझी सांस्कृतिक पहचान में पिरोया है।",
    mcq: {
      q: "भारत से पड़ोसी देशों (जैसे श्रीलंका, म्यांमार, चीन) में किस प्राचीन दर्शन/धर्म का सबसे बड़ा प्रसार हुआ जिसने सांस्कृतिक सूत्र बनाए?",
      options: [
        "A) बौद्ध धर्म (Buddhism)",
        "B) रोमन कानून",
        "C) यूनानी पौराणिक कथाएं",
        "D) कन्फ्यूशीवाद"
      ],
      ans: "A) बौद्ध धर्म (Buddhism)"
    },
    fill: {
      q: "सम्राट अशोक के काल में बौद्ध धर्म का संदेश श्रीलंका और अन्य पड़ोसी क्षेत्रों में ____________ के माध्यम से भेजा गया।",
      hint: "धम्म प्रचारकों / राजदूतों",
      ans: "धम्म प्रचारकों / महेंद्र और संघमित्रा"
    },
    desc: {
      q: "प्राचीन व्यापारिक मार्गों और तीर्थयात्राओं ने भारत और उसके पड़ोसियों के बीच सांस्कृतिक आदान-प्रदान को कैसे सुगम बनाया?",
      ans: "व्यापारी, भिक्षु और विद्वान व्यापार के साथ-साथ भाषा, स्थापत्य कला, दर्शन, औषधियां और लोककथाएं एक देश से दूसरे देश ले गए, जिससे एक समग्र साझी पहचान बनी।"
    }
  },
  {
    topic: "आर्थिक सहयोग एवं क्षेत्रीय संगठन (सार्क और बिम्सटेक)",
    summary: "दक्षिण एशियाई सहयोग संगठन (SAARC) और बिम्सटेक (BIMSTEC) क्षेत्रीय व्यापार, कनेक्टिविटी, आपदा प्रबंधन और ऊर्जा सुरक्षा को बढ़ावा देने के प्रमुख मंच हैं।",
    mcq: {
      q: "सार्क (SAARC) का पूरा नाम क्या है?",
      options: [
        "A) दक्षिण एशियाई क्षेत्रीय सहयोग संगठन",
        "B) दक्षिण अफ्रीकी सहयोग परिषद",
        "C) समुद्री व्यापार सुरक्षा संगठन",
        "D) दक्षिण एशियाई वैज्ञानिक मंच"
      ],
      ans: "A) दक्षिण एशियाई क्षेत्रीय सहयोग संगठन"
    },
    fill: {
      q: "बंगाल की खाड़ी के तटीय देशों के तकनीकी और आर्थिक सहयोग समूह को संक्षेप में ____________ (BIMSTEC) कहा जाता है।",
      hint: "बिम्सटेक",
      ans: "बिम्सटेक"
    },
    desc: {
      q: "पड़ोसी देशों के बीच खुली व्यापार प्रणाली और आसान कनेक्टिविटी से आम नागरिकों को क्या लाभ मिलता है?",
      ans: "वस्तुएं और दवाइयां सस्ती मिलती हैं, पर्यटन बढ़ता है, रोजगार के अवसर पैदा होते हैं, और संकट या प्राकृतिक आपदा के समय तत्काल मानवीय सहायता पहुंचती है।"
    }
  },
  {
    topic: "पर्यावरण, नदी तंत्र एवं साझा चुनौतियाँ",
    summary: "जलवायु परिवर्तन, हिमालयी हिमनदों (Glaciers) का पिघलना, प्राकृतिक आपदाएं और साझा नदियां किसी राजनीतिक सीमा को नहीं पहचानतीं। सामूहिक सहभागिता ही एकमात्र समाधान है।",
    mcq: {
      q: "पर्यावरणीय दृष्टिकोण से भारत और उसके हिमालयी पड़ोसियों (नेपाल, भूटान) के बीच सबसे महत्वपूर्ण साझा संसाधन क्या है?",
      options: [
        "A) केवल संगमरमर खदानें",
        "B) हिमालयी जल तंत्र, नदियां और जैव विविधता",
        "C) समान औद्योगिक कारखाने",
        "D) केवल कोयला भंडार"
      ],
      ans: "B) हिमालयी जल तंत्र, नदियां और जैव विविधता"
    },
    fill: {
      q: "बाढ़ नियंत्रण और चक्रवात चेतावनी के लिए दक्षिण एशियाई देशों में ____________ साझा करना अत्यंत आवश्यक है।",
      hint: "मौसम संबंधी आंकड़े / डेटा",
      ans: "मौसम और जलविज्ञान डेटा"
    },
    desc: {
      q: "जलवायु परिवर्तन और बाढ़ की चुनौतियों से निपटने के लिए भारत और उसके पड़ोसियों को मिलकर काम करना क्यों जरूरी है?",
      ans: "क्योंकि नदियाँ और मौसम सीमाएं नहीं देखते। नेपाल या तिब्बत में अत्यधिक वर्षा का सीधा असर भारत और बांग्लादेश के मैदानी इलाकों में बाढ़ के रूप में होता है; संयुक्त पूर्व-चेतावनी प्रणाली से ही लाखों जीवन बचाए जा सकते हैं।"
    }
  }
];

function buildSst2UpHtml(items, lang = 'en') {
  const isHi = lang === 'hi';
  const pageTitle = isHi 
    ? "कक्षा 7 सामाजिक विज्ञान (भाग-2) • अध्याय 2: भारत और उसके पड़ोसी" 
    : "Class 7 Social Science (Part-2) • Chapter 2: India and Her Neighbours";
  const subTitle = isHi
    ? "2-Up लेज़र प्रिंटर अभ्यास-पुस्तिका • राष्ट्रीय शिक्षा नीति 2020 एवं NCERT पर आधारित"
    : "2-Up Laser Printer Practice Workbook • Based on NEP 2020 & NCERT";

  let sheetsHtml = '';
  const totalSheets = items.length;

  items.forEach((item, idx) => {
    const sheetNum = idx + 1;
    const p = item;

    sheetsHtml += `
    <div class="sheet-a4">
      <!-- TOP HALF: WORKSHEET A (OBJECTIVE & MCQs) -->
      <div class="half-worksheet">
        <div>
          <div class="header-band cw-band">
            <span class="badge-ws">WS ${sheetNum} (भाग A)</span>
            <div class="title-cluster">
              <div class="main-title">${pageTitle}</div>
              <div class="sub-title">${isHi ? 'विषय' : 'Topic'}: <strong>${p.topic}</strong> • ${isHi ? 'पाठ्यपुस्तक पृष्ठ' : 'NCERT Page'}: ${p.tbPage || (28 + sheetNum)}</div>
            </div>
            <div class="lang-tag">${isHi ? 'हिन्दी संस्करण' : 'ENGLISH EDITION'}</div>
          </div>
          <div class="meta-row">
            <span><strong>${isHi ? 'विद्यार्थी का नाम' : 'Student Name'}:</strong> _______________________</span>
            <span><strong>${isHi ? 'अनुक्रमांक' : 'Roll No'}:</strong> ______</span>
            <span><strong>${isHi ? 'दिनांक' : 'Date'}:</strong> ____________</span>
          </div>
          <div class="summary-box">
            📌 <strong>${isHi ? 'मुख्य सार एवं संकल्पना' : 'Key Core Concept'}:</strong> ${p.summary}
          </div>
        </div>

        <!-- SECTION A: MCQ -->
        <div class="content-box">
          <div class="q-header">
            <span>${isHi ? 'भाग 1: सही विकल्प चुनें (Multiple Choice Question)' : 'Section 1: Choose the Correct Option (MCQ)'}</span>
            <span class="marks-badge">[${isHi ? 'अंक: 2' : 'Marks: 2'}]</span>
          </div>
          <div class="q-text"><strong>Q1.</strong> ${p.mcq.q}</div>
          <div class="mcq-grid">
            ${p.mcq.options.map(opt => `
              <div class="opt-item">
                <span class="checkbox-sq"></span>
                <span>${opt}</span>
              </div>
            `).join('')}
          </div>

          <!-- SECTION B: FILL IN THE BLANK -->
          <div class="q-header" style="margin-top: 4px;">
            <span>${isHi ? 'भाग 2: रिक्त स्थान भरें (Fill in the Blank - Active Recall)' : 'Section 2: Fill in the Blank (Active Recall)'}</span>
            <span class="marks-badge">[${isHi ? 'अंक: 2' : 'Marks: 2'}]</span>
          </div>
          <div class="q-text"><strong>Q2.</strong> ${p.fill.q}</div>
          <div class="hint-text">💡 <em>${isHi ? 'संकेत' : 'Hint'}: ${p.fill.hint}</em></div>
          <div class="write-line"><strong>${isHi ? 'उत्तर' : 'Answer'}:</strong> ____________________________________________________________________</div>
        </div>

        <div class="footer-row">
          <span>${isHi ? 'शिक्षक मूल्यांकन: ★ ★ ★ ★ ★ | टिप्पणी: उत्कृष्ट / संतोषजनक' : 'Teacher Rating: ★ ★ ★ ★ ★ | Remarks: Excellent / Satisfactory'}</span>
          <span class="page-indicator">${isHi ? 'पृष्ठ' : 'Page'} ${sheetNum} of ${totalSheets} (${isHi ? 'ऊपरी भाग • वर्कशीट A' : 'Top Half • WS-A'})</span>
        </div>
      </div>

      <!-- CENTER CUT DIVIDER -->
      <div class="cut-divider">
        <span>✂ - - - - - - - - - - - - - - - ${isHi ? 'यहाँ से काटें (दो अलग अभ्यास पत्रों के लिए)' : 'CUT HERE FOR 2 SEPARATE WORKSHEETS'} - - - - - - - - - - - - - - - ✂</span>
      </div>

      <!-- BOTTOM HALF: WORKSHEET B (DESCRIPTIVE & CRITICAL THINKING) -->
      <div class="half-worksheet">
        <div>
          <div class="header-band hw-band">
            <span class="badge-ws hw-badge">WS ${sheetNum} (भाग B)</span>
            <div class="title-cluster">
              <div class="main-title">${pageTitle}</div>
              <div class="sub-title">${isHi ? 'विषय' : 'Topic'}: <strong>${p.topic}</strong> • ${isHi ? 'विश्लेषणात्मक चिंतन' : 'Critical Inquiry'}</div>
            </div>
            <div class="lang-tag" style="background:#d1fae5;color:#065f46;">${isHi ? 'गृहकार्य / अभ्यास' : 'HOMEWORK / PRACTICE'}</div>
          </div>
          <div class="meta-row">
            <span><strong>${isHi ? 'विद्यार्थी का नाम' : 'Student Name'}:</strong> _______________________</span>
            <span><strong>${isHi ? 'अनुक्रमांक' : 'Roll No'}:</strong> ______</span>
            <span><strong>${isHi ? 'दिनांक' : 'Date'}:</strong> ____________</span>
          </div>
        </div>

        <!-- SECTION C: DESCRIPTIVE -->
        <div class="content-box">
          <div class="q-header">
            <span>${isHi ? 'भाग 3: विश्लेषणात्मक प्रश्न (Descriptive & Conceptual Inquiry)' : 'Section 3: Descriptive & Conceptual Inquiry'}</span>
            <span class="marks-badge">[${isHi ? 'अंक: 5' : 'Marks: 5'}]</span>
          </div>
          <div class="q-text"><strong>Q3.</strong> ${p.descriptive ? p.descriptive.q : p.desc.q}</div>
          <div class="hint-text">✍️ <em>${isHi ? 'निर्देश: 2 से 4 वाक्यों में अपना उत्तर लिखें' : 'Instructions: Write your answer in 2 to 4 complete sentences'}</em></div>
          
          <div class="ruled-lines">
            <div class="rule-line"></div>
            <div class="rule-line"></div>
            <div class="rule-line"></div>
            <div class="rule-line"></div>
          </div>

          <div class="self-check-box">
            <strong>${isHi ? 'स्व-मूल्यांकन चेकलिस्ट' : 'Self-Assessment Checklist'}:</strong> &nbsp;&nbsp;
            <span>[ &nbsp; ] ${isHi ? 'मुख्य बिंदु शामिल हैं' : 'Key points covered'}</span> &nbsp;&nbsp;|&nbsp;&nbsp;
            <span>[ &nbsp; ] ${isHi ? 'साफ लिखावट' : 'Neat handwriting'}</span> &nbsp;&nbsp;|&nbsp;&nbsp;
            <span>[ &nbsp; ] ${isHi ? 'भौगोलिक उदाहरण दिया' : 'Geographic examples cited'}</span>
          </div>
        </div>

        <div class="footer-row">
          <span>${isHi ? 'अभिभावक / शिक्षक हस्ताक्षर: _____________________ | कुल अंक: [     / 9 ]' : 'Parent / Teacher Sign: _____________________ | Total Score: [     / 9 ]'}</span>
          <span class="page-indicator">${isHi ? 'पृष्ठ' : 'Page'} ${sheetNum} of ${totalSheets} (${isHi ? 'निचला भाग • वर्कशीट B' : 'Bottom Half • WS-B'})</span>
        </div>
      </div>
    </div>
    `;
  });

  return `<!DOCTYPE html>
<html lang="${isHi ? 'hi' : 'en'}">
<head>
<meta charset="UTF-8">
<title>${pageTitle} (${isHi ? 'हिन्दी' : 'English'} 2-Up A4 Printable)</title>
<link href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@500;600;700;800&family=Nunito:wght@600;700;800;900&display=swap" rel="stylesheet">
<style>
  @page { size: A4 portrait; margin: 0; }
  * { box-sizing: border-box; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
  body { margin: 0; padding: 0; background: #cbd5e1; font-family: 'Nunito', 'Baloo 2', -apple-system, sans-serif; color: #0f172a; line-height: 1.25; }
  .sheet-a4 { width: 210mm; height: 297mm; margin: 0 auto 10mm auto; background: #ffffff; box-shadow: 0 10px 30px rgba(0,0,0,0.18); position: relative; overflow: hidden; display: flex; flex-direction: column; justify-content: space-between; page-break-after: always; }
  @media print { body { background: #ffffff; } .sheet-a4 { margin: 0; box-shadow: none; } }
  .half-worksheet { width: 210mm; height: 145.5mm; padding: 5mm 8mm 4mm 8mm; display: flex; flex-direction: column; justify-content: space-between; box-sizing: border-box; background: #ffffff; }
  .cut-divider { height: 6mm; width: 210mm; display: flex; align-items: center; justify-content: center; border-top: 1.5px dashed #475569; border-bottom: 1.5px dashed #475569; background: #f8fafc; color: #334155; font-size: 8pt; font-weight: 800; letter-spacing: 0.8px; user-select: none; }
  .header-band { display: flex; align-items: center; justify-content: space-between; padding: 3px 8px; border-radius: 6px; border: 1.5px solid #cbd5e1; margin-bottom: 3px; }
  .cw-band { background: #eff6ff; border-color: #2563eb; }
  .hw-band { background: #f0fdf4; border-color: #059669; }
  .badge-ws { background: #1e3a8a; color: #ffffff; font-weight: 900; font-size: 9.5pt; padding: 2px 7px; border-radius: 4px; white-space: nowrap; }
  .hw-badge { background: #065f46; }
  .title-cluster { flex: 1; text-align: center; padding: 0 6px; }
  .main-title { font-family: 'Baloo 2', sans-serif; font-size: 10.5pt; font-weight: 800; color: #0f172a; line-height: 1.1; }
  .sub-title { font-size: 7.5pt; font-weight: 600; color: #475569; }
  .lang-tag { font-size: 7.5pt; font-weight: 800; color: #1e3a8a; background: #dbeafe; padding: 2px 6px; border-radius: 3px; }
  .meta-row { display: flex; justify-content: space-between; background: #f1f5f9; padding: 2px 8px; border-radius: 4px; font-size: 7.5pt; font-weight: 700; color: #334155; margin-bottom: 3px; border: 1px solid #e2e8f0; }
  .summary-box { background: #fefce8; border: 1px solid #facc15; padding: 3px 6px; border-radius: 4px; font-size: 7.5pt; color: #713f12; margin-bottom: 3px; line-height: 1.2; }
  .content-box { border: 1.5px solid #0f172a; border-radius: 6px; padding: 4px 7px; background: #ffffff; flex: 1; display: flex; flex-direction: column; justify-content: space-around; }
  .q-header { display: flex; justify-content: space-between; align-items: center; background: #0f172a; color: #ffffff; padding: 1px 6px; border-radius: 3px; font-size: 8pt; font-weight: 800; }
  .marks-badge { background: #ffffff; color: #0f172a; padding: 0 4px; border-radius: 2px; font-size: 7pt; font-weight: 900; }
  .q-text { font-size: 8pt; font-weight: 800; color: #0f172a; margin: 2px 0; }
  .mcq-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 4px; margin-bottom: 2px; }
  .opt-item { display: flex; align-items: center; gap: 5px; font-size: 7.5pt; font-weight: 700; color: #334155; background: #f8fafc; border: 1px solid #cbd5e1; padding: 2px 4px; border-radius: 3px; }
  .checkbox-sq { width: 10px; height: 10px; border: 1.5px solid #0f172a; border-radius: 2px; display: inline-block; }
  .hint-text { font-size: 7pt; color: #64748b; margin-bottom: 1px; }
  .write-line { font-size: 7.5pt; color: #0f172a; font-family: monospace; }
  .ruled-lines { margin: 4px 0; display: flex; flex-direction: column; gap: 12px; }
  .rule-line { border-bottom: 1px dashed #94a3b8; height: 1px; width: 100%; }
  .self-check-box { font-size: 7pt; color: #475569; background: #f8fafc; border: 1px solid #e2e8f0; padding: 2px 6px; border-radius: 3px; }
  .footer-row { display: flex; justify-content: space-between; align-items: center; font-size: 7.5pt; font-weight: 700; color: #64748b; padding-top: 2px; border-top: 1px solid #e2e8f0; }
  .page-indicator { font-weight: 900; color: #0f172a; background: #e2e8f0; padding: 1px 6px; border-radius: 3px; }
</style>
</head>
<body>
${sheetsHtml}
</body>
</html>`;
}

// 1. Generate English Edition: First 5 Core Topics (5 A4 Sheets = 10 Worksheets)
const engItems = engData.slice(0, 5);
const engHtml = buildSst2UpHtml(engItems, 'en');
const engFile = path.join(outDir, 'class7_sst_part2_ch2_english_5sheets_2up_a4_workbook.html');
fs.writeFileSync(engFile, engHtml, 'utf8');
console.log(`Generated English Workbook: ${engFile}`);

// 2. Generate Hindi Edition: 5 Core Topics (5 A4 Sheets = 10 Worksheets)
const hindiHtml = buildSst2UpHtml(hindiTopics, 'hi');
const hindiFile = path.join(outDir, 'class7_sst_part2_ch2_hindi_5sheets_2up_a4_workbook.html');
fs.writeFileSync(hindiFile, hindiHtml, 'utf8');
console.log(`Generated Hindi Workbook: ${hindiFile}`);

// 3. Generate Individual 2-Up Day/Sheet files in English and Hindi
engItems.forEach((it, idx) => {
  const sheetIdx = idx + 1;
  const singleHtml = buildSst2UpHtml([it], 'en');
  const fName = `class7_sst_ch2_sheet0${sheetIdx}_english_2up_a4.html`;
  fs.writeFileSync(path.join(outDir, fName), singleHtml, 'utf8');
});

hindiTopics.forEach((it, idx) => {
  const sheetIdx = idx + 1;
  const singleHtml = buildSst2UpHtml([it], 'hi');
  const fName = `class7_sst_ch2_sheet0${sheetIdx}_hindi_2up_a4.html`;
  fs.writeFileSync(path.join(outDir, fName), singleHtml, 'utf8');
});

console.log('Successfully generated all individual sheets and master workbooks for Class 7 SST Part-2 Ch-2 in both languages!');
