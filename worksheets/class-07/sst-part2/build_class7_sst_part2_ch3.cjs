/**
 * Class 7 Social Science (Exploring Society: India and Beyond — Part 2)
 * Chapter 3: Empires and Kingdoms: 6th to 10th Centuries
 * Bilingual Top-English / Bottom-Hindi Notes + Worksheet + Teacher Key (A4 Portrait)
 */

const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");

const OUT_DIR = __dirname;
const SCRATCH_DIR =
  "C:/Users/Manoj/.gemini/antigravity/brain/3ae888fe-e94b-4467-b784-ad5deda772d5/scratch";
const CROP_DIR = path.join(SCRATCH_DIR, "sst_pdfs", "gees203_crops");

function figUri(fname) {
  return `file:///${path.join(CROP_DIR, fname).replace(/\\/g, "/")}`;
}

const STUDENT_PDF = path.join(SCRATCH_DIR, "class7_sst_part2_ch3_bilingual_notes_worksheet.pdf");
const TEACHER_PDF = path.join(SCRATCH_DIR, "class7_sst_part2_ch3_bilingual_teacher_key.pdf");
const STUDENT_HTML = path.join(OUT_DIR, "class7_sst_part2_ch3_student.html");
const TEACHER_HTML = path.join(OUT_DIR, "class7_sst_part2_ch3_teacher.html");

const PAGES = [
  {
    type: "notes",
    badge: "PAGE 1 · OVERVIEW & TIMELINE",
    img: "fig3_2_timeline.png",
    enCap: "Fig. 3.2: 6th–9th Century Timeline",
    hiCap: "चित्र 3.2: 6वीं–9वीं सदी समयरेखा",
    enTitle: "Ch 3: Empires and Kingdoms (6th to 10th Centuries)",
    hiTitle: "अध्याय 3: साम्राज्य और राज्य (6वीं से 10वीं शताब्दी)",
    enBody: `
      <ul>
        <li><strong>Post-Gupta India (600–1200 CE):</strong> After the decline of the Gupta Empire, no single power ruled all of India, yet strong regional kingdoms flourished with vibrant art, temples, trade, and literature.</li>
        <li><strong>Key Timeline:</strong> <strong>606 CE</strong> Harṣhavardhana's rule at Kannauj; <strong>630–644 CE</strong> Xuanzang's travels; <strong>637 CE</strong> First Arab naval raid repulsed at Thana; <strong>650 CE</strong> Bhakti tradition in South India; <strong>712 CE</strong> Arabs conquer Sindh; <strong>750 CE</strong> Rise of Pālas; <strong>8th–9th c.</strong> Tripartite Struggle; <strong>9th c.</strong> Rise of Cholas.</li>
        <li><strong>Core Regions:</strong> North (Puṣhyabhūtis, Pālas, Gurjara-Pratīhāras), Himalayas (Kārkoṭas of Kashmir), Deccan (Chālukyas, Rāṣhṭrakūṭas), South (Pallavas, Pāṇḍyas, Cheras, Cholas).</li>
      </ul>`,
    hiBody: `
      <ul>
        <li><strong>गुप्तोत्तर भारत (600–1200 ईस्वी):</strong> गुप्त साम्राज्य के पतन के बाद किसी एक शक्ति का पूरे भारत पर शासन नहीं रहा, परंतु कई मजबूत क्षेत्रीय राज्यों का उदय हुआ और कला, मंदिर, व्यापार व साहित्य खूब फले-फूले।</li>
        <li><strong>प्रमुख समयरेखा:</strong> <strong>606 ई.</strong> कन्नौज में हर्षवर्धन का शासन; <strong>630–644 ई.</strong> ह्वेन त्सांग की भारत यात्रा; <strong>637 ई.</strong> ठाणे में पहला अरब नौसैनिक हमला विफल; <strong>650 ई.</strong> दक्षिण में भक्ति परंपरा; <strong>712 ई.</strong> अरबों द्वारा सिंध विजय; <strong>750 ई.</strong> पाल वंश; <strong>8वीं–9वीं सदी</strong> त्रिपक्षीय संघर्ष; <strong>9वीं सदी</strong> चोल शक्ति का उदय।</li>
        <li><strong>प्रमुख क्षेत्र:</strong> उत्तर (पुष्यभूति, पाल, गुर्जर-प्रतिहार), हिमालय (कश्मीर के कर्कोट), दक्कन (चालुक्य, राष्ट्रकूट), दक्षिण (पल्लव, पांड्य, चेर, चोल)।</li>
      </ul>`,
  },
  {
    type: "notes",
    badge: "PAGE 2 · NORTH INDIA",
    img: "fig3_7_xuanzang_map.png",
    enCap: "Fig. 3.7: Xuanzang's Travel Route",
    hiCap: "चित्र 3.7: ह्वेन त्सांग का यात्रा मार्ग",
    enTitle: "Harṣhavardhana (606–647 CE), Bāṇabhaṭṭa & Xuanzang",
    hiTitle: "हर्षवर्धन (606–647 ई.), बाणभट्ट और ह्वेन त्सांग",
    enBody: `
      <ul>
        <li><strong>Puṣhyabhūti (Vardhana) Dynasty:</strong> Earlier capital at <strong>Sthāneśhvara</strong> (Thanesar, Haryana); Harṣha ruled from <strong>Kannauj (Kānyakubja)</strong> over large parts of northern and eastern India.</li>
        <li><strong>Literature & Sources:</strong> Harṣha wrote 3 Sanskrit plays. Court poet <strong>Bāṇabhaṭṭa</strong> wrote <em>Harṣhacharita</em> (biography) and <em>Kādambarī</em> (one of the world's first novels). Banskhera copper plate bears Harṣha's Nagari signature.</li>
        <li><strong>Xuanzang (630–644 CE):</strong> Chinese Buddhist pilgrim who took 600+ Sanskrit manuscripts to China, attended Harṣha's Kannauj assembly, and described the 5-yearly <strong>Prayāga assembly</strong> where Harṣha donated wealth to Buddhists, Brahmins, and the poor.</li>
        <li><strong>Limits of Expansion:</strong> Allied with Bhāskaravarmana of Kāmarūpa (Assam), but was halted south of the Narmada by <strong>Pulakeśhin II</strong> (Chālukya).</li>
      </ul>`,
    hiBody: `
      <ul>
        <li><strong>पुष्यभूति (वर्धन) वंश:</strong> प्रारंभिक राजधानी <strong>स्थानेश्वर</strong> (थानेसर, हरियाणा) थी; हर्षवर्धन ने <strong>कन्नौज (कान्यकुब्ज)</strong> से उत्तर और पूर्वी भारत के बड़े हिस्से पर शासन किया।</li>
        <li><strong>साहित्य व स्रोत:</strong> हर्ष ने 3 संस्कृत नाटक लिखे। राजकवि <strong>बाणभट्ट</strong> ने <em>हर्षचरित</em> (जीवनी) और <em>कादंबरी</em> (विश्व के प्रथम उपन्यासों में से एक) की रचना की। बांसखेड़ा ताम्रपत्र पर नागरी लिपि में हर्ष के हस्ताक्षर हैं।</li>
        <li><strong>ह्वेन त्सांग (630–644 ई.):</strong> चीनी बौद्ध यात्री जो 600+ संस्कृत पांडुलिपियाँ चीन ले गए। उन्होंने कन्नौज सभा और हर 5 वर्ष में होने वाली <strong>प्रयाग सभा</strong> का वर्णन किया जहाँ हर्ष बौद्धों, ब्राह्मणों व गरीबों को धन दान करते थे।</li>
        <li><strong>विस्तार की सीमा:</strong> कामरूप (असम) के भास्करवर्मन से मित्रता की, परंतु नर्मदा के दक्षिण में चालुक्य राजा <strong>पुलकेशिन द्वितीय</strong> ने उन्हें रोक दिया।</li>
      </ul>`,
  },
  {
    type: "notes",
    badge: "PAGE 3 · TRIPARTITE STRUGGLE",
    img: "fig3_12_ellora.png",
    enCap: "Fig. 3.12: Kailaśhanātha Temple, Ellora",
    hiCap: "चित्र 3.12: कैलाशनाथ मंदिर, एलोरा",
    enTitle: "Tripartite Struggle: Pālas, Gurjara-Pratīhāras & Rāṣhṭrakūṭas",
    hiTitle: "त्रिपक्षीय संघर्ष: पाल, गुर्जर-प्रतिहार और राष्ट्रकूट",
    enBody: `
      <ul>
        <li><strong>Tripartite Struggle (8th–9th c.):</strong> After Harṣha's death (647 CE), the <strong>Pālas</strong> (East), <strong>Gurjara-Pratīhāras</strong> (West), and <strong>Rāṣhṭrakūṭas</strong> (Deccan) fought repeatedly for control of <strong>Kannauj</strong>.</li>
        <li><strong>The Pālas:</strong> Founded by <strong>Gopāla</strong> (750 CE) in Bengal. <strong>Dharmapāla</strong> expanded the empire, patronised Nālandā, and founded <strong>Vikramaśhilā</strong> (Bihar, 6 colleges, <em>dvārapaṇḍita</em> gatekeepers) &amp; Somapura.</li>
        <li><strong>Gurjara-Pratīhāras:</strong> Founded by <strong>Nāgabhaṭa I</strong> (early capital Bhillamāla, later Ujjayinī); repulsed Arab invasions. <strong>King Bhoja</strong> (Mihira / Ādi Varāha) built a vast north Indian empire in the 9th century.</li>
        <li><strong>Rāṣhṭrakūṭas:</strong> Founded by <strong>Dantidurga</strong> (capital <strong>Mānyakheṭa</strong>). <strong>Krishna I</strong> built the monolithic rock-cut <strong>Kailaśhanātha temple</strong> at Ellora. <strong>Amoghavarṣha I (Nṛipatunga)</strong> ruled 64 years and patronised Jain, Hindu, and Buddhist traditions.</li>
      </ul>`,
    hiBody: `
      <ul>
        <li><strong>त्रिपक्षीय संघर्ष (8वीं–9वीं सदी):</strong> हर्ष की मृत्यु (647 ई.) के बाद <strong>कन्नौज</strong> पर अधिकार के लिए <strong>पाल</strong> (पूर्व), <strong>गुर्जर-प्रतिहार</strong> (पश्चिम) और <strong>राष्ट्रकूट</strong> (दक्कन) के बीच लंबा संघर्ष चला।</li>
        <li><strong>पाल वंश:</strong> बंगाल में <strong>गोपाल</strong> (750 ई.) ने स्थापना की। <strong>धर्मपाल</strong> ने नालंदा को संरक्षण दिया और <strong>विक्रमशिला</strong> (बिहार, 6 महाविद्यालय, प्रवेश परीक्षा हेतु <em>द्वारपंडित</em>) तथा सोमपुर महाविहार की स्थापना की।</li>
        <li><strong>गुर्जर-प्रतिहार:</strong> <strong>नागभट्ट प्रथम</strong> ने स्थापना की (प्रारंभिक राजधानी भिल्लमाल, बाद में उज्जयिनी); अरब आक्रमणों को रोका। 9वीं सदी में <strong>राजा भोज</strong> (मिहिर / आदि वराह) ने विशाल साम्राज्य बनाया।</li>
        <li><strong>राष्ट्रकूट:</strong> <strong>दंतिदुर्ग</strong> ने स्थापना की (राजधानी <strong>मान्यखेट</strong>)। <strong>कृष्ण प्रथम</strong> ने एलोरा में चट्टान काटकर <strong>कैलाशनाथ मंदिर</strong> बनवाया। <strong>अमोघवर्ष प्रथम (नृपतुंग)</strong> ने 64 वर्ष तक शांतिपूर्ण शासन किया।</li>
      </ul>`,
  },
  {
    type: "notes",
    badge: "PAGE 4 · KASHMIR & DECCAN",
    img: "fig3_16_deccan_map.png",
    enCap: "Fig. 3.16: Deccan & South Kingdoms",
    hiCap: "चित्र 3.16: दक्कन व दक्षिण के राज्य",
    enTitle: "Kashmir, Chālukyas of Badami & Pallavas of Kānchī",
    hiTitle: "कश्मीर, बादामी के चालुक्य और कांची के पल्लव",
    enBody: `
      <ul>
        <li><strong>Kashmir:</strong> <strong>Kalhaṇa</strong> wrote <em>Rājatarangiṇī</em> ('River of Kings', 12th c. Sanskrit) using 11 chronicles &amp; inscriptions, stressing unbiased history ("free from love or hatred"). Notable rulers: <strong>Lalitāditya Muktāpīda</strong> (Kārkoṭa) &amp; <strong>Queen Diddā</strong>. <strong>Ādi Śhankarāchārya</strong> (Advaita Vedānta) set up 4 <em>maṭhas</em> (Badrinath, Puri, Dwarka, Sringeri).</li>
        <li><strong>Chālukyas:</strong> Founded by <strong>Pulakeśhin I</strong>; <strong>Pulakeśhin II</strong> ruled from <strong>Vātāpi (Badami)</strong>, defeated Harṣha (recorded by poet <strong>Ravikīrti</strong> at Meguti Jain temple, Aihole). Later branches: Eastern Chālukyas (Vengi) &amp; Western Chālukyas (Kalyāṇī).</li>
        <li><strong>Pallavas:</strong> Capital <strong>Kānchī</strong> (Kanchipuram). Reached peak under <strong>Mahendravarman I</strong> &amp; <strong>Narasimhavarman I (Mamalla)</strong>, who defeated Pulakeśhin II. Built monolithic rock-cut temples &amp; Shore Temple at seaport <strong>Māmallapuram</strong>.</li>
      </ul>`,
    hiBody: `
      <ul>
        <li><strong>कश्मीर:</strong> <strong>कल्हण</strong> ने 12वीं सदी में संस्कृत में <em>राजतरंगिणी</em> ('राजाओं की नदी') लिखी और निष्पक्ष इतिहास ("राग या द्वेष से मुक्त") पर बल दिया। प्रमुख शासक: <strong>ललितादित्य मुक्तापीड़</strong> और <strong>रानी दिद्दा</strong>। <strong>आदि शंकराचार्य</strong> (अद्वैत वेदांत) ने 4 मठ (बद्रीनाथ, पुरी, द्वारका, श्रृंगेरी) स्थापित किए।</li>
        <li><strong>चालुक्य:</strong> संस्थापक <strong>पुलकेशिन प्रथम</strong>; <strong>पुलकेशिन द्वितीय</strong> की राजधानी <strong>वातापी (बादामी)</strong> थी। ऐहोल के मेगुती मंदिर अभिलेख में कवि <strong>रविकीर्ति</strong> ने हर्ष पर उनकी विजय का वर्णन किया। अन्य शाखाएँ: पूर्वी (वेंगी) व पश्चिमी (कल्याणी) चालुक्य।</li>
        <li><strong>पल्लव:</strong> राजधानी <strong>कांची</strong> (कांचीपुरम)। <strong>महेंद्रवर्मन प्रथम</strong> और <strong>नरसिंहवर्मन प्रथम (ममल्ल)</strong> के समय चरम पर पहुँचे। बंदरगाह <strong>मामल्लपुरम</strong> (महाबलीपुरम) में एकाश्म रथ व तटीय मंदिर बनवाए।</li>
      </ul>`,
  },
  {
    type: "notes",
    badge: "PAGE 5 · SOUTH INDIA & POLITY",
    img: "fig3_20_nataraja.png",
    enCap: "Fig. 3.20: Chola Bronze Naṭarāja",
    hiCap: "चित्र 3.20: चोल कांस्य नटराज",
    enTitle: "Pāṇḍyas, Cheras, Cholas, Sāmantas & Trade Networks",
    hiTitle: "पांड्य, चेर, चोल, सामंत व्यवस्था और व्यापार",
    enBody: `
      <ul>
        <li><strong>Pāṇḍyas &amp; Cheras:</strong> Pāṇḍyas ruled southern Tamil Nadu from <strong>Madurai</strong> (seaport Korkai); Cheras (Chera Perumals) held the Kerala coast and traded with Christian, Muslim, and Jewish merchants.</li>
        <li><strong>Rise of the Cholas:</strong> Re-established by <strong>Vijayālaya</strong> (9th c.) at <strong>Tanjāvūr (Thanjavur)</strong>; <strong>Aditya I</strong> defeated the Pallavas. Known for Kāveri delta irrigation, powerful navy, bronze <em>Naṭarāja</em> sculptures, and <strong>Uttaramerur</strong> village <em>sabhā</em> inscriptions.</li>
        <li><strong>Polity &amp; Economy:</strong> Decentralised rule via subordinate vassals called <strong>sāmantas</strong>; provinces (<em>bhuktis/rāṣhṭras</em>), districts (<em>maṇḍalas</em>), self-governed villages. Land grants expanded agriculture &amp; Pallava irrigation tanks; merchant guilds thrived.</li>
      </ul>`,
    hiBody: `
      <ul>
        <li><strong>पांड्य व चेर:</strong> पांड्यों ने <strong>मदुरै</strong> (बंदरगाह कोरकाई) से दक्षिणी तमिलनाडु पर शासन किया; केरल तट पर चेरों (चेर पेरुमल) ने पश्चिम एशिया के ईसाई, मुस्लिम व यहूदी व्यापारियों से समुद्री व्यापार किया।</li>
        <li><strong>चोलों का उदय:</strong> 9वीं सदी में <strong>विजयालय</strong> ने <strong>तंजावूर</strong> को राजधानी बनाकर पुनरुत्थान किया; <strong>आदित्य प्रथम</strong> ने पल्लवों को हराया। कावेरी डेल्टा सिंचाई, मजबूत नौसेना, कांस्य <em>नटराज</em> मूर्तियाँ व <strong>उत्तरमेरुर</strong> ग्राम <em>सभा</em> अभिलेख प्रसिद्ध हैं।</li>
        <li><strong>शासन व अर्थव्यवस्था:</strong> अधीनस्थ शासकों (<strong>सामंतों</strong>) द्वारा विकेंद्रीकृत शासन; प्रांत (<em>भुक्ति/राष्ट्र</em>), जिले (<em>मंडल</em>) व स्वशासी ग्राम। भूमिदान व पल्लव सिंचाई तालाबों से कृषि और व्यापारी संघों (श्रेणियों) का विकास हुआ।</li>
      </ul>`,
  },
  {
    type: "notes",
    badge: "PAGE 6 · SOCIETY, BHAKTI & SCIENCE",
    img: "fig3_23_bahubali.png",
    enCap: "Fig. 3.23: Bāhubalī, Shravanabelagola",
    hiCap: "चित्र 3.23: बाहुबली, श्रवणबेलगोला",
    enTitle: "Social Life, Bhakti Movement & Mathematicians",
    hiTitle: "सामाजिक जीवन, भक्ति आंदोलन और गणितज्ञ",
    enBody: `
      <ul>
        <li><strong>Social Life:</strong> <em>Jātis</em> multiplied by occupation (e.g., scribes became the <strong>Kāyastha</strong> <em>jāti</em>), yet <em>varṇa-jāti</em> remained flexible (Pālas/Kākatīyas rose to rulers). Queens like <strong>Tribhuvana Mahadevi I</strong> (Bhauma-Karas, Odisha) ruled skilfully, though discrimination (<em>aspṛiśhya</em>) existed.</li>
        <li><strong>Bhakti Movement:</strong> Started in South India (6th c.+), emphasising personal devotion over rituals and open to all castes/genders — <strong>12 Ālvārs</strong> (Viṣhṇu devotees, incl. <strong>Āṇḍāḷ</strong>) and <strong>63 Nāyanārs</strong> (Śhiva devotees, incl. <strong>Kāraikāl Ammaiyār</strong>).</li>
        <li><strong>Science &amp; Maths:</strong> <strong>Brahmagupta</strong> (<em>Brahmasphutasiddhānta</em>, 598 CE) gave rules for zero, negative numbers &amp; algebra; <strong>Bhāskara I</strong> (trigonometry); <strong>Virahānka</strong> (Virahānka-Fibonacci sequence); <strong>Mahāvīra</strong> (independent mathematics text).</li>
      </ul>`,
    hiBody: `
      <ul>
        <li><strong>सामाजिक जीवन:</strong> व्यवसायों के आधार पर नई <em>जातियाँ</em> बनीं (जैसे लेखपाल वर्ग से <strong>कायस्थ</strong> जाति), पर वर्ण-जाति व्यवस्था लचीली थी। ओडिशा के भौम-कर वंश की <strong>रानी त्रिभुवन महादेवी प्रथम</strong> जैसी रानियों ने कुशल शासन किया, हालांकि <em>अस्पृश्यता</em> का भेदभाव भी मौजूद था।</li>
        <li><strong>भक्ति आंदोलन:</strong> दक्षिण भारत (6वीं सदी+) से आरंभ, जिसमें कर्मकांड की जगह व्यक्तिगत भक्ति और सभी वर्गों/महिलाओं की भागीदारी पर बल दिया गया — <strong>12 आलवार</strong> (विष्णु भक्त, जैसे <strong>आंडाल</strong>) और <strong>63 नयनार</strong> (शिव भक्त, जैसे <strong>कारैक्काल अम्मैयार</strong>)।</li>
        <li><strong>गणित व खगोलशास्त्र:</strong> <strong>ब्रह्मगुप्त</strong> (<em>ब्रह्मस्फुटसिद्धांत</em>) ने शून्य व ऋणात्मक संख्याओं के नियम दिए; <strong>भास्कर प्रथम</strong> (त्रिकोणमिति); <strong>विरहांक</strong> (विरहांक-फिबोनाची अनुक्रम); <strong>महावीर</strong> (स्वतंत्र गणित ग्रंथ)।</li>
      </ul>`,
  },
  {
    type: "notes",
    badge: "PAGE 7 · FOREIGN INVASIONS",
    img: "fig3_26_coins.png",
    enCap: "Fig. 3.26: Hūṇa & Gupta Coins",
    hiCap: "चित्र 3.26: हूण व गुप्त सिक्के",
    enTitle: "Invasions of Hūṇas & Arabs, Resistance & Cultural Exchange",
    hiTitle: "हूणों व अरबों के आक्रमण, प्रतिरोध और सांस्कृतिक आदान-प्रदान",
    enBody: `
      <ul>
        <li><strong>The Hūṇas:</strong> Central Asian nomadic branch of the Huns; weakened the Guptas and invaded the Ganga plains, until defeated by <strong>Yaśhodharma</strong> (Aulikara king of Daśhapura/Mandsaur). By the 7th c., Hūṇas assimilated into Indian society, Sanskrit/Prakrit, and temple councils.</li>
        <li><strong>Arab Invasions:</strong> Early naval raids (637 CE at Thana, Bharuch, Debal) failed. In <strong>712 CE</strong>, <strong>Muhammad bin Qasim</strong> captured Debal and defeated <strong>King Dāhar</strong> of Aror (Sindh), whose queens led brave resistance.</li>
        <li><strong>Indian Resistance &amp; Exchange:</strong> <strong>Nāgabhaṭa I</strong> (Pratīhāra) and <strong>Lalitāditya</strong> (Kashmir) halted Arab expansion, confining them to two small states in Sindh/Punjab where local temples were later rebuilt. In the 9th c., Sanskrit maths, astronomy &amp; Indian numerals (with zero) were translated into Arabic in Baghdad and later reached Europe as 'Hindu-Arabic numerals'.</li>
      </ul>`,
    hiBody: `
      <ul>
        <li><strong>हूण आक्रमण:</strong> मध्य एशिया के खानाबदोश योद्धा जिन्होंने गुप्त साम्राज्य को कमजोर किया, पर दशपुर (मंदसौर) के औलिकर राजा <strong>यशोधर्मन</strong> ने उन्हें हराया। 7वीं सदी तक हूण भारतीय समाज, संस्कृत/प्राकृत और मंदिर समितियों में घुल-मिल गए।</li>
        <li><strong>अरब आक्रमण:</strong> 637 ई. में ठाणे, भरूच व देबल पर प्रारंभिक नौसैनिक हमले विफल रहे। <strong>712 ई.</strong> में <strong>मुहम्मद बिन कासिम</strong> ने देबल और अरोर (सिंध) के <strong>राजा दाहर</strong> को हराया; दाहर की रानियों ने वीरतापूर्ण प्रतिरोध किया।</li>
        <li><strong>भारतीय प्रतिरोध व विज्ञान विनिमय:</strong> <strong>नागभट्ट प्रथम</strong> और कश्मीर के <strong>ललितादित्य</strong> ने अरब विस्तार रोक दिया, जिससे वे केवल सिंध/पंजाब तक सीमित रहे। 9वीं सदी में बगदाद में संस्कृत गणित, खगोल व शून्य सहित भारतीय अंकों का अरबी अनुवाद हुआ (जिन्हें यूरोप में 'हिंदू-अरबी अंक' कहा गया)।</li>
      </ul>`,
  },
  // WORKSHEET PAGES (Pages 8-11)
  {
    type: "worksheet",
    badge: "WORKSHEET · PART A (NCERT Q1 & Q2)",
    img: "fig3_1_shore_temple.png",
    enCap: "Fig. 3.1: Shore Temple, Māmallapuram",
    hiCap: "चित्र 3.1: तटीय मंदिर, मामल्लपुरम",
    enTitle: "Worksheet — Creative & Governance Questions",
    hiTitle: "कार्यपत्रक — रचनात्मक एवं शासन संबंधी प्रश्न",
    questions: [
      {
        num: "Q1",
        en: "If you lived in Kannauj during the Tripartite Struggle between the Pālas, Pratīhāras and Rāṣhṭrakūṭas, how would it affect your daily life and view of the rulers? Write a short letter to a friend in Kanchipuram.",
        hi: "यदि आप पालों, प्रतिहारों और राष्ट्रकूटों के बीच त्रिपक्षीय संघर्ष के समय कन्नौज में रहते, तो यह आपके दैनिक जीवन और शासकों के प्रति दृष्टिकोण को कैसे प्रभावित करता? कांचीपुरम में रहने वाले मित्र को एक संक्षिप्त पत्र लिखिए।",
        enAns: "Dear Friend, Living in Kannauj during the 8th–9th century Tripartite Struggle is unsettling. Repeated wars between the Pālas, Gurjara-Pratīhāras, and Rāṣhṭrakūṭas disrupt markets, increase taxes for armies, and create fear whenever power changes hands. Though the rulers build great temples and universities elsewhere, their constant rivalry makes daily life in Kannauj uncertain.",
        hiAns: "प्रिय मित्र, 8वीं–9वीं सदी के त्रिपक्षीय संघर्ष के दौरान कन्नौज में रहना कठिन है। पाल, गुर्जर-प्रतिहार और राष्ट्रकूट शासकों के बार-बार युद्धों से व्यापार रुकता है, कर बढ़ते हैं और सत्ता बदलने पर असुरक्षा रहती है। यद्यपि ये राजा अन्यत्र मंदिर व विश्वविद्यालय बनवाते हैं, पर उनकी आपसी होड़ से कन्नौज का जनजीवन अस्थिर रहता है।",
        lines: 4,
      },
      {
        num: "Q2",
        en: "Kings during this period controlled core regions directly and governed outer regions through subordinate vassals (sāmantas). What were the advantages and challenges of this system?",
        hi: "इस काल के राजा मुख्य क्षेत्रों पर सीधे शासन करते थे और बाहरी क्षेत्रों को अधीनस्थ सामंतों के माध्यम से चलाते थे। इस व्यवस्था के क्या लाभ और चुनौतियाँ थीं?",
        enAns: "Advantages: Kings saved central administrative costs, gained local military support (armies led by sāmantas), and managed vast territories easily. Challenges: Sāmantas' loyalty was fragile; whenever central power weakened, strong sāmantas rebelled and overthrew their overlords (e.g., Rāṣhṭrakūṭas overthrew the Chālukyas).",
        hiAns: "लाभ: केंद्रीय प्रशासन का खर्च कम होता था, सामंतों से स्थानीय सेना व कर-संग्रह में मदद मिलती थी और बड़े क्षेत्र का प्रबंधन आसान था। चुनौतियाँ: सामंतों की निष्ठा अस्थायी थी; केंद्र कमजोर होते ही शक्तिशाली सामंत विद्रोह कर स्वयं राजा बन जाते थे (जैसे राष्ट्रकूटों ने चालुक्यों को हटाया)।",
        lines: 4,
      },
    ],
  },
  {
    type: "worksheet",
    badge: "WORKSHEET · PART B (NCERT Q3 & Q4)",
    img: "fig3_25_mandsaur.png",
    enCap: "Fig. 3.25: Mandsaur Victory Pillars",
    hiCap: "चित्र 3.25: मंदसौर विजय स्तंभ",
    enTitle: "Worksheet — Invasions & Prayāga Assembly",
    hiTitle: "कार्यपत्रक — विदेशी आक्रमण एवं प्रयाग सभा",
    questions: [
      {
        num: "Q3",
        en: "In what ways were the invasions of the Hūṇas and the Arabs different in their aims, methods, and impact on the Indian subcontinent?",
        hi: "हूणों और अरबों के आक्रमण अपने उद्देश्यों, तरीकों और भारतीय उपमहाद्वीप पर प्रभाव में किस प्रकार भिन्न थे?",
        enAns: "Hūṇas were Central Asian nomadic warriors seeking plunder and territory; after defeat by Yaśhodharma, they assimilated into Indian society, adopted Sanskrit/Prakrit, and worshipped Lakṣhmī, Viṣhṇu, and Śhiva. Arabs (712 CE, Muhammad bin Qasim) came with religious-political expansion; though resisted by Nāgabhaṭa I and Lalitāditya and confined to Sindh/Punjab, they translated Indian maths/astronomy into Arabic and left lasting cultural-scientific links.",
        hiAns: "हूण मध्य एशिया के खानाबदोश लड़ाके थे जिनका उद्देश्य लूट व राज्य विस्तार था; यशोधर्मन से हारने के बाद वे भारतीय समाज, संस्कृत और हिंदू धर्म में घुल-मिल गए। अरब (712 ई., मुहम्मद बिन कासिम) धार्मिक-राजनीतिक विस्तार के लिए आए; नागभट्ट प्रथम व ललितादित्य के प्रतिरोध से वे सिंध-पंजाब तक सीमित रहे, पर उन्होंने भारतीय गणित व विज्ञान का अरबी में अनुवाद कराया।",
        lines: 4,
      },
      {
        num: "Q4",
        en: "Imagine you are a common citizen watching the Prayāga assembly. How would you react to Harṣhavardhana giving away most of his wealth?",
        hi: "कल्पना कीजिए कि आप प्रयाग सभा देख रहे एक सामान्य नागरिक हैं। हर्षवर्धन द्वारा अपनी अधिकांश संपत्ति दान करने पर आपकी क्या प्रतिक्रिया होगी?",
        enAns: "As a common citizen at the confluence of Ganga and Yamuna, I would feel deeply inspired and grateful. Seeing the emperor distribute wealth equally among Buddhists, Brahmins, and the poor every five years shows his generosity, religious tolerance, and care for his subjects' welfare.",
        hiAns: "गंगा-यमुना संगम पर एक सामान्य नागरिक के रूप में मैं अत्यंत प्रेरित और कृतज्ञ महसूस करूँगा। हर पाँच वर्ष में सम्राट द्वारा बौद्धों, ब्राह्मणों और गरीबों को समान रूप से धन दान करना उनकी उदारता, धार्मिक सहिष्णुता और प्रजा के प्रति कल्याण-भावना को दर्शाता है।",
        lines: 4,
      },
    ],
  },
  {
    type: "worksheet",
    badge: "WORKSHEET · PART C (NCERT Q5, Q6 & Q7)",
    img: "fig3_18_durga_relief.png",
    enCap: "Fig. 3.18: Durga Relief, Māmallapuram",
    hiCap: "चित्र 3.18: दुर्गा शिल्प, मामल्लपुरम",
    enTitle: "Worksheet — Bhakti Saints, Modern Cities & Match the Following",
    hiTitle: "कार्यपत्रक — भक्ति संत, आधुनिक शहर एवं मिलान कीजिए",
    questions: [
      {
        num: "Q5",
        en: "Name one Ālvār and one Nāyanār saint and state how the Bhakti Movement reshaped Indian society. Also write modern names of: (i) Sthāneśhvara, (ii) Kānyakubja, (iii) Vātāpi, (iv) Mānyakheṭa, (v) Daśhapura.",
        hi: "एक आलवार और एक नयनार संत का नाम लिखिए तथा बताइए कि भक्ति आंदोलन ने भारतीय समाज को कैसे बदला। इनके आधुनिक नाम भी लिखिए: (i) स्थानेश्वर, (ii) कान्यकुब्ज, (iii) वातापी, (iv) मान्यखेट, (v) दशपुर।",
        enAns: "Saints: Āṇḍāḷ (female Ālvār, Viṣhṇu devotee) and Kāraikāl Ammaiyār (female Nāyanār, Śhiva devotee). Bhakti promoted direct personal devotion in regional languages, cutting across caste and gender barriers. Modern names: (i) Thanesar, (ii) Kannauj, (iii) Badami, (iv) Malkheda, (v) Mandsaur.",
        hiAns: "संत: आंडाल (महिला आलवार, विष्णु भक्त) और कारैक्काल अम्मैयार (महिला नयनार, शिव भक्त)। भक्ति ने क्षेत्रीय भाषाओं में सरल भक्ति को बढ़ावा देकर जाति व लिंग भेद कम किया। आधुनिक नाम: (i) थानेसर, (ii) कन्नौज, (iii) बादामी, (iv) मलखेड़, (v) मंदसौर।",
        lines: 4,
      },
      {
        num: "Q7",
        en: "Match the dynasty/ruler with its capital/city: (a) Rāṣhṭrakūṭas, (b) Gurjara-Pratīhāras, (c) Cholas, (d) Harṣhavardhana, (e) Pallavas  ↔  [(i) Kānchī, (ii) Tanjāvūr, (iii) Mānyakheṭa, (iv) Ujjayinī, (v) Kānyakubja].",
        hi: "वंश/शासक का उसकी राजधानी/नगर से मिलान कीजिए: (a) राष्ट्रकूट, (b) गुर्जर-प्रतिहार, (c) चोल, (d) हर्षवर्धन, (e) पल्लव  ↔  [(i) कांची, (ii) तंजावूर, (iii) मान्यखेट, (iv) उज्जयिनी, (v) कान्यकुब्ज]।",
        enAns: "(a) Rāṣhṭrakūṭas → (iii) Mānyakheṭa;  (b) Gurjara-Pratīhāras → (iv) Ujjayinī;  (c) Cholas → (ii) Tanjāvūr;  (d) Harṣhavardhana → (v) Kānyakubja;  (e) Pallavas → (i) Kānchī.",
        hiAns: "(a) राष्ट्रकूट → (iii) मान्यखेट;  (b) गुर्जर-प्रतिहार → (iv) उज्जयिनी;  (c) चोल → (ii) तंजावूर;  (d) हर्षवर्धन → (v) कान्यकुब्ज;  (e) पल्लव → (i) कांची।",
        lines: 3,
      },
    ],
  },
  {
    type: "worksheet",
    badge: "WORKSHEET · PART D (EXTRA PRACTICE)",
    img: "fig3_14_shankar_hill.png",
    enCap: "Fig. 3.14: Shankaracharya Hill, Kashmir",
    hiCap: "चित्र 3.14: शंकराचार्य पहाड़ी, कश्मीर",
    enTitle: "Extra Exam Practice — Fill in the Blanks & Short Answers",
    hiTitle: "अतिरिक्त परीक्षा अभ्यास — रिक्त स्थान एवं लघु उत्तरीय प्रश्न",
    questions: [
      {
        num: "Q8",
        en: "Fill in the blanks: (a) _____ authored <em>Rājatarangiṇī</em>. (b) King Krishna I built the _____ temple at Ellora. (c) _____ introduced arithmetic rules for zero and negative numbers in <em>Brahmasphutasiddhānta</em>. (d) The 10th-century Chola inscriptions at _____ describe village <em>sabhā</em> elections.",
        hi: "रिक्त स्थान भरिए: (a) _____ ने <em>राजतरंगिणी</em> की रचना की। (b) राजा कृष्ण प्रथम ने एलोरा में _____ मंदिर बनवाया। (c) _____ ने <em>ब्रह्मस्फुटसिद्धांत</em> में शून्य व ऋणात्मक संख्याओं के नियम दिए। (d) _____ के 10वीं सदी के चोल अभिलेखों में ग्राम <em>सभा</em> के चुनावों का वर्णन है।",
        enAns: "(a) Kalhaṇa  |  (b) Kailaśhanātha (Kailash)  |  (c) Brahmagupta  |  (d) Uttaramerur (Uthiramerur).",
        hiAns: "(a) कल्हण  |  (b) कैलाशनाथ (कैलाश)  |  (c) ब्रह्मगुप्त  |  (d) उत्तरमेरुर।",
        lines: 3,
      },
      {
        num: "Q9",
        en: "Why were Vikramaśhilā and Nālandā called great centres of learning, and how did Sanskrit mathematical knowledge reach Europe during this period?",
        hi: "विक्रमशिला और नालंदा को शिक्षा के महान केंद्र क्यों कहा जाता था, और इस काल में संस्कृत गणित का ज्ञान यूरोप तक कैसे पहुँचा?",
        enAns: "Vikramaśhilā (founded by Dharmapāla) had 6 colleges, libraries, ~3,000 scholars, and strict dvārapaṇḍita admission tests, influencing Tibetan Buddhism alongside Nālandā. In the 9th century, Sanskrit texts of Brahmagupta and others (including decimal numerals and zero) were translated into Arabic in Baghdad and transmitted to Europe as 'Hindu-Arabic numerals'.",
        hiAns: "धर्मपाल द्वारा स्थापित विक्रमशिला में 6 कॉलेज, विशाल पुस्तकालय, ~3,000 विद्वान और प्रवेश हेतु द्वारपंडित की परीक्षा होती थी; नालंदा के साथ इसने तिब्बती बौद्ध धर्म को प्रभावित किया। 9वीं सदी में बगदाद में ब्रह्मगुप्त आदि के संस्कृत ग्रंथों (दशमलव व शून्य) का अरबी अनुवाद हुआ, जो यूरोप में 'हिंदू-अरबी अंक' के रूप में पहुँचा।",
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
      const figBlockEn = p.img
        ? `<div class="fig-box"><img src="${figUri(p.img)}" alt="${p.enCap}" /><span>${p.enCap}</span></div>`
        : "";
      const figBlockHi = p.img
        ? `<div class="fig-box"><img src="${figUri(p.img)}" alt="${p.hiCap}" /><span>${p.hiCap}</span></div>`
        : "";
      return `
      <section class="a4-page">
        <div class="half top-half">
          <div class="half-head">
            <span class="badge-en">${p.badge} · ENGLISH</span>
            <span class="meta">Class 7 SST Part-2 · Ch 3</span>
          </div>
          <h2>${p.enTitle}</h2>
          <div class="split-content">
            <div class="notes-body">${p.enBody}</div>
            ${figBlockEn}
          </div>
        </div>
        <div class="divider"><span>✂ Bilingual Split — Top: English | Bottom: हिन्दी</span></div>
        <div class="half bottom-half">
          <div class="half-head">
            <span class="badge-hi">${p.badge} · हिन्दी</span>
            <span class="meta">कक्षा 7 सामाजिक विज्ञान भाग-2 · अध्याय 3</span>
          </div>
          <h2>${p.hiTitle}</h2>
          <div class="split-content">
            <div class="notes-body">${p.hiBody}</div>
            ${figBlockHi}
          </div>
        </div>
        <footer class="foot">
          <span>NextSem Academy · worksheet.nextsem.online</span>
          <span>${isTeacher ? "Teacher Key & Notes" : "Bilingual Notes & Worksheet"} · Page ${pageNo} of ${totalPages}</span>
        </footer>
      </section>`;
    }

    // Worksheet page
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
              : `<div class="lines-box">${lines}</div><div class="ans-link"><a href="https://worksheet.nextsem.online/sst/class-7/part2-ch3">Click here to get answer → worksheet.nextsem.online/sst/class-7/part2-ch3</a></div>`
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
              : `<div class="lines-box">${lines}</div><div class="ans-link"><a href="https://worksheet.nextsem.online/sst/class-7/part2-ch3">उत्तर देखने के लिए यहाँ क्लिक करें → worksheet.nextsem.online/sst/class-7/part2-ch3</a></div>`
          }
        </div>`;
      })
      .join("");

    const wsFigEn = p.img
      ? `<div class="ws-fig"><img src="${figUri(p.img)}" alt="${p.enCap}" /><span>${p.enCap}</span></div>`
      : "";
    const wsFigHi = p.img
      ? `<div class="ws-fig"><img src="${figUri(p.img)}" alt="${p.hiCap}" /><span>${p.hiCap}</span></div>`
      : "";

    return `
    <section class="a4-page">
      <div class="half top-half">
        <div class="half-head">
          <span class="badge-en">${p.badge} · ENGLISH</span>
          <span class="meta">${isTeacher ? "TEACHER KEY" : "STUDENT WORKSHEET"}</span>
        </div>
        <h2>${p.enTitle}</h2>
        <div class="ws-body" style="display:block;">
          ${wsFigEn}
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
          ${wsFigHi}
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
<title>Class 7 SST Part-2 Ch-3 Bilingual Notes & Worksheet</title>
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
    flex: 1;
    border: 1.2px solid #cbd5e1;
    border-radius: 2.5mm;
    padding: 3mm 4mm;
    display: flex; flex-direction: column;
    overflow: hidden;
    background: #ffffff;
  }
  .top-half { border-top: 3px solid #0369a1; }
  .bottom-half { border-top: 3px solid #059669; }
  .half-head {
    display: flex; justify-content: space-between; align-items: center;
    margin-bottom: 1.5mm;
  }
  .badge-en {
    background: #0369a1; color: #fff; font-size: 7.4pt; font-weight: 800;
    padding: 0.7mm 2.2mm; border-radius: 1.2mm;
  }
  .badge-hi {
    background: #059669; color: #fff; font-size: 7.4pt; font-weight: 800;
    padding: 0.7mm 2.2mm; border-radius: 1.2mm;
  }
  .meta { font-size: 7.5pt; font-weight: 700; color: #475569; }
  h2 {
    margin: 0 0 1.8mm; font-size: 10.6pt; font-weight: 800; color: #0f172a;
    border-bottom: 1px solid #e2e8f0; padding-bottom: 1mm;
  }
  .split-content { display: flex; gap: 3.5mm; flex: 1; align-items: stretch; overflow: hidden; }
  .notes-body { flex: 1; display: flex; flex-direction: column; justify-content: center; }
  .notes-body ul { margin: 0; padding-left: 4.5mm; font-size: 9.2pt; line-height: 1.44; }
  .notes-body li { margin-bottom: 1.8mm; }
  .fig-box {
    width: 78mm; shrink: 0; border: 1px solid #cbd5e1; border-radius: 2mm;
    background: #f8fafc; padding: 1.5mm; display: flex; flex-direction: column;
    align-items: center; justify-content: center; text-align: center;
  }
  .fig-box img { width: 100%; height: 96mm; object-fit: contain; border-radius: 1.2mm; }
  .fig-box span { font-size: 7.2pt; font-weight: 700; color: #334155; margin-top: 1mm; line-height: 1.2; }
  .ws-body { display: flex; flex-direction: column; gap: 2mm; flex: 1; }
  .ws-fig {
    float: right; width: 48mm; margin: 0 0 1.5mm 3mm;
    border: 1px solid #cbd5e1; border-radius: 1.8mm;
    background: #f8fafc; padding: 1.2mm; text-align: center;
  }
  .ws-fig img { width: 100%; max-height: 26mm; object-fit: contain; border-radius: 1mm; display: block; }
  .ws-fig span { font-size: 6.5pt; font-weight: 700; color: #334155; display: block; margin-top: 0.8mm; line-height: 1.15; }
  .divider {
    text-align: center; font-size: 7.2pt; font-weight: 700; color: #64748b;
    margin: 1.6mm 0; border-top: 1px dashed #94a3b8; position: relative; height: 3mm;
  }
  .divider span {
    background: #fff; padding: 0 2.5mm; position: relative; top: -1.8mm;
  }
  .ws-body { display: flex; flex-direction: column; gap: 2mm; flex: 1; }
  .q-item { font-size: 8.7pt; line-height: 1.32; }
  .q-text { margin-bottom: 1.2mm; }
  .lines-box { display: flex; flex-direction: column; gap: 4.6mm; margin-top: 2mm; }
  .rule-line { border-bottom: 1px solid #cbd5e1; height: 1px; }
  .ans-box {
    background: #ecfdf5; border: 1px solid #86efac; border-left: 3px solid #059669;
    border-radius: 1.2mm; padding: 1.5mm 2.5mm; font-size: 8.3pt; line-height: 1.32;
  }
  .ans-link { margin-top: 1.2mm; font-size: 7.2pt; font-weight: 700; }
  .ans-link a { color: #0369a1; text-decoration: none; }
  .foot {
    margin-top: 1.8mm; display: flex; justify-content: space-between;
    font-size: 7.2pt; font-weight: 600; color: #64748b;
  }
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
execSync(
  `"${browser}" --headless --disable-gpu --no-pdf-header-footer --print-to-pdf="${STUDENT_PDF}" "file:///${STUDENT_HTML.replace(/\\/g, "/")}"`,
  { stdio: "inherit" }
);

fs.writeFileSync(TEACHER_HTML, buildHtml(true), "utf8");
execSync(
  `"${browser}" --headless --disable-gpu --no-pdf-header-footer --print-to-pdf="${TEACHER_PDF}" "file:///${TEACHER_HTML.replace(/\\/g, "/")}"`,
  { stdio: "inherit" }
);

console.log("GENERATED:", STUDENT_PDF, TEACHER_PDF);
