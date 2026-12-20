"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, BookOpen, CheckCircle2, ChevronDown, ChevronUp, Eye, EyeOff, FileText, Printer } from "lucide-react";

interface NoteSection {
  id: string;
  badge: string;
  enTitle: string;
  hiTitle: string;
  img: string;
  enCap: string;
  hiCap: string;
  enBullets: string[];
  hiBullets: string[];
}

interface QuestionItem {
  id: string;
  num: string;
  en: string;
  hi: string;
  enAns: string;
  hiAns: string;
  img: string;
  enCap: string;
  hiCap: string;
}

const NOTES_DATA: NoteSection[] = [
  {
    id: "n1",
    badge: "PAGE 1 · OVERVIEW & TIMELINE",
    enTitle: "Ch 3: Empires and Kingdoms (6th to 10th Centuries)",
    hiTitle: "अध्याय 3: साम्राज्य और राज्य (6वीं से 10वीं शताब्दी)",
    img: "/images/sst/class7-part2-ch3/fig3_2_timeline.png",
    enCap: "Fig. 3.2: 6th–9th Century Timeline",
    hiCap: "चित्र 3.2: 6वीं–9वीं सदी समयरेखा",
    enBullets: [
      "Post-Gupta India (600–1200 CE): After the decline of the Gupta Empire, strong regional kingdoms flourished with vibrant art, temples, trade, and literature.",
      "Key Timeline: 606 CE Harṣhavardhana at Kannauj; 630–644 CE Xuanzang's travels; 637 CE First Arab naval raid repulsed at Thana; 650 CE Bhakti tradition in South India; 712 CE Arabs conquer Sindh; 750 CE Rise of Pālas; 8th–9th c. Tripartite Struggle; 9th c. Rise of Cholas.",
      "Core Regions: North (Puṣhyabhūtis, Pālas, Gurjara-Pratīhāras), Himalayas (Kārkoṭas of Kashmir), Deccan (Chālukyas, Rāṣhṭrakūṭas), South (Pallavas, Pāṇḍyas, Cheras, Cholas).",
    ],
    hiBullets: [
      "गुप्तोत्तर भारत (600–1200 ईस्वी): गुप्त साम्राज्य के पतन के बाद कई मजबूत क्षेत्रीय राज्यों का उदय हुआ और कला, मंदिर, व्यापार व साहित्य खूब फले-फूले।",
      "प्रमुख समयरेखा: 606 ई. कन्नौज में हर्षवर्धन का शासन; 630–644 ई. ह्वेन त्सांग की भारत यात्रा; 637 ई. ठाणे में पहला अरब नौसैनिक हमला विफल; 650 ई. दक्षिण में भक्ति परंपरा; 712 ई. अरबों द्वारा सिंध विजय; 750 ई. पाल वंश; 8वीं–9वीं सदी त्रिपक्षीय संघर्ष; 9वीं सदी चोल शक्ति का उदय।",
      "प्रमुख क्षेत्र: उत्तर (पुष्यभूति, पाल, गुर्जर-प्रतिहार), हिमालय (कश्मीर के कर्कोट), दक्कन (चालुक्य, राष्ट्रकूट), दक्षिण (पल्लव, पांड्य, चेर, चोल)।",
    ],
  },
  {
    id: "n2",
    badge: "PAGE 2 · NORTH INDIA",
    enTitle: "Harṣhavardhana (606–647 CE), Bāṇabhaṭṭa & Xuanzang",
    hiTitle: "हर्षवर्धन (606–647 ई.), बाणभट्ट और ह्वेन त्सांग",
    img: "/images/sst/class7-part2-ch3/fig3_7_xuanzang_map.png",
    enCap: "Fig. 3.7: Xuanzang's Travel Route",
    hiCap: "चित्र 3.7: ह्वेन त्सांग का यात्रा मार्ग",
    enBullets: [
      "Puṣhyabhūti (Vardhana) Dynasty: Earlier capital at Sthāneśhvara (Thanesar, Haryana); Harṣha ruled from Kannauj (Kānyakubja) over large parts of northern and eastern India.",
      "Literature & Sources: Harṣha wrote 3 Sanskrit plays. Court poet Bāṇabhaṭṭa wrote Harṣhacharita and Kādambarī. Banskhera copper plate bears Harṣha's Nagari signature.",
      "Xuanzang (630–644 CE): Chinese Buddhist pilgrim who took 600+ Sanskrit manuscripts to China and described Harṣha's 5-yearly Prayāga assembly.",
      "Limits of Expansion: Allied with Bhāskaravarmana of Kāmarūpa (Assam), but halted south of the Narmada by Pulakeśhin II (Chālukya).",
    ],
    hiBullets: [
      "पुष्यभूति (वर्धन) वंश: प्रारंभिक राजधानी स्थानेश्वर (थानेसर, हरियाणा) थी; हर्षवर्धन ने कन्नौज (कान्यकुब्ज) से उत्तर और पूर्वी भारत के बड़े हिस्से पर शासन किया।",
      "साहित्य व स्रोत: हर्ष ने 3 संस्कृत नाटक लिखे। राजकवि बाणभट्ट ने हर्षचरित और कादंबरी की रचना की। बांसखेड़ा ताम्रपत्र पर नागरी लिपि में हर्ष के हस्ताक्षर हैं।",
      "ह्वेन त्सांग (630–644 ई.): चीनी बौद्ध यात्री जो 600+ संस्कृत पांडुलिपियाँ चीन ले गए और प्रयाग सभा में दान का वर्णन किया।",
      "विस्तार की सीमा: कामरूप (असम) के भास्करवर्मन से मित्रता की, परंतु नर्मदा के दक्षिण में चालुक्य राजा पुलकेशिन द्वितीय ने उन्हें रोक दिया।",
    ],
  },
  {
    id: "n3",
    badge: "PAGE 3 · TRIPARTITE STRUGGLE",
    enTitle: "Tripartite Struggle: Pālas, Gurjara-Pratīhāras & Rāṣhṭrakūṭas",
    hiTitle: "त्रिपक्षीय संघर्ष: पाल, गुर्जर-प्रतिहार और राष्ट्रकूट",
    img: "/images/sst/class7-part2-ch3/fig3_12_ellora.png",
    enCap: "Fig. 3.12: Kailaśhanātha Temple, Ellora",
    hiCap: "चित्र 3.12: कैलाशनाथ मंदिर, एलोरा",
    enBullets: [
      "Tripartite Struggle (8th–9th c.): After Harṣha's death (647 CE), the Pālas (East), Gurjara-Pratīhāras (West), and Rāṣhṭrakūṭas (Deccan) fought for control of Kannauj.",
      "The Pālas: Founded by Gopāla (750 CE) in Bengal. Dharmapāla patronised Nālandā and founded Vikramaśhilā (Bihar, 6 colleges, dvārapaṇḍita gatekeepers) & Somapura.",
      "Gurjara-Pratīhāras: Founded by Nāgabhaṭa I (Bhillamāla / Ujjayinī); repulsed Arab invasions. King Bhoja (Mihira) built a vast north Indian empire.",
      "Rāṣhṭrakūṭas: Founded by Dantidurga (capital Mānyakheṭa). Krishna I built the rock-cut Kailaśhanātha temple at Ellora. Amoghavarṣha I ruled 64 years.",
    ],
    hiBullets: [
      "त्रिपक्षीय संघर्ष (8वीं–9वीं सदी): हर्ष की मृत्यु (647 ई.) के बाद कन्नौज पर अधिकार के लिए पाल (पूर्व), गुर्जर-प्रतिहार (पश्चिम) और राष्ट्रकूट (दक्कन) के बीच लंबा संघर्ष चला।",
      "पाल वंश: बंगाल में गोपाल (750 ई.) ने स्थापना की। धर्मपाल ने नालंदा को संरक्षण दिया और विक्रमशिला (बिहार, 6 महाविद्यालय, द्वारपंडित) व सोमपुर महाविहार बनवाया।",
      "गुर्जर-प्रतिहार: नागभट्ट प्रथम ने स्थापना की (भिल्लमाल / उज्जयिनी); अरब आक्रमणों को रोका। 9वीं सदी में राजा भोज (मिहिर) ने विशाल साम्राज्य बनाया।",
      "राष्ट्रकूट: दंतिदुर्ग ने स्थापना की (राजधानी मान्यखेट)। कृष्ण प्रथम ने एलोरा में कैलाशनाथ मंदिर बनवाया। अमोघवर्ष प्रथम ने 64 वर्ष शासन किया।",
    ],
  },
  {
    id: "n4",
    badge: "PAGE 4 · KASHMIR & DECCAN",
    enTitle: "Kashmir, Chālukyas of Badami & Pallavas of Kānchī",
    hiTitle: "कश्मीर, बादामी के चालुक्य और कांची के पल्लव",
    img: "/images/sst/class7-part2-ch3/fig3_16_deccan_map.png",
    enCap: "Fig. 3.16: Deccan & South Kingdoms",
    hiCap: "चित्र 3.16: दक्कन व दक्षिण के राज्य",
    enBullets: [
      "Kashmir: Kalhaṇa wrote Rājatarangiṇī ('River of Kings', 12th c. Sanskrit). Notable rulers: Lalitāditya Muktāpīda & Queen Diddā. Ādi Śhankarāchārya set up 4 maṭhas.",
      "Chālukyas: Pulakeśhin II ruled from Vātāpi (Badami), defeated Harṣha (recorded by poet Ravikīrti at Meguti temple, Aihole).",
      "Pallavas: Capital Kānchī. Reached peak under Mahendravarman I & Narasimhavarman I (Mamalla). Built monolithic rock-cut temples & Shore Temple at Māmallapuram.",
    ],
    hiBullets: [
      "कश्मीर: कल्हण ने 12वीं सदी में संस्कृत में राजतरंगिणी ('राजाओं की नदी') लिखी। प्रमुख शासक: ललितादित्य मुक्तापीड़ और रानी दिद्दा। आदि शंकराचार्य ने 4 मठ स्थापित किए।",
      "चालुक्य: पुलकेशिन द्वितीय की राजधानी वातापी (बादामी) थी। ऐहोल के मेगुती मंदिर अभिलेख में कवि रविकीर्ति ने हर्ष पर उनकी विजय का वर्णन किया।",
      "पल्लव: राजधानी कांची। महेंद्रवर्मन प्रथम और नरसिंहवर्मन प्रथम (ममल्ल) के समय चरम पर पहुँचे। मामल्लपुरम में एकाश्म रथ व तटीय मंदिर बनवाए।",
    ],
  },
  {
    id: "n5",
    badge: "PAGE 5 · SOUTH INDIA & POLITY",
    enTitle: "Pāṇḍyas, Cheras, Cholas, Sāmantas & Trade Networks",
    hiTitle: "पांड्य, चेर, चोल, सामंत व्यवस्था और व्यापार",
    img: "/images/sst/class7-part2-ch3/fig3_20_nataraja.png",
    enCap: "Fig. 3.20: Chola Bronze Naṭarāja",
    hiCap: "चित्र 3.20: चोल कांस्य नटराज",
    enBullets: [
      "Pāṇḍyas & Cheras: Pāṇḍyas ruled from Madurai (seaport Korkai); Cheras held the Kerala coast and traded with West Asian Christian, Muslim, and Jewish merchants.",
      "Rise of the Cholas: Re-established by Vijayālaya (9th c.) at Tanjāvūr (Thanjavur). Known for Kāveri delta irrigation, powerful navy, bronze Naṭarāja sculptures, and Uttaramerur village sabhā inscriptions.",
      "Polity & Economy: Decentralised rule via subordinate vassals called sāmantas; provinces (bhuktis/rāṣhṭras), districts (maṇḍalas), self-governed villages, and flourishing merchant guilds.",
    ],
    hiBullets: [
      "पांड्य व चेर: पांड्यों ने मदुरै (बंदरगाह कोरकाई) से शासन किया; केरल तट पर चेरों ने पश्चिम एशिया के ईसाई, मुस्लिम व यहूदी व्यापारियों से समुद्री व्यापार किया।",
      "चोलों का उदय: 9वीं सदी में विजयालय ने तंजावूर को राजधानी बनाकर पुनरुत्थान किया। कावेरी डेल्टा सिंचाई, नौसेना, कांस्य नटराज व उत्तरमेरुर ग्राम सभा अभिलेख प्रसिद्ध हैं।",
      "शासन व अर्थव्यवस्था: अधीनस्थ शासकों (सामंतों) द्वारा विकेंद्रीकृत शासन; प्रांत (भुक्ति/राष्ट्र), जिले (मंडल), स्वशासी ग्राम और व्यापारी संघों (श्रेणियों) का विकास हुआ।",
    ],
  },
  {
    id: "n6",
    badge: "PAGE 6 · SOCIETY, BHAKTI & SCIENCE",
    enTitle: "Social Life, Bhakti Movement & Mathematicians",
    hiTitle: "सामाजिक जीवन, भक्ति आंदोलन और गणितज्ञ",
    img: "/images/sst/class7-part2-ch3/fig3_23_bahubali.png",
    enCap: "Fig. 3.23: Bāhubalī, Shravanabelagola",
    hiCap: "चित्र 3.23: बाहुबली, श्रवणबेलगोला",
    enBullets: [
      "Social Life: Jātis multiplied by occupation (e.g., Kāyastha scribes), yet varṇa-jāti remained flexible. Queens like Tribhuvana Mahadevi I (Odisha) ruled skilfully.",
      "Bhakti Movement: Started in South India (6th c.+), emphasising personal devotion open to all — 12 Ālvārs (Viṣhṇu devotees, incl. Āṇḍāḷ) and 63 Nāyanārs (Śhiva devotees, incl. Kāraikāl Ammaiyār).",
      "Science & Maths: Brahmagupta (Brahmasphutasiddhānta) gave rules for zero & negative numbers; Bhāskara I (trigonometry); Virahānka (Fibonacci sequence); Mahāvīra.",
    ],
    hiBullets: [
      "सामाजिक जीवन: व्यवसायों के आधार पर नई जातियाँ बनीं (जैसे कायस्थ), पर वर्ण-जाति व्यवस्था लचीली थी। ओडिशा की रानी त्रिभुवन महादेवी प्रथम ने कुशल शासन किया।",
      "भक्ति आंदोलन: दक्षिण भारत (6वीं सदी+) से आरंभ — 12 आलवार (विष्णु भक्त, जैसे आंडाल) और 63 नयनार (शिव भक्त, जैसे कारैक्काल अम्मैयार)।",
      "गणित व विज्ञान: ब्रह्मगुप्त (ब्रह्मस्फुटसिद्धांत) ने शून्य व ऋणात्मक संख्याओं के नियम दिए; भास्कर प्रथम (त्रिकोणमिति); विरहांक; महावीर।",
    ],
  },
  {
    id: "n7",
    badge: "PAGE 7 · FOREIGN INVASIONS",
    enTitle: "Invasions of Hūṇas & Arabs, Resistance & Cultural Exchange",
    hiTitle: "हूणों व अरबों के आक्रमण, प्रतिरोध और सांस्कृतिक आदान-प्रदान",
    img: "/images/sst/class7-part2-ch3/fig3_26_coins.png",
    enCap: "Fig. 3.26: Hūṇa & Gupta Coins",
    hiCap: "चित्र 3.26: हूण व गुप्त सिक्के",
    enBullets: [
      "The Hūṇas: Central Asian nomadic branch defeated by Yaśhodharma (Mandsaur). By the 7th c., Hūṇas assimilated into Indian society, Sanskrit/Prakrit, and temple councils.",
      "Arab Invasions: Early raids (637 CE) failed. In 712 CE, Muhammad bin Qasim captured Debal and defeated King Dāhar of Sindh, whose queens led brave resistance.",
      "Resistance & Exchange: Nāgabhaṭa I & Lalitāditya halted Arab expansion. In the 9th c., Sanskrit maths & Indian numerals (with zero) were translated into Arabic in Baghdad and reached Europe as 'Hindu-Arabic numerals'.",
    ],
    hiBullets: [
      "हूण आक्रमण: दशपुर (मंदसौर) के औलिकर राजा यशोधर्मन ने उन्हें हराया। 7वीं सदी तक हूण भारतीय समाज व संस्कृति में घुल-मिल गए।",
      "अरब आक्रमण: 637 ई. के प्रारंभिक हमले विफल रहे। 712 ई. में मुहम्मद बिन कासिम ने देबल और सिंध के राजा दाहर को हराया; दाहर की रानियों ने वीरतापूर्ण प्रतिरोध किया।",
      "प्रतिरोध व विज्ञान विनिमय: नागभट्ट प्रथम व ललितादित्य ने अरब विस्तार रोका। 9वीं सदी में बगदाद में भारतीय गणित व शून्य सहित अंकों का अरबी अनुवाद हुआ ('हिंदू-अरबी अंक')।",
    ],
  },
];

const QUESTIONS_DATA: QuestionItem[] = [
  {
    id: "q1",
    num: "Q1",
    en: "If you lived in Kannauj during the Tripartite Struggle between the Pālas, Pratīhāras and Rāṣhṭrakūṭas, how would it affect your daily life and view of the rulers? Write a short letter to a friend in Kanchipuram.",
    hi: "यदि आप पालों, प्रतिहारों और राष्ट्रकूटों के बीच त्रिपक्षीय संघर्ष के समय कन्नौज में रहते, तो यह आपके दैनिक जीवन और शासकों के प्रति दृष्टिकोण को कैसे प्रभावित करता? कांचीपुरम में रहने वाले मित्र को एक संक्षिप्त पत्र लिखिए।",
    enAns: "Dear Friend, Living in Kannauj during the 8th–9th century Tripartite Struggle is unsettling. Repeated wars between the Pālas, Gurjara-Pratīhāras, and Rāṣhṭrakūṭas disrupt markets, increase taxes for armies, and create fear whenever power changes hands. Though the rulers build great temples and universities elsewhere, their constant rivalry makes daily life in Kannauj uncertain.",
    hiAns: "प्रिय मित्र, 8वीं–9वीं सदी के त्रिपक्षीय संघर्ष के दौरान कन्नौज में रहना कठिन है। पाल, गुर्जर-प्रतिहार और राष्ट्रकूट शासकों के बार-बार युद्धों से व्यापार रुकता है, कर बढ़ते हैं और सत्ता बदलने पर असुरक्षा रहती है। यद्यपि ये राजा अन्यत्र मंदिर व विश्वविद्यालय बनवाते हैं, पर उनकी आपसी होड़ से कन्नौज का जनजीवन अस्थिर रहता है।",
    img: "/images/sst/class7-part2-ch3/fig3_1_shore_temple.png",
    enCap: "Fig. 3.1: Shore Temple",
    hiCap: "चित्र 3.1: तटीय मंदिर",
  },
  {
    id: "q2",
    num: "Q2",
    en: "Kings during this period controlled core regions directly and governed outer regions through subordinate vassals (sāmantas). What were the advantages and challenges of this system?",
    hi: "इस काल के राजा मुख्य क्षेत्रों पर सीधे शासन करते थे और बाहरी क्षेत्रों को अधीनस्थ सामंतों के माध्यम से चलाते थे। इस व्यवस्था के क्या लाभ और चुनौतियाँ थीं?",
    enAns: "Advantages: Kings saved central administrative costs, gained local military support (armies led by sāmantas), and managed vast territories easily. Challenges: Sāmantas' loyalty was fragile; whenever central power weakened, strong sāmantas rebelled and overthrew their overlords (e.g., Rāṣhṭrakūṭas overthrew the Chālukyas).",
    hiAns: "लाभ: केंद्रीय प्रशासन का खर्च कम होता था, सामंतों से स्थानीय सेना व कर-संग्रह में मदद मिलती थी और बड़े क्षेत्र का प्रबंधन आसान था। चुनौतियाँ: सामंतों की निष्ठा अस्थायी थी; केंद्र कमजोर होते ही शक्तिशाली सामंत विद्रोह कर स्वयं राजा बन जाते थे (जैसे राष्ट्रकूटों ने चालुक्यों को हटाया)।",
    img: "/images/sst/class7-part2-ch3/fig3_16_deccan_map.png",
    enCap: "Fig. 3.16: Kingdoms Map",
    hiCap: "चित्र 3.16: राज्यों का मानचित्र",
  },
  {
    id: "q3",
    num: "Q3",
    en: "In what ways were the invasions of the Hūṇas and the Arabs different in their aims, methods, and impact on the Indian subcontinent?",
    hi: "हूणों और अरबों के आक्रमण अपने उद्देश्यों, तरीकों और भारतीय उपमहाद्वीप पर प्रभाव में किस प्रकार भिन्न थे?",
    enAns: "Hūṇas were Central Asian nomadic warriors seeking plunder and territory; after defeat by Yaśhodharma, they assimilated into Indian society and adopted Sanskrit/Prakrit. Arabs (712 CE, Muhammad bin Qasim) came with political-religious expansion; resisted by Nāgabhaṭa I and Lalitāditya and confined to Sindh/Punjab, they translated Indian maths/astronomy into Arabic.",
    hiAns: "हूण मध्य एशिया के खानाबदोश लड़ाके थे जिनका उद्देश्य लूट व राज्य विस्तार था; यशोधर्मन से हारने के बाद वे भारतीय समाज व संस्कृत में घुल-मिल गए। अरब (712 ई., मुहम्मद बिन कासिम) राजनीतिक-धार्मिक विस्तार के लिए आए; नागभट्ट प्रथम व ललितादित्य के प्रतिरोध से वे सिंध-पंजाब तक सीमित रहे, पर उन्होंने भारतीय गणित व विज्ञान का अरबी अनुवाद कराया।",
    img: "/images/sst/class7-part2-ch3/fig3_25_mandsaur.png",
    enCap: "Fig. 3.25: Mandsaur Pillars",
    hiCap: "चित्र 3.25: मंदसौर स्तंभ",
  },
  {
    id: "q4",
    num: "Q4",
    en: "Imagine you are a common citizen watching the Prayāga assembly. How would you react to Harṣhavardhana giving away most of his wealth?",
    hi: "कल्पना कीजिए कि आप प्रयाग सभा देख रहे एक सामान्य नागरिक हैं। हर्षवर्धन द्वारा अपनी अधिकांश संपत्ति दान करने पर आपकी क्या प्रतिक्रिया होगी?",
    enAns: "As a common citizen at the confluence of Ganga and Yamuna, I would feel deeply inspired and grateful. Seeing the emperor distribute wealth equally among Buddhists, Brahmins, and the poor every five years shows his generosity, religious tolerance, and care for his subjects' welfare.",
    hiAns: "गंगा-यमुना संगम पर एक सामान्य नागरिक के रूप में मैं अत्यंत प्रेरित और कृतज्ञ महसूस करूँगा। हर पाँच वर्ष में सम्राट द्वारा बौद्धों, ब्राह्मणों और गरीबों को समान रूप से धन दान करना उनकी उदारता, धार्मिक सहिष्णुता और प्रजा के प्रति कल्याण-भावना को दर्शाता है।",
    img: "/images/sst/class7-part2-ch3/fig3_7_xuanzang_map.png",
    enCap: "Fig. 3.7: Xuanzang Map",
    hiCap: "चित्र 3.7: ह्वेन त्सांग मार्ग",
  },
  {
    id: "q5",
    num: "Q5",
    en: "Name one Ālvār and one Nāyanār saint and state how the Bhakti Movement reshaped Indian society. Also write modern names of: (i) Sthāneśhvara, (ii) Kānyakubja, (iii) Vātāpi, (iv) Mānyakheṭa, (v) Daśhapura.",
    hi: "एक आलवार और एक नयनार संत का नाम लिखिए तथा बताइए कि भक्ति आंदोलन ने भारतीय समाज को कैसे बदला। इनके आधुनिक नाम भी लिखिए: (i) स्थानेश्वर, (ii) कान्यकुब्ज, (iii) वातापी, (iv) मान्यखेट, (v) दशपुर।",
    enAns: "Saints: Āṇḍāḷ (Ālvār) and Kāraikāl Ammaiyār (Nāyanār). Bhakti promoted direct personal devotion in regional languages, reducing caste and gender barriers. Modern names: (i) Thanesar, (ii) Kannauj, (iii) Badami, (iv) Malkheda, (v) Mandsaur.",
    hiAns: "संत: आंडाल (आलवार) और कारैक्काल अम्मैयार (नयनार)। भक्ति ने क्षेत्रीय भाषाओं में सरल भक्ति को बढ़ावा देकर जाति व लिंग भेद कम किया। आधुनिक नाम: (i) थानेसर, (ii) कन्नौज, (iii) बादामी, (iv) मलखेड़, (v) मंदसौर।",
    img: "/images/sst/class7-part2-ch3/fig3_18_durga_relief.png",
    enCap: "Fig. 3.18: Durga Relief",
    hiCap: "चित्र 3.18: दुर्गा शिल्प",
  },
  {
    id: "q6",
    num: "Q6",
    en: "Match the dynasty/ruler with its capital/city: (a) Rāṣhṭrakūṭas, (b) Gurjara-Pratīhāras, (c) Cholas, (d) Harṣhavardhana, (e) Pallavas ↔ [(i) Kānchī, (ii) Tanjāvūr, (iii) Mānyakheṭa, (iv) Ujjayinī, (v) Kānyakubja].",
    hi: "वंश/शासक का उसकी राजधानी/नगर से मिलान कीजिए: (a) राष्ट्रकूट, (b) गुर्जर-प्रतिहार, (c) चोल, (d) हर्षवर्धन, (e) पल्लव ↔ [(i) कांची, (ii) तंजावूर, (iii) मान्यखेट, (iv) उज्जयिनी, (v) कान्यकुब्ज]।",
    enAns: "(a) Rāṣhṭrakūṭas → (iii) Mānyakheṭa; (b) Gurjara-Pratīhāras → (iv) Ujjayinī; (c) Cholas → (ii) Tanjāvūr; (d) Harṣhavardhana → (v) Kānyakubja; (e) Pallavas → (i) Kānchī.",
    hiAns: "(a) राष्ट्रकूट → (iii) मान्यखेट; (b) गुर्जर-प्रतिहार → (iv) उज्जयिनी; (c) चोल → (ii) तंजावूर; (d) हर्षवर्धन → (v) कान्यकुब्ज; (e) पल्लव → (i) कांची।",
    img: "/images/sst/class7-part2-ch3/fig3_20_nataraja.png",
    enCap: "Fig. 3.20: Chola Naṭarāja",
    hiCap: "चित्र 3.20: चोल नटराज",
  },
  {
    id: "q7",
    num: "Q7",
    en: "Fill in the blanks: (a) _____ authored Rājatarangiṇī. (b) King Krishna I built the _____ temple at Ellora. (c) _____ introduced rules for zero and negative numbers in Brahmasphutasiddhānta. (d) The 10th-century Chola inscriptions at _____ describe village sabhā elections.",
    hi: "रिक्त स्थान भरिए: (a) _____ ने राजतरंगिणी की रचना की। (b) राजा कृष्ण प्रथम ने एलोरा में _____ मंदिर बनवाया। (c) _____ ने ब्रह्मस्फुटसिद्धांत में शून्य व ऋणात्मक संख्याओं के नियम दिए। (d) _____ के 10वीं सदी के चोल अभिलेखों में ग्राम सभा के चुनावों का वर्णन है।",
    enAns: "(a) Kalhaṇa | (b) Kailaśhanātha (Kailash) | (c) Brahmagupta | (d) Uttaramerur (Uthiramerur).",
    hiAns: "(a) कल्हण | (b) कैलाशनाथ (कैलाश) | (c) ब्रह्मगुप्त | (d) उत्तरमेरुर।",
    img: "/images/sst/class7-part2-ch3/fig3_14_shankar_hill.png",
    enCap: "Fig. 3.14: Shankaracharya Hill",
    hiCap: "चित्र 3.14: शंकराचार्य पहाड़ी",
  },
  {
    id: "q8",
    num: "Q8",
    en: "Why were Vikramaśhilā and Nālandā called great centres of learning, and how did Sanskrit mathematical knowledge reach Europe during this period?",
    hi: "विक्रमशिला और नालंदा को शिक्षा के महान केंद्र क्यों कहा जाता था, और इस काल में संस्कृत गणित का ज्ञान यूरोप तक कैसे पहुँचा?",
    enAns: "Vikramaśhilā (founded by Dharmapāla) had 6 colleges, libraries, ~3,000 scholars, and strict dvārapaṇḍita admission tests, influencing Tibetan Buddhism alongside Nālandā. In the 9th century, Sanskrit texts of Brahmagupta and others (including decimal numerals and zero) were translated into Arabic in Baghdad and transmitted to Europe as 'Hindu-Arabic numerals'.",
    hiAns: "धर्मपाल द्वारा स्थापित विक्रमशिला में 6 कॉलेज, विशाल पुस्तकालय, ~3,000 विद्वान और प्रवेश हेतु द्वारपंडित की परीक्षा होती थी; नालंदा के साथ इसने तिब्बती बौद्ध धर्म को प्रभावित किया। 9वीं सदी में बगदाद में ब्रह्मगुप्त आदि के संस्कृत ग्रंथों (दशमलव व शून्य) का अरबी अनुवाद हुआ, जो यूरोप में 'हिंदू-अरबी अंक' के रूप में पहुँचा।",
    img: "/images/sst/class7-part2-ch3/fig3_26_coins.png",
    enCap: "Fig. 3.26: Ancient Coins",
    hiCap: "चित्र 3.26: प्राचीन सिक्के",
  },
];

export default function BilingualSstWorksheetClient() {
  const [tab, setTab] = useState<"all" | "notes" | "worksheet">("all");
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});

  const toggleAnswer = (id: string) => {
    setRevealed((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const allShown = QUESTIONS_DATA.every((q) => revealed[q.id]);
  const toggleAll = () => {
    const nextState = !allShown;
    const map: Record<string, boolean> = {};
    for (const q of QUESTIONS_DATA) map[q.id] = nextState;
    setRevealed(map);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Top Toolbar */}
      <header className="sticky top-0 z-30 border-b border-slate-800 bg-slate-950/95 backdrop-blur print:hidden">
        <div className="max-w-5xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-700 bg-slate-900 hover:bg-slate-800 text-xs font-bold"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>All Worksheets</span>
            </Link>
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-sky-400">
                Class 7 SST Part-2 · Chapter 3 (NCERT gees203)
              </div>
              <h1 className="text-sm sm:text-base font-extrabold text-white">
                Empires &amp; Kingdoms (6th–10th Centuries) · Bilingual Notes &amp; Worksheet
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={toggleAll}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold cursor-pointer"
            >
              {allShown ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              <span>{allShown ? "Hide All Answers" : "Show All Answers"}</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-700 bg-slate-900 hover:bg-slate-800 text-xs font-bold cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>Print A4</span>
            </button>
            <a
              href="https://drive.google.com/file/d/1qNlrvEFiAnizC188nd8HLumwXr8PvHk2/view"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold"
            >
              <FileText className="w-4 h-4" />
              <span>Student PDF</span>
            </a>
            <a
              href="https://drive.google.com/file/d/16ywePPsJpnETi47JXyiXXKuaIuMN2fNs/view"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-emerald-500/40 bg-emerald-950/60 hover:bg-emerald-900 text-emerald-300 text-xs font-bold"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Teacher Key PDF</span>
            </a>
          </div>
        </div>

        {/* Section Filter Tabs */}
        <div className="max-w-5xl mx-auto px-4 pb-2.5 flex items-center gap-2">
          {[
            { id: "all", label: "All (7 Notes + 8 Qs)" },
            { id: "notes", label: "Notes Only (7)" },
            { id: "worksheet", label: "Interactive Worksheet (Q1–Q8)" },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id as "all" | "notes" | "worksheet")}
              className={`px-3 py-1 rounded-full text-xs font-bold cursor-pointer transition-colors ${
                tab === t.id
                  ? "bg-sky-500 text-slate-950"
                  : "bg-slate-900 text-slate-300 border border-slate-800 hover:border-slate-600"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-6 space-y-6">
        {/* NOTES SECTION */}
        {(tab === "all" || tab === "notes") && (
          <section className="space-y-5">
            <div className="flex items-center gap-2 text-sky-400 text-xs font-black uppercase tracking-wider">
              <BookOpen className="w-4 h-4" />
              <span>Bilingual Chapter Notes (Top: English · Bottom: हिन्दी)</span>
            </div>

            {NOTES_DATA.map((n) => (
              <article
                key={n.id}
                className="rounded-2xl border border-slate-800 bg-slate-900/70 overflow-hidden shadow-lg"
              >
                {/* Top English Half */}
                <div className="p-4 sm:p-5 border-t-4 border-sky-500">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="px-2.5 py-0.5 rounded bg-sky-500/20 text-sky-300 border border-sky-500/30 text-[11px] font-extrabold">
                      {n.badge} · ENGLISH
                    </span>
                  </div>
                  <h2 className="text-base sm:text-lg font-extrabold text-white mb-3">{n.enTitle}</h2>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
                    <ul className="md:col-span-2 space-y-2 text-sm text-slate-200 list-disc pl-5">
                      {n.enBullets.map((b, i) => (
                        <li key={i}>{b}</li>
                      ))}
                    </ul>
                    <div className="rounded-xl border border-slate-700 bg-white p-2 text-center">
                      <img src={n.img} alt={n.enCap} className="w-full max-h-48 object-contain mx-auto rounded" />
                      <div className="text-[11px] font-bold text-slate-700 mt-1">{n.enCap}</div>
                    </div>
                  </div>
                </div>

                <div className="border-t border-dashed border-slate-700 bg-slate-950/60 py-1 text-center text-[11px] font-bold text-slate-400">
                  ✂ Bilingual Split — Top: English | Bottom: हिन्दी
                </div>

                {/* Bottom Hindi Half */}
                <div className="p-4 sm:p-5 border-t-4 border-emerald-500">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="px-2.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[11px] font-extrabold">
                      {n.badge} · हिन्दी
                    </span>
                  </div>
                  <h2 className="text-base sm:text-lg font-extrabold text-white mb-3">{n.hiTitle}</h2>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
                    <ul className="md:col-span-2 space-y-2 text-sm text-slate-200 list-disc pl-5">
                      {n.hiBullets.map((b, i) => (
                        <li key={i}>{b}</li>
                      ))}
                    </ul>
                    <div className="rounded-xl border border-slate-700 bg-white p-2 text-center">
                      <img src={n.img} alt={n.hiCap} className="w-full max-h-48 object-contain mx-auto rounded" />
                      <div className="text-[11px] font-bold text-slate-700 mt-1">{n.hiCap}</div>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </section>
        )}

        {/* INTERACTIVE WORKSHEET SECTION */}
        {(tab === "all" || tab === "worksheet") && (
          <section className="space-y-5">
            <div className="flex items-center gap-2 text-emerald-400 text-xs font-black uppercase tracking-wider">
              <CheckCircle2 className="w-4 h-4" />
              <span>Interactive Practice Worksheet — Click Below Each Question to Reveal Answer</span>
            </div>

            {QUESTIONS_DATA.map((q) => {
              const isOpen = !!revealed[q.id];
              return (
                <article
                  key={q.id}
                  className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4 sm:p-5 space-y-4 shadow-lg"
                >
                  <div className="flex flex-col sm:flex-row gap-4 justify-between">
                    <div className="space-y-2.5 flex-1">
                      <div className="inline-block px-2.5 py-0.5 rounded bg-sky-500/20 text-sky-300 border border-sky-500/30 text-xs font-black">
                        {q.num} · ENGLISH &amp; हिन्दी
                      </div>
                      <p className="text-sm sm:text-base font-bold text-white leading-relaxed">{q.en}</p>
                      <p className="text-sm sm:text-base font-semibold text-emerald-200 leading-relaxed">{q.hi}</p>
                    </div>
                    <div className="w-full sm:w-44 shrink-0 rounded-xl border border-slate-700 bg-white p-2 text-center self-start">
                      <img src={q.img} alt={q.enCap} className="w-full max-h-28 object-contain mx-auto rounded" />
                      <div className="text-[10px] font-bold text-slate-700 mt-1">
                        {q.enCap} / {q.hiCap}
                      </div>
                    </div>
                  </div>

                  {/* Ruled lines for print */}
                  <div className="space-y-4 pt-1 print:block hidden">
                    <div className="border-b border-slate-500 h-4" />
                    <div className="border-b border-slate-500 h-4" />
                    <div className="border-b border-slate-500 h-4" />
                  </div>

                  {/* Click here to get answer button */}
                  <div className="pt-1 print:hidden">
                    <button
                      type="button"
                      onClick={() => toggleAnswer(q.id)}
                      className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold cursor-pointer transition-all ${
                        isOpen
                          ? "bg-slate-800 text-slate-200 border border-slate-700"
                          : "bg-emerald-600 hover:bg-emerald-500 text-white shadow-md shadow-emerald-950/50"
                      }`}
                    >
                      {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      <span>
                        {isOpen
                          ? "Hide Answer / उत्तर छिपाएँ"
                          : "Click here to get answer / उत्तर देखने के लिए यहाँ क्लिक करें"}
                      </span>
                    </button>
                  </div>

                  {isOpen && (
                    <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/40 p-4 space-y-2.5">
                      <div>
                        <div className="text-[11px] font-black uppercase text-sky-400 mb-0.5">English Answer</div>
                        <p className="text-sm text-slate-100 leading-relaxed">{q.enAns}</p>
                      </div>
                      <div className="border-t border-emerald-800/60 pt-2">
                        <div className="text-[11px] font-black uppercase text-emerald-400 mb-0.5">हिन्दी उत्तर</div>
                        <p className="text-sm text-emerald-100 leading-relaxed">{q.hiAns}</p>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </section>
        )}
      </main>
    </div>
  );
}
