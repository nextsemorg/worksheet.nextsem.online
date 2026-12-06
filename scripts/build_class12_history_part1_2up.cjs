const fs = require('fs');
const path = require('path');
const cp = require('child_process');

const OUT_DIR = path.resolve(__dirname, '../worksheets/class-12/history');
fs.mkdirSync(OUT_DIR, { recursive: true });
const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

const BASE_CSS = `
  @page { size: A4 portrait; margin: 0; }
  * { box-sizing: border-box; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
  body { margin: 0; padding: 0; background: #e2e8f0; font-family: 'Segoe UI', 'Noto Sans Devanagari', system-ui, sans-serif; color: #0f172a; line-height: 1.24; }
  .sheet-a4 { width: 210mm; height: 297mm; margin: 0 auto 8mm auto; background: #fff; display: flex; flex-direction: column; justify-content: space-between; page-break-after: always; overflow: hidden; }
  @media print { body { background: #fff; } .sheet-a4 { margin: 0; } }
  .half-ws { width: 210mm; height: 145.5mm; padding: 4.5mm 8.5mm 3.5mm 8.5mm; display: flex; flex-direction: column; justify-content: space-between; background: #fff; }
  .cut-line { height: 6mm; width: 210mm; display: flex; align-items: center; justify-content: center; border-top: 1.5px dashed #475569; border-bottom: 1.5px dashed #475569; background: #f1f5f9; font-size: 7.8pt; font-weight: 800; color: #334155; }
  .hdr { display: flex; align-items: center; justify-content: space-between; padding: 3px 8px; border-radius: 6px; border: 2px solid #0f172a; margin-bottom: 3px; background: #eff6ff; }
  .hdr.teacher { background: #fef2f2; border-color: #b91c1c; }
  .badge { background: #1e3a8a; color: #fff; font-weight: 900; font-size: 8.2pt; padding: 2px 7px; border-radius: 4px; white-space: nowrap; }
  .badge.teacher { background: #b91c1c; }
  .title-box { flex: 1; text-align: center; padding: 0 6px; }
  .title-main { font-size: 10.5pt; font-weight: 900; color: #0f172a; }
  .title-sub { font-size: 7.4pt; font-weight: 700; color: #334155; }
  .lvl { font-size: 7.4pt; font-weight: 900; padding: 2px 6px; border-radius: 4px; border: 1.5px solid #0f172a; background: #fff; white-space: nowrap; }
  .meta { display: flex; justify-content: space-between; font-size: 7.4pt; font-weight: 700; background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 4px; padding: 2px 8px; margin-bottom: 3px; }
  .box { border: 1.5px solid #0f172a; border-radius: 7px; padding: 5px 8px; flex: 1; display: flex; flex-direction: column; justify-content: space-evenly; font-size: 7.8pt; }
  .q { border-bottom: 1px dashed #cbd5e1; padding: 2px 0; }
  .q:last-child { border-bottom: none; }
  .ans { color: #b91c1c; font-weight: 800; font-size: 7.6pt; }
  .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }
  table.tbl { width: 100%; border-collapse: collapse; font-size: 7.4pt; }
  table.tbl th, table.tbl td { border: 1px solid #94a3b8; padding: 2.5px 5px; text-align: left; }
  table.tbl th { background: #f1f5f9; font-weight: 800; }
  .write-box { border: 1px dashed #64748b; border-radius: 4px; height: 18px; margin-top: 2px; background: #f8fafc; }
  .ftr { display: flex; justify-content: space-between; font-size: 7pt; font-weight: 700; color: #475569; border-top: 1px solid #cbd5e1; padding-top: 2px; margin-top: 2px; }
`;

function halfHeader(tag, title, sub, level, isTeacher) {
  return `<div>
    <div class="hdr ${isTeacher ? 'teacher' : ''}">
      <span class="badge ${isTeacher ? 'teacher' : ''}">${isTeacher ? 'KEY • ' : ''}${tag}</span>
      <div class="title-box"><div class="title-main">${title}</div><div class="title-sub">${sub}</div></div>
      <span class="lvl">${level}</span>
    </div>
    <div class="meta"><span><strong>Name:</strong> _____________________</span><span><strong>Class XII • History Part-I</strong></span><span><strong>Date:</strong> ___/___/2026</span></div>
  </div>`;
}

function buildEnglish(isTeacher) {
  const tf = [
    ['Harappan seals were made of steatite.', 'True'],
    ['Kalibangan is located in Gujarat.', 'False (Rajasthan)'],
    ['James Prinsep deciphered Brahmi and Kharosthi scripts in 1838.', 'True'],
    ['Prayaga Prashasti was composed by Harishena for Samudragupta.', 'True'],
    ['The Mahabharata was originally composed in Pali.', 'False (Sanskrit)'],
    ['Kauravas and Pandavas belonged to the Kuru lineage.', 'True'],
    ['Sanchi Stupa is located in Madhya Pradesh.', 'True'],
    ['Gautama Buddha attained enlightenment at Bodh Gaya.', 'True'],
    ['Lothal was an inland pastoral camp with no dockyard.', 'False (Dockyard port)'],
    ['Mahavira was the 24th Tirthankara of Jainism.', 'True'],
  ];
  const fib = [
    ['The Great Bath was discovered at ________.', 'Mohenjodaro'],
    ['Terracotta models of the plough were found at Banawali and ________.', 'Cholistan'],
    ['Ashoka adopted the title ________ ("Beloved of the Gods").', 'Devanampiya'],
    ['The earliest capital of Magadha was ________.', 'Rajagaha'],
    ['The critical edition of the Mahabharata was led by ________.', 'V.S. Sukthankar'],
    ['Endogamy refers to marriage ________ a unit or caste.', 'within'],
    ['The ________ Sutta contains the Buddha’s advice to householders.', 'Sigalovada'],
    ['Chaityas were ________ halls associated with stupas.', 'prayer / worship'],
    ['________ were special officers appointed by Ashoka to spread Dhamma.', 'Dhamma Mahamatta'],
    ['The ________ was a hemispherical mound containing relics of the Buddha.', 'Stupa (Anda)'],
  ];
  const mcq = [
    ['1. Which Harappan site shows evidence of a ploughed field? (a) Lothal (b) Kalibangan (c) Harappa (d) Dholavira', '(b) Kalibangan'],
    ['2. Who was the first Director-General of ASI? (a) John Marshall (b) R.E.M. Wheeler (c) Alexander Cunningham (d) Daya Ram Sahni', '(c) Alexander Cunningham'],
    ['3. Which Mahajanapada became the most powerful between 6th–4th BCE? (a) Kashi (b) Magadha (c) Kosala (d) Vajji', '(b) Magadha'],
    ['4. Who issued the first gold coins in India? (a) Mauryas (b) Kushanas (c) Guptas (d) Indo-Greeks', '(b) Kushanas'],
    ['5. Varnas are prescribed in which Vedic text? (a) Purusha Sukta (b) Upanishads (c) Arthashastra (d)Manusmriti', '(a) Purusha Sukta'],
    ['6. Who were considered "untouchables" in Dharmashastras? (a) Nishadas (b) Chandalas (c) Mlechchhas (d) Shudras', '(b) Chandalas'],
    ['7. Where did Buddha deliver his first sermon? (a) Lumbini (b) Sarnath (c) Kushinagara (d) Sanchi', '(b) Sarnath'],
    ['8. Which Begum of Bhopal funded the preservation of Sanchi Stupa? (a) Shahjehan Begum (b) Sultan Jehan (c) Both (a) & (b) (d) Razia', '(c) Both (a) & (b)'],
    ['9. "Dharmashastras" were written in: (a) Prakrit (b) Pali (c) Sanskrit (d) Tamil', '(c) Sanskrit'],
    ['10. Tripitaka is the sacred text of: (a) Jainism (b) Buddhism (c) Ajivikas (d) Vaishnavism', '(b) Buddhism'],
  ];
  const match = [
    ['1. Shortughai', 'A. Lapis Lazuli (Afghanistan)', '1 → A'],
    ['2. Nageshwar', 'B. Shell objects', '2 → B'],
    ['3. Khetri', 'C. Copper (Rajasthan)', '3 → C'],
    ['4. Megasthenes', 'D. Indica (Mauryan court)', '4 → D'],
    ['5. Kautilya', 'E. Arthashastra', '5 → E'],
    ['6. Prabhavati Gupta', 'F. Land grant inscription', '6 → F'],
    ['7. Ekalavya', 'G. Nishada archer', '7 → G'],
    ['8. Gautami Putra Satakarni', 'H. Satavahana ruler', '8 → H'],
    ['9. Therigatha', 'I. Verses by Bhikkhunis', '9 → I'],
    ['10. Amaravati', 'J. Stupa sculpture (AP)', '10 → J'],
  ];
  const shortQs = [
    ['S1. Mention two features of Harappan drainage system.', 'Covered drains along streets; house drains connected to street drains with sumps.'],
    ['S2. Why is 6th century BCE regarded as a major turning point?', 'Rise of Mahajanapadas, iron use, coinage, Buddhism & Jainism.'],
    ['S3. Distinguish between endogamy and exogamy.', 'Endogamy: marriage within group; Exogamy: marriage outside group.'],
    ['S4. What is the significance of "Anda" and "Harmika" in a Stupa?', 'Anda = hemispherical mound; Harmika = balcony-like abode of gods on top.'],
    ['S5. Explain two limitations of inscriptional evidence.', 'Faint/damaged letters; not everything politically/socially important was recorded.'],
    ['S6. How did Harappans procure raw materials? Give 2 ways.', 'Established settlements near sources (Nageshwar, Shortughai) & sent expeditions (Khetri).'],
    ['S7. Who were "Gahapatis" in early historic texts?', 'Owners/masters of a household who controlled resources, land, and labour.'],
    ['S8. What were "Agrahara" grants?', 'Land granted to a Brahmana, exempted from land revenue and taxes.'],
    ['S9. Name the three Pitakas of Buddhism.', 'Vinaya Pitaka, Sutta Pitaka, Abhidhamma Pitaka.'],
    ['S10. Why did the Sanchi Stupa survive while Amaravati did not?', 'Bhopal Begums preserved Sanchi in situ; Amaravati slabs were carried away by officials.'],
  ];

  return `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"/><title>Class 12 History Part I - 2up A4 (${isTeacher ? 'Key' : 'Student'})</title><style>${BASE_CSS}</style></head><body>
<div class="sheet-a4">
  <div class="half-ws">
    ${halfHeader('WS-01', 'Themes in Indian History I — True / False (10 Qs)', 'NCERT Class 12 • Ch 1–4 (Harappa, States, Kinship, Buddhism)', 'Level: Easy', isTeacher)}
    <div class="box"><div class="grid-2">${tf.map(([q, a], i) => `<div class="q"><strong>${i + 1}.</strong> ${q} ${isTeacher ? `<div class="ans">Ans: ${a}</div>` : '<strong>[ T / F ]</strong>'}</div>`).join('')}</div></div>
    <div class="ftr"><span>NextSem Worksheets • worksheet.nextsem.online</span><span>A4 Sheet 1 • Top</span></div>
  </div>
  <div class="cut-line">✂️ CUT ALONG DOTTED LINE • 2-UP A4 WORKSHEET ✂️</div>
  <div class="half-ws">
    ${halfHeader('WS-02', 'Themes in Indian History I — Fill in the Blanks (10 Qs)', 'NCERT Class 12 • Ch 1–4', 'Level: Easy', isTeacher)}
    <div class="box"><div class="grid-2">${fib.map(([q, a], i) => `<div class="q"><strong>${i + 1}.</strong> ${q} ${isTeacher ? `<div class="ans">Ans: ${a}</div>` : ''}</div>`).join('')}</div></div>
    <div class="ftr"><span>NextSem Worksheets • worksheet.nextsem.online</span><span>A4 Sheet 1 • Bottom</span></div>
  </div>
</div>
<div class="sheet-a4">
  <div class="half-ws">
    ${halfHeader('WS-03', 'Tick the Correct Option / MCQs (10 Qs)', 'NCERT Class 12 History Part-I (Ch 1–4)', 'Level: Moderate', isTeacher)}
    <div class="box"><div class="grid-2">${mcq.map(([q, a]) => `<div class="q">${q} ${isTeacher ? `<div class="ans">Ans: ${a}</div>` : ''}</div>`).join('')}</div></div>
    <div class="ftr"><span>NextSem Worksheets • worksheet.nextsem.online</span><span>A4 Sheet 2 • Top</span></div>
  </div>
  <div class="cut-line">✂️ CUT ALONG DOTTED LINE • 2-UP A4 WORKSHEET ✂️</div>
  <div class="half-ws">
    ${halfHeader('WS-04', 'Match the Following (10 Pairs)', 'NCERT Class 12 History Part-I (Ch 1–4)', 'Level: Moderate', isTeacher)}
    <div class="box"><table class="tbl"><thead><tr><th>Column A</th><th>Column B</th><th>${isTeacher ? 'Key' : 'Match'}</th></tr></thead><tbody>${match.map(([a, b, ans]) => `<tr><td>${a}</td><td>${b}</td><td>${isTeacher ? `<span class="ans">${ans}</span>` : '_____'}</td></tr>`).join('')}</tbody></table></div>
    <div class="ftr"><span>NextSem Worksheets • worksheet.nextsem.online</span><span>A4 Sheet 2 • Bottom</span></div>
  </div>
</div>
<div class="sheet-a4">
  <div class="half-ws">
    ${halfHeader('WS-05', 'Short Answer Questions (10 Qs)', 'NCERT Class 12 History Part-I (Ch 1–4)', 'Level: Difficult', isTeacher)}
    <div class="box"><div class="grid-2">${shortQs.map(([q, a]) => `<div class="q"><div>${q}</div>${isTeacher ? `<div class="ans">${a}</div>` : '<div class="write-box"></div>'}</div>`).join('')}</div></div>
    <div class="ftr"><span>NextSem Worksheets • worksheet.nextsem.online</span><span>A4 Sheet 3 • Top</span></div>
  </div>
  <div class="cut-line">✂️ CUT ALONG DOTTED LINE • 2-UP A4 WORKSHEET ✂️</div>
  <div class="half-ws">
    ${halfHeader('WS-06', 'Draw & Write + Long Answer (Ch 1–4)', 'Sketch Stupa Architecture & Answer Long Questions', 'Level: Most Difficult', isTeacher)}
    <div class="box">
      <div class="q"><strong>1. Draw & Label:</strong> Sketch a labelled diagram of the <strong>Sanchi Stupa</strong> (Anda, Harmika, Yashti, Chhatri, Torana). ${isTeacher ? '<div class="ans">Key: Hemispherical Anda, top Harmika balcony, central Yashti mast with Chhatri, four Torana gateways.</div>' : '<div class="write-box" style="height:42px;"></div>'}</div>
      <div class="q"><strong>2. Long Answer (8 Marks):</strong> Explain the town planning of Mohenjodaro (Citadel vs Lower Town, Drainage, Domestic Architecture). ${isTeacher ? '<div class="ans">Key: Planned grid streets, baked bricks (1:2:4 ratio), Citadel (Great Bath, Warehouse), Lower Town (courtyard houses, wells), covered street drains.</div>' : '<div class="write-box" style="height:34px;"></div>'}</div>
      <div class="q"><strong>3. Long Answer (8 Marks):</strong> Discuss the main teachings of Gautama Buddha and Mahavira. ${isTeacher ? '<div class="ans">Key: Buddha — Four Noble Truths, Eightfold Path, Ahimsa, Nibbana; Mahavira — Five Vows, Karma cycle, Moksha through asceticism.</div>' : '<div class="write-box" style="height:34px;"></div>'}</div>
    </div>
    <div class="ftr"><span>NextSem Worksheets • worksheet.nextsem.online</span><span>A4 Sheet 3 • Bottom</span></div>
  </div>
</div>
</body></html>`;
}

function buildHindi(isTeacher) {
  const tf = [
    ['हड़प्पाई मुहरें सेलखड़ी (Steatite) नामक पत्थर से बनाई जाती थीं।', 'सत्य'],
    ['कालीबंगन गुजरात राज्य में स्थित है।', 'असत्य (राजस्थान)'],
    ['जेम्स प्रिंसेप ने 1838 में ब्राह्मी और खरोष्ठी लिपियों का अर्थ निकाला।', 'सत्य'],
    ['प्रयाग प्रशस्ति की रचना हरिषेण ने की थी।', 'सत्य'],
    ['महाभारत की मूल रचना पाली भाषा में हुई थी।', 'असत्य (संस्कृत)'],
    ['साँची का स्तूप मध्य प्रदेश में स्थित है।', 'सत्य'],
    ['गौतम बुद्ध को बोधगया में ज्ञान प्राप्त हुआ था।', 'सत्य'],
    ['लोथल एक प्रसिद्ध हड़प्पाई बंदरगाह था।', 'सत्य'],
    ['महावीर स्वामी जैन धर्म के 24वें तीर्थंकर थे।', 'सत्य'],
    ['अशोक ने धम्म के प्रचार के लिए धम्म महामात्त नियुक्त किए।', 'सत्य'],
  ];
  const fib = [
    ['विशाल स्नानागार (Great Bath) ________ से प्राप्त हुआ है।', 'मोहनजोदड़ो'],
    ['मिट्टी से बने हल के प्रतिरूप बनावली और ________ से मिले हैं।', 'चोलिस्तान'],
    ['अशोक ने ________ ("देवताओं का प्रिय") की उपाधि धारण की।', 'देवानामपिय'],
    ['मगध की प्रारंभिक राजधानी ________ थी।', 'राजगह (राजगीर)'],
    ['महाभारत के समालोचनात्मक संस्करण का नेतृत्व ________ ने किया।', 'वी.एस. सुकथांकर'],
    ['अंतर्विवाह (Endogamy) का अर्थ ________ समूह में विवाह है।', 'अपने ही'],
    ['स्तूप के अर्धगोलाकार मिट्टी के टीले को ________ कहा जाता था।', 'अंड'],
    ['साँची स्तूप के संरक्षण में ________ बेगमों का प्रमुख योगदान था।', 'भोपाल की'],
    ['त्रिपिटक ________ धर्म का पवित्र ग्रंथ है।', 'बौद्ध'],
    ['प्रभावती गुप्त ________ वंश की शासिका थीं।', 'वाकाटक'],
  ];
  const mcq = [
    ['1. जुते हुए खेत के साक्ष्य कहाँ से मिले हैं? (a) लोथल (b) कालीबंगन (c) हड़प्पा (d) धौलावीरा', '(b) कालीबंगन'],
    ['2. भारतीय पुरातत्व सर्वेक्षण (ASI) के पहले डायरेक्टर जनरल कौन थे? (a) जॉन मार्शल (b) कनिंघम (c) व्हीलर (d) साहनी', '(b) अलेक्जेंडर कनिंघम'],
    ['3. छठी शताब्दी ई.पू. में सबसे शक्तिशाली महाजनपद कौन-सा बना? (a) काशी (b) मगध (c) कोशल (d) वज्जि', '(b) मगध'],
    ['4. भारत में सबसे पहले सोने के सिक्के किसने जारी किए? (a) मौर्य (b) कुषाण (c) गुप्त (d) इंडो-ग्रीक', '(b) कुषाण'],
    ['5. धर्मशास्त्रों के अनुसार वर्ण व्यवस्था किस वेद के पुरुष सूक्त में है? (a) ऋग्वेद (b) सामवेद (c) यजुर्वेद (d) अथर्ववेद', '(a) ऋग्वेद'],
    ['6. बुद्ध ने अपना प्रथम उपदेश कहाँ दिया था? (a) लुंबिनी (b) सारनाथ (c) कुशीनगर (d) साँची', '(b) सारनाथ'],
    ['7. "थेरीगाथा" किसकी रचनाओं का संग्रह है? (a) भिक्षु (b) भिक्खुनियाँ (c) राजा (d) व्यापारी', '(b) भिक्खुनियाँ'],
    ['8. महाभारत में कितने श्लोक हैं? (a) 10,000 (b) 50,000 (c) 1,00,000 से अधिक (d) 5,000', '(c) 1,00,000 से अधिक'],
    ['9. "अर्थशास्त्र" के रचयिता कौन थे? (a) मेगस्थनीज (b) कौटिल्य (c) हरिषेण (d) बाणभट्ट', '(b) कौटिल्य'],
    ['10. "हर्मिका" स्तूप के किस भाग को कहते हैं? (a) प्रवेश द्वार (b) अंड के ऊपर छज्जे जैसा ढाँचा (c) चबूतरा (d) छतरी', '(b) अंड के ऊपर छज्जे जैसा ढाँचा'],
  ];
  const shortQs = [
    ['1. हड़प्पा की जल निकास प्रणाली की दो विशेषताएँ लिखिए।', 'ढकी हुई नालियाँ, सड़कों के किनारे समकोण पर, घरों की नालियाँ गली की नाली से जुड़ी।'],
    ['2. छठी शताब्दी ई.पू. को एक महत्वपूर्ण परिवर्तनकारी काल क्यों माना जाता है?', 'महाजनपदों का उदय, लोहे का प्रयोग, सिक्के, बौद्ध व जैन धर्म का विकास।'],
    ['3. अंतर्विवाह और बहिर्विवाह में अंतर स्पष्ट कीजिए।', 'अंतर्विवाह: अपने गोत्र/जाति में विवाह; बहिर्विवाह: गोत्र से बाहर विवाह।'],
    ['4. अभिलेखीय साक्ष्यों की दो सीमाएँ बताइए।', 'अक्षर हल्के/मिटे होना; रोज़मर्रा के जीवन की सभी बातों का उल्लेख न होना।'],
    ['5. अग्रहार भूमिदान क्या था?', 'ब्राह्मणों को दान में दी गई कर-मुक्त भूमि।'],
    ['6. त्रिपिटक के तीनों भागों के नाम लिखिए।', 'विनय पिटक, सुत्त पिटक, अभिधम्म पिटक।'],
  ];

  return `<!DOCTYPE html><html lang="hi"><head><meta charset="UTF-8"/><title>कक्षा 12 इतिहास भाग-I - 2up A4 (${isTeacher ? 'उत्तर कुंजी' : 'कार्यपत्रक'})</title><style>${BASE_CSS}</style></head><body>
<div class="sheet-a4">
  <div class="half-ws">
    ${halfHeader('WS-01', 'भारतीय इतिहास के कुछ विषय I — सत्य / असत्य (10 प्रश्न)', 'NCERT कक्षा 12 • अध्याय 1–4 (हिंदी माध्यम)', 'स्तर: आसान', isTeacher)}
    <div class="box"><div class="grid-2">${tf.map(([q, a], i) => `<div class="q"><strong>${i + 1}.</strong> ${q} ${isTeacher ? `<div class="ans">उत्तर: ${a}</div>` : '<strong>[ सत्य / असत्य ]</strong>'}</div>`).join('')}</div></div>
    <div class="ftr"><span>NextSem Worksheets • worksheet.nextsem.online</span><span>A4 Sheet 1 • भाग A</span></div>
  </div>
  <div class="cut-line">✂️ यहाँ से काटें • 2-UP A4 कार्यपत्रक ✂️</div>
  <div class="half-ws">
    ${halfHeader('WS-02', 'रिक्त स्थान भरिए (10 प्रश्न)', 'NCERT कक्षा 12 • अध्याय 1–4 (हिंदी माध्यम)', 'स्तर: आसान', isTeacher)}
    <div class="box"><div class="grid-2">${fib.map(([q, a], i) => `<div class="q"><strong>${i + 1}.</strong> ${q} ${isTeacher ? `<div class="ans">उत्तर: ${a}</div>` : ''}</div>`).join('')}</div></div>
    <div class="ftr"><span>NextSem Worksheets • worksheet.nextsem.online</span><span>A4 Sheet 1 • भाग B</span></div>
  </div>
</div>
<div class="sheet-a4">
  <div class="half-ws">
    ${halfHeader('WS-03', 'सही विकल्प चुनिए / बहुविकल्पीय प्रश्न (10 प्रश्न)', 'NCERT कक्षा 12 इतिहास भाग-I (अध्याय 1–4)', 'स्तर: मध्यम', isTeacher)}
    <div class="box"><div class="grid-2">${mcq.map(([q, a]) => `<div class="q">${q} ${isTeacher ? `<div class="ans">उत्तर: ${a}</div>` : ''}</div>`).join('')}</div></div>
    <div class="ftr"><span>NextSem Worksheets • worksheet.nextsem.online</span><span>A4 Sheet 2 • भाग A</span></div>
  </div>
  <div class="cut-line">✂️ यहाँ से काटें • 2-UP A4 कार्यपत्रक ✂️</div>
  <div class="half-ws">
    ${halfHeader('WS-04', 'लघु एवं दीर्घ उत्तरीय प्रश्न + चित्र बनाइए', 'NCERT कक्षा 12 इतिहास भाग-I (अध्याय 1–4)', 'स्तर: कठिन', isTeacher)}
    <div class="box">
      ${shortQs.map(([q, a]) => `<div class="q"><div>${q}</div>${isTeacher ? `<div class="ans">उत्तर: ${a}</div>` : '<div class="write-box"></div>'}</div>`).join('')}
      <div class="q"><strong>7. चित्र बनाइए और नामांकित कीजिए:</strong> साँची स्तूप की संरचना (अंड, हर्मिका, यष्टि, छतरी, तोरण द्वार)। ${isTeacher ? '<div class="ans">उत्तर: अर्धगोलाकार अंड, शीर्ष पर हर्मिका, यष्टि-छतरी तथा चारों दिशाओं में तोरण द्वार।</div>' : '<div class="write-box" style="height:28px;"></div>'}</div>
    </div>
    <div class="ftr"><span>NextSem Worksheets • worksheet.nextsem.online</span><span>A4 Sheet 2 • भाग B</span></div>
  </div>
</div>
</body></html>`;
}

const jobs = [
  ['class12_history_part1_english_student_2up_a4.html', 'class12_history_part1_english_student_2up_a4.pdf', buildEnglish(false)],
  ['class12_history_part1_english_teacher_key_24031989.html', 'class12_history_part1_english_teacher_key.pdf', buildEnglish(true)],
  ['class12_history_part1_hindi_student_2up_a4.html', 'class12_history_part1_hindi_student_2up_a4.pdf', buildHindi(false)],
  ['class12_history_part1_hindi_teacher_key_24031989.html', 'class12_history_part1_hindi_teacher_key.pdf', buildHindi(true)],
];

for (const [htmlName, pdfName, content] of jobs) {
  const hPath = path.join(OUT_DIR, htmlName);
  const pPath = path.join(OUT_DIR, pdfName);
  fs.writeFileSync(hPath, content, 'utf8');
  cp.execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--no-pdf-header-footer', '--print-to-pdf=' + pPath, 'file:///' + hPath.replace(/\\/g, '/')]);
  console.log(pdfName + '=' + fs.statSync(pPath).size);
}
