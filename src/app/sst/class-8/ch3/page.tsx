import type { Metadata } from "next";
import BilingualSstInteractiveView, {
  type SstNoteSection,
  type SstQuestionItem,
} from "@/components/BilingualSstInteractiveView";

export const metadata: Metadata = {
  title: "Class 8 SST Ch 3 Bilingual Notes & Interactive Worksheet | NextSem",
  description:
    "NCERT Class 8 Social Science Chapter 3 (The Rise of the Marathas) Bilingual English & Hindi Notes + Interactive Click-to-Reveal Worksheet.",
};

const NOTES: SstNoteSection[] = [
  {
    id: "n1",
    badge: "PAGE 1 · FOUNDATIONS & SHIVAJI",
    enTitle: "Ch 3: The Rise of the Marathas — Chhatrapati Shivaji Maharaj",
    hiTitle: "अध्याय 3: मराठों का उदय — छत्रपति शिवाजी महाराज",
    img: "/images/sst/class8-ch3/fig3_1_raigad_fort.png",
    enCap: "Fig. 3.1: Raigad Fort, Maharashtra",
    hiCap: "चित्र 3.1: रायगढ़ किला, महाराष्ट्र",
    enBullets: [
      "Who were the Marathas? Marathi-speaking people of the Deccan (Maharashtra) united by Bhakti saints (Dnyāneśhwar, Tukārām, Rāmdās).",
      "Foundation of Swarājya: Born 1630 to Shahji & Jijabai, Shivaji began capturing Pune-region forts at age 16 with the vision of Swarājya (sovereign self-rule).",
      "Coronation (1674 CE): Crowned at Raigad Fort as Śhrī Rājā Śhivachhatrapati, establishing the Rājyābhiṣheka Śhaka era.",
    ],
    hiBullets: [
      "मराठा कौन थे? दक्कन (महाराष्ट्र) के मराठी भाषी लोग, जिन्हें भक्ति संतों (ज्ञानेश्वर, तुकाराम, रामदास) ने मराठी साहित्य व एकता से जोड़ा।",
      "स्वराज्य की नींव: 1630 में शाहजी व जीजाबाई के घर जन्मे शिवाजी ने 16 वर्ष की उम्र में पुणे के किले जीतकर स्वराज्य की शुरुआत की।",
      "राज्याभिषेक (1674 ई.): रायगढ़ किले में श्री राजा शिवछत्रपति के रूप में राज्याभिषेक हुआ और राज्याभिषेक शक संवत प्रारंभ किया गया।",
    ],
  },
  {
    id: "n2",
    badge: "PAGE 2 · FORTS, NAVY & GUERRILLA WARFARE",
    enTitle: "Guerrilla Warfare, Forts & Founding the Maratha Navy",
    hiTitle: "गुरिल्ला युद्ध, किले और मराठा नौसेना की स्थापना",
    img: "/images/sst/class8-ch3/fig3_6_sindhudurg.png",
    enCap: "Fig. 3.6: Sindhudurg Sea Fort",
    hiCap: "चित्र 3.6: सिंधुदुर्ग समुद्री किला",
    enBullets: [
      "Guerrilla Warfare: Using Sahyādri mountains & speed, small bands defeated larger armies — killing Bijapur general Afzal Khan at Pratapgad (wāgh nakh) and routing Shaista Khan in Pune.",
      "Forts — Core of the State: Marathas controlled hundreds of hill, land, and coastal forts (Raigad, Pratapgad, Sindhudurg, Vijaydurg, Gingee).",
      "Maratha Navy: Shivaji built a full-time coast-guarding navy and banned the Dutch slave trade in South India.",
    ],
    hiBullets: [
      "गुरिल्ला (छापामार) युद्ध: सह्याद्रि पर्वतों व तीव्र गति से बड़ी सेनाओं को हराया — प्रतापगढ़ में अफजल खान (वाघ नख से) व पुणे में शाइस्ता खान को परास्त किया।",
      "किले — राज्य की रीढ़: मराठों ने सैकड़ों पहाड़ी, स्थलीय व तटीय किलों (रायगढ़, प्रतापगढ़, सिंधुदुर्ग, विजयदुर्ग, जिंजी) पर नियंत्रण रखा।",
      "मराठा नौसेना: शिवाजी ने तट रक्षा के लिए स्थायी नौसेना बनाई और दक्षिण भारत में डच दास-व्यापार पर रोक लगाई।",
    ],
  },
  {
    id: "n3",
    badge: "PAGE 3 · MUGHAL STRUGGLE & PAN-INDIA",
    enTitle: "Conflict with Aurangzeb & 18th-Century Pan-Indian Expansion",
    hiTitle: "औरंगजेब से संघर्ष और 18वीं सदी में अखिल भारतीय विस्तार",
    img: "/images/sst/class8-ch3/fig3_11_maratha_1759.png",
    enCap: "Fig. 3.11: Maratha Empire in 1759",
    hiCap: "चित्र 3.11: 1759 में मराठा साम्राज्य",
    enBullets: [
      "Agra Escape (1666): Placed under house arrest in Agra by Aurangzeb, Shivaji escaped in fruit baskets.",
      "25-Year Deccan Resistance: After Shivaji (1680), Sambhaji, Rajaram (Gingee), and Tarabai outsmarted Aurangzeb's 25-year campaign.",
      "Pan-Indian Empire (1759): Under Peshwa Bajirao I & Nanasaheb, Marathas expanded from Attock/Peshawar to Cuttack & Thanjavur. British took India largely from the Marathas (1775–1818).",
    ],
    hiBullets: [
      "आगरा से पलायन (1666): औरंगजेब द्वारा नजरबंद किए जाने पर शिवाजी फलों की टोकरियों में छिपकर निकल भागे।",
      "25 वर्षीय दक्कन प्रतिरोध: शिवाजी (1680) के बाद संभाजी, राजाराम (जिंजी) और ताराबाई ने औरंगजेब के 25 वर्षीय अभियान को विफल किया।",
      "अखिल भारतीय साम्राज्य (1759): पेशवा बाजीराव प्रथम व नानासाहब के नेतृत्व में मराठा सत्ता अटक/पेशावर से कटक व तंजावूर तक फैली।",
    ],
  },
  {
    id: "n4",
    badge: "PAGE 4 · ADMINISTRATION",
    enTitle: "Aṣhṭa Pradhāna Maṇḍala, Chauth-Sardeshmukhi & Justice",
    hiTitle: "अष्ट प्रधान मंडल, चौथ-सरदेशमुखी और न्याय व्यवस्था",
    img: "/images/sst/class8-ch3/fig3_14_ashtapradhan.png",
    enCap: "Fig. 3.14: Aṣhṭa Pradhāna Maṇḍala",
    hiCap: "चित्र 3.14: अष्ट प्रधान मंडल",
    enBullets: [
      "Centralised Governance: Abolished hereditary posts, paid cash salaries, rotated officials, and governed with the Aṣhṭa Pradhāna Maṇḍala (8 ministers).",
      "Taxes: Collected chauth (25%) and sardeshmukhi (+10%) from non-Maratha provinces in return for protection.",
      "Judicial & Welfare Policy: Moderate capital punishment via panchāyats & kotwāls; strict orders never to oppress peasants or cut fruit trees.",
    ],
    hiBullets: [
      "सुदृढ़ प्रशासन: वंशानुगत पद समाप्त कर नकद वेतन व तबादला प्रणाली लागू की। अष्ट प्रधान मंडल (8 मंत्री) शासन में सहायक थे।",
      "कर व्यवस्था: बाहरी प्रांतों की सुरक्षा के बदले चौथ (25%) और सरदेशमुखी (+10%) वसूलते थे।",
      "न्याय व जनकल्याण: पंचायत व कोतवाल द्वारा न्याय; किसानों को न सताने व आम-कटहल जैसे वृक्ष न काटने के कड़े आदेश थे।",
    ],
  },
  {
    id: "n5",
    badge: "PAGE 5 · MARITIME SUPREMACY",
    enTitle: "Maritime Supremacy: Kanhoji Angre & European Powers",
    hiTitle: "समुद्री शक्ति: कान्होजी आंग्रे और यूरोपीय शक्तियाँ",
    img: "/images/sst/class8-ch3/fig3_17_maratha_navy.png",
    enCap: "Fig. 3.17: Maratha Ships vs English Ships",
    hiCap: "चित्र 3.17: मराठा नौसेना के युद्धपोत",
    enBullets: [
      "Kanhoji Angre (18th c.): Legendary Maratha naval commander who built nimble grabs and gallivats for shallow coastal waters.",
      "Challenging Europeans: Forced British, Portuguese, and Dutch ships to buy Maratha naval passes (dastaks).",
      "1665 Muscat Expedition: Shivaji's early fleet reached Muscat (Oman) and deterred Portuguese aggression.",
    ],
    hiBullets: [
      "कान्होजी आंग्रे (18वीं सदी): अजेय मराठा नौसेनापति जिन्होंने उथले जल के अनुकूल तेज ग्रैब व गैलिवट जहाज बनाए।",
      "यूरोपीय शक्तियों को चुनौती: ब्रिटिश, पुर्तगाली व डच जहाजों को मराठा समुद्री पास (दस्तक) लेने पर विवश किया।",
      "1665 मस्कट अभियान: शिवाजी का बेड़ा ओमान के मस्कट तक पहुँचा और पुर्तगालियों को पीछे हटाया।",
    ],
  },
  {
    id: "n6",
    badge: "PAGE 6 · CULTURE & MIGHTY WOMEN",
    enTitle: "Tarabai, Ahilyabai Holkar & Cultural Revival",
    hiTitle: "ताराबाई, अहिल्याबाई होलकर और सांस्कृतिक पुनर्जागरण",
    img: "/images/sst/class8-ch3/fig3_19_tarabai.png",
    enCap: "Fig. 3.19: Queen Tarabai in Battle",
    hiCap: "चित्र 3.19: युद्धभूमि में महारानी ताराबाई",
    enBullets: [
      "Mighty Maratha Women: Tarabai led northward invasions against Mughals; Ahilyabai Holkar ruled Indore wisely for 30 years, rebuilt Kashi Vishwanath & Somnath temples, and promoted Maheshwar weaving.",
      "Cultural Revival: Sanskrit seal, Rājya-Vyavahāra-Koṣha, religious tolerance, and Thanjavur multilingual arts.",
      "Legacy: Inspired Indians with Swarājya, planting early seeds of India's freedom movement.",
    ],
    hiBullets: [
      "वीरांगना मराठा महिलाएँ: ताराबाई ने उत्तर भारत में मुगलों पर आक्रमण किया; अहिल्याबाई होलकर ने 30 वर्ष इंदौर पर शासन किया, काशी विश्वनाथ व सोमनाथ मंदिर बनवाए और माहेश्वरी हथकरघा को बढ़ावा दिया।",
      "सांस्कृतिक पुनर्जागरण: संस्कृत राजमुद्रा, राज्य-व्यवहार-कोष, धार्मिक सहिष्णुता व तंजावूर कला।",
      "विरासत: स्वराज्य के आदर्श ने भारतीय स्वतंत्रता संग्राम के प्रारंभिक बीज बोए।",
    ],
  },
];

const QUESTIONS: SstQuestionItem[] = [
  {
    id: "q1",
    num: "Q1",
    en: "Analyse how geography (particularly mountains and coastlines) guided Maratha military strategy and state formation.",
    hi: "विश्लेषण कीजिए कि भूगोल (विशेषकर पर्वतों और समुद्र तटों) ने मराठा सैन्य रणनीति और राज्य निर्माण को कैसे दिशा दी।",
    enAns: "The rugged Sahyādri mountains (Western Ghats) and dense forests enabled rapid guerrilla warfare against massive Mughal and Bijapur armies, while hilltop forts served as secure retreats and supply bases. Along the Konkan coastline, sea forts like Sindhudurg and Vijaydurg allowed Shivaji and Kanhoji Angre to build a strong navy, control maritime trade, and resist European powers.",
    hiAns: "सह्याद्रि पर्वतों (पश्चिमी घाट) व घने जंगलों ने विशाल मुगल और बीजापुर सेनाओं के विरुद्ध तीव्र गुरिल्ला युद्ध को संभव बनाया, तथा पहाड़ी किले सुरक्षित आश्रय बने। कोंकण तट पर सिंधुदुर्ग व विजयदुर्ग जैसे समुद्री किलों ने नौसेना निर्माण, समुद्री व्यापार नियंत्रण और यूरोपीय शक्तियों के प्रतिरोध में मदद की।",
    img: "/images/sst/class8-ch3/fig3_9_shivaji_map.png",
    enCap: "Fig. 3.9: Shivaji's Kingdom",
    hiCap: "चित्र 3.9: शिवाजी का राज्य",
  },
  {
    id: "q2",
    num: "Q2",
    en: "Write a short profile of one Maratha leader (Kanhoji Angre, Bajirao I, Tarabai, or Ahilyabai Holkar), highlighting one major challenge they overcame.",
    hi: "किसी एक मराठा नेता (कान्होजी आंग्रे, बाजीराव प्रथम, ताराबाई, या अहिल्याबाई होलकर) का संक्षिप्त परिचय लिखिए और उनके द्वारा पार की गई एक बड़ी चुनौती बताइए।",
    enAns: "Ahilyabai Holkar: After losing her husband and son, she bravely governed the Holkar kingdom (Indore) for 30 years despite political instability. She protected her people, rebuilt iconic temples (Kashi Vishwanath, Somnath), constructed ghats and roads from Kedarnath to Rameswaram, and revived the Maheshwar handloom industry.",
    hiAns: "अहिल्याबाई होलकर: पति व पुत्र के निधन के बाद भी उन्होंने राजनीतिक अस्थिरता का सामना करते हुए 30 वर्षों तक इंदौर राज्य का कुशल शासन चलाया। उन्होंने काशी विश्वनाथ व सोमनाथ मंदिरों का पुनर्निर्माण कराया, केदारनाथ से रामेश्वरम तक घाट-सड़कें बनवाईं और माहेश्वरी हथकरघा उद्योग को पुनर्जीवित किया।",
    img: "/images/sst/class8-ch3/fig3_19_tarabai.png",
    enCap: "Fig. 3.19: Tarabai",
    hiCap: "चित्र 3.19: ताराबाई",
  },
  {
    id: "q3",
    num: "Q3",
    en: "The chapter states, 'The British took India from the Marathas more than from the Mughals or any other power.' What does this mean and what evidence supports it?",
    hi: "अध्याय में कहा गया है, 'अंग्रेजों ने भारत मुगलों या किसी अन्य शक्ति की तुलना में मुख्यतः मराठों से लिया।' इसका क्या अर्थ है और कौन-से प्रमाण इसकी पुष्टि करते हैं?",
    enAns: "By 1759, Mughal power had shrunk largely around Delhi while the Maratha Empire controlled most of central, western, and northern India (Peshawar/Attock to Cuttack & Thanjavur) and even restored the Mughal emperor as a protectorate. To gain supremacy, the British had to fight three Anglo-Maratha Wars (1775–1818) before capturing India.",
    hiAns: "1759 तक मुगल सत्ता दिल्ली के आसपास सिमट चुकी थी, जबकि मराठा साम्राज्य पेशावर/अटक से कटक व तंजावूर तक फैला था और दिल्ली के मुगल बादशाह भी मराठा संरक्षण में थे। भारत पर अधिकार के लिए अंग्रेजों को तीन आंग्ल-मराठा युद्ध (1775–1818) लड़ने पड़े।",
    img: "/images/sst/class8-ch3/fig3_11_maratha_1759.png",
    enCap: "Fig. 3.11: Empire 1759",
    hiCap: "चित्र 3.11: साम्राज्य 1759",
  },
  {
    id: "q4",
    num: "Q4",
    en: "Compare how Shivaji and later Marathas treated religious places and people of different faiths.",
    hi: "तुलना कीजिए कि शिवाजी और परवर्ती मराठों ने विभिन्न धर्मों के लोगों और धार्मिक स्थलों के साथ कैसा व्यवहार किया।",
    enAns: "While reviving Hindu traditions, Sanskrit seals, and local temples (and rebuilding Kashi Vishwanath & Somnath under Ahilyabai), Shivaji strictly respected all religions — during the Surat raid, he spared mosques and the home of a compassionate Christian missionary, and forbade harming religious texts or places of worship.",
    hiAns: "मराठों ने हिंदू परंपराओं, संस्कृत राजमुद्रा और मंदिरों (जैसे अहिल्याबाई द्वारा काशी विश्वनाथ व सोमनाथ) का पुनरुद्धार किया, किंतु अन्य धर्मों का भी पूरा सम्मान किया। सूरत अभियान में शिवाजी ने मस्जिदों व एक दयालु ईसाई पादरी के घर को सुरक्षित रखा।",
    img: "/images/sst/class8-ch3/fig3_1_raigad_fort.png",
    enCap: "Fig. 3.1: Raigad Fort",
    hiCap: "चित्र 3.1: रायगढ़ किला",
  },
  {
    id: "q5",
    num: "Q5",
    en: "Why were forts called 'the core of the state' for the Marathas, and how did they help survive against larger enemies?",
    hi: "मराठों के लिए किलों को 'राज्य की रीढ़ (core of the state)' क्यों कहा गया, और उन्होंने बड़ी सेनाओं के विरुद्ध जीवित रहने में कैसे मदद की?",
    enAns: "Forts controlled strategic mountain passes, trade routes, and coasts. When vastly outnumbered by Mughal armies, Marathas avoided open-field battles, retreated into fortified hill/sea strongholds (like Raigad, Pratapgad, Gingee, Sindhudurg), launched surprise guerrilla raids, and preserved Swarājya for decades.",
    hiAns: "किले पहाड़ी दर्रों, व्यापारिक मार्गों व तटों पर नियंत्रण रखते थे। बड़ी मुगल सेनाओं के सामने मराठे खुले मैदान की जगह रायगढ़, प्रतापगढ़, जिंजी व सिंधुदुर्ग जैसे किलों से गुरिल्ला हमले करते थे, जिससे स्वराज्य दशकों तक सुरक्षित रहा।",
    img: "/images/sst/class8-ch3/fig3_6_sindhudurg.png",
    enCap: "Fig. 3.6: Sindhudurg",
    hiCap: "चित्र 3.6: सिंधुदुर्ग",
  },
  {
    id: "q6",
    num: "Q6",
    en: "What was the Marathas' most important contribution to Indian history? Give two examples (such as Swarājya, Navy, or Administration).",
    hi: "भारतीय इतिहास में मराठों का सबसे महत्वपूर्ण योगदान क्या था? दो उदाहरण (जैसे स्वराज्य, नौसेना, या प्रशासन) देकर समझाइए।",
    enAns: "Their greatest contribution was proving Indians could establish sovereign self-rule (Swarājya) across the subcontinent while reviving culture without religious discrimination — seen in Shivaji's efficient Aṣhṭa Pradhāna administration and Kanhoji Angre's undefeated navy resisting European powers, inspiring India's later freedom movement.",
    hiAns: "उनका सबसे बड़ा योगदान भारत में स्वतंत्र स्वशासन (स्वराज्य) और बिना धार्मिक भेदभाव के सांस्कृतिक आत्मविश्वास की स्थापना था — जैसे शिवाजी का अष्ट प्रधान प्रशासन और कान्होजी आंग्रे की अजेय नौसेना, जिसने आगे स्वतंत्रता आंदोलन को प्रेरित किया।",
    img: "/images/sst/class8-ch3/fig3_14_ashtapradhan.png",
    enCap: "Fig. 3.14: Aṣhṭa Pradhāna",
    hiCap: "चित्र 3.14: अष्ट प्रधान",
  },
];

export default function Class8SstCh3Page() {
  return (
    <BilingualSstInteractiveView
      eyebrow="Class 8 SST · Chapter 3 (NCERT hees103)"
      heading="The Rise of the Marathas (मराठों का उदय) · Bilingual Notes & Worksheet"
      studentPdfUrl="https://drive.google.com/file/d/1Lra16N0E3UjjC1ilcEpg_JUKiDh3mJSW/view"
      teacherPdfUrl="https://drive.google.com/file/d/1twiD_luyvmU0c3k4MqYu8asgvaWNjNsK/view"
      notes={NOTES}
      questions={QUESTIONS}
    />
  );
}
