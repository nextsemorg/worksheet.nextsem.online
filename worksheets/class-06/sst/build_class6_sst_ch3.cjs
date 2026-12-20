/**
 * Class 6 Social Science (Exploring Society: India and Beyond)
 * Chapter 3: Landforms and Life (स्थलरूप और जीवन)
 * Bilingual Top-English / Bottom-Hindi Notes + Worksheet + Teacher Key (A4 Portrait)
 */

const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");

const OUT_DIR = __dirname;
const SCRATCH_DIR =
  "C:/Users/Manoj/.gemini/antigravity/brain/3ae888fe-e94b-4467-b784-ad5deda772d5/scratch";
const CROP_DIR = "c:/Users/Manoj/nextsemorg/worksheet.nextsem.online/public/images/sst/class6-ch3";

function figUri(fname) {
  return `file:///${path.join(CROP_DIR, fname).replace(/\\/g, "/")}`;
}

const STUDENT_PDF = path.join(SCRATCH_DIR, "class6_sst_ch3_bilingual_notes_worksheet.pdf");
const TEACHER_PDF = path.join(SCRATCH_DIR, "class6_sst_ch3_bilingual_teacher_key.pdf");
const STUDENT_HTML = path.join(OUT_DIR, "class6_sst_ch3_student.html");
const TEACHER_HTML = path.join(OUT_DIR, "class6_sst_ch3_teacher.html");

const PAGES = [
  {
    type: "notes",
    badge: "PAGE 1 · INTRODUCTION & LANDFORMS",
    img: "fig3_1_landforms.png",
    enCap: "Fig. 3.1: Mountains, Plateau & Plain",
    hiCap: "चित्र 3.1: पर्वत, पठार और मैदान",
    enTitle: "Ch 3: Landforms and Life — Three Major Landforms",
    hiTitle: "अध्याय 3: स्थलरूप और जीवन — तीन प्रमुख स्थलरूप",
    enBody: `
      <ul>
        <li><strong>What is a Landform?</strong> A physical feature on Earth's surface shaped over millions of years. Divided into <strong>three major types: Mountains, Plateaus, and Plains</strong> (plus Deserts).</li>
        <li><strong>Journey Example:</strong> Travelling from <strong>Chhota Nagpur</strong> (plateau, Jharkhand) → <strong>Prayagraj</strong> (Ganga plain, UP) → <strong>Almora</strong> (mountains, Uttarakhand) shows all three landforms.</li>
        <li><strong>Mountains vs Hills:</strong> Mountains have a broad base, steep slopes, and a narrow summit (often snow-capped); lower highlands with gentle slopes and rounded tops are called <strong>hills</strong>.</li>
      </ul>`,
    hiBody: `
      <ul>
        <li><strong>स्थलरूप (Landform) क्या है?</strong> पृथ्वी की सतह की प्राकृतिक आकृतियाँ जो लाखों वर्षों में बनती हैं। इन्हें मुख्यतः <strong>तीन प्रकारों में बाँटा जाता है: पर्वत, पठार और मैदान</strong> (तथा मरुस्थल)।</li>
        <li><strong>यात्रा उदाहरण:</strong> <strong>छोटानागपुर</strong> (पठार, झारखंड) → <strong>प्रयागराज</strong> (गंगा मैदान, यूपी) → <strong>अल्मोड़ा</strong> (पर्वत, उत्तराखंड) की यात्रा में तीनों स्थलरूप दिखते हैं।</li>
        <li><strong>पर्वत बनाम पहाड़ियाँ:</strong> पर्वतों का आधार चौड़ा, ढलान खड़ी व शिखर संकीर्ण (प्रायः बर्फ से ढका) होता है; कम ऊँची व गोल शिखर वाली उच्चभूमियाँ <strong>पहाड़ियाँ</strong> कहलाती हैं।</li>
      </ul>`,
  },
  {
    type: "notes",
    badge: "PAGE 2 · MOUNTAINS & PEAKS",
    img: "fig3_3_mountain_heights.png",
    enCap: "Fig. 3.3: Relative Heights of 6 Peaks",
    hiCap: "चित्र 3.3: विश्व की 6 चोटियों की ऊँचाई",
    enTitle: "Mountain Ranges, Young vs Old Mountains & Montane Forests",
    hiTitle: "पर्वत श्रेणियाँ, युवा व प्राचीन पर्वत और पर्वतीय वन",
    enBody: `
      <ul>
        <li><strong>Major Ranges &amp; Peaks:</strong> <strong>Himalayas</strong> (Asia — Mt. Everest 8,849 m, Kanchenjunga), <strong>Alps</strong> (Europe — Mont Blanc), <strong>Andes</strong> (South America — Aconcagua). Isolated peak: Mt. Kilimanjaro (Africa); South India's highest: <strong>Anamudi</strong> (Kerala).</li>
        <li><strong>Young vs Old:</strong> Sharp, tall peaks like the <strong>Himalayas</strong> are 'young' and still rising; rounded ranges like the <strong>Aravalli Range</strong> are very old and eroded.</li>
        <li><strong>Montane Forests &amp; Fauna:</strong> Conifer trees (pine, fir, spruce, deodar) on slopes; grasses, mosses &amp; lichens higher up. Fauna: snow leopard, ibex, yak, Himalayan tahr, black bear, golden eagle.</li>
      </ul>`,
    hiBody: `
      <ul>
        <li><strong>प्रमुख श्रेणियाँ व चोटियाँ:</strong> <strong>हिमालय</strong> (एशिया — माउंट एवरेस्ट 8,849 मी., कंचनजंगा), <strong>आल्प्स</strong> (यूरोप — मोंट ब्लांक), <strong>एंडीज़</strong> (दक्षिण अमेरिका — एकांकागुआ)। स्वतंत्र शिखर: किलिमंजारो (अफ्रीका); दक्षिण भारत: <strong>अनामुडी</strong> (केरल)।</li>
        <li><strong>युवा बनाम प्राचीन:</strong> नुकीले ऊँचे <strong>हिमालय</strong> 'युवा' पर्वत हैं जो अब भी बढ़ रहे हैं; गोल शिखर वाली <strong>अरावली श्रेणी</strong> बहुत प्राचीन व अपरदित है।</li>
        <li><strong>पर्वतीय वन व जीव:</strong> ढलानों पर शंकुधारी वृक्ष (चीड़, देवदार, फर, स्प्रूस); ऊँचाई पर घास, काई व लाइकेन। जीव: हिम तेंदुआ, याक, आइबेक्स, काला भालू, सुनहरा गरुड़।</li>
      </ul>`,
  },
  {
    type: "notes",
    badge: "PAGE 3 · LIFE IN MOUNTAINS",
    img: "fig3_5_terrace_farming.png",
    enCap: "Fig. 3.5: Terrace Farming in North India",
    hiCap: "चित्र 3.5: उत्तर भारत में सीढ़ीदार खेती",
    enTitle: "Life, Economy, Challenges & Sacredness in Mountains",
    hiTitle: "पर्वतीय जीवन, अर्थव्यवस्था, चुनौतियाँ और पवित्रता",
    enBody: `
      <ul>
        <li><strong>Occupations:</strong> Steep terrain limits farming to valleys and <strong>terrace farming</strong> (cutting steps into slopes). Herding and <strong>tourism</strong> (trekking, skiing, pilgrimages) are major incomes.</li>
        <li><strong>Challenges:</strong> Landslides, avalanches, flash floods, cloudbursts, heavy snowfall, and pressure from uncontrolled tourism.</li>
        <li><strong>Sacred Mountains &amp; Achievers:</strong> Everest is called <em>Chomolungma</em> (Tibet) and <em>Sagarmatha</em> (Nepal); Mt. Kailash is sacred to Hindus, Buddhists, Jains &amp; Bon. <strong>Bachendri Pal</strong> (1984) &amp; <strong>Arunima Sinha</strong> (2013) conquered Everest.</li>
      </ul>`,
    hiBody: `
      <ul>
        <li><strong>व्यवसाय:</strong> कठिन भूभाग के कारण खेती घाटियों व <strong>सीढ़ीदार खेतों</strong> (ढलान काटकर) में होती है। पशुपालन व <strong>पर्यटन</strong> (स्कीइंग, ट्रैकिंग, तीर्थयात्रा) मुख्य आय के स्रोत हैं।</li>
        <li><strong>चुनौतियाँ:</strong> भूस्खलन, हिमस्खलन, आकस्मिक बाढ़, बादल फटना, भारी हिमपात और अनियंत्रित पर्यटन का दबाव।</li>
        <li><strong>पवित्र पर्वत व पर्वतारोही:</strong> एवरेस्ट को तिब्बत में <em>चोमोलुंगमा</em> और नेपाल में <em>सागरमाथा</em> कहते हैं; कैलाश पर्वत पवित्र है। <strong>बछेंद्री पाल</strong> (1984) व <strong>अरुणिमा सिन्हा</strong> (2013) ने एवरेस्ट फतह किया।</li>
      </ul>`,
  },
  {
    type: "notes",
    badge: "PAGE 4 · PLATEAUS",
    img: "fig3_7_nohkalikai.png",
    enCap: "Fig. 3.7: Nohkalikai Falls (340 m)",
    hiCap: "चित्र 3.7: नोहकलिकाई जलप्रपात (340 मी.)",
    enTitle: "Plateaus — 'Storehouses of Minerals' & Waterfalls",
    hiTitle: "पठार — 'खनिजों के भंडार' और जलप्रपात",
    enBody: `
      <ul>
        <li><strong>What is a Plateau?</strong> An elevated landform with a mostly flat top and at least one steep slope.</li>
        <li><strong>Famous Plateaus:</strong> <strong>Tibetan Plateau</strong> (avg. 4,500 m, ~2,500 km long — 'Roof of the World'); <strong>Deccan Plateau</strong> (ancient volcanic lava plateau with fertile black soil).</li>
        <li><strong>Minerals &amp; Waterfalls:</strong> Called <strong>'storehouses of minerals'</strong> — Chhota Nagpur Plateau (iron, coal, manganese); East African Plateau (gold, diamonds). Spectacular waterfalls: <strong>Nohkalikai Falls</strong> (340 m, Meghalaya), <strong>Hundru Falls</strong>, <strong>Jog Falls</strong>, <strong>Victoria Falls</strong>.</li>
      </ul>`,
    hiBody: `
      <ul>
        <li><strong>पठार क्या है?</strong> आसपास की भूमि से ऊँचा उठा हुआ भाग जिसकी ऊपरी सतह लगभग समतल और कम से कम एक किनारा तीव्र ढलान वाला होता है।</li>
        <li><strong>प्रमुख पठार:</strong> <strong>तिब्बत का पठार</strong> (औसत 4,500 मी., 'विश्व की छत'); <strong>दक्कन का पठार</strong> (ज्वालामुखी लावा से निर्मित प्राचीन पठार, उपजाऊ काली मिट्टी)।</li>
        <li><strong>खनिज व जलप्रपात:</strong> पठार <strong>'खनिजों के भंडार'</strong> हैं — छोटानागपुर (लोहा, कोयला, मैंगनीज); पूर्वी अफ्रीकी पठार (सोना, हीरा)। जलप्रपात: <strong>नोहकलिकाई</strong> (मेघालय), <strong>हुंडरू</strong>, <strong>जोग</strong>, <strong>विक्टोरिया</strong>।</li>
      </ul>`,
  },
  {
    type: "notes",
    badge: "PAGE 5 · PLAINS & RIVERS",
    img: "fig3_8_world_landforms.png",
    enCap: "Fig. 3.8: World Landforms Map",
    hiCap: "चित्र 3.8: विश्व के प्रमुख स्थलरूप",
    enTitle: "Plains, Floodplains & Satellite View of Ganga Plain",
    hiTitle: "मैदान, बाढ़ के मैदान और गंगा मैदान का दृश्य",
    enBody: `
      <ul>
        <li><strong>What are Plains?</strong> Extensive flat or gently undulating land, generally not more than <strong>300 m above sea level</strong>.</li>
        <li><strong>Floodplains:</strong> Mountain rivers carry rock, sand, and silt (<strong>sediments</strong>) and deposit them in plains, creating ultra-fertile soil ideal for crops.</li>
        <li><strong>Ganga Plain:</strong> Home to ~<strong>40 crore people</strong> (&gt;1/4th of India's population). Major crops: rice, wheat, maize, barley, millets (food); cotton, jute, hemp (fibre). Ganga (~2,500 km) has tributaries Yamuna, Ghagara (Himalayas) &amp; Son (Vindhyas).</li>
      </ul>`,
    hiBody: `
      <ul>
        <li><strong>मैदान क्या हैं?</strong> विस्तृत समतल या हल्की लहरदार भूमि, जो सामान्यतः <strong>समुद्र तल से 300 मीटर से अधिक ऊँची नहीं</strong> होती।</li>
        <li><strong>बाढ़ के मैदान:</strong> पर्वतों से आने वाली नदियाँ कंकड़, रेत व गाद (<strong>अवसाद</strong>) जमा करती हैं, जिससे अत्यंत उपजाऊ मिट्टी बनती है।</li>
        <li><strong>गंगा का मैदान:</strong> यहाँ भारत की 1/4 से अधिक (~<strong>40 करोड़</strong>) आबादी रहती है। फसलें: चावल, गेहूँ, मक्का, जौ, बाजरा व कपास, जूट। गंगा (~2,500 किमी.) की सहायक नदियाँ: यमुना, घाघरा, सोन।</li>
      </ul>`,
  },
  {
    type: "notes",
    badge: "PAGE 6 · DESERTS & 5 TINAIS",
    img: "fig3_10_ganga_boats.png",
    enCap: "Fig. 3.10: River Transport on Ganga",
    hiCap: "चित्र 3.10: गंगा नदी पर नौका परिवहन",
    enTitle: "Challenges in Plains, Deserts & Tamil Sangam Five Tiṇais",
    hiTitle: "मैदानों की चुनौतियाँ, मरुस्थल और संगम साहित्य के पाँच तिणै",
    enBody: `
      <ul>
        <li><strong>Plains — Benefits &amp; Challenges:</strong> Gentle slopes allow easy <strong>river navigation</strong> &amp; sacred confluences. Challenges: groundwater depletion from irrigation, overpopulation &amp; pollution.</li>
        <li><strong>Deserts:</strong> Dry regions with very little precipitation — <strong>Hot</strong> (Sahara, Thar) &amp; <strong>Cold</strong> (Gobi, Antarctica). Humans show great <strong>resilience</strong> and rich folk traditions.</li>
        <li><strong>Five Tiṇais (Tamil Sangam):</strong> <em>Kuriñji</em> (mountains — hunting), <em>Mullai</em> (grasslands — cattle rearing), <em>Marudam</em> (plains — farming), <em>Neydal</em> (coast — fishing), <em>Pālai</em> (arid — travel/fighting).</li>
      </ul>`,
    hiBody: `
      <ul>
        <li><strong>मैदान — लाभ व चुनौतियाँ:</strong> हल्की ढलान से आसान <strong>नदी परिवहन</strong> व पवित्र संगम। चुनौतियाँ: सिंचाई से भूजल स्तर गिरना, अधिक जनसंख्या व प्रदूषण।</li>
        <li><strong>मरुस्थल:</strong> अत्यंत कम वर्षा वाले शुष्क क्षेत्र — <strong>गर्म</strong> (सहारा, थार) व <strong>ठंडे</strong> (गोबी, अंटार्कटिका), जहाँ मानव ने अद्भुत <strong>अनुकूलन क्षमता (resilience)</strong> दिखाई।</li>
        <li><strong>पाँच तिणै (तमिल संगम):</strong> <em>कुरिंजी</em> (पर्वत — शिकार), <em>मुल्लै</em> (घासभूमि — पशुपालन), <em>मरुदम</em> (मैदान — कृषि), <em>नेयदल</em> (तट — मछली पकड़ना), <em>पालै</em> (शुष्क — यात्रा/युद्ध)।</li>
      </ul>`,
  },
  // WORKSHEET PAGES (Pages 7-10)
  {
    type: "worksheet",
    badge: "WORKSHEET · PART A (NCERT Q1 & Q2)",
    img: "fig3_1_landforms.png",
    enCap: "Fig. 3.1: Landforms",
    hiCap: "चित्र 3.1: स्थलरूप",
    enTitle: "Worksheet — Local Landform & Journey Analysis",
    hiTitle: "कार्यपत्रक — स्थानीय स्थलरूप एवं यात्रा विश्लेषण",
    questions: [
      {
        num: "Q1",
        en: "In what type of landform is your town / village / city located? Which features mentioned in this chapter do you see around you?",
        hi: "आपका कस्बा / गाँव / शहर किस प्रकार के स्थलरूप में स्थित है? इस अध्याय में वर्णित कौन-सी विशेषताएँ आप अपने आसपास देखते हैं?",
        enAns: "Sample Answer (Ganga Plain): My city is located in a fertile river plain (under 300 m above sea level). Around me, I see flat agricultural fields growing wheat and rice, canal/tube-well irrigation, dense population, roads, and a nearby river.",
        hiAns: "नमूना उत्तर (गंगा मैदान): मेरा शहर समुद्र तल से 300 मीटर से कम ऊँचाई वाले उपजाऊ नदी मैदान में स्थित है। आसपास समतल खेत (गेहूँ-चावल), नहर/नलकूप सिंचाई, घनी आबादी, सड़कें और एक नदी दिखाई देती है।",
        lines: 4,
      },
      {
        num: "Q2",
        en: "Describe the three landforms you come across while travelling from Chhota Nagpur (Jharkhand) to Prayagraj (UP) and then to Almora (Uttarakhand).",
        hi: "छोटानागपुर (झारखंड) से प्रयागराज (यूपी) और फिर अल्मोड़ा (उत्तराखंड) की यात्रा में आने वाले तीन स्थलरूपों का वर्णन कीजिए।",
        enAns: "1. Chhota Nagpur: Plateau (elevated flat surface, rocky soil, rich in iron/coal/manganese & waterfalls). 2. Prayagraj: Ganga Plain (flat, fertile alluvial sediments at the Ganga-Yamuna confluence, dense farming). 3. Almora: Himalayan Mountains (steep slopes, valleys, terrace farming, montane conifer forests).",
        hiAns: "1. छोटानागपुर: पठार (ऊँची समतल भूमि, खनिज भंडार व जलप्रपात)। 2. प्रयागराज: गंगा का मैदान (समतल, अत्यंत उपजाऊ जलोढ़ मिट्टी व संगम)। 3. अल्मोड़ा: हिमालय पर्वत (खड़ी ढलानें, घाटियाँ, सीढ़ीदार खेती व शंकुधारी वन)।",
        lines: 4,
      },
    ],
  },
  {
    type: "worksheet",
    badge: "WORKSHEET · PART B (NCERT Q3 & Q4)",
    img: "fig3_5_terrace_farming.png",
    enCap: "Fig. 3.5: Terrace Farming",
    hiCap: "चित्र 3.5: सीढ़ीदार खेती",
    enTitle: "Worksheet — Pilgrimage Spots & True/False",
    hiTitle: "कार्यपत्रक — तीर्थस्थल एवं सही/गलत (True/False)",
    questions: [
      {
        num: "Q3",
        en: "List any four famous pilgrimage spots in India along with the landforms in which they are found.",
        hi: "भारत के किन्हीं चार प्रसिद्ध तीर्थस्थलों के नाम और वे किस स्थलरूप में स्थित हैं, लिखिए।",
        enAns: "1. Badrinath / Kedarnath / Vaishno Devi / Mount Kailash — Mountains;  2. Prayagraj / Varanasi / Haridwar / Ayodhya — Plains (River Plains);  3. Tirupati (Tirumala Hills) / Shirdi (Deccan) — Hills / Plateau;  4. Rameswaram / Dwarka / Puri — Coastal Plains.",
        hiAns: "1. बद्रीनाथ / केदारनाथ / वैष्णो देवी — पर्वत;  2. प्रयागराज / वाराणसी / हरिद्वार — नदी मैदान;  3. तिरुपति / शिरडी (दक्कन) — पहाड़ी / पठार;  4. रामेश्वरम / द्वारका / पुरी — तटीय मैदान।",
        lines: 3,
      },
      {
        num: "Q4",
        en: "State True or False: (a) The Himalayas are young mountains with rounded tops. (b) Plateaus usually rise sharply at least on one side. (c) Ganga is a tributary to the Yamuna. (d) Deserts have unique flora and fauna. (e) Melting snow feeds rivers. (f) Sediments deposited by rivers make plains fertile. (g) All deserts are hot.",
        hi: "सही (True) या गलत (False) लिखिए: (a) हिमालय गोल शिखर वाले युवा पर्वत हैं। (b) पठार कम से कम एक ओर से तीव्र उठते हैं। (c) गंगा, यमुना की सहायक नदी है। (d) मरुस्थलों में विशिष्ट वनस्पति व जीव होते हैं। (e) पिघलती बर्फ नदियों को जल देती है। (f) नदियों के अवसाद मैदानों को उपजाऊ बनाते हैं। (g) सभी मरुस्थल गर्म होते हैं।",
        enAns: "(a) False (sharp peaks) | (b) True | (c) False (Yamuna is a tributary of Ganga) | (d) True | (e) True | (f) True | (g) False (Gobi & Antarctica are cold deserts).",
        hiAns: "(a) गलत (नुकीले शिखर) | (b) सही | (c) गलत (यमुना गंगा की सहायक है) | (d) सही | (e) सही | (f) सही | (g) गलत (गोबी व अंटार्कटिका ठंडे मरुस्थल हैं)।",
        lines: 3,
      },
    ],
  },
  {
    type: "worksheet",
    badge: "WORKSHEET · PART C (NCERT Q5 & EXTRA)",
    img: "fig3_9_ganga_satellite.png",
    enCap: "Fig. 3.9: Ganga Plain",
    hiCap: "चित्र 3.9: गंगा का मैदान",
    enTitle: "Worksheet — Match Words in Pairs & Short Answers",
    hiTitle: "कार्यपत्रक — सही जोड़ी बनाइए एवं लघु उत्तरीय प्रश्न",
    questions: [
      {
        num: "Q5",
        en: "Match words in pairs: Mount Everest, rafting, camels, plateau, Gangetic plains, waterway, Mount Kilimanjaro, Yamuna  ↔  [Africa, roof of the world, rice fields, desert, river, Ganga, tributary, climbing].",
        hi: "सही जोड़ी बनाइए: माउंट एवरेस्ट, राफ्टिंग, ऊँट, पठार, गंगा मैदान, जलमार्ग, माउंट किलिमंजारो, यमुना  ↔  [अफ्रीका, विश्व की छत, धान के खेत, मरुस्थल, नदी, गंगा, सहायक नदी, पर्वतारोहण]।",
        enAns: "Mount Everest → climbing | rafting → river | camels → desert | plateau → roof of the world | Gangetic plains → rice fields | waterway → Ganga | Mount Kilimanjaro → Africa | Yamuna → tributary.",
        hiAns: "माउंट एवरेस्ट → पर्वतारोहण | राफ्टिंग → नदी | ऊँट → मरुस्थल | पठार → विश्व की छत | गंगा मैदान → धान के खेत | जलमार्ग → गंगा | माउंट किलिमंजारो → अफ्रीका | यमुना → सहायक नदी।",
        lines: 3,
      },
      {
        num: "Q6",
        en: "Why are plateaus called 'storehouses of minerals', and why is black soil found on lava plateaus good for farming?",
        hi: "पठारों को 'खनिजों का भंडार' क्यों कहा जाता है, और लावा पठारों की काली मिट्टी खेती के लिए अच्छी क्यों होती है?",
        enAns: "Plateaus contain rich mineral deposits (iron, coal, manganese in Chhota Nagpur; gold, diamonds in East Africa), so mining is a major activity. Volcanic lava plateaus weather into mineral-rich black soil that retains moisture and supports crops like cotton.",
        hiAns: "पठारों में लौह, कोयला, मैंगनीज (छोटानागपुर) व सोना-हीरा (पूर्वी अफ्रीका) जैसे खनिजों के विशाल भंडार हैं। ज्वालामुखी लावा पठारों से बनी काली मिट्टी खनिज-युक्त और नमी-धारक होती है, जो कपास जैसी फसलों के लिए उत्तम है।",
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
            <span class="meta">Class 6 SST · Ch 3 (fees103)</span>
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
            <span class="meta">कक्षा 6 सामाजिक विज्ञान · अध्याय 3</span>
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
              : `<div class="lines-box">${lines}</div><div class="ans-link"><a href="https://worksheet.nextsem.online/sst/class-6/ch3">Click here to get answer → worksheet.nextsem.online/sst/class-6/ch3</a></div>`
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
              : `<div class="lines-box">${lines}</div><div class="ans-link"><a href="https://worksheet.nextsem.online/sst/class-6/ch3">उत्तर देखने के लिए यहाँ क्लिक करें → worksheet.nextsem.online/sst/class-6/ch3</a></div>`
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
<title>Class 6 SST Ch-3 Bilingual Notes & Worksheet</title>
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
  .notes-body ul { margin: 0; padding-left: 4.5mm; font-size: 9.2pt; line-height: 1.44; }
  .notes-body li { margin-bottom: 1.8mm; }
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
    border-radius: 1.2mm; padding: 1.5mm 2.5mm; font-size: 8.2pt; line-height: 1.3;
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
