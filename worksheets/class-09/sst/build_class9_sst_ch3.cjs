/**
 * Class 9 Social Science (NCF-SE 2023 — Understanding Society: India and Beyond, Part 2)
 * Chapter 3: Resistance and Resilience (1000–1700 CE) / प्रतिरोध और लचीलापन (1000–1700 ईस्वी)
 * Bilingual Top-English / Bottom-Hindi Notes + Worksheet + Teacher Key (A4 Portrait)
 */

const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");

const OUT_DIR = __dirname;
const SCRATCH_DIR =
  "C:/Users/Manoj/.gemini/antigravity/brain/3ae888fe-e94b-4467-b784-ad5deda772d5/scratch";
const CROP_DIR = "c:/Users/Manoj/nextsemorg/worksheet.nextsem.online/public/images/sst/class9-ch3";

function figUri(fname) {
  return `file:///${path.join(CROP_DIR, fname).replace(/\\/g, "/")}`;
}

const STUDENT_PDF = path.join(SCRATCH_DIR, "class9_sst_ch3_bilingual_notes_worksheet.pdf");
const TEACHER_PDF = path.join(SCRATCH_DIR, "class9_sst_ch3_bilingual_teacher_key.pdf");
const STUDENT_HTML = path.join(OUT_DIR, "class9_sst_ch3_student.html");
const TEACHER_HTML = path.join(OUT_DIR, "class9_sst_ch3_teacher.html");

const PAGES = [
  {
    type: "notes",
    badge: "PAGE 1 · RESISTANCE & RESILIENCE",
    img: "fig1_weimar_versailles.png",
    enCap: "Resistance & Resilience (1000–1700 CE)",
    hiCap: "प्रतिरोध और लचीलापन (1000–1700 ई.)",
    enTitle: "Part-2 Ch 3: Resistance and Resilience (1000–1700 CE)",
    hiTitle: "भाग-2 अध्याय 3: प्रतिरोध और लचीलापन (1000–1700 ईस्वी)",
    enBody: `
      <ul>
        <li><strong>Resistance vs Resilience:</strong> <strong>Resistance</strong> is actively defending territory, sovereignty, and culture against invasions; <strong>Resilience</strong> is the capacity of society to adapt, rebuild, and preserve its traditions during political turmoil.</li>
        <li><strong>Early Invasions (1000–1200 CE):</strong> Ghaznavid and Ghurid raids faced strong Rajput confederacies and regional defence across northern and western India.</li>
        <li><strong>Changing Polity:</strong> Establishment of the Delhi Sultanate (1206 CE) and later the Mughal Empire (1526 CE) reshaped governance while regional kingdoms remained vibrant.</li>
      </ul>`,
    hiBody: `
      <ul>
        <li><strong>प्रतिरोध बनाम लचीलापन:</strong> <strong>प्रतिरोध (Resistance)</strong> का अर्थ आक्रमणों के विरुद्ध भूमि, संप्रभुता व संस्कृति की सक्रिय रक्षा है; <strong>लचीलापन (Resilience)</strong> संकट के समय समाज द्वारा परंपराओं को बचाए रखने व पुनर्निर्माण की क्षमता है।</li>
        <li><strong>प्रारंभिक आक्रमण (1000–1200 ई.):</strong> गजनवी व गोरी आक्रमणों का राजपूत संघों और क्षेत्रीय शासकों ने कड़ा मुकाबला किया।</li>
        <li><strong>राजनीतिक बदलाव:</strong> दिल्ली सल्तनत (1206 ई.) व मुगल साम्राज्य (1526 ई.) की स्थापना के साथ-साथ क्षेत्रीय शक्तियाँ भी सक्रिय रहीं।</li>
      </ul>`,
  },
  {
    type: "notes",
    badge: "PAGE 2 · SULTANATE & MUGHAL GOVERNANCE",
    img: "fig2_depression_1929.png",
    enCap: "Iqta & Mansabdari Frameworks",
    hiCap: "इक्ता व मनसबदारी व्यवस्था",
    enTitle: "Administrative Frameworks: Iqta, Mansabdari & Sulh-i-Kul",
    hiTitle: "प्रशासनिक ढाँचा: इक्ता, मनसबदारी और सुलह-ए-कुल",
    enBody: `
      <ul>
        <li><strong>Iqta System (Delhi Sultanate):</strong> Territory was divided into <em>iqtas</em> assigned to military commanders (<em>muqtis/iqtadars</em>) to collect revenue and maintain troops.</li>
        <li><strong>Mansabdari System (Mughals):</strong> Unified civil-military ranking using two numbers — <strong>Zat</strong> (personal rank &amp; salary) and <strong>Sawar</strong> (cavalrymen to maintain).</li>
        <li><strong>Rajput-Mughal Relations &amp; Sulh-i-Kul:</strong> While Mewar (Rana Pratap) resisted, alliances and Akbar's policy of <strong>Sulh-i-Kul</strong> ('peace with all') sought administrative stability.</li>
      </ul>`,
    hiBody: `
      <ul>
        <li><strong>इक्ता प्रणाली (दिल्ली सल्तनत):</strong> साम्राज्य को <em>इक्ता</em> क्षेत्रों में बाँटकर सैन्य अधिकारियों (<em>मुक्ति/इक्तादार</em>) को राजस्व वसूली व सेना रखने का दायित्व दिया गया।</li>
        <li><strong>मनसबदारी प्रणाली (मुगल):</strong> दो अंकों पर आधारित पद व्यवस्था — <strong>ज़ात</strong> (व्यक्तिगत पद व वेतन) और <strong>सवार</strong> (घुड़सवार सैनिकों की संख्या)।</li>
        <li><strong>राजपूत-मुगल संबंध व सुलह-ए-कुल:</strong> मेवाड़ (महाराणा प्रताप) के प्रतिरोध के साथ-साथ अकबर ने <strong>सुलह-ए-कुल</strong> ('सबके साथ शांति') की नीति अपनाई।</li>
      </ul>`,
  },
  {
    type: "notes",
    badge: "PAGE 3 · REGIONAL RESISTANCE",
    img: "fig3_hitler_1933.png",
    enCap: "Regional Resistance Movements",
    hiCap: "क्षेत्रीय प्रतिरोध आंदोलन",
    enTitle: "Ahoms, Vijayanagara, Marathas, Sikhs & Jats",
    hiTitle: "अहोम, विजयनगर, मराठा, सिख और जाट प्रतिरोध",
    enBody: `
      <ul>
        <li><strong>Ahoms (Assam):</strong> Maintained independence in the Brahmaputra valley for centuries, defeating Mughal forces decisively (e.g., Battle of Saraighat under <strong>Lachit Borphukan</strong>).</li>
        <li><strong>Vijayanagara Empire:</strong> Flourished in South India (peak under <strong>Krishnadevaraya</strong>), protecting southern temples, literature, and maritime trade.</li>
        <li><strong>Marathas, Sikhs &amp; Jats:</strong> Marathas used guerrilla warfare for <em>Swarājya</em>; Sikhs organised the <em>Khalsa</em> against persecution; Jats led agrarian resistance in North India.</li>
      </ul>`,
    hiBody: `
      <ul>
        <li><strong>अहोम (असम):</strong> ब्रह्मपुत्र घाटी में सदियों तक स्वतंत्रता बनाए रखी और सरायघाट युद्ध (<strong>लचित बोरफुकन</strong>) में मुगल सेना को हराया।</li>
        <li><strong>विजयनगर साम्राज्य:</strong> दक्षिण भारत में (<strong>कृष्णदेवराय</strong> के काल में चरम) मंदिरों, साहित्य व समुद्री व्यापार का संरक्षण किया।</li>
        <li><strong>मराठा, सिख व जाट:</strong> मराठों ने <em>स्वराज्य</em> हेतु गुरिल्ला युद्ध किया; सिखों ने <em>खालसा</em> पंथ से अन्याय का प्रतिरोध किया; जाटों ने उत्तर भारत में कृषक प्रतिरोध किया।</li>
      </ul>`,
  },
  {
    type: "notes",
    badge: "PAGE 4 · BHAKTI & SUFI INTEGRATION",
    img: "fig4_racial_worldview.png",
    enCap: "Bhakti & Sufi Traditions",
    hiCap: "भक्ति एवं सूफी परंपराएँ",
    enBody: `
      <ul>
        <li><strong>Bhakti Tradition:</strong> Saints like <strong>Kabir, Guru Nanak, Mirabai, Tulsidas, and Tukaram</strong> preached direct devotion to God, equality, and social inclusion in regional languages.</li>
        <li><strong>Sufism:</strong> Mystic orders (Chishti, Suhrawardi) emphasised love, service, and community kitchens (<em>langar</em>) at <em>khanqahs</em>, bridging cultural divides.</li>
        <li><strong>Cultural Resilience:</strong> Vernacular poetry, music, and shared ethics kept Indian society cohesive even during political upheaval.</li>
      </ul>`,
    hiBody: `
      <ul>
        <li><strong>भक्ति परंपरा:</strong> <strong>कबीर, गुरु नानक, मीराबाई, तुलसीदास और तुकाराम</strong> जैसे संतों ने क्षेत्रीय भाषाओं में ईश्वर-भक्ति, समानता व सामाजिक समरसता का संदेश दिया।</li>
        <li><strong>सूफीवाद:</strong> चिश्ती व सुहरावर्दी संतों ने <em>खानकाहों</em> में प्रेम, सेवा और <em>लंगर</em> के माध्यम से सांस्कृतिक एकता को मजबूत किया।</li>
        <li><strong>सांस्कृतिक लचीलापन:</strong> लोकभाषाओं के साहित्य, संगीत और साझा मूल्यों ने राजनीतिक उथल-पुथल में भी समाज को जोड़े रखा।</li>
      </ul>`,
  },
  {
    type: "notes",
    badge: "PAGE 5 · ROLE OF TEMPLES",
    img: "fig5_youth_women.png",
    enCap: "Temples as Social Anchors",
    hiCap: "सामाजिक केंद्र के रूप में मंदिर",
    enTitle: "Role of Temples, Destruction & Community Restoration",
    hiTitle: "मंदिरों की बहुआयामी भूमिका और सामुदायिक पुनर्निर्माण",
    enBody: `
      <ul>
        <li><strong>Multi-Dimensional Anchors:</strong> Temples were not merely places of worship — they served as centres of education, arts, charitable feeding, water tanks, and local banking.</li>
        <li><strong>Destruction &amp; Resilience:</strong> Several major temples suffered destruction during wars and invasions, yet local rulers and communities repeatedly restored them.</li>
        <li><strong>Iconic Examples:</strong> <strong>Jagat Shiromani Temple</strong> (Amer), <strong>Jagdish Temple</strong> (Udaipur), and <strong>Kashi Vishwanath</strong> dynamics reflect unbroken cultural continuity.</li>
      </ul>`,
    hiBody: `
      <ul>
        <li><strong>बहुआयामी केंद्र:</strong> मंदिर केवल पूजा स्थल नहीं थे, बल्कि शिक्षा, कला, अन्नदान, जल-संरक्षण व स्थानीय बैंकिंग के प्रमुख केंद्र थे।</li>
        <li><strong>विध्वंस व पुनर्निर्माण:</strong> युद्धों व आक्रमणों में कई मंदिरों को क्षति पहुँची, किंतु समाज व क्षेत्रीय शासकों ने उनका बार-बार पुनर्निर्माण कर अपनी जीवंतता सिद्ध की।</li>
        <li><strong>प्रमुख उदाहरण:</strong> आमेर का <strong>जगत शिरोमणि मंदिर</strong>, उदयपुर का <strong>जगदीश मंदिर</strong> और <strong>काशी विश्वनाथ</strong> की पुनर्स्थापना।</li>
      </ul>`,
  },
  {
    type: "notes",
    badge: "PAGE 6 · ECONOMY, HUNDIS & TRADE",
    img: "fig6_propaganda.png",
    enCap: "Agriculture, Hundis & Maritime Trade",
    hiCap: "कृषि, हुंडी और समुद्री व्यापार",
    enTitle: "Agriculture, Persian Wheel, Hundis & Indian Ocean Trade",
    hiTitle: "कृषि, रहट सिंचाई, हुंडी प्रणाली और हिंद महासागर व्यापार",
    enBody: `
      <ul>
        <li><strong>Agriculture &amp; Irrigation:</strong> Land revenue supported states; irrigation expanded through canals and the <strong>Persian wheel (rahat)</strong>, boosting cash crops (cotton, sugarcane, spices).</li>
        <li><strong>Hundis &amp; Banking:</strong> Merchant-bankers (<strong>Sarrafs</strong>) and agents (<strong>Gumashthas</strong>) used <strong>Hundis</strong> (written credit bills) to transfer money safely across distant cities without carrying coins.</li>
        <li><strong>Indian Ocean Trade:</strong> Ports like Calicut, Surat, and Vijayanagara's harbours exported textiles and spices globally in exchange for bullion and horses.</li>
      </ul>`,
    hiBody: `
      <ul>
        <li><strong>कृषि व सिंचाई:</strong> भू-राजस्व राज्य की आय का आधार था; नहरों व <strong>रहट (Persian wheel)</strong> से सिंचाई बढ़ी और कपास, गन्ना व मसालों की खेती फली-फूली।</li>
        <li><strong>हुंडी व बैंकिंग:</strong> व्यापारी-बैंकर (<strong>सर्राफ</strong>) और एजेंट (<strong>गुमाश्ता</strong>) सिक्कों के बिना दूर के शहरों में धन भेजने हेतु <strong>हुंडी</strong> (साख-पत्र) का उपयोग करते थे।</li>
        <li><strong>हिंद महासागर व्यापार:</strong> कालीकट, सूरत व विजयनगर के बंदरगाहों से वस्त्र व मसालों का वैश्विक निर्यात होता था।</li>
      </ul>`,
  },
  // WORKSHEET PAGES (Pages 7-9)
  {
    type: "worksheet",
    badge: "WORKSHEET · PART A (NCF-SE Q1 & Q2)",
    img: "fig1_weimar_versailles.png",
    enCap: "Resistance & Resilience",
    hiCap: "प्रतिरोध व लचीलापन",
    enTitle: "Worksheet — Core Concepts & Administrative Systems",
    hiTitle: "कार्यपत्रक — मुख्य अवधारणाएँ एवं प्रशासनिक प्रणालियाँ",
    questions: [
      {
        num: "Q1",
        en: "Differentiate between 'Resistance' and 'Resilience' in the context of Indian history (1000–1700 CE) with one example of each.",
        hi: "भारतीय इतिहास (1000–1700 ई.) के संदर्भ में 'प्रतिरोध (Resistance)' और 'लचीलापन (Resilience)' में अंतर स्पष्ट कीजिए और प्रत्येक का एक उदाहरण दीजिए।",
        enAns: "Resistance is active military/political opposition to threats against sovereignty or culture (e.g., Ahoms defeating Mughals at Saraighat or Maratha guerrilla warfare). Resilience is the society's ability to survive, adapt, and rebuild its traditions despite upheaval (e.g., restoration of temples and continuity of Bhakti-Sufi traditions).",
        hiAns: "प्रतिरोध का अर्थ संप्रभुता या संस्कृति के विरुद्ध खतरे का सक्रिय सैन्य/राजनीतिक विरोध है (जैसे अहोमों द्वारा सरायघाट में मुगलों को हराना या मराठा गुरिल्ला युद्ध)। लचीलापन संकट के बावजूद परंपराओं को जीवित रखने व पुनर्निर्माण की क्षमता है (जैसे मंदिरों का पुनर्निर्माण व भक्ति-सूफी परंपरा)।",
        lines: 4,
      },
      {
        num: "Q2",
        en: "Compare the Iqta system of the Delhi Sultanate with the Mansabdari system (Zat & Sawar) of the Mughals.",
        hi: "दिल्ली सल्तनत की 'इक्ता प्रणाली' की तुलना मुगलों की 'मनसबदारी प्रणाली' (ज़ात और सवार) से कीजिए।",
        enAns: "In the Iqta system, commanders (muqtis) were assigned specific territories (iqtas) to collect revenue and maintain soldiers. In the Mughal Mansabdari system, officers (mansabdars) held dual numerical ranks — Zat (personal status & salary) and Sawar (number of cavalrymen to maintain) — making the bureaucracy more centralised and transferable.",
        hiAns: "इक्ता प्रणाली में अधिकारियों (मुक्ति) को राजस्व वसूली व सेना रखने हेतु निश्चित भू-क्षेत्र (इक्ता) दिए जाते थे। मुगल मनसबदारी में अधिकारियों (मनसबदार) को दो रैंक मिलते थे — ज़ात (व्यक्तिगत पद व वेतन) और सवार (घुड़सवार सैनिकों की संख्या), जिससे प्रशासन अधिक केंद्रीकृत हुआ।",
        lines: 4,
      },
    ],
  },
  {
    type: "worksheet",
    badge: "WORKSHEET · PART B (NCF-SE Q3 & Q4)",
    img: "fig3_hitler_1933.png",
    enCap: "Regional Resistance",
    hiCap: "क्षेत्रीय प्रतिरोध",
    enTitle: "Worksheet — Regional Powers & Bhakti-Sufi Integration",
    hiTitle: "कार्यपत्रक — क्षेत्रीय शक्तियाँ एवं भक्ति-सूफी एकता",
    questions: [
      {
        num: "Q3",
        en: "How did regional powers like the Ahoms, Vijayanagara, Marathas, and Sikhs demonstrate resistance between 1000 and 1700 CE?",
        hi: "1000 से 1700 ई. के बीच अहोम, विजयनगर, मराठा और सिख जैसी क्षेत्रीय शक्तियों ने किस प्रकार प्रतिरोध प्रदर्शित किया?",
        enAns: "Ahoms used riverine/terrain strategy under Lachit Borphukan to defeat Mughal forces in Assam; Vijayanagara (Krishnadevaraya) protected South Indian polity & maritime trade; Marathas fought guerrilla warfare for Swarājya; and Sikhs formed the Khalsa to resist oppression.",
        hiAns: "अहोमों ने असम में लचित बोरफुकन के नेतृत्व में नदी-भूगोल का उपयोग कर मुगलों को हराया; विजयनगर ने दक्षिण में स्वशासन व व्यापार की रक्षा की; मराठों ने स्वराज्य हेतु गुरिल्ला युद्ध किया; तथा सिखों ने खालसा पंथ द्वारा अन्याय का प्रतिरोध किया।",
        lines: 4,
      },
      {
        num: "Q4",
        en: "Explain how Bhakti saints and Sufi orders strengthened social solidarity and cultural resilience across India.",
        hi: "स्पष्ट कीजिए कि भक्ति संतों और सूफी सिलसिलों ने पूरे भारत में सामाजिक एकता और सांस्कृतिक लचीलेपन को कैसे मजबूत किया।",
        enAns: "Bhakti saints (Kabir, Guru Nanak, Mirabai, Tukaram) and Sufi mystics rejected rigid caste discrimination, composed devotional poetry in everyday regional languages, and created shared spaces like Sufi khanqahs and langars, uniting diverse communities around ethical living and compassion.",
        hiAns: "भक्ति संतों (कबीर, गुरु नानक, मीराबाई, तुकाराम) व सूफी संतों ने जातिगत भेदभाव का विरोध किया, आम जनभाषाओं में भक्ति साहित्य रचा और खानकाहों व लंगर जैसी साझा परंपराओं से समाज में सद्भाव व एकता बनाए रखी।",
        lines: 4,
      },
    ],
  },
  {
    type: "worksheet",
    badge: "WORKSHEET · PART C (NCF-SE Q5 & Q6)",
    img: "fig6_propaganda.png",
    enCap: "Hundis & Trade",
    hiCap: "हुंडी एवं व्यापार",
    enTitle: "Worksheet — Temples, Hundis & Indian Ocean Trade",
    hiTitle: "कार्यपत्रक — मंदिर, हुंडी प्रणाली एवं हिंद महासागर व्यापार",
    questions: [
      {
        num: "Q5",
        en: "Why are temples described as 'multi-dimensional anchors' in this chapter? Give two examples of temple resilience.",
        hi: "इस अध्याय में मंदिरों को 'बहुआयामी आधार स्तंभ' क्यों कहा गया है? मंदिरों के पुनर्निर्माण के दो उदाहरण दीजिए।",
        enAns: "Temples functioned not only as sacred worship spaces but also as centres of education, performing arts, community granaries/charity, and local credit. Despite wartime destruction, communities and rulers restored temples — seen in the Jagat Shiromani Temple (Amer), Jagdish Temple (Udaipur), and Kashi Vishwanath.",
        hiAns: "मंदिर केवल पूजा स्थल नहीं थे, बल्कि शिक्षा, कला, अन्नदान और स्थानीय आर्थिक गतिविधियों के केंद्र थे। युद्धों में क्षति के बाद भी समाज व शासकों ने उन्हें पुनः बनाया — जैसे आमेर का जगत शिरोमणि मंदिर, उदयपुर का जगदीश मंदिर और काशी विश्वनाथ।",
        lines: 4,
      },
      {
        num: "Q6",
        en: "What were 'Hundis', and who were 'Sarrafs' and 'Gumashthas' in India's trade network?",
        hi: "भारत के व्यापारिक नेटवर्क में 'हुंडी' क्या थी, तथा 'सर्राफ' और 'गुमाश्ता' कौन थे?",
        enAns: "A Hundi was an indigenous written bill of exchange/credit note allowing merchants to transfer money safely across cities without physically carrying heavy coins. Sarrafs were indigenous bankers who issued and cashed Hundis (and tested coin purity), while Gumashthas were their commercial agents operating across trade centres.",
        hiAns: "हुंडी एक स्वदेशी साख-पत्र (विनिमय पत्र) थी, जिससे व्यापारी सिक्के साथ ले जाए बिना एक शहर से दूसरे शहर सुरक्षित धन भेज सकते थे। सर्राफ वे देशी बैंकर थे जो हुंडी जारी करते व सिक्कों की शुद्धता परखते थे, और गुमाश्ता विभिन्न व्यापार केंद्रों में उनके एजेंट होते थे।",
        lines: 4,
      },
    ],
  },
];

function buildHtml(isTeacher) {
  const totalPages = PAGES.length;
  const pagesHtml = PAGES.map((p, idx) => {
    const pageNo = idx + 1;

    if (p.type === "notes") {
      return `
      <section class="a4-page">
        <div class="half top-half">
          <div class="half-head">
            <span class="badge-en">${p.badge} · ENGLISH</span>
            <span class="meta">Class 9 SST (NCF-SE 2023) · Part-2 Ch 3</span>
          </div>
          <h2>${p.enTitle}</h2>
          <div class="split-content">
            <div class="notes-body">${p.enBody}</div>
            <div class="fig-box"><img src="${figUri(p.img)}" alt="${p.enCap}" /><span>${p.enCap}</span></div>
          </div>
        </div>
        <div class="divider"><span>✂ Bilingual Split — Top: English | Bottom: हिन्दी</span></div>
        <div class="half bottom-half">
          <div class="half-head">
            <span class="badge-hi">${p.badge} · हिन्दी</span>
            <span class="meta">कक्षा 9 सामाजिक विज्ञान (NCF-SE 2023) · भाग-2 अध्याय 3</span>
          </div>
          <h2>${p.hiTitle}</h2>
          <div class="split-content">
            <div class="notes-body">${p.hiBody}</div>
            <div class="fig-box"><img src="${figUri(p.img)}" alt="${p.hiCap}" /><span>${p.hiCap}</span></div>
          </div>
        </div>
        <footer class="foot">
          <span>NextSem Academy · worksheet.nextsem.online</span>
          <span>${isTeacher ? "Teacher Key & Notes" : "Bilingual Notes & Worksheet"} · Page ${pageNo} of ${totalPages}</span>
        </footer>
      </section>`;
    }

    const enQs = p.questions
      .map((q) => {
        const lines = Array.from({ length: q.lines || 4 })
          .map(() => `<div class="rule-line"></div>`)
          .join("");
        return `
        <div class="q-item">
          <div class="q-text"><strong>${q.num}.</strong> ${q.en}</div>
          ${
            isTeacher
              ? `<div class="ans-box"><strong>Ans:</strong> ${q.enAns}</div>`
              : `<div class="lines-box">${lines}</div><div class="ans-link"><a href="https://worksheet.nextsem.online/sst/class-9/ch3">Click here to get answer → worksheet.nextsem.online/sst/class-9/ch3</a></div>`
          }
        </div>`;
      })
      .join("");

    const hiQs = p.questions
      .map((q) => {
        const lines = Array.from({ length: q.lines || 4 })
          .map(() => `<div class="rule-line"></div>`)
          .join("");
        return `
        <div class="q-item">
          <div class="q-text"><strong>${q.num}.</strong> ${q.hi}</div>
          ${
            isTeacher
              ? `<div class="ans-box"><strong>उत्तर:</strong> ${q.hiAns}</div>`
              : `<div class="lines-box">${lines}</div><div class="ans-link"><a href="https://worksheet.nextsem.online/sst/class-9/ch3">उत्तर देखने के लिए यहाँ क्लिक करें → worksheet.nextsem.online/sst/class-9/ch3</a></div>`
          }
        </div>`;
      })
      .join("");

    return `
    <section class="a4-page">
      <div class="half top-half">
        <div class="half-head">
          <span class="badge-en">${p.badge} · ENGLISH</span>
          <span class="meta">${isTeacher ? "TEACHER KEY" : "STUDENT WORKSHEET"}</span>
        </div>
        <h2>${p.enTitle}</h2>
        <div class="ws-body" style="display:block;">
          <div class="ws-fig"><img src="${figUri(p.img)}" alt="${p.enCap}" /><span>${p.enCap}</span></div>
          ${enQs}
        </div>
      </div>
      <div class="divider"><span>✂ Bilingual Split — Top: English | Bottom: हिन्दी</span></div>
      <div class="half bottom-half">
        <div class="half-head">
          <span class="badge-hi">${p.badge} · हिन्दी</span>
          <span class="meta">${isTeacher ? "शिक्षक उत्तर-कुंजी" : "छात्र कार्यपत्रक"}</span>
        </div>
        <h2>${p.hiTitle}</h2>
        <div class="ws-body" style="display:block;">
          <div class="ws-fig"><img src="${figUri(p.img)}" alt="${p.hiCap}" /><span>${p.hiCap}</span></div>
          ${hiQs}
        </div>
      </div>
      <footer class="foot">
        <span>NextSem Academy · worksheet.nextsem.online</span>
        <span>${isTeacher ? "Teacher Key & Notes" : "Bilingual Notes & Worksheet"} · Page ${pageNo} of ${totalPages}</span>
      </footer>
    </section>`;
  }).join("\n");

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<title>Class 9 SST Part-2 Ch-3 (NCF-SE 2023) Bilingual Notes & Worksheet</title>
<style>
  @page { size: A4 portrait; margin: 0; }
  * { box-sizing: border-box; }
  html, body {
    margin: 0; padding: 0;
    font-family: "Segoe UI", "Nirmala UI", Arial, sans-serif;
    color: #0f172a; background: #fff;
    -webkit-print-color-adjust: exact; print-color-adjust: exact;
  }
  .a4-page {
    width: 210mm; height: 297mm;
    padding: 8mm 11mm 7mm;
    page-break-after: always; overflow: hidden;
    display: flex; flex-direction: column;
  }
  .a4-page:last-child { page-break-after: auto; }
  .half {
    flex: 1; border: 1.2px solid #cbd5e1; border-radius: 2.5mm;
    padding: 3mm 4mm; display: flex; flex-direction: column; overflow: hidden; background: #fff;
  }
  .top-half { border-top: 3px solid #0369a1; }
  .bottom-half { border-top: 3px solid #059669; }
  .half-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5mm; }
  .badge-en { background: #0369a1; color: #fff; font-size: 7.4pt; font-weight: 800; padding: 0.7mm 2.2mm; border-radius: 1.2mm; }
  .badge-hi { background: #059669; color: #fff; font-size: 7.4pt; font-weight: 800; padding: 0.7mm 2.2mm; border-radius: 1.2mm; }
  .meta { font-size: 7.5pt; font-weight: 700; color: #475569; }
  h2 { margin: 0 0 1.8mm; font-size: 10.6pt; font-weight: 800; color: #0f172a; border-bottom: 1px solid #e2e8f0; padding-bottom: 1mm; }
  .split-content { display: flex; gap: 3.5mm; flex: 1; align-items: stretch; overflow: hidden; }
  .notes-body { flex: 1; display: flex; flex-direction: column; justify-content: center; }
  .notes-body ul { margin: 0; padding-left: 4.5mm; font-size: 9pt; line-height: 1.42; }
  .notes-body li { margin-bottom: 1.6mm; }
  .fig-box {
    width: 78mm; shrink: 0; border: 1px solid #cbd5e1; border-radius: 2mm;
    background: #f8fafc; padding: 1.5mm; display: flex; flex-direction: column;
    align-items: center; justify-content: center; text-align: center;
  }
  .fig-box img { width: 100%; height: 96mm; object-fit: contain; border-radius: 1.2mm; }
  .fig-box span { font-size: 7.2pt; font-weight: 700; color: #334155; margin-top: 1mm; line-height: 1.2; }
  .divider {
    text-align: center; font-size: 7.2pt; font-weight: 700; color: #64748b;
    margin: 1.6mm 0; border-top: 1px dashed #94a3b8; position: relative; height: 3mm;
  }
  .divider span { background: #fff; padding: 0 2.5mm; position: relative; top: -1.8mm; }
  .ws-body { flex: 1; }
  .ws-fig {
    float: right; width: 48mm; margin: 0 0 1.5mm 3mm;
    border: 1px solid #cbd5e1; border-radius: 1.8mm;
    background: #f8fafc; padding: 1.2mm; text-align: center;
  }
  .ws-fig img { width: 100%; max-height: 26mm; object-fit: contain; border-radius: 1mm; display: block; }
  .ws-fig span { font-size: 6.5pt; font-weight: 700; color: #334155; display: block; margin-top: 0.8mm; line-height: 1.15; }
  .q-item { font-size: 8.6pt; line-height: 1.32; margin-bottom: 2mm; }
  .q-text { margin-bottom: 1.2mm; }
  .lines-box { display: flex; flex-direction: column; gap: 4.4mm; margin-top: 1.8mm; }
  .rule-line { border-bottom: 1px solid #cbd5e1; height: 1px; }
  .ans-box {
    background: #ecfdf5; border: 1px solid #86efac; border-left: 3px solid #059669;
    border-radius: 1.2mm; padding: 1.5mm 2.5mm; font-size: 8.1pt; line-height: 1.28;
  }
  .ans-link { margin-top: 1.1mm; font-size: 7pt; font-weight: 700; }
  .ans-link a { color: #0369a1; text-decoration: none; }
  .foot { margin-top: 1.8mm; display: flex; justify-content: space-between; font-size: 7.2pt; font-weight: 600; color: #64748b; }
</style>
</head>
<body>
${pagesHtml}
</body>
</html>`;
}

const edgePath = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
const edgeAlt = "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe";
const browser = fs.existsSync(edgePath) ? edgePath : edgeAlt;

fs.writeFileSync(STUDENT_HTML, buildHtml(false), "utf8");
execSync(`"${browser}" --headless --disable-gpu --no-pdf-header-footer --print-to-pdf="${STUDENT_PDF}" "file:///${STUDENT_HTML.replace(/\\/g, "/")}"`, { stdio: "inherit" });

fs.writeFileSync(TEACHER_HTML, buildHtml(true), "utf8");
execSync(`"${browser}" --headless --disable-gpu --no-pdf-header-footer --print-to-pdf="${TEACHER_PDF}" "file:///${TEACHER_HTML.replace(/\\/g, "/")}"`, { stdio: "inherit" });

console.log("GENERATED:", STUDENT_PDF, TEACHER_PDF);
