const fs = require("fs");
const path = require("path");
const cp = require("child_process");
const QRCode = require("c:\\Users\\Manoj\\nextsemorg\\ncert.nextsem.online\\node_modules\\qrcode");

const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const OUT_DIR = "C:\\Users\\Manoj\\.gemini\\antigravity\\brain\\3ae888fe-e94b-4467-b784-ad5deda772d5\\scratch";
const DRIVE_FOLDER_URL = "https://drive.google.com/drive/folders/1BN72HTDfSbCEyzq5UvqDGYV7c4TbTKa9";

const logoSvg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="18" height="18" style="vertical-align: middle; flex-shrink: 0;">
  <rect x="6" y="6" width="88" height="88" rx="20" fill="#0f172a" stroke="#dc2626" stroke-width="4" />
  <path d="M 26 72 V 28 L 48 72 V 28" fill="none" stroke="#dc2626" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M 76 38 C 76 27, 56 27, 56 39 C 56 50, 76 50, 76 62 C 76 73, 56 73, 56 64" fill="none" stroke="#FFFFFF" stroke-width="9" stroke-linecap="round" />
</svg>`;

const QUESTIONS = [
  {
    qNo: "Q1",
    typeEn: "Answer in 100–150 words",
    typeHi: "उत्तर दीजिए (लगभग 100 से 150 शब्दों में)",
    qEn: "What were the ideals expressed in the Objectives Resolution?",
    qHi: "उद्देश्य प्रस्ताव में किन आदर्शों पर ज़ोर दिया गया था?",
    aEn: [
      "<strong>Introduction:</strong> Jawaharlal Nehru moved the historic Objectives Resolution on <strong>13 December 1946</strong>, outlining the defining ideals of the Indian Constitution.",
      "<strong>Independent Sovereign Republic:</strong> It proclaimed India to be an <strong>Independent Sovereign Republic</strong>.",
      "<strong>Fundamental Rights &amp; Guarantees:</strong> It guaranteed to all citizens <strong>justice</strong> (social, economic, political), <strong>equality</strong> of status and opportunity, and <strong>freedom</strong> of thought, expression, belief, faith, worship, vocation, association, and action (subject to law and public morality).",
      "<strong>Safeguards for Vulnerable Groups:</strong> Adequate safeguards were promised for <strong>minorities, backward and tribal areas, and depressed and other backward classes</strong>.",
      "<strong>World Peace:</strong> It pledged India's willingness to contribute to the promotion of world peace and the welfare of mankind, fusing liberal democracy with economic justice."
    ],
    aHi: [
      "<strong>परिचय:</strong> <strong>13 दिसंबर 1946</strong> को जवाहरलाल नेहरू ने संविधान सभा में ऐतिहासिक उद्देश्य प्रस्ताव प्रस्तुत किया, जिसने भारतीय संविधान के मूल आदर्शों की रूपरेखा तय की।",
      "<strong>स्वतंत्र संप्रभु गणराज्य:</strong> इसमें भारत को एक <strong>स्वतंत्र संप्रभु गणराज्य</strong> घोषित किया गया।",
      "<strong>मौलिक अधिकार व गारंटी:</strong> सभी नागरिकों को सामाजिक, आर्थिक व राजनीतिक <strong>न्याय</strong>, प्रतिष्ठा व अवसर की <strong>समानता</strong>, तथा कानून व सार्वजनिक नैतिकता की सीमा में विचार, अभिव्यक्ति, विश्वास, धर्म, उपासना, व्यवसाय व संगठन की <strong>स्वतंत्रता</strong> का आश्वासन दिया गया।",
      "<strong>कमज़ोर वर्गों की सुरक्षा:</strong> <strong>अल्पसंख्यकों, पिछड़े व जनजातीय क्षेत्रों, तथा दलित व अन्य पिछड़े वर्गों</strong> के लिए पर्याप्त रक्षात्मक प्रावधानों का वादा किया गया।",
      "<strong>विश्व शांति:</strong> विश्व शांति और मानव कल्याण में भारत के योगदान की प्रतिबद्धता भी व्यक्त की गई।"
    ]
  },
  {
    qNo: "Q2",
    typeEn: "Answer in 100–150 words",
    typeHi: "उत्तर दीजिए (लगभग 100 से 150 शब्दों में)",
    qEn: "How was the term minority defined by different groups?",
    qHi: "विभिन्न समूह ‘अल्पसंख्यक’ शब्द को किस तरह परिभाषित कर रहे थे?",
    aEn: [
      "<strong>Beyond Numerical Strength:</strong> In the Constituent Assembly debates, the term 'minority' was not defined merely by numbers; different groups interpreted it through political, social, and economic lenses.",
      "<strong>B. Pocker Bahadur (Religious Minorities):</strong> Argued for <strong>separate electorates</strong> for Muslims, stating minorities needed distinct political representation so their voice would not be ignored.",
      "<strong>N.G. Ranga (Economic Minorities):</strong> Defined the <strong>poor, downtrodden, and peasants</strong> as the real minorities. Despite forming the numerical majority, they lacked education, resources, and civil rights to use constitutional protections effectively.",
      "<strong>Jaipal Singh (Adivasis / Tribals):</strong> Viewed tribes as a minority due to centuries of exploitation, dispossession of forests/land, and exclusion from mainstream society—demanding reserved seats in legislatures.",
      "<strong>Dr. B.R. Ambedkar &amp; Depressed Castes:</strong> Highlighted systemic caste oppression of Dalits, demanding reservations and safeguards against social discrimination."
    ],
    aHi: [
      "<strong>संख्या से परे परिभाषा:</strong> संविधान सभा की बहसों में ‘अल्पसंख्यक’ को केवल संख्या के आधार पर नहीं, बल्कि राजनीतिक, सामाजिक और आर्थिक पिछड़ेपन के आधार पर परिभाषित किया गया।",
      "<strong>बी. पोकर बहादुर (धार्मिक अल्पसंख्यक):</strong> उन्होंने मुसलमानों के लिए <strong>पृथक निर्वाचिका</strong> की माँग की ताकि उनकी राजनीतिक आवाज़ अनसुनी न हो।",
      "<strong>एन.जी. रंगा (आर्थिक अल्पसंख्यक):</strong> उन्होंने <strong>गरीबों, दबे-कुचले लोगों और किसानों</strong> को असली अल्पसंख्यक बताया—वे संख्या में अधिक होते हुए भी संसाधनों व अधिकारों के अभाव में कमज़ोर थे।",
      "<strong>जयपाल सिंह (आदिवासी समुदाय):</strong> उन्होंने आदिवासियों को सदियों के शोषण व जल-जंगल-ज़मीन से बेदखली के कारण अल्पसंख्यक माना और विधायिका में आरक्षित सीटों की माँग की।",
      "<strong>डॉ. बी.आर. अम्बेडकर (दलित वर्ग):</strong> उन्होंने जातिगत उत्पीड़न के विरुद्ध दलितों के लिए संवैधानिक संरक्षण व आरक्षण की आवश्यकता पर बल दिया।"
    ]
  },
  {
    qNo: "Q3",
    typeEn: "Answer in 100–150 words",
    typeHi: "उत्तर दीजिए (लगभग 100 से 150 शब्दों में)",
    qEn: "What were the arguments in favour of greater power to the provinces?",
    qHi: "प्रांतों के लिए ज़्यादा शक्तियों के पक्ष में क्या तर्क दिए गए?",
    aEn: [
      "<strong>K. Santhanam's Strong Defence:</strong> K. Santhanam from Madras strongly argued that reallocating powers was necessary to strengthen both the provinces and the Centre.",
      "<strong>Overburdened Centre:</strong> He warned that giving excessive responsibilities to the Centre would overburden it, making administration inefficient rather than strong.",
      "<strong>Fiscal Autonomy:</strong> Under the Draft Constitution, key taxes (except land revenue) were placed under the Centre. Santhanam argued that without adequate finances, states would be reduced to begging from the Centre and could not run welfare, education, or sanitation.",
      "<strong>Threat to Federal Stability:</strong> He cautioned that excessive centralisation could spark resentment and revolts in provinces within a few years if they remained financially crippled.",
      "<strong>Grassroots Democracy:</strong> Other members from Orissa and Madras echoed that local needs are best understood and addressed by provincial governments."
    ],
    aHi: [
      "<strong>के. संथानम का मुख्य तर्क:</strong> मद्रास के के. संथानम ने कहा कि शक्तियों का पुनर्वितरण न केवल राज्यों, बल्कि केंद्र को भी मज़बूत बनाने के लिए ज़रूरी है।",
      "<strong>केंद्र पर अत्यधिक बोझ:</strong> उन्होंने चेतावनी दी कि केंद्र को बहुत ज़्यादा ज़िम्मेदारियाँ देने से वह कमज़ोर व अक्षम हो जाएगा।",
      "<strong>वित्तीय स्वायत्तता:</strong> प्रारूप संविधान में भूमि राजस्व को छोड़कर अधिकांश कर केंद्र के पास रखे गए थे। संथानम के अनुसार बिना पर्याप्त धन के राज्य शिक्षा, स्वास्थ्य व विकास कार्य नहीं कर पाएँगे और केंद्र के आगे याचक बन जाएँगे।",
      "<strong>संघीय अस्थिरता का खतरा:</strong> उन्होंने आगाह किया कि अत्यधिक केंद्रीकरण से कुछ ही वर्षों में प्रांतों में असंतोष व विद्रोह की स्थिति पैदा हो सकती है।",
      "<strong>स्थानीय आवश्यकताएँ:</strong> कई सदस्यों ने माना कि क्षेत्रीय आवश्यकताओं को प्रांतीय सरकारें ही बेहतर ढंग से समझ सकती हैं।"
    ]
  },
  {
    qNo: "Q4",
    typeEn: "Answer in 100–150 words",
    typeHi: "उत्तर दीजिए (लगभग 100 से 150 शब्दों में)",
    qEn: "Why did Mahatma Gandhi think Hindustani should be the national language?",
    qHi: "महात्मा गाँधी को ऐसा क्यों लगता था कि हिंदुस्तानी राष्ट्रीय भाषा होनी चाहिए?",
    aEn: [
      "<strong>Composite Culture:</strong> Mahatma Gandhi believed Hindustani—a natural blend of <strong>Hindi and Urdu</strong>—reflected India's shared composite culture and could unite Hindus, Muslims, and people across North and South India.",
      "<strong>Language of the Common People:</strong> Unlike heavily Sanskritised Hindi or Persianised Urdu, Hindustani was easily spoken and understood by a large majority of ordinary Indians.",
      "<strong>Rich &amp; Flexible Vocabulary:</strong> Gandhi emphasised that Hindustani was a living, multicultural language that freely absorbed words from regional languages and diverse sources.",
      "<strong>Symbol of Communal Harmony:</strong> During the freedom struggle and Partition tensions, he saw Hindustani as a bridge against communal polarisation, keeping the nation united."
    ],
    aHi: [
      "<strong>साझा संस्कृति का प्रतीक:</strong> महात्मा गाँधी का मानना था कि <strong>हिन्दी और उर्दू के मेल से बनी हिंदुस्तानी</strong> भारत की साझा संस्कृति को दर्शाती है और यह हिंदुओं, मुसलमानों तथा उत्तर-दक्षिण के लोगों को जोड़ सकती है।",
      "<strong>आम जन की भाषा:</strong> अत्यधिक संस्कृतनिष्ठ हिन्दी या फ़ारसीनिष्ठ उर्दू के विपरीत, हिंदुस्तानी को देश की बड़ी आबादी आसानी से बोलती और समझती थी।",
      "<strong>लचीली व समृद्ध भाषा:</strong> गाँधीजी के अनुसार हिंदुस्तानी एक जीवंत और बहु-सांस्कृतिक भाषा थी, जिसमें विभिन्न क्षेत्रीय भाषाओं के शब्दों को समाहित करने की क्षमता थी।",
      "<strong>सांप्रदायिक सौहार्द का माध्यम:</strong> स्वतंत्रता संग्राम और विभाजन के तनावपूर्ण दौर में वे इसे सांप्रदायिक विभाजन को रोकने और राष्ट्रीय एकता बनाए रखने का सेतु मानते थे।"
    ]
  },
  {
    qNo: "Q5",
    typeEn: "Write a short essay (250–300 words)",
    typeHi: "लघु निबंध लिखिए (लगभग 250 से 300 शब्दों में)",
    qEn: "What historical forces shaped the vision of the Constitution?",
    qHi: "वे कौन सी ऐतिहासिक ताकतें थीं जिन्होंने संविधान का स्वरूप तय किया?",
    aEn: [
      "<strong>1. The Indian National Movement:</strong> Decades of anti-colonial struggle forged core values of <strong>democracy, secularism, equality, civil liberties, and social justice</strong>. Resolutions like the Karachi Session (1931) and Nehru Report (1928) laid the groundwork for Fundamental Rights.",
      "<strong>2. Partition &amp; Communal Violence (1947):</strong> The trauma of Partition, refugee crisis, and riots convinced framers of the need for a <strong>strong Centre</strong>, rejection of separate electorates, and strict secularism to prevent further fragmentation.",
      "<strong>3. Princely States Integration:</strong> With over 500 princely states, preserving territorial integrity and political unity required strong federal authority.",
      "<strong>4. Social Reform Movements:</strong> Struggles led by Gandhi, Ambedkar, Phule, and others against untouchability, caste hierarchy, and gender inequality led to abolition of untouchability (Art. 17) and affirmative action (reservations).",
      "<strong>5. Global &amp; Constitutional Precedents:</strong> Experience of the Government of India Act 1935, alongside democratic ideals from the American, French, and Irish Constitutions, shaped parliamentary democracy and Directive Principles."
    ],
    aHi: [
      "<strong>1. भारतीय राष्ट्रीय आंदोलन:</strong> दशकों के उपनिवेश-विरोधी संघर्ष ने <strong>लोकतंत्र, धर्मनिरपेक्षता, समानता, नागरिक स्वतंत्रता और सामाजिक न्याय</strong> जैसे मूल्यों को जन्म दिया। नेहरू रिपोर्ट (1928) और कराची अधिवेशन (1931) ने मौलिक अधिकारों की नींव रखी।",
      "<strong>2. विभाजन और सांप्रदायिक हिंसा (1947):</strong> विभाजन की त्रासदी, शरणार्थी संकट और दंगों ने संविधान निर्माताओं को <strong>मज़बूत केंद्र</strong>, पृथक निर्वाचिका की समाप्ति और धर्मनिरपेक्ष राज्य की आवश्यकता का एहसास कराया।",
      "<strong>3. देशी रियासतों का एकीकरण:</strong> 500 से अधिक रियासतों को भारत संघ में जोड़ने और क्षेत्रीय अखंडता बनाए रखने के लिए सशक्त केंद्रीय व्यवस्था ज़रूरी थी।",
      "<strong>4. सामाजिक सुधार आंदोलन:</strong> गाँधी, अम्बेडकर और अन्य सुधारकों के जाति-विरोधी व समानता आंदोलनों के कारण अस्पृश्यता उन्मूलन (अनुच्छेद 17) और आरक्षण जैसे प्रावधान शामिल किए गए।",
      "<strong>5. संवैधानिक व वैश्विक अनुभव:</strong> भारत सरकार अधिनियम 1935 के प्रशासनिक ढाँचे तथा अमेरिकी, फ्रांसीसी व आयरिश संविधानों के आदर्शों ने संसदीय लोकतंत्र और नीति निर्देशक तत्वों को आकार दिया।"
    ]
  },
  {
    qNo: "Q6",
    typeEn: "Write a short essay (250–300 words)",
    typeHi: "लघु निबंध लिखिए (लगभग 250 से 300 शब्दों में)",
    qEn: "Discuss the different arguments made in favour of protection of the oppressed groups.",
    qHi: "दमित समूहों की सुरक्षा के पक्ष में किए गए विभिन्न दावों पर चर्चा कीजिए।",
    aEn: [
      "<strong>1. Depressed Castes (Dr. B.R. Ambedkar &amp; J. Nagappa):</strong> Initially demanded separate electorates, later agreed to reservations. <strong>J. Nagappa</strong> stressed that Depressed Castes were not a numerical minority (20–25% of population) but suffered systematic social exclusion, lack of education, and denial of political power.",
      "<strong>2. K.J. Khanderkar's View:</strong> Highlighted how centuries of suppression had crippled Dalits' minds and bodies, making constitutional safeguards essential for self-respect and equality.",
      "<strong>3. Tribals / Adivasis (Jaipal Singh):</strong> Argued that tribes needed protection—not charity—against exploitation by outsiders, loss of land/forests, and cultural marginalisation. Demanded reserved seats in legislatures so Adivasis could represent themselves.",
      "<strong>4. Economic &amp; Peasant Minorities (N.G. Ranga):</strong> Contended that real protection was needed for the poor masses and peasants who lacked economic power to enjoy formal legal rights.",
      "<strong>5. Constitutional Outcome:</strong> Abolition of untouchability, opening of Hindu temples to all castes, and reservations in legislatures and government jobs for SCs and STs."
    ],
    aHi: [
      "<strong>1. दलित वर्ग (डॉ. अम्बेडकर व जे. नागप्पा):</strong> प्रारंभ में पृथक निर्वाचिका की माँग के बाद आरक्षण पर सहमति बनी। <strong>जे. नागप्पा</strong> ने कहा कि दलित संख्या में कम (अल्पसंख्यक) नहीं बल्कि 20–25% थे, किंतु सदियों के सामाजिक बहिष्कार व शिक्षा के अभाव ने उन्हें वंचित रखा।",
      "<strong>2. के.जे. खांडेकर का तर्क:</strong> उन्होंने बताया कि हज़ारों वर्षों के दमन ने दलितों की क्षमता को कुंद कर दिया है, अतः संवैधानिक संरक्षण अनिवार्य है।",
      "<strong>3. आदिवासी समुदाय (जयपाल सिंह):</strong> उन्होंने कहा कि आदिवासियों को दया नहीं बल्कि बाहरी शोषण, भूमि-वन छिनने और सांस्कृतिक उपेक्षा से सुरक्षा चाहिए—इसके लिए विधायिका में आरक्षण ज़रूरी है।",
      "<strong>4. गरीब व किसान वर्ग (एन.जी. रंगा):</strong> उन्होंने आर्थिक रूप से कमज़ोर आम जनता के लिए वास्तविक सुरक्षा व अवसर की माँग की।",
      "<strong>5. संवैधानिक परिणाम:</strong> अस्पृश्यता का अंत, सभी के लिए मंदिर प्रवेश और अनुसूचित जातियों/जनजातियों (SC/ST) के लिए विधायिका व नौकरियों में आरक्षण लागू हुआ।"
    ]
  },
  {
    qNo: "Q7",
    typeEn: "Write a short essay (250–300 words)",
    typeHi: "लघु निबंध लिखिए (लगभग 250 से 300 शब्दों में)",
    qEn: "What connection did some of the members of the Constituent Assembly make between the political situation of the time and the need for a strong Centre?",
    qHi: "संविधान सभा के कुछ सदस्यों ने उस समय की राजनीतिक परिस्थिति और एक मज़बूत केंद्र सरकार की ज़रूरत के बीच क्या संबंध देखा?",
    aEn: [
      "<strong>1. Trauma of Partition &amp; Riots:</strong> Following 1947 Partition, widespread communal violence, mass migration, and refugee rehabilitation created unprecedented instability. Leaders feared a weak Centre could lead to further disintegration.",
      "<strong>2. Nehru &amp; Ambedkar's Arguments:</strong> <strong>Jawaharlal Nehru</strong> wrote that a weak central authority would be incapable of ensuring peace, coordinating vital national concerns, or speaking effectively for India internationally. <strong>Dr. B.R. Ambedkar</strong> desired a Centre even stronger than under the 1935 Act.",
      "<strong>3. Gopalaswami Ayyangar &amp; Balakrishna Sharma:</strong> <strong>Ayyangar</strong> urged making the Centre as strong as possible to handle crises. <strong>Balakrishna Sharma</strong> reasoned that only a strong Centre could plan national economic development, mobilise resources, and defend the country against foreign aggression.",
      "<strong>4. Constitutional Provisions:</strong> Three lists (Union, State, Concurrent) with key subjects in Union/Concurrent Lists, residuary powers with Centre, and emergency provisions (Art. 356) were adopted."
    ],
    aHi: [
      "<strong>1. विभाजन और दंगों की परिस्थिति:</strong> 1947 के विभाजन, सांप्रदायिक हिंसा और लाखों शरणार्थियों के पुनर्वास ने गंभीर अस्थिरता पैदा कर दी थी। नेताओं को डर था कि कमज़ोर केंद्र देश के और टुकड़े होने से नहीं रोक पाएगा।",
      "<strong>2. नेहरू और अम्बेडकर के विचार:</strong> <strong>जवाहरलाल नेहरू</strong> ने कहा कि कमज़ोर केंद्र न तो शांति स्थापित कर पाएगा और न ही अंतरराष्ट्रीय स्तर पर भारत का प्रभावी प्रतिनिधित्व कर पाएगा। <strong>डॉ. अम्बेडकर</strong> 1935 के अधिनियम से भी अधिक मज़बूत केंद्र चाहते थे।",
      "<strong>3. गोपालस्वामी अय्यंगार व बालकृष्ण शर्मा:</strong> <strong>अय्यंगार</strong> ने संकट से निपटने के लिए केंद्र को अधिकतम शक्तिशाली बनाने पर बल दिया। <strong>बालकृष्ण शर्मा</strong> ने कहा कि केवल मज़बूत केंद्र ही राष्ट्रीय आर्थिक योजना बना सकता है, संसाधन जुटा सकता है और बाहरी आक्रमण से रक्षा कर सकता है।",
      "<strong>4. संवैधानिक व्यवस्था:</strong> तीन सूचियाँ (संघ, राज्य, समवर्ती), अवशिष्ट शक्तियाँ केंद्र को और आपातकालीन प्रावधान (अनुच्छेद 356) अपनाए गए।"
    ]
  },
  {
    qNo: "Q8",
    typeEn: "Write a short essay (250–300 words)",
    typeHi: "लघु निबंध लिखिए (लगभग 250 से 300 शब्दों में)",
    qEn: "How did the Constituent Assembly seek to resolve the language controversy?",
    qHi: "संविधान सभा ने भाषा के विवाद को हल करने के लिए क्या रास्ता निकाला?",
    aEn: [
      "<strong>1. Intensity of the Conflict:</strong> Proponents like <strong>R.V. Dhulekar</strong> aggressively demanded Hindi in Devanagari script as the sole national language, which alarmed non-Hindi speaking members from South and East India (e.g., <strong>T.A. Ramalingam Chettiar, Shrimati G. Durgabai</strong>), who feared Hindi domination.",
      "<strong>2. Language Committee's Compromise Formula:</strong> To prevent a deadlock and preserve national unity, the Language Committee proposed a balanced solution:",
      "• <strong>Official Language (Not 'National' Language):</strong> <strong>Hindi in the Devanagari script</strong> would be the <em>official language</em> of the Union, avoiding the divisive label of 'national language'.",
      "• <strong>15-Year Transition Period:</strong> <strong>English</strong> would continue to be used for all official purposes for the first <strong>15 years</strong>.",
      "• <strong>Provincial Choice:</strong> Each province was allowed to choose one of its regional languages for official work within the state.",
      "<strong>3. Mutual Accommodation:</strong> Calling Hindi an 'official' rather than 'national' language pacified fears of cultural imposition while allowing a gradual transition."
    ],
    aHi: [
      "<strong>1. विवाद की गंभीरता:</strong> <strong>आर.वी. धुलेकर</strong> जैसे सदस्यों ने देवनागरी लिपि में हिन्दी को एकमात्र राष्ट्रभाषा बनाने की ज़ोरदार माँग की, जिससे दक्षिण व पूर्व भारत के गैर-हिन्दी भाषी सदस्यों (जैसे <strong>टी.ए. रामलिंगम चेट्टियार, जी. दुर्गाबाई</strong>) में हिन्दी थोपे जाने की आशंका पैदा हुई।",
      "<strong>2. भाषा समिति का समझौता सूत्र:</strong> गतिरोध टालने और राष्ट्रीय एकता बनाए रखने के लिए भाषा समिति ने संतुलित समाधान निकाला:",
      "• <strong>राजभाषा (राष्ट्रभाषा नहीं):</strong> <strong>देवनागरी लिपि में हिन्दी</strong> को संघ की <em>राजभाषा (Official Language)</em> घोषित किया गया, न कि 'राष्ट्रभाषा'।",
      "• <strong>15 वर्षों की संक्रमण अवधि:</strong> पहले <strong>15 वर्षों</strong> तक सभी सरकारी कार्यों में <strong>अंग्रेज़ी</strong> का प्रयोग जारी रखने का निर्णय लिया गया।",
      "• <strong>प्रांतीय भाषाओं की स्वतंत्रता:</strong> प्रत्येक प्रांत को अपने राज्य के सरकारी कामकाज के लिए क्षेत्रीय भाषा चुनने का अधिकार दिया गया।",
      "<strong>3. आपसी सहमति:</strong> इस लचीले और चरणबद्ध समाधान से गैर-हिन्दी भाषी राज्यों की चिंताएँ दूर हुईं।"
    ]
  },
  {
    qNo: "Q9",
    typeEn: "Map Work — Teacher Reference",
    typeHi: "मानचित्र कार्य — शिक्षक संदर्भ",
    qEn: "On a present-day political map of India, indicate the different languages spoken in each state and mark out the official language. Compare with early 1950s map.",
    qHi: "वर्तमान भारत के राजनीतिक मानचित्र पर प्रत्येक राज्य की भाषाएँ व राजभाषा दिखाएँ और 1950 के दशक के मानचित्र से तुलना करें।",
    aEn: [
      "<strong>Key Official Languages (Present-Day States):</strong> Jammu &amp; Kashmir (Urdu/Kashmiri/Dogri), Punjab (Punjabi), Haryana/HP/UK/UP/MP/Bihar/Rajasthan/Jharkhand/CG (Hindi), Gujarat (Gujarati), Maharashtra (Marathi), Goa (Konkani), Karnataka (Kannada), Kerala (Malayalam), Tamil Nadu (Tamil), AP &amp; Telangana (Telugu), Odisha (Odia), West Bengal (Bengali), Assam (Assamese), Sikkim/NE states (Nepali/Manipuri/Mizo/English).",
      "<strong>Comparison with Early 1950s Map:</strong> In 1950, India had large multilingual Part A, B, C provinces (e.g., Bombay Presidency, Madras Presidency, Hyderabad, Mysore, PEPSU) based on British/princely boundaries, not language.",
      "<strong>States Reorganisation Act (1956) &amp; Later Changes:</strong> Following linguistic movements (starting with Andhra Pradesh in 1953), states were reorganised on linguistic lines: Bombay split into Maharashtra &amp; Gujarat (1960); Punjab into Punjab &amp; Haryana (1966).",
      "<strong>Conclusion:</strong> Linguistic reorganisation strengthened federalism, administrative efficiency, and cultural identity rather than weakening national unity."
    ],
    aHi: [
      "<strong>प्रमुख राज्यों की राजभाषाएँ:</strong> पंजाब (पंजाबी), UP/बिहार/MP/राजस्थान/हरियाणा/HP/UK/झारखंड/छत्तीसगढ़ (हिन्दी), गुजरात (गुजराती), महाराष्ट्र (मराठी), गोवा (कोंकणी), कर्नाटक (कन्नड़), केरल (मलयालम), तमिलनाडु (तमिल), आंध्र/तेलंगाना (तेलुगु), ओडिशा (ओड़िया), प. बंगाल (बंगाली), असम (असमिया)।",
      "<strong>1950 के दशक के मानचित्र से तुलना:</strong> 1950 के शुरुआती मानचित्र में राज्य (बॉम्बे, मद्रास, हैदराबाद आदि) औपनिवेशिक प्रशासन व रियासतों के आधार पर बने थे, जहाँ एक ही राज्य में कई भाषाएँ बोली जाती थीं।",
      "<strong>राज्य पुनर्गठन (1956 व बाद में):</strong> भाषाई आंदोलनों (1953 में आंध्र प्रदेश) के बाद 1956 के राज्य पुनर्गठन अधिनियम से भाषा के आधार पर राज्य बने—जैसे बॉम्बे से महाराष्ट्र व गुजरात (1960), पंजाब से पंजाब व हरियाणा (1966)।",
      "<strong>निष्कर्ष:</strong> भाषाई आधार पर राज्यों के गठन ने राष्ट्रीय एकता को कमज़ोर करने के बजाय लोकतंत्र, प्रशासन और सांस्कृतिक पहचान को मज़बूत किया।"
    ]
  },
  {
    qNo: "Q10",
    typeEn: "Project Work — Evaluation Rubric & Model Answer",
    typeHi: "परियोजना कार्य — शिक्षक मार्गदर्शन व मॉडल उत्तर",
    qEn: "Choose any one important constitutional change that has happened in recent years... Look at the Constituent Assembly Debates... Write about your findings.",
    qHi: "हाल के वर्षों के किसी एक महत्वपूर्ण संवैधानिक परिवर्तन को चुनिए... संविधान सभा की चर्चाओं को देखकर अपनी खोज पर रिपोर्ट लिखिए।",
    aEn: [
      "<strong>Model Topic 1 — 101st Amendment (GST, 2016) / Fiscal Federalism:</strong> Replaced multiple indirect taxes with a unified Goods &amp; Services Tax via the GST Council.",
      "• <em>CAD Link:</em> In the Constituent Assembly Debates, <strong>K. Santhanam</strong> warned against stripping provinces of tax powers, whereas Centralists sought uniform national taxation. GST balances both via cooperative federalism (Centre + States).",
      "<strong>Model Topic 2 — 103rd Amendment (EWS Reservation, 2019) / 106th Amendment (Women's Reservation, 2023):</strong>",
      "• <em>CAD Link:</em> CAD debated reservations extensively—<strong>Ambedkar, Nagappa, &amp; Jaipal Singh</strong> argued for social backwardness criteria, while <strong>N.G. Ranga</strong> emphasised economic backwardness. Women members (Hansa Mehta, Renuka Ray) opposed separate quotas then, preferring equal opportunities.",
      "<strong>Assessment Tip:</strong> Award marks for: (1) Clear identification of amendment &amp; rationale, (2) Accurate link to CAD speakers, (3) Balanced analysis."
    ],
    aHi: [
      "<strong>मॉडल विषय 1 — 101वाँ संशोधन (GST, 2016) और राजकोषीय संघवाद:</strong> अनेक अप्रत्यक्ष करों को मिलाकर एकीकृत GST व GST परिषद बनाई गई।",
      "• <em>संविधान सभा संदर्भ:</em> <strong>के. संथानम</strong> ने राज्यों की कर शक्तियाँ कम होने पर चिंता जताई थी; GST परिषद केंद्र व राज्यों के सहकारी संघवाद का उदाहरण है।",
      "<strong>मॉडल विषय 2 — 103वाँ संशोधन (EWS आरक्षण, 2019) / 106वाँ संशोधन (नारी शक्ति वंदन, 2023):</strong>",
      "• <em>संविधान सभा संदर्भ:</em> सभा में <strong>अम्बेडकर व जयपाल सिंह</strong> ने सामाजिक पिछड़ेपन पर और <strong>एन.जी. रंगा</strong> ने आर्थिक पिछड़ेपन पर बल दिया। हंसा मेहता व रेणुका रे ने तब महिला आरक्षण के बजाय समान अवसर का समर्थन किया था।",
      "<strong>मूल्यांकन संकेत:</strong> संशोधन का विवरण, संविधान सभा के वक्ताओं से जुड़ाव और संतुलित निष्कर्ष के आधार पर अंक दें।"
    ]
  },
  {
    qNo: "Q11",
    typeEn: "Project Work — Evaluation Rubric & Model Answer",
    typeHi: "परियोजना कार्य — शिक्षक मार्गदर्शन व मॉडल उत्तर",
    qEn: "Compare the Constitution of America, France or South Africa with the Indian Constitution, focusing on any two themes: secularism, minority rights, Centre-state relations.",
    qHi: "भारतीय संविधान की तुलना अमेरिका, फ्रांस अथवा दक्षिण अफ्रीका के संविधान से कीजिए (धर्मनिरपेक्षता, अल्पसंख्यक अधिकार या केंद्र-राज्य संबंध)।",
    aEn: [
      "<strong>Theme 1 — Secularism (India vs. France / USA):</strong>",
      "• <strong>France (Laïcité) / USA:</strong> Strict separation ('wall of separation') between State and religion; religious symbols are barred in French public schools.",
      "• <strong>India (Principled Distance):</strong> Equal respect and protection to all religions (<em>Sarva Dharma Sambhava</em>), while allowing state intervention for social reform (e.g., abolishing untouchability, temple entry) — shaped by India's multi-religious society and reform movements.",
      "<strong>Theme 2 — Centre-State Relations (India vs. USA):</strong>",
      "• <strong>USA (True Federation):</strong> States existed before the Union, have their own Constitutions, dual citizenship, and residuary powers.",
      "• <strong>India (Quasi-Federal / Strong Centre):</strong> Single Constitution, single citizenship, and residuary powers with the Centre — shaped by the 1947 Partition and princely state integration.",
      "<strong>Theme 3 — Minority Rights (India vs. South Africa):</strong> Both protect cultural/linguistic diversity post-colonial/apartheid divisions, with India providing Art. 29–30."
    ],
    aHi: [
      "<strong>विषय 1 — धर्मनिरपेक्षता (भारत बनाम फ्रांस / अमेरिका):</strong>",
      "• <strong>फ्रांस (Laïcité) व अमेरिका:</strong> राज्य और धर्म के बीच कठोर अलगाव है; फ्रांस के सरकारी विद्यालयों में धार्मिक प्रतीकों पर प्रतिबंध है।",
      "• <strong>भारत (सैद्धांतिक दूरी):</strong> सभी धर्मों को समान सम्मान व संरक्षण (<em>सर्व धर्म समभाव</em>), साथ ही सामाजिक सुधार (अस्पृश्यता उन्मूलन) हेतु राज्य हस्तक्षेप की अनुमति—यह भारत की बहु-धार्मिक विरासत का परिणाम है।",
      "<strong>विषय 2 — केंद्र-राज्य संबंध (भारत बनाम अमेरिका):</strong>",
      "• <strong>अमेरिका:</strong> राज्यों के पास अपना संविधान, दोहरी नागरिकता और अवशिष्ट शक्तियाँ हैं।",
      "• <strong>भारत (मज़बूत केंद्र सहित संघ):</strong> एकल संविधान, एकल नागरिकता और अवशिष्ट शक्तियाँ केंद्र के पास—यह 1947 के विभाजन व रियासतों के एकीकरण की ऐतिहासिक परिस्थितियों से तय हुआ।"
    ]
  }
];

const CSS = `
  @page { size: A4 portrait; margin: 0; }
  * { box-sizing: border-box; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
  body { margin: 0; padding: 0; background: #fff; font-family: 'Plus Jakarta Sans', 'Noto Sans Devanagari', 'Nirmala UI', Arial, sans-serif; color: #0f172a; }
  .sheet-page {
    width: 210mm; height: 297mm; margin: 0 auto; padding: 5.5mm 9mm 5mm 16mm;
    background: #fff; page-break-after: always; page-break-inside: avoid; overflow: hidden;
    display: flex; flex-direction: column; justify-content: space-between;
    position: relative;
  }
  .punch { position: absolute; left: 5mm; top: 8mm; bottom: 8mm; width: 6mm; border-right: 1.5px dashed #94a3b8; }

  .hdr { display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid #0f172a; padding-bottom: 4px; margin-bottom: 6px; }
  .badge { border: 1.5px solid #991b1b; padding: 2px 8px; border-radius: 4px; font-size: 7.5pt; font-weight: 900; background: #fef2f2; color: #991b1b; }
  .cov-hero { border: 2px solid #0f172a; border-left: 5px solid #dc2626; border-radius: 8px; padding: 13px 15px; margin: 10px 0; background: #fef2f2; display: flex; justify-content: space-between; align-items: center; gap: 12px; }
  .cov-idx { border: 1.5px solid #0f172a; border-radius: 6px; padding: 10px 12px; }
  .cov-idx h3 { margin: 0 0 6px 0; font-size: 10pt; font-weight: 900; text-transform: uppercase; }
  .cov-list { display: grid; gap: 4px; font-size: 8.2pt; font-weight: 700; }
  .cov-own { border: 1.5px solid #0f172a; border-radius: 6px; padding: 10px 14px; display: grid; grid-template-columns: 1fr 1fr; gap: 8px 18px; font-size: 9pt; font-weight: 800; margin-top: 8px; background: #f8fafc; }

  .half-block {
    height: 135mm;
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 2px 0;
    overflow: hidden;
  }
  .half-divider {
    border-top: 2px dashed #475569;
    position: relative;
    margin: 1px 0;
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
    background: #0f172a; color: #fff; padding: 3px 9px; border-radius: 4px;
    font-size: 8.1pt; font-weight: 800; display: flex; justify-content: space-between; align-items: center;
  }
  .sec-bar.hi { background: #1e3a8a; }
  .lang-pill { background: #fca5a5; color: #7f1d1d; padding: 1px 6px; border-radius: 3px; font-size: 6.8pt; font-weight: 900; }
  .lang-pill.hi { background: #fde047; color: #0f172a; }

  .q-card {
    border: 1.5px solid #0f172a;
    border-radius: 5px;
    padding: 4.5px 9px;
    background: #f8fafc;
    font-size: 8.6pt;
    font-weight: 800;
    line-height: 1.3;
  }
  .q-card.hi {
    border-color: #1e3a8a;
    background: #eff6ff;
  }
  .ans-box {
    flex: 1;
    border: 1.5px solid #059669;
    border-left: 4px solid #059669;
    border-radius: 5px;
    padding: 5.5px 9px;
    background: #f0fdf4;
    font-size: 8.15pt;
    line-height: 1.34;
    color: #0f172a;
    display: flex;
    flex-direction: column;
    gap: 3px;
    overflow: hidden;
  }
  .ans-box.hi {
    border-color: #2563eb;
    border-left: 4px solid #1e3a8a;
    background: #f8fafc;
    font-size: 8.1pt;
    line-height: 1.36;
  }
  .ans-hdr {
    font-size: 7.2pt;
    font-weight: 900;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    color: #065f46;
    border-bottom: 1px solid #a7f3d0;
    padding-bottom: 2px;
    margin-bottom: 1px;
  }
  .ans-box.hi .ans-hdr {
    color: #1e3a8a;
    border-bottom-color: #bfdbfe;
  }
  .ans-pt { margin: 0; }
  .ftr { display: flex; justify-content: space-between; align-items: center; border-top: 1.5px solid #0f172a; padding-top: 2px; font-size: 7pt; font-weight: 800; color: #334155; }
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
            <div style="font-size:13pt;font-weight:900;">NCERT WS by NextSem — TEACHER KEY</div>
            <div style="font-size:8.5pt;font-weight:800;color:#475569;">Class 12 History (Part III • Chapter 4) • Bilingual Answer Key (Private)</div>
          </div>
        </div>
        <span class="badge">CONFIDENTIAL • TEACHER KEY</span>
      </div>

      <div class="cov-hero">
        <div>
          <div style="font-size:9pt;font-weight:900;color:#991b1b;letter-spacing:0.05em;">CLASS 12 HISTORY PART III • CH 4 (lehs304 / lhhs304) • COMPLETE TEACHER KEY</div>
          <h1 style="margin:4px 0 6px 0;font-size:18.5pt;font-weight:900;line-height:1.15;">Framing the Constitution / संविधान का निर्माण</h1>
          <div style="font-size:8.8pt;font-weight:700;color:#334155;">Matched 1:1 with Student Workbook (<em>class12_history_part3_ch4_bilingual_questions_a4.pdf</em>) — Top Half: English Answer • Bottom Half: हिन्दी उत्तर (${QUESTIONS.length} Solved Questions)</div>
        </div>
        <div style="width:74px;height:74px;border:1.5px solid #0f172a;padding:3px;background:#fff;border-radius:6px;flex-shrink:0;">${qrSvg}</div>
      </div>

      <div class="cov-idx">
        <h3>Master Index — ${QUESTIONS.length} Bilingual Solved Sheets (Page 2 to Page ${totalPages})</h3>
        <div class="cov-list">${rows}</div>
      </div>
    </div>

    <div>
      <div class="cov-own">
        <div>Access Scope: <strong>nextsem.academy@gmail.com ONLY</strong></div>
        <div>Storage: <strong>_Private_Teacher_Keys</strong></div>
        <div>Subject: Class 12 History (Part III, Ch 4)</div>
        <div>Author: Er. Manoj Kumar • NextSem Academy</div>
      </div>
      <div class="ftr" style="margin-top:8px;">
        <span>NCERT WS by NextSem • Teacher Key • Spiral Margin: 16mm • Full A4 (English + हिन्दी)</span>
        <span>Page 1 of ${totalPages}</span>
      </div>
    </div>
  </div>`;
}

function renderPages() {
  const totalPages = QUESTIONS.length + 1;
  return QUESTIONS.map((q, idx) => {
    const pageNo = idx + 2;
    const enPts = q.aEn.map(p => `<div class="ans-pt">${p}</div>`).join("");
    const hiPts = q.aHi.map(p => `<div class="ans-pt">${p}</div>`).join("");
    return `
    <div class="sheet-page">
      <div class="punch"></div>

      <!-- TOP HALF: ENGLISH -->
      <div class="half-block">
        <div class="sec-bar">
          <span>${logoSvg} &nbsp; Class 12 History (Part III • Ch 4) • ${q.qNo} (${q.typeEn})</span>
          <span class="lang-pill">ENGLISH • KEY</span>
        </div>
        <div class="q-card">${q.qNo}. ${q.qEn}</div>
        <div class="ans-box">
          <div class="ans-hdr">Teacher Key — Model Answer (NCERT Aligned)</div>
          ${enPts}
        </div>
      </div>

      <div class="half-divider"><span>ENGLISH (TOP) &nbsp;▲&nbsp;|&nbsp;▼&nbsp; हिन्दी (BOTTOM)</span></div>

      <!-- BOTTOM HALF: HINDI -->
      <div class="half-block">
        <div class="sec-bar hi">
          <span>कक्षा 12 इतिहास (भाग 3 • अध्याय 4) • ${q.qNo} (${q.typeHi})</span>
          <span class="lang-pill hi">हिन्दी • उत्तर कुंजी</span>
        </div>
        <div class="q-card hi">${q.qNo}. ${q.qHi}</div>
        <div class="ans-box hi">
          <div class="ans-hdr">शिक्षक उत्तर कुंजी — आदर्श उत्तर (NCERT आधारित)</div>
          ${hiPts}
        </div>
      </div>

      <div class="ftr">
        <span>NextSem Academy • CONFIDENTIAL Teacher Key • Class 12 History Part III Ch 4</span>
        <span>Page ${pageNo} of ${totalPages}</span>
      </div>
    </div>`;
  }).join("");
}

(async () => {
  const qrSvg = await QRCode.toString(DRIVE_FOLDER_URL, { type: "svg", margin: 0 });
  const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${CSS}</style></head><body>${renderCover(qrSvg)}${renderPages()}</body></html>`;
  const htmlPath = path.join(OUT_DIR, "class12_history_part3_ch4_bilingual_teacher_key_a4.html");
  const pdfPath = path.join(OUT_DIR, "class12_history_part3_ch4_bilingual_teacher_key_a4.pdf");
  fs.writeFileSync(htmlPath, html, "utf8");
  const prof = path.join(process.env.TEMP, "chrome_c12h4_key_" + Date.now());
  cp.execFileSync(CHROME, ["--headless=new", "--disable-gpu", `--user-data-dir=${prof}`, "--no-pdf-header-footer", `--print-to-pdf=${pdfPath}`, "file:///" + htmlPath.replace(/\\/g, "/")], { stdio: "inherit" });
  fs.rmSync(prof, { recursive: true, force: true });
  console.log("Built Class 12 History Ch 4 Teacher Key:", pdfPath, fs.statSync(pdfPath).size, "bytes");
})();
