import type { Metadata } from "next";
import BilingualSstInteractiveView, {
  type SstNoteSection,
  type SstQuestionItem,
} from "@/components/BilingualSstInteractiveView";

export const metadata: Metadata = {
  title: "Class 9 SST Part-2 Ch 3 (NCF-SE 2023) Bilingual Notes & Worksheet | NextSem",
  description:
    "NCERT NCF-SE 2023 Class 9 Understanding Society Part-2 Chapter 3 (Resistance and Resilience: 1000–1700 CE) Bilingual English & Hindi Notes + Interactive Click-to-Reveal Worksheet.",
};

const NOTES: SstNoteSection[] = [
  {
    id: "n1",
    badge: "PAGE 1 · RESISTANCE & RESILIENCE",
    enTitle: "Part-2 Ch 3: Resistance and Resilience (1000–1700 CE)",
    hiTitle: "भाग-2 अध्याय 3: प्रतिरोध और लचीलापन (1000–1700 ईस्वी)",
    img: "/images/sst/class9-ch3/fig1_weimar_versailles.png",
    enCap: "Resistance & Resilience (1000–1700 CE)",
    hiCap: "प्रतिरोध और लचीलापन (1000–1700 ई.)",
    enBullets: [
      "Resistance vs Resilience: Resistance is actively defending territory, sovereignty, and culture against invasions; Resilience is the capacity of society to adapt, rebuild, and preserve traditions during political turmoil.",
      "Early Invasions (1000–1200 CE): Ghaznavid and Ghurid raids faced strong Rajput confederacies and regional defence across northern and western India.",
      "Changing Polity: Establishment of the Delhi Sultanate (1206 CE) and later the Mughal Empire (1526 CE) reshaped governance while regional kingdoms remained vibrant.",
    ],
    hiBullets: [
      "प्रतिरोध बनाम लचीलापन: प्रतिरोध (Resistance) का अर्थ आक्रमणों के विरुद्ध भूमि, संप्रभुता व संस्कृति की सक्रिय रक्षा है; लचीलापन (Resilience) संकट के समय समाज द्वारा परंपराओं को बचाए रखने व पुनर्निर्माण की क्षमता है।",
      "प्रारंभिक आक्रमण (1000–1200 ई.): गजनवी व गोरी आक्रमणों का राजपूत संघों और क्षेत्रीय शासकों ने कड़ा मुकाबला किया।",
      "राजनीतिक बदलाव: दिल्ली सल्तनत (1206 ई.) व मुगल साम्राज्य (1526 ई.) की स्थापना के साथ-साथ क्षेत्रीय शक्तियाँ भी सक्रिय रहीं।",
    ],
  },
  {
    id: "n2",
    badge: "PAGE 2 · SULTANATE & MUGHAL GOVERNANCE",
    enTitle: "Administrative Frameworks: Iqta, Mansabdari & Sulh-i-Kul",
    hiTitle: "प्रशासनिक ढाँचा: इक्ता, मनसबदारी और सुलह-ए-कुल",
    img: "/images/sst/class9-ch3/fig2_depression_1929.png",
    enCap: "Iqta & Mansabdari Frameworks",
    hiCap: "इक्ता व मनसबदारी व्यवस्था",
    enBullets: [
      "Iqta System (Delhi Sultanate): Territory was divided into iqtas assigned to military commanders (muqtis/iqtadars) to collect revenue and maintain troops.",
      "Mansabdari System (Mughals): Unified civil-military ranking using two numbers — Zat (personal rank & salary) and Sawar (cavalrymen to maintain).",
      "Rajput-Mughal Relations & Sulh-i-Kul: While Mewar (Rana Pratap) resisted, alliances and Akbar's policy of Sulh-i-Kul ('peace with all') sought administrative stability.",
    ],
    hiBullets: [
      "इक्ता प्रणाली (दिल्ली सल्तनत): साम्राज्य को इक्ता क्षेत्रों में बाँटकर सैन्य अधिकारियों (मुक्ति/इक्तादार) को राजस्व वसूली व सेना रखने का दायित्व दिया गया।",
      "मनसबदारी प्रणाली (मुगल): दो अंकों पर आधारित पद व्यवस्था — ज़ात (व्यक्तिगत पद व वेतन) और सवार (घुड़सवार सैनिकों की संख्या)।",
      "राजपूत-मुगल संबंध व सुलह-ए-कुल: मेवाड़ (महाराणा प्रताप) के प्रतिरोध के साथ-साथ अकबर ने सुलह-ए-कुल ('सबके साथ शांति') की नीति अपनाई।",
    ],
  },
  {
    id: "n3",
    badge: "PAGE 3 · REGIONAL RESISTANCE",
    enTitle: "Ahoms, Vijayanagara, Marathas, Sikhs & Jats",
    hiTitle: "अहोम, विजयनगर, मराठा, सिख और जाट प्रतिरोध",
    img: "/images/sst/class9-ch3/fig3_hitler_1933.png",
    enCap: "Regional Resistance Movements",
    hiCap: "क्षेत्रीय प्रतिरोध आंदोलन",
    enBullets: [
      "Ahoms (Assam): Maintained independence in the Brahmaputra valley for centuries, defeating Mughal forces decisively (e.g., Battle of Saraighat under Lachit Borphukan).",
      "Vijayanagara Empire: Flourished in South India (peak under Krishnadevaraya), protecting southern temples, literature, and maritime trade.",
      "Marathas, Sikhs & Jats: Marathas used guerrilla warfare for Swarājya; Sikhs organised the Khalsa against persecution; Jats led agrarian resistance in North India.",
    ],
    hiBullets: [
      "अहोम (असम): ब्रह्मपुत्र घाटी में सदियों तक स्वतंत्रता बनाए रखी और सरायघाट युद्ध (लचित बोरफुकन) में मुगल सेना को हराया।",
      "विजयनगर साम्राज्य: दक्षिण भारत में (कृष्णदेवराय के काल में चरम) मंदिरों, साहित्य व समुद्री व्यापार का संरक्षण किया।",
      "मराठा, सिख व जाट: मराठों ने स्वराज्य हेतु गुरिल्ला युद्ध किया; सिखों ने खालसा पंथ से अन्याय का प्रतिरोध किया; जाटों ने उत्तर भारत में कृषक प्रतिरोध किया।",
    ],
  },
  {
    id: "n4",
    badge: "PAGE 4 · BHAKTI & SUFI INTEGRATION",
    enTitle: "Bhakti Tradition & Sufism — Cultural Continuity",
    hiTitle: "भक्ति परंपरा और सूफीवाद — सांस्कृतिक निरंतरता",
    img: "/images/sst/class9-ch3/fig4_racial_worldview.png",
    enCap: "Bhakti & Sufi Traditions",
    hiCap: "भक्ति एवं सूफी परंपराएँ",
    enBullets: [
      "Bhakti Tradition: Saints like Kabir, Guru Nanak, Mirabai, Tulsidas, and Tukaram preached direct devotion to God, equality, and social inclusion in regional languages.",
      "Sufism: Mystic orders (Chishti, Suhrawardi) emphasised love, service, and community kitchens (langar) at khanqahs, bridging cultural divides.",
      "Cultural Resilience: Vernacular poetry, music, and shared ethics kept Indian society cohesive even during political upheaval.",
    ],
    hiBullets: [
      "भक्ति परंपरा: कबीर, गुरु नानक, मीराबाई, तुलसीदास और तुकाराम जैसे संतों ने क्षेत्रीय भाषाओं में ईश्वर-भक्ति, समानता व सामाजिक समरसता का संदेश दिया।",
      "सूफीवाद: चिश्ती व सुहरावर्दी संतों ने खानकाहों में प्रेम, सेवा और लंगर के माध्यम से सांस्कृतिक एकता को मजबूत किया।",
      "सांस्कृतिक लचीलापन: लोकभाषाओं के साहित्य, संगीत और साझा मूल्यों ने राजनीतिक उथल-पुथल में भी समाज को जोड़े रखा।",
    ],
  },
  {
    id: "n5",
    badge: "PAGE 5 · ROLE OF TEMPLES",
    enTitle: "Role of Temples, Destruction & Community Restoration",
    hiTitle: "मंदिरों की बहुआयामी भूमिका और सामुदायिक पुनर्निर्माण",
    img: "/images/sst/class9-ch3/fig5_youth_women.png",
    enCap: "Temples as Social Anchors",
    hiCap: "सामाजिक केंद्र के रूप में मंदिर",
    enBullets: [
      "Multi-Dimensional Anchors: Temples were not merely places of worship — they served as centres of education, arts, charitable feeding, water tanks, and local banking.",
      "Destruction & Resilience: Several major temples suffered destruction during wars and invasions, yet local rulers and communities repeatedly restored them.",
      "Iconic Examples: Jagat Shiromani Temple (Amer), Jagdish Temple (Udaipur), and Kashi Vishwanath dynamics reflect unbroken cultural continuity.",
    ],
    hiBullets: [
      "बहुआयामी केंद्र: मंदिर केवल पूजा स्थल नहीं थे, बल्कि शिक्षा, कला, अन्नदान, जल-संरक्षण व स्थानीय बैंकिंग के प्रमुख केंद्र थे।",
      "विध्वंस व पुनर्निर्माण: युद्धों व आक्रमणों में कई मंदिरों को क्षति पहुँची, किंतु समाज व क्षेत्रीय शासकों ने उनका बार-बार पुनर्निर्माण कर अपनी जीवंतता सिद्ध की।",
      "प्रमुख उदाहरण: आमेर का जगत शिरोमणि मंदिर, उदयपुर का जगदीश मंदिर और काशी विश्वनाथ की पुनर्स्थापना।",
    ],
  },
  {
    id: "n6",
    badge: "PAGE 6 · ECONOMY, HUNDIS & TRADE",
    enTitle: "Agriculture, Persian Wheel, Hundis & Indian Ocean Trade",
    hiTitle: "कृषि, रहट सिंचाई, हुंडी प्रणाली और हिंद महासागर व्यापार",
    img: "/images/sst/class9-ch3/fig6_propaganda.png",
    enCap: "Agriculture, Hundis & Maritime Trade",
    hiCap: "कृषि, हुंडी और समुद्री व्यापार",
    enBullets: [
      "Agriculture & Irrigation: Land revenue supported states; irrigation expanded through canals and the Persian wheel (rahat), boosting cash crops.",
      "Hundis & Banking: Merchant-bankers (Sarrafs) and agents (Gumashthas) used Hundis (written credit bills) to transfer money safely across distant cities.",
      "Indian Ocean Trade: Ports like Calicut, Surat, and Vijayanagara's harbours exported textiles and spices globally in exchange for bullion and horses.",
    ],
    hiBullets: [
      "कृषि व सिंचाई: भू-राजस्व राज्य की आय का आधार था; नहरों व रहट (Persian wheel) से सिंचाई बढ़ी और कपास, गन्ना व मसालों की खेती फली-फूली।",
      "हुंडी व बैंकिंग: व्यापारी-बैंकर (सर्राफ) और एजेंट (गुमाश्ता) सुरक्षित धन भेजने हेतु हुंडी (साख-पत्र) का उपयोग करते थे।",
      "हिंद महासागर व्यापार: कालीकट, सूरत व विजयनगर के बंदरगाहों से वस्त्र व मसालों का वैश्विक निर्यात होता था।",
    ],
  },
];

const QUESTIONS: SstQuestionItem[] = [
  {
    id: "q1",
    num: "Q1",
    en: "Differentiate between 'Resistance' and 'Resilience' in the context of Indian history (1000–1700 CE) with one example of each.",
    hi: "भारतीय इतिहास (1000–1700 ई.) के संदर्भ में 'प्रतिरोध (Resistance)' और 'लचीलापन (Resilience)' में अंतर स्पष्ट कीजिए और प्रत्येक का एक उदाहरण दीजिए।",
    enAns: "Resistance is active military/political opposition to threats against sovereignty or culture (e.g., Ahoms defeating Mughals at Saraighat or Maratha guerrilla warfare). Resilience is the society's ability to survive, adapt, and rebuild its traditions despite upheaval (e.g., restoration of temples and continuity of Bhakti-Sufi traditions).",
    hiAns: "प्रतिरोध का अर्थ संप्रभुता या संस्कृति के विरुद्ध खतरे का सक्रिय सैन्य/राजनीतिक विरोध है (जैसे अहोमों द्वारा सरायघाट में मुगलों को हराना या मराठा गुरिल्ला युद्ध)। लचीलापन संकट के बावजूद परंपराओं को जीवित रखने व पुनर्निर्माण की क्षमता है (जैसे मंदिरों का पुनर्निर्माण व भक्ति-सूफी परंपरा)।",
    img: "/images/sst/class9-ch3/fig1_weimar_versailles.png",
    enCap: "Resistance & Resilience",
    hiCap: "प्रतिरोध व लचीलापन",
  },
  {
    id: "q2",
    num: "Q2",
    en: "Compare the Iqta system of the Delhi Sultanate with the Mansabdari system (Zat & Sawar) of the Mughals.",
    hi: "दिल्ली सल्तनत की 'इक्ता प्रणाली' की तुलना मुगलों की 'मनसबदारी प्रणाली' (ज़ात और सवार) से कीजिए।",
    enAns: "In the Iqta system, commanders (muqtis) were assigned specific territories (iqtas) to collect revenue and maintain soldiers. In the Mughal Mansabdari system, officers (mansabdars) held dual numerical ranks — Zat (personal status & salary) and Sawar (number of cavalrymen to maintain) — making the bureaucracy more centralised and transferable.",
    hiAns: "इक्ता प्रणाली में अधिकारियों (मुक्ति) को राजस्व वसूली व सेना रखने हेतु निश्चित भू-क्षेत्र (इक्ता) दिए जाते थे। मुगल मनसबदारी में अधिकारियों (मनसबदार) को दो रैंक मिलते थे — ज़ात (व्यक्तिगत पद व वेतन) और सवार (घुड़सवार सैनिकों की संख्या), जिससे प्रशासन अधिक केंद्रीकृत हुआ।",
    img: "/images/sst/class9-ch3/fig2_depression_1929.png",
    enCap: "Iqta & Mansabdari",
    hiCap: "इक्ता व मनसबदारी",
  },
  {
    id: "q3",
    num: "Q3",
    en: "How did regional powers like the Ahoms, Vijayanagara, Marathas, and Sikhs demonstrate resistance between 1000 and 1700 CE?",
    hi: "1000 से 1700 ई. के बीच अहोम, विजयनगर, मराठा और सिख जैसी क्षेत्रीय शक्तियों ने किस प्रकार प्रतिरोध प्रदर्शित किया?",
    enAns: "Ahoms used riverine/terrain strategy under Lachit Borphukan to defeat Mughal forces in Assam; Vijayanagara (Krishnadevaraya) protected South Indian polity & maritime trade; Marathas fought guerrilla warfare for Swarājya; and Sikhs formed the Khalsa to resist oppression.",
    hiAns: "अहोमों ने असम में लचित बोरफुकन के नेतृत्व में नदी-भूगोल का उपयोग कर मुगलों को हराया; विजयनगर ने दक्षिण में स्वशासन व व्यापार की रक्षा की; मराठों ने स्वराज्य हेतु गुरिल्ला युद्ध किया; तथा सिखों ने खालसा पंथ द्वारा अन्याय का प्रतिरोध किया।",
    img: "/images/sst/class9-ch3/fig3_hitler_1933.png",
    enCap: "Regional Resistance",
    hiCap: "क्षेत्रीय प्रतिरोध",
  },
  {
    id: "q4",
    num: "Q4",
    en: "Explain how Bhakti saints and Sufi orders strengthened social solidarity and cultural resilience across India.",
    hi: "स्पष्ट कीजिए कि भक्ति संतों और सूफी सिलसिलों ने पूरे भारत में सामाजिक एकता और सांस्कृतिक लचीलेपन को कैसे मजबूत किया।",
    enAns: "Bhakti saints (Kabir, Guru Nanak, Mirabai, Tukaram) and Sufi mystics rejected rigid caste discrimination, composed devotional poetry in everyday regional languages, and created shared spaces like Sufi khanqahs and langars, uniting diverse communities around ethical living and compassion.",
    hiAns: "भक्ति संतों (कबीर, गुरु नानक, मीराबाई, तुकाराम) व सूफी संतों ने जातिगत भेदभाव का विरोध किया, आम जनभाषाओं में भक्ति साहित्य रचा और खानकाहों व लंगर जैसी साझा परंपराओं से समाज में सद्भाव व एकता बनाए रखी।",
    img: "/images/sst/class9-ch3/fig4_racial_worldview.png",
    enCap: "Bhakti & Sufi Traditions",
    hiCap: "भक्ति व सूफी परंपराएँ",
  },
  {
    id: "q5",
    num: "Q5",
    en: "Why are temples described as 'multi-dimensional anchors' in this chapter? Give two examples of temple resilience.",
    hi: "इस अध्याय में मंदिरों को 'बहुआयामी आधार स्तंभ' क्यों कहा गया है? मंदिरों के पुनर्निर्माण के दो उदाहरण दीजिए।",
    enAns: "Temples functioned not only as sacred worship spaces but also as centres of education, performing arts, community granaries/charity, and local credit. Despite wartime destruction, communities and rulers restored temples — seen in the Jagat Shiromani Temple (Amer), Jagdish Temple (Udaipur), and Kashi Vishwanath.",
    hiAns: "मंदिर केवल पूजा स्थल नहीं थे, बल्कि शिक्षा, कला, अन्नदान और स्थानीय आर्थिक गतिविधियों के केंद्र थे। युद्धों में क्षति के बाद भी समाज व शासकों ने उन्हें पुनः बनाया — जैसे आमेर का जगत शिरोमणि मंदिर, उदयपुर का जगदीश मंदिर और काशी विश्वनाथ।",
    img: "/images/sst/class9-ch3/fig5_youth_women.png",
    enCap: "Temples & Resilience",
    hiCap: "मंदिर व लचीलापन",
  },
  {
    id: "q6",
    num: "Q6",
    en: "What were 'Hundis', and who were 'Sarrafs' and 'Gumashthas' in India's trade network?",
    hi: "भारत के व्यापारिक नेटवर्क में 'हुंडी' क्या थी, तथा 'सर्राफ' और 'गुमाश्ता' कौन थे?",
    enAns: "A Hundi was an indigenous written bill of exchange/credit note allowing merchants to transfer money safely across cities without physically carrying heavy coins. Sarrafs were indigenous bankers who issued and cashed Hundis (and tested coin purity), while Gumashthas were their commercial agents operating across trade centres.",
    hiAns: "हुंडी एक स्वदेशी साख-पत्र (विनिमय पत्र) थी, जिससे व्यापारी सिक्के साथ ले जाए बिना एक शहर से दूसरे शहर सुरक्षित धन भेज सकते थे। सर्राफ वे देशी बैंकर थे जो हुंडी जारी करते व सिक्कों की शुद्धता परखते थे, और गुमाश्ता विभिन्न व्यापार केंद्रों में उनके एजेंट होते थे।",
    img: "/images/sst/class9-ch3/fig6_propaganda.png",
    enCap: "Hundis & Trade",
    hiCap: "हुंडी व व्यापार",
  },
];

export default function Class9SstCh3Page() {
  return (
    <BilingualSstInteractiveView
      eyebrow="Class 9 SST (NCF-SE 2023) · Understanding Society Part-2 Ch 3"
      heading="Resistance and Resilience (1000–1700 CE) · Bilingual Notes & Worksheet"
      studentPdfUrl="https://drive.google.com/file/d/1w_BUCCZtEpTv8PYJx41p8H8_3mNG-iY6/view"
      teacherPdfUrl="https://drive.google.com/file/d/1RhDrW2FoaA-xqvI5yXihzj4jJJrhz4Mr/view"
      notes={NOTES}
      questions={QUESTIONS}
    />
  );
}
