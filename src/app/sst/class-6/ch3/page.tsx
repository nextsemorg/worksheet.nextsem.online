import type { Metadata } from "next";
import BilingualSstInteractiveView, {
  type SstNoteSection,
  type SstQuestionItem,
} from "@/components/BilingualSstInteractiveView";

export const metadata: Metadata = {
  title: "Class 6 SST Ch 3 Bilingual Notes & Interactive Worksheet | NextSem",
  description:
    "NCERT Class 6 Social Science Chapter 3 (Landforms and Life) Bilingual English & Hindi Notes + Interactive Click-to-Reveal Worksheet.",
};

const NOTES: SstNoteSection[] = [
  {
    id: "n1",
    badge: "PAGE 1 · INTRODUCTION & LANDFORMS",
    enTitle: "Ch 3: Landforms and Life — Three Major Landforms",
    hiTitle: "अध्याय 3: स्थलरूप और जीवन — तीन प्रमुख स्थलरूप",
    img: "/images/sst/class6-ch3/fig3_1_landforms.png",
    enCap: "Fig. 3.1: Mountains, Plateau & Plain",
    hiCap: "चित्र 3.1: पर्वत, पठार और मैदान",
    enBullets: [
      "What is a Landform? A physical feature on Earth's surface shaped over millions of years — divided into three major types: Mountains, Plateaus, and Plains (plus Deserts).",
      "Journey Example: Travelling from Chhota Nagpur (plateau, Jharkhand) → Prayagraj (Ganga plain, UP) → Almora (mountains, Uttarakhand) shows all three landforms.",
      "Mountains vs Hills: Mountains have a broad base, steep slopes, and a narrow summit; lower highlands with gentle slopes and rounded tops are called hills.",
    ],
    hiBullets: [
      "स्थलरूप (Landform) क्या है? पृथ्वी की सतह की प्राकृतिक आकृतियाँ जो लाखों वर्षों में बनती हैं — तीन प्रमुख प्रकार: पर्वत, पठार और मैदान (तथा मरुस्थल)।",
      "यात्रा उदाहरण: छोटानागपुर (पठार, झारखंड) → प्रयागराज (गंगा मैदान, यूपी) → अल्मोड़ा (पर्वत, उत्तराखंड) की यात्रा में तीनों स्थलरूप दिखते हैं।",
      "पर्वत बनाम पहाड़ियाँ: पर्वतों का आधार चौड़ा, ढलान खड़ी व शिखर संकीर्ण होता है; कम ऊँची व गोल शिखर वाली उच्चभूमियाँ पहाड़ियाँ कहलाती हैं।",
    ],
  },
  {
    id: "n2",
    badge: "PAGE 2 · MOUNTAINS & PEAKS",
    enTitle: "Mountain Ranges, Young vs Old Mountains & Montane Forests",
    hiTitle: "पर्वत श्रेणियाँ, युवा व प्राचीन पर्वत और पर्वतीय वन",
    img: "/images/sst/class6-ch3/fig3_3_mountain_heights.png",
    enCap: "Fig. 3.3: Relative Heights of 6 Peaks",
    hiCap: "चित्र 3.3: विश्व की 6 चोटियों की ऊँचाई",
    enBullets: [
      "Major Ranges & Peaks: Himalayas (Asia — Mt. Everest 8,849 m, Kanchenjunga), Alps (Europe — Mont Blanc), Andes (South America — Aconcagua). Isolated: Kilimanjaro (Africa); South India: Anamudi (Kerala).",
      "Young vs Old: Sharp peaks like the Himalayas are 'young' and still rising; rounded ranges like the Aravalli Range are very old and eroded.",
      "Montane Forests & Fauna: Conifers (pine, fir, spruce, deodar); mosses & lichens higher up. Fauna: snow leopard, ibex, yak, Himalayan tahr, black bear, golden eagle.",
    ],
    hiBullets: [
      "प्रमुख श्रेणियाँ व चोटियाँ: हिमालय (माउंट एवरेस्ट 8,849 मी., कंचनजंगा), आल्प्स (मोंट ब्लांक), एंडीज़ (एकांकागुआ)। स्वतंत्र: किलिमंजारो; दक्षिण भारत: अनामुडी (केरल)।",
      "युवा बनाम प्राचीन: नुकीले ऊँचे हिमालय 'युवा' पर्वत हैं; गोल शिखर वाली अरावली श्रेणी बहुत प्राचीन व अपरदित है।",
      "पर्वतीय वन व जीव: शंकुधारी वृक्ष (चीड़, देवदार, फर, स्प्रूस); जीव: हिम तेंदुआ, याक, आइबेक्स, काला भालू, सुनहरा गरुड़।",
    ],
  },
  {
    id: "n3",
    badge: "PAGE 3 · LIFE IN MOUNTAINS",
    enTitle: "Life, Economy, Challenges & Sacredness in Mountains",
    hiTitle: "पर्वतीय जीवन, अर्थव्यवस्था, चुनौतियाँ और पवित्रता",
    img: "/images/sst/class6-ch3/fig3_5_terrace_farming.png",
    enCap: "Fig. 3.5: Terrace Farming in North India",
    hiCap: "चित्र 3.5: उत्तर भारत में सीढ़ीदार खेती",
    enBullets: [
      "Occupations: Steep terrain limits farming to valleys and terrace farming (cutting steps into slopes). Herding and tourism (trekking, skiing, pilgrimages) are major incomes.",
      "Challenges: Landslides, avalanches, flash floods, cloudbursts, heavy snowfall, and pressure from uncontrolled tourism.",
      "Sacred Mountains & Achievers: Everest is Chomolungma (Tibet) and Sagarmatha (Nepal); Mt. Kailash is sacred across faiths. Bachendri Pal (1984) & Arunima Sinha (2013) conquered Everest.",
    ],
    hiBullets: [
      "व्यवसाय: कठिन भूभाग के कारण खेती घाटियों व सीढ़ीदार खेतों में होती है। पशुपालन व पर्यटन मुख्य आय के स्रोत हैं।",
      "चुनौतियाँ: भूस्खलन, हिमस्खलन, आकस्मिक बाढ़, बादल फटना, भारी हिमपात और अनियंत्रित पर्यटन का दबाव।",
      "पवित्र पर्वत व पर्वतारोही: एवरेस्ट को तिब्बत में चोमोलुंगमा और नेपाल में सागरमाथा कहते हैं। बछेंद्री पाल (1984) व अरुणिमा सिन्हा (2013) ने एवरेस्ट फतह किया।",
    ],
  },
  {
    id: "n4",
    badge: "PAGE 4 · PLATEAUS",
    enTitle: "Plateaus — 'Storehouses of Minerals' & Waterfalls",
    hiTitle: "पठार — 'खनिजों के भंडार' और जलप्रपात",
    img: "/images/sst/class6-ch3/fig3_7_nohkalikai.png",
    enCap: "Fig. 3.7: Nohkalikai Falls (340 m)",
    hiCap: "चित्र 3.7: नोहकलिकाई जलप्रपात (340 मी.)",
    enBullets: [
      "What is a Plateau? An elevated landform with a mostly flat top and at least one steep slope.",
      "Famous Plateaus: Tibetan Plateau (avg. 4,500 m — 'Roof of the World'); Deccan Plateau (ancient volcanic lava plateau with fertile black soil).",
      "Minerals & Waterfalls: Chhota Nagpur Plateau (iron, coal, manganese); East African Plateau (gold, diamonds). Waterfalls: Nohkalikai (340 m, Meghalaya), Hundru, Jog, Victoria Falls.",
    ],
    hiBullets: [
      "पठार क्या है? आसपास की भूमि से ऊँचा उठा भाग जिसकी ऊपरी सतह लगभग समतल और एक किनारा तीव्र ढलान वाला होता है।",
      "प्रमुख पठार: तिब्बत का पठार (औसत 4,500 मी., 'विश्व की छत'); दक्कन का पठार (लावा निर्मित प्राचीन पठार, काली मिट्टी)।",
      "खनिज व जलप्रपात: छोटानागपुर (लोहा, कोयला, मैंगनीज); पूर्वी अफ्रीका (सोना, हीरा)। जलप्रपात: नोहकलिकाई, हुंडरू, जोग, विक्टोरिया।",
    ],
  },
  {
    id: "n5",
    badge: "PAGE 5 · PLAINS & RIVERS",
    enTitle: "Plains, Floodplains & Ganga Plain",
    hiTitle: "मैदान, बाढ़ के मैदान और गंगा का मैदान",
    img: "/images/sst/class6-ch3/fig3_8_world_landforms.png",
    enCap: "Fig. 3.8: World Landforms Map",
    hiCap: "चित्र 3.8: विश्व के प्रमुख स्थलरूप",
    enBullets: [
      "What are Plains? Extensive flat or gently undulating land, generally not more than 300 m above sea level.",
      "Floodplains: Mountain rivers carry rock, sand, and silt (sediments) and deposit them in plains, creating ultra-fertile soil.",
      "Ganga Plain: Home to ~40 crore people (>1/4th of India). Crops: rice, wheat, maize, millets, cotton, jute. Ganga (~2,500 km) tributaries: Yamuna, Ghagara, Son.",
    ],
    hiBullets: [
      "मैदान क्या हैं? विस्तृत समतल भूमि, जो सामान्यतः समुद्र तल से 300 मीटर से अधिक ऊँची नहीं होती।",
      "बाढ़ के मैदान: नदियाँ कंकड़, रेत व गाद (अवसाद) जमा करती हैं, जिससे अत्यंत उपजाऊ मिट्टी बनती है।",
      "गंगा का मैदान: भारत की ~40 करोड़ आबादी यहाँ रहती है। फसलें: चावल, गेहूँ, मक्का, बाजरा, कपास, जूट। सहायक नदियाँ: यमुना, घाघरा, सोन।",
    ],
  },
  {
    id: "n6",
    badge: "PAGE 6 · DESERTS & 5 TINAIS",
    enTitle: "Challenges in Plains, Deserts & Tamil Sangam Five Tiṇais",
    hiTitle: "मैदानों की चुनौतियाँ, मरुस्थल और संगम साहित्य के पाँच तिणै",
    img: "/images/sst/class6-ch3/fig3_10_ganga_boats.png",
    enCap: "Fig. 3.10: River Transport on Ganga",
    hiCap: "चित्र 3.10: गंगा नदी पर नौका परिवहन",
    enBullets: [
      "Plains — Benefits & Challenges: Easy river navigation & sacred confluences. Challenges: groundwater depletion, overpopulation & pollution.",
      "Deserts: Dry regions with little precipitation — Hot (Sahara, Thar) & Cold (Gobi, Antarctica). Humans show great resilience.",
      "Five Tiṇais (Tamil Sangam): Kuriñji (mountains), Mullai (grasslands), Marudam (plains), Neydal (coast), Pālai (arid).",
    ],
    hiBullets: [
      "मैदान — लाभ व चुनौतियाँ: आसान नदी परिवहन व पवित्र संगम। चुनौतियाँ: भूजल स्तर गिरना, अधिक जनसंख्या व प्रदूषण।",
      "मरुस्थल: कम वर्षा वाले शुष्क क्षेत्र — गर्म (सहारा, थार) व ठंडे (गोबी, अंटार्कटिका), जहाँ मानव ने अद्भुत अनुकूलन क्षमता दिखाई।",
      "पाँच तिणै: कुरिंजी (पर्वत), मुल्लै (घासभूमि), मरुदम (मैदान), नेयदल (तट), पालै (शुष्क)।",
    ],
  },
];

const QUESTIONS: SstQuestionItem[] = [
  {
    id: "q1",
    num: "Q1",
    en: "In what type of landform is your town / village / city located? Which features mentioned in this chapter do you see around you?",
    hi: "आपका कस्बा / गाँव / शहर किस प्रकार के स्थलरूप में स्थित है? इस अध्याय में वर्णित कौन-सी विशेषताएँ आप अपने आसपास देखते हैं?",
    enAns: "Sample Answer (Ganga Plain): My city is located in a fertile river plain (under 300 m above sea level). Around me, I see flat agricultural fields growing wheat and rice, canal/tube-well irrigation, dense population, roads, and a nearby river.",
    hiAns: "नमूना उत्तर (गंगा मैदान): मेरा शहर समुद्र तल से 300 मीटर से कम ऊँचाई वाले उपजाऊ नदी मैदान में स्थित है। आसपास समतल खेत (गेहूँ-चावल), नहर/नलकूप सिंचाई, घनी आबादी, सड़कें और एक नदी दिखाई देती है।",
    img: "/images/sst/class6-ch3/fig3_1_landforms.png",
    enCap: "Fig. 3.1: Landforms",
    hiCap: "चित्र 3.1: स्थलरूप",
  },
  {
    id: "q2",
    num: "Q2",
    en: "Describe the three landforms you come across while travelling from Chhota Nagpur (Jharkhand) to Prayagraj (UP) and then to Almora (Uttarakhand).",
    hi: "छोटानागपुर (झारखंड) से प्रयागराज (यूपी) और फिर अल्मोड़ा (उत्तarakhand) की यात्रा में आने वाले तीन स्थलरूपों का वर्णन कीजिए।",
    enAns: "1. Chhota Nagpur: Plateau (elevated flat surface, rocky soil, rich in iron/coal/manganese & waterfalls). 2. Prayagraj: Ganga Plain (flat, fertile alluvial sediments at the Ganga-Yamuna confluence, dense farming). 3. Almora: Himalayan Mountains (steep slopes, valleys, terrace farming, montane conifer forests).",
    hiAns: "1. छोटानागपुर: पठार (ऊँची समतल भूमि, खनिज भंडार व जलप्रपात)। 2. प्रयागराज: गंगा का मैदान (समतल, अत्यंत उपजाऊ जलोढ़ मिट्टी व संगम)। 3. अल्मोड़ा: हिमालय पर्वत (खड़ी ढलानें, घाटियाँ, सीढ़ीदार खेती व शंकुधारी वन)।",
    img: "/images/sst/class6-ch3/fig3_3_mountain_heights.png",
    enCap: "Fig. 3.3: Peaks",
    hiCap: "चित्र 3.3: चोटियाँ",
  },
  {
    id: "q3",
    num: "Q3",
    en: "List any four famous pilgrimage spots in India along with the landforms in which they are found.",
    hi: "भारत के किन्हीं चार प्रसिद्ध तीर्थस्थलों के नाम और वे किस स्थलरूप में स्थित हैं, लिखिए।",
    enAns: "1. Badrinath / Kedarnath / Vaishno Devi — Mountains; 2. Prayagraj / Varanasi / Haridwar — Plains (River Plains); 3. Tirupati / Shirdi (Deccan) — Hills / Plateau; 4. Rameswaram / Dwarka / Puri — Coastal Plains.",
    hiAns: "1. बद्रीनाथ / केदारनाथ / वैष्णो देवी — पर्वत; 2. प्रयागराज / वाराणसी / हरिद्वार — नदी मैदान; 3. तिरुपति / शिरडी (दक्कन) — पहाड़ी / पठार; 4. रामेश्वरम / द्वारका / पुरी — तटीय मैदान।",
    img: "/images/sst/class6-ch3/fig3_5_terrace_farming.png",
    enCap: "Fig. 3.5: Terrace Farming",
    hiCap: "चित्र 3.5: सीढ़ीदार खेती",
  },
  {
    id: "q4",
    num: "Q4",
    en: "State True or False: (a) The Himalayas are young mountains with rounded tops. (b) Plateaus usually rise sharply at least on one side. (c) Ganga is a tributary to the Yamuna. (d) Deserts have unique flora and fauna. (e) Melting snow feeds rivers. (f) Sediments deposited by rivers make plains fertile. (g) All deserts are hot.",
    hi: "सही (True) या गलत (False) लिखिए: (a) हिमालय गोल शिखर वाले युवा पर्वत हैं। (b) पठार कम से कम एक ओर से तीव्र उठते हैं। (c) गंगा, यमुना की सहायक नदी है। (d) मरुस्थलों में विशिष्ट वनस्पति व जीव होते हैं। (e) पिघलती बर्फ नदियों को जल देती है। (f) नदियों के अवसाद मैदानों को उपजाऊ बनाते हैं। (g) सभी मरुस्थल गर्म होते हैं।",
    enAns: "(a) False (sharp peaks) | (b) True | (c) False (Yamuna is a tributary of Ganga) | (d) True | (e) True | (f) True | (g) False (Gobi & Antarctica are cold deserts).",
    hiAns: "(a) गलत (नुकीले शिखर) | (b) सही | (c) गलत (यमुना गंगा की सहायक है) | (d) सही | (e) सही | (f) सही | (g) गलत (गोबी व अंटार्कटिका ठंडे मरुस्थल हैं)।",
    img: "/images/sst/class6-ch3/fig3_8_world_landforms.png",
    enCap: "Fig. 3.8: World Map",
    hiCap: "चित्र 3.8: विश्व मानचित्र",
  },
  {
    id: "q5",
    num: "Q5",
    en: "Match words in pairs: Mount Everest, rafting, camels, plateau, Gangetic plains, waterway, Mount Kilimanjaro, Yamuna ↔ [Africa, roof of the world, rice fields, desert, river, Ganga, tributary, climbing].",
    hi: "सही जोड़ी बनाइए: माउंट एवरेस्ट, राफ्टिंग, ऊँट, पठार, गंगा मैदान, जलमार्ग, माउंट किलिमंजारो, यमुना ↔ [अफ्रीका, विश्व की छत, धान के खेत, मरुस्थल, नदी, गंगा, सहायक नदी, पर्वतारोहण]।",
    enAns: "Mount Everest → climbing | rafting → river | camels → desert | plateau → roof of the world | Gangetic plains → rice fields | waterway → Ganga | Mount Kilimanjaro → Africa | Yamuna → tributary.",
    hiAns: "माउंट एवरेस्ट → पर्वतारोहण | राफ्टिंग → नदी | ऊँट → मरुस्थल | पठार → विश्व की छत | गंगा मैदान → धान के खेत | जलमार्ग → गंगा | माउंट किलिमंजारो → अफ्रीका | यमुना → सहायक नदी।",
    img: "/images/sst/class6-ch3/fig3_9_ganga_satellite.png",
    enCap: "Fig. 3.9: Ganga Plain",
    hiCap: "चित्र 3.9: गंगा मैदान",
  },
  {
    id: "q6",
    num: "Q6",
    en: "Why are plateaus called 'storehouses of minerals', and why is black soil found on lava plateaus good for farming?",
    hi: "पठारों को 'खनिजों का भंडार' क्यों कहा जाता है, और लावा पठारों की काली मिट्टी खेती के लिए अच्छी क्यों होती है?",
    enAns: "Plateaus contain rich mineral deposits (iron, coal, manganese in Chhota Nagpur; gold, diamonds in East Africa), so mining is a major activity. Volcanic lava plateaus weather into mineral-rich black soil that retains moisture and supports crops like cotton.",
    hiAns: "पठारों में लौह, कोयला, मैंगनीज (छोटानागपुर) व सोना-हीरा (पूर्वी अफ्रीका) जैसे खनिजों के विशाल भंडार हैं। ज्वालामुखी लावा पठारों से बनी काली मिट्टी खनिज-युक्त और नमी-धारक होती है, जो कपास जैसी फसलों के लिए उत्तम है।",
    img: "/images/sst/class6-ch3/fig3_7_nohkalikai.png",
    enCap: "Fig. 3.7: Nohkalikai Falls",
    hiCap: "चित्र 3.7: नोहकलिकाई प्रपात",
  },
];

export default function Class6SstCh3Page() {
  return (
    <BilingualSstInteractiveView
      eyebrow="Class 6 SST · Chapter 3 (NCERT fees103)"
      heading="Landforms and Life (स्थलरूप और जीवन) · Bilingual Notes & Worksheet"
      studentPdfUrl="https://drive.google.com/file/d/1UtumdVApFRVjCq3iLsvAUS8a9HhCh7KK/view"
      teacherPdfUrl="https://drive.google.com/file/d/14QDgtpEzbcVCR5D3Npxw1Jqsq3pBB1Zd/view"
      notes={NOTES}
      questions={QUESTIONS}
    />
  );
}
