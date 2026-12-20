/**
 * Class 8 Social Science (Exploring Society: India and Beyond)
 * Chapter 3: The Rise of the Marathas (मराठों का उदय)
 * Bilingual Top-English / Bottom-Hindi Notes + Worksheet + Teacher Key (A4 Portrait)
 */

const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");

const OUT_DIR = __dirname;
const SCRATCH_DIR =
  "C:/Users/Manoj/.gemini/antigravity/brain/3ae888fe-e94b-4467-b784-ad5deda772d5/scratch";
const CROP_DIR = "c:/Users/Manoj/nextsemorg/worksheet.nextsem.online/public/images/sst/class8-ch3";

function figUri(fname) {
  return `file:///${path.join(CROP_DIR, fname).replace(/\\/g, "/")}`;
}

const STUDENT_PDF = path.join(SCRATCH_DIR, "class8_sst_ch3_bilingual_notes_worksheet.pdf");
const TEACHER_PDF = path.join(SCRATCH_DIR, "class8_sst_ch3_bilingual_teacher_key.pdf");
const STUDENT_HTML = path.join(OUT_DIR, "class8_sst_ch3_student.html");
const TEACHER_HTML = path.join(OUT_DIR, "class8_sst_ch3_teacher.html");

const PAGES = [
  {
    type: "notes",
    badge: "PAGE 1 · FOUNDATIONS & SHIVAJI",
    img: "fig3_1_raigad_fort.png",
    enCap: "Fig. 3.1: Raigad Fort, Maharashtra",
    hiCap: "चित्र 3.1: रायगढ़ किला, महाराष्ट्र",
    enTitle: "Ch 3: The Rise of the Marathas — Chhatrapati Shivaji Maharaj",
    hiTitle: "अध्याय 3: मराठों का उदय — छत्रपति शिवाजी महाराज",
    enBody: `
      <ul>
        <li><strong>Who were the Marathas?</strong> Marathi-speaking people of the Deccan (Maharashtra) united by Bhakti saints (Dnyāneśhwar, Tukārām, Rāmdās) who translated sacred texts into Marathi.</li>
        <li><strong>Foundation of Swarājya:</strong> Born 1630 to Shahji &amp; Jijabai, <strong>Shivaji</strong> began capturing Pune-region forts at age 16 with the vision of <strong>Swarājya</strong> (sovereign self-rule).</li>
        <li><strong>Coronation (1674 CE):</strong> Crowned at <strong>Raigad Fort</strong> as <em>Śhrī Rājā Śhivachhatrapati</em>, establishing the <em>Rājyābhiṣheka Śhaka</em> era and promoting Marathi/Sanskrit over Persian.</li>
      </ul>`,
    hiBody: `
      <ul>
        <li><strong>मराठा कौन थे?</strong> दक्कन (महाराष्ट्र) के मराठी भाषी लोग, जिन्हें भक्ति संतों (ज्ञानेश्वर, तुकाराम, रामदास) ने मराठी साहित्य व एकता से जोड़ा।</li>
        <li><strong>स्वराज्य की नींव:</strong> 1630 में शाहजी व जीजाबाई के घर जन्मे <strong>शिवाजी</strong> ने 16 वर्ष की उम्र में पुणे के किले जीतकर <strong>स्वराज्य</strong> (स्वतंत्र शासन) की शुरुआत की।</li>
        <li><strong>राज्याभिषेक (1674 ई.):</strong> <strong>रायगढ़ किले</strong> में <em>श्री राजा शिवछत्रपति</em> के रूप में राज्याभिषेक हुआ और <em>राज्याभिषेक शक</em> संवत प्रारंभ किया गया।</li>
      </ul>`,
  },
  {
    type: "notes",
    badge: "PAGE 2 · FORTS, NAVY & GUERRILLA WARFARE",
    img: "fig3_6_sindhudurg.png",
    enCap: "Fig. 3.6: Sindhudurg Sea Fort",
    hiCap: "चित्र 3.6: सिंधुदुर्ग समुद्री किला",
    enTitle: "Guerrilla Warfare, Forts & Founding the Maratha Navy",
    hiTitle: "गुरिल्ला युद्ध, किले और मराठा नौसेना की स्थापना",
    enBody: `
      <ul>
        <li><strong>Guerrilla Warfare:</strong> Using Sahyādri mountains &amp; speed, small bands defeated larger armies — famously killing Bijapur general <strong>Afzal Khan</strong> at Pratapgad (using <em>wāgh nakh</em>) and routing <strong>Shaista Khan</strong> in a night raid at Pune.</li>
        <li><strong>Forts — Core of the State:</strong> Marathas controlled hundreds of hill, land, and coastal forts (Raigad, Pratapgad, Sindhudurg, Vijaydurg, Gingee).</li>
        <li><strong>Maratha Navy:</strong> Unlike Bijapur or Mughals, Shivaji built a full-time coast-guarding navy; he also banned the Dutch slave trade in South India.</li>
      </ul>`,
    hiBody: `
      <ul>
        <li><strong>गुरिल्ला (छापामार) युद्ध:</strong> सह्याद्रि पर्वतों व तीव्र गति का उपयोग कर बड़ी सेनाओं को हराया — प्रतापगढ़ में बीजापुर के सेनापति <strong>अफजल खान</strong> (<em>वाघ नख</em> से) व पुणे में <strong>शाइस्ता खान</strong> को परास्त किया।</li>
        <li><strong>किले — राज्य की रीढ़:</strong> मराठों ने सैकड़ों पहाड़ी, स्थलीय व तटीय किलों (रायगढ़, प्रतापगढ़, सिंधुदुर्ग, विजयदुर्ग, जिंजी) पर नियंत्रण रखा।</li>
        <li><strong>मराठा नौसेना:</strong> शिवाजी ने तट रक्षा के लिए स्थायी नौसेना बनाई और दक्षिण भारत में डच दास-व्यापार पर रोक लगाई।</li>
      </ul>`,
  },
  {
    type: "notes",
    badge: "PAGE 3 · MUGHAL STRUGGLE & PAN-INDIA",
    img: "fig3_11_maratha_1759.png",
    enCap: "Fig. 3.11: Maratha Empire in 1759",
    hiCap: "चित्र 3.11: 1759 में मराठा साम्राज्य",
    enTitle: "Conflict with Aurangzeb & 18th-Century Pan-Indian Expansion",
    hiTitle: "औरंगजेब से संघर्ष और 18वीं सदी में अखिल भारतीय विस्तार",
    enBody: `
      <ul>
        <li><strong>Agra Escape (1666):</strong> After Jai Singh's Purandar treaty, Shivaji was placed under house arrest in Agra by Aurangzeb, but escaped in fruit baskets.</li>
        <li><strong>25-Year Deccan Resistance:</strong> After Shivaji's death (1680), <strong>Sambhaji</strong>, <strong>Rajaram</strong> (at Gingee), and <strong>Tarabai</strong> outsmarted Aurangzeb's 25-year Deccan campaign.</li>
        <li><strong>Pan-Indian Empire (1759):</strong> Under <strong>Peshwa Bajirao I</strong> &amp; <strong>Nanasaheb Peshwa</strong>, Marathas expanded from <strong>Attock/Peshawar</strong> to <strong>Cuttack</strong> &amp; <strong>Thanjavur</strong> (with Shinde, Holkar, Gaekwad, Bhonsle). British took India largely from the Marathas (1775–1818).</li>
      </ul>`,
    hiBody: `
      <ul>
        <li><strong>आगरा से पलायन (1666):</strong> पुरंदर की संधि के बाद औरंगजेब ने आगरा में नजरबंद किया, पर शिवाजी फलों की टोकरियों में छिपकर निकल भागे।</li>
        <li><strong>25 वर्षीय दक्कन प्रतिरोध:</strong> शिवाजी (1680) के बाद <strong>संभाजी</strong>, <strong>राजाराम</strong> (जिंजी) और <strong>ताराबाई</strong> ने औरंगजेब के 25 वर्षीय अभियान को विफल किया।</li>
        <li><strong>अखिल भारतीय साम्राज्य (1759):</strong> <strong>पेशवा बाजीराव प्रथम</strong> व <strong>नानासाहब</strong> के नेतृत्व में मराठा सत्ता <strong>अटक/पेशावर</strong> से <strong>कटक</strong> व <strong>तंजावूर</strong> तक फैली। अंग्रेजों ने भारत मुख्यतः मराठों से जीता।</li>
      </ul>`,
  },
  {
    type: "notes",
    badge: "PAGE 4 · ADMINISTRATION",
    img: "fig3_14_ashtapradhan.png",
    enCap: "Fig. 3.14: Aṣhṭa Pradhāna Maṇḍala",
    hiCap: "चित्र 3.14: अष्ट प्रधान मंडल",
    enTitle: "Aṣhṭa Pradhāna Maṇḍala, Chauth-Sardeshmukhi & Justice",
    hiTitle: "अष्ट प्रधान मंडल, चौथ-सरदेशमुखी और न्याय व्यवस्था",
    enBody: `
      <ul>
        <li><strong>Centralised Governance:</strong> Shivaji abolished hereditary posts, paid cash salaries, rotated officials, and governed with the <strong>Aṣhṭa Pradhāna Maṇḍala</strong> (8 ministers: <em>Pradhān, Amātya, Sachiv, Mantrī, Senāpati, Sumant, Nyāyādhish, Paṇḍitrāo</em>).</li>
        <li><strong>Taxes:</strong> Collected <strong>chauth (25%)</strong> and <strong>sardeshmukhi (+10%)</strong> from non-Maratha provinces in return for protection from Mughal/external raids.</li>
        <li><strong>Judicial &amp; Welfare Policy:</strong> Moderate use of capital punishment via local <em>panchāyats</em> &amp; <em>kotwāls</em>; strict orders never to oppress peasants or cut fruit trees (mango/jackfruit) without permission.</li>
      </ul>`,
    hiBody: `
      <ul>
        <li><strong>सुदृढ़ प्रशासन:</strong> शिवाजी ने वंशानुगत पद समाप्त कर नकद वेतन व तबादला प्रणाली लागू की। <strong>अष्ट प्रधान मंडल</strong> (8 मंत्री: <em>प्रधान, अमात्य, सचिव, मंत्री, सेनापति, सुमंत, न्यायाधीश, पंडितराव</em>) शासन में सहायक थे।</li>
        <li><strong>कर व्यवस्था:</strong> बाहरी प्रांतों की सुरक्षा के बदले <strong>चौथ (25%)</strong> और <strong>सरदेशमुखी (+10%)</strong> वसूलते थे।</li>
        <li><strong>न्याय व जनकल्याण:</strong> <em>पंचायत</em> व <em>कोतवाल</em> द्वारा न्याय; मृत्युदंड का सीमित प्रयोग। किसानों को न सताने व आम-कटहल जैसे वृक्ष न काटने के कड़े आदेश थे।</li>
      </ul>`,
  },
  {
    type: "notes",
    badge: "PAGE 5 · MARITIME SUPREMACY",
    img: "fig3_17_maratha_navy.png",
    enCap: "Fig. 3.17: Maratha Ships vs English Ships",
    hiCap: "चित्र 3.17: मराठा नौसेना के युद्धपोत",
    enTitle: "Maritime Supremacy: Kanhoji Angre & European Powers",
    hiTitle: "समुद्री शक्ति: कान्होजी आंग्रे और यूरोपीय शक्तियाँ",
    enBody: `
      <ul>
        <li><strong>Kanhoji Angre (18th c.):</strong> Legendary Maratha naval commander who built nimble <em>grabs</em> and <em>gallivats</em> suited for shallow western coastal waters.</li>
        <li><strong>Challenging Europeans:</strong> Forced British, Portuguese, and Dutch ships to buy Maratha naval passes (<em>dastaks</em>), flipping the European <em>cartaz</em> pass system back onto them.</li>
        <li><strong>1665 Muscat Expedition:</strong> Even Shivaji's early navy reached Muscat (Oman) and deterred Portuguese naval aggression with over 100 ships.</li>
      </ul>`,
    hiBody: `
      <ul>
        <li><strong>कान्होजी आंग्रे (18वीं सदी):</strong> अजेय मराठा नौसेनापति जिन्होंने पश्चिमी तट के उथले जल के अनुकूल तेज <em>ग्रैब</em> व <em>गैलिवट</em> जहाज बनाए।</li>
        <li><strong>यूरोपीय शक्तियों को चुनौती:</strong> ब्रिटिश, पुर्तगाली व डच जहाजों को मराठा समुद्री पास (<em>दस्तक</em>) लेने पर विवश किया।</li>
        <li><strong>1665 मस्कट अभियान:</strong> शिवाजी का बेड़ा ओमान के मस्कट तक पहुँचा और 100+ जहाजों की शक्ति से पुर्तगालियों को पीछे हटाया।</li>
      </ul>`,
  },
  {
    type: "notes",
    badge: "PAGE 6 · CULTURE & MIGHTY WOMEN",
    img: "fig3_19_tarabai.png",
    enCap: "Fig. 3.19: Queen Tarabai in Battle",
    hiCap: "चित्र 3.19: युद्धभूमि में महारानी ताराबाई",
    enTitle: "Tarabai, Ahilyabai Holkar & Cultural Revival",
    hiTitle: "ताराबाई, अहिल्याबाई होलकर और सांस्कृतिक पुनर्जागरण",
    enBody: `
      <ul>
        <li><strong>Mighty Maratha Women:</strong> <strong>Tarabai</strong> led northward invasions against Mughals after Rajaram's death; <strong>Ahilyabai Holkar</strong> ruled Indore wisely for 30 years, rebuilt Kashi Vishwanath &amp; Somnath temples, and promoted Maheshwar handloom weaving.</li>
        <li><strong>Cultural Revival:</strong> Shivaji's seal was in Sanskrit; commissioned <em>Rājya-Vyavahāra-Koṣha</em>; respected all religions without harming mosques; <strong>Ekoji's Thanjavur</strong> fostered Marathi, Tamil &amp; Telugu arts (Serfoji II's <em>Dhanvantari Mahal</em> &amp; printing press).</li>
        <li><strong>Legacy:</strong> Inspired Indians with the ideal of <em>Swarājya</em>, planting early seeds of India's freedom movement.</li>
      </ul>`,
    hiBody: `
      <ul>
        <li><strong>वीरांगना मराठा महिलाएँ:</strong> <strong>ताराबाई</strong> ने राजाराम की मृत्यु के बाद उत्तर भारत में मुगलों पर आक्रमण किया; <strong>अहिल्याबाई होलकर</strong> ने 30 वर्ष इंदौर पर शासन किया, काशी विश्वनाथ व सोमनाथ मंदिर बनवाए और माहेश्वरी हथकरघा को बढ़ावा दिया।</li>
        <li><strong>सांस्कृतिक पुनर्जागरण:</strong> शिवाजी की राजमुद्रा संस्कृत में थी; <em>राज्य-व्यवहार-कोष</em> बनवाया; सभी धर्मों का सम्मान किया; <strong>तंजावूर</strong> में मराठी-तमिल-तेलुगु संस्कृति फली-फूली।</li>
        <li><strong>विरासत:</strong> <em>स्वराज्य</em> के आदर्श ने भारतीय स्वतंत्रता संग्राम के प्रारंभिक बीज बोए।</li>
      </ul>`,
  },
  // WORKSHEET PAGES (Pages 7-10)
  {
    type: "worksheet",
    badge: "WORKSHEET · PART A (NCERT Q1 & Q2)",
    img: "fig3_9_shivaji_map.png",
    enCap: "Fig. 3.9: Shivaji's Kingdom",
    hiCap: "चित्र 3.9: शिवाजी का राज्य",
    enTitle: "Worksheet — Geography, Strategy & Maratha Leadership",
    hiTitle: "कार्यपत्रक — भूगोल, रणनीति एवं मराठा नेतृत्व",
    questions: [
      {
        num: "Q1",
        en: "Analyse how geography (particularly mountains and coastlines) guided Maratha military strategy and state formation.",
        hi: "विश्लेषण कीजिए कि भूगोल (विशेषकर पर्वतों और समुद्र तटों) ने मराठा सैन्य रणनीति और राज्य निर्माण को कैसे दिशा दी।",
        enAns: "The rugged Sahyādri mountains (Western Ghats) and dense forests enabled rapid guerrilla warfare against massive Mughal and Bijapur armies, while hilltop forts served as secure retreats and supply bases. Along the Konkan coastline, sea forts like Sindhudurg and Vijaydurg allowed Shivaji and Kanhoji Angre to build a strong navy, control maritime trade, and resist European powers.",
        hiAns: "सह्याद्रि पर्वतों (पश्चिमी घाट) व घने जंगलों ने विशाल मुगल और बीजापुर सेनाओं के विरुद्ध तीव्र गुरिल्ला युद्ध को संभव बनाया, तथा पहाड़ी किले सुरक्षित आश्रय बने। कोंकण तट पर सिंधुदुर्ग व विजयदुर्ग जैसे समुद्री किलों ने नौसेना निर्माण, समुद्री व्यापार नियंत्रण और यूरोपीय शक्तियों के प्रतिरोध में मदद की।",
        lines: 4,
      },
      {
        num: "Q2",
        en: "Write a short profile of one Maratha leader (Kanhoji Angre, Bajirao I, Tarabai, or Ahilyabai Holkar), highlighting one major challenge they overcame.",
        hi: "किसी एक मराठा नेता (कान्होजी आंग्रे, बाजीराव प्रथम, ताराबाई, या अहिल्याबाई होलकर) का संक्षिप्त परिचय लिखिए और उनके द्वारा पार की गई एक बड़ी चुनौती बताइए।",
        enAns: "Ahilyabai Holkar: After losing her husband and son, she bravely governed the Holkar kingdom (Indore) for 30 years despite political instability. She protected her people, rebuilt iconic temples (Kashi Vishwanath, Somnath), constructed ghats and roads from Kedarnath to Rameswaram, and revived the Maheshwar handloom industry.",
        hiAns: "अहिल्याबाई होलकर: पति व पुत्र के निधन के बाद भी उन्होंने राजनीतिक अस्थिरता का सामना करते हुए 30 वर्षों तक इंदौर राज्य का कुशल शासन चलाया। उन्होंने काशी विश्वनाथ व सोमनाथ मंदिरों का पुनर्निर्माण कराया, केदारनाथ से रामेश्वरम तक घाट-सड़कें बनवाईं और माहेश्वरी हथकरघा उद्योग को पुनर्जीवित किया।",
        lines: 4,
      },
    ],
  },
  {
    type: "worksheet",
    badge: "WORKSHEET · PART B (NCERT Q4 & Q5)",
    img: "fig3_11_maratha_1759.png",
    enCap: "Fig. 3.11: Empire 1759",
    hiCap: "चित्र 3.11: साम्राज्य 1759",
    enTitle: "Worksheet — Pan-Indian Power & Religious Diversity",
    hiTitle: "कार्यपत्रक — अखिल भारतीय शक्ति एवं धार्मिक सहिष्णुता",
    questions: [
      {
        num: "Q3",
        en: "The chapter states, 'The British took India from the Marathas more than from the Mughals or any other power.' What does this mean and what evidence supports it?",
        hi: "अध्याय में कहा गया है, 'अंग्रेजों ने भारत मुगलों या किसी अन्य शक्ति की तुलना में मुख्यतः मराठों से लिया।' इसका क्या अर्थ है और कौन-से प्रमाण इसकी पुष्टि करते हैं?",
        enAns: "By 1759, Mughal power had shrunk largely around Delhi while the Maratha Empire controlled most of central, western, and northern India (Peshawar/Attock to Cuttack & Thanjavur) and even restored the Mughal emperor as a protectorate. To gain supremacy, the British had to fight three Anglo-Maratha Wars (1775–1818) before capturing India.",
        hiAns: "1759 तक मुगल सत्ता दिल्ली के आसपास सिमट चुकी थी, जबकि मराठा साम्राज्य पेशावर/अटक से कटक व तंजावूर तक फैला था और दिल्ली के मुगल बादशाह भी मराठा संरक्षण में थे। भारत पर अधिकार के लिए अंग्रेजों को तीन आंग्ल-मराठा युद्ध (1775–1818) लड़ने पड़े।",
        lines: 4,
      },
      {
        num: "Q4",
        en: "Compare how Shivaji and later Marathas treated religious places and people of different faiths.",
        hi: "तुलना कीजिए कि शिवाजी और परवर्ती मराठों ने विभिन्न धर्मों के लोगों और धार्मिक स्थलों के साथ कैसा व्यवहार किया।",
        enAns: "While reviving Hindu traditions, Sanskrit seals, and local temples (and rebuilding Kashi Vishwanath & Somnath under Ahilyabai), Shivaji strictly respected all religions — during the Surat raid, he spared mosques and the home of a compassionate Christian missionary, and forbade harming religious texts or places of worship.",
        hiAns: "मराठों ने हिंदू परंपराओं, संस्कृत राजमुद्रा और मंदिरों (जैसे अहिल्याबाई द्वारा काशी विश्वनाथ व सोमनाथ) का पुनरुद्धार किया, किंतु अन्य धर्मों का भी पूरा सम्मान किया। सूरत अभियान में शिवाजी ने मस्जिदों व एक दयालु ईसाई पादरी के घर को सुरक्षित रखा।",
        lines: 4,
      },
    ],
  },
  {
    type: "worksheet",
    badge: "WORKSHEET · PART C (NCERT Q6, Q8 & EXTRA)",
    img: "fig3_14_ashtapradhan.png",
    enCap: "Fig. 3.14: Aṣhṭa Pradhāna",
    hiCap: "चित्र 3.14: अष्ट प्रधान",
    enTitle: "Worksheet — Role of Forts, Aṣhṭa Pradhāna & Swarājya Legacy",
    hiTitle: "कार्यपत्रक — किलों की भूमिका, अष्ट प्रधान एवं स्वराज्य की विरासत",
    questions: [
      {
        num: "Q5",
        en: "Why were forts called 'the core of the state' for the Marathas, and how did they help survive against larger enemies?",
        hi: "मराठों के लिए किलों को 'राज्य की रीढ़ (core of the state)' क्यों कहा गया, और उन्होंने बड़ी सेनाओं के विरुद्ध जीवित रहने में कैसे मदद की?",
        enAns: "Forts controlled strategic mountain passes, trade routes, and coasts. When vastly outnumbered by Mughal armies, Marathas avoided open-field battles, retreated into fortified hill/sea strongholds (like Raigad, Pratapgad, Gingee, Sindhudurg), launched surprise guerrilla raids, and preserved Swarājya for decades.",
        hiAns: "किले पहाड़ी दर्रों, व्यापारिक मार्गों व तटों पर नियंत्रण रखते थे। बड़ी मुगल सेनाओं के सामने मराठे खुले मैदान की जगह रायगढ़, प्रतापगढ़, जिंजी व सिंधुदुर्ग जैसे किलों से गुरिल्ला हमले करते थे, जिससे स्वराज्य दशकों तक सुरक्षित रहा।",
        lines: 4,
      },
      {
        num: "Q6",
        en: "What was the Marathas' most important contribution to Indian history? Give two examples (such as Swarājya, Navy, or Administration).",
        hi: "भारतीय इतिहास में मराठों का सबसे महत्वपूर्ण योगदान क्या था? दो उदाहरण (जैसे स्वराज्य, नौसेना, या प्रशासन) देकर समझाइए।",
        enAns: "Their greatest contribution was proving Indians could establish sovereign self-rule (Swarājya) across the subcontinent while reviving culture without religious discrimination — seen in Shivaji's efficient Aṣhṭa Pradhāna administration and Kanhoji Angre's undefeated navy resisting European powers, inspiring India's later freedom movement.",
        hiAns: "उनका सबसे बड़ा योगदान भारत में स्वतंत्र स्वशासन (स्वराज्य) और बिना धार्मिक भेदभाव के सांस्कृतिक आत्मविश्वास की स्थापना था — जैसे शिवाजी का अष्ट प्रधान प्रशासन और कान्होजी आंग्रे की अजेय नौसेना, जिसने आगे स्वतंत्रता आंदोलन को प्रेरित किया।",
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
            <span class="meta">Class 8 SST · Ch 3 (hees103)</span>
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
            <span class="meta">कक्षा 8 सामाजिक विज्ञान · अध्याय 3</span>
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
              : `<div class="lines-box">${lines}</div><div class="ans-link"><a href="https://worksheet.nextsem.online/sst/class-8/ch3">Click here to get answer → worksheet.nextsem.online/sst/class-8/ch3</a></div>`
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
              : `<div class="lines-box">${lines}</div><div class="ans-link"><a href="https://worksheet.nextsem.online/sst/class-8/ch3">उत्तर देखने के लिए यहाँ क्लिक करें → worksheet.nextsem.online/sst/class-8/ch3</a></div>`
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
<title>Class 8 SST Ch-3 Bilingual Notes & Worksheet</title>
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
