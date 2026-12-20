import type { Metadata } from "next";
import BilingualSstInteractiveView, {
  type SstNoteSection,
  type SstQuestionItem,
} from "@/components/BilingualSstInteractiveView";

export const metadata: Metadata = {
  title: "Class 9 SST Ch 3 Bilingual Notes & Interactive Worksheet | NextSem",
  description:
    "NCERT Class 9 History Chapter 3 (Nazism and the Rise of Hitler) Bilingual English & Hindi Notes + Interactive Click-to-Reveal Worksheet.",
};

const NOTES: SstNoteSection[] = [
  {
    id: "n1",
    badge: "PAGE 1 · WEIMAR & VERSAILLES",
    enTitle: "Ch 3: Nazism and the Rise of Hitler — Weimar Republic",
    hiTitle: "अध्याय 3: नात्सीवाद और हिटलर का उदय — वाइमर गणराज्य",
    img: "/images/sst/class9-ch3/fig1_weimar_versailles.png",
    enCap: "Weimar Republic & Versailles (1918–19)",
    hiCap: "वाइमर गणराज्य एवं वर्साय संधि (1918–19)",
    enBullets: [
      "Birth of Weimar Republic (1918): After WWI defeat, Kaiser Wilhelm II abdicated and a democratic parliament (Reichstag) was formed at Weimar with universal adult suffrage.",
      "Treaty of Versailles (1919): Harsh peace — Germany lost overseas colonies, 13% territory, 75% iron, 26% coal, was demilitarised, and forced to pay £6 billion.",
      "Internal Crises: Critics called democrats 'November Criminals'; Spartacist uprising was crushed; proportional representation & Article 48 caused political instability.",
    ],
    hiBullets: [
      "वाइमर गणराज्य का जन्म (1918): प्रथम विश्व युद्ध में हार के बाद कैसर ने पद त्यागा और वाइमर में सार्वभौमिक मताधिकार के साथ लोकतांत्रिक संसद (राइख़्स्टाग) बनी।",
      "वर्साय की संधि (1919): कठोर संधि — जर्मनी ने उपनिवेश, 13% भूभाग, 75% लौह, 26% कोयला खोया और 6 अरब पाउंड का हर्जाना लगा।",
      "आंतरिक संकट: विरोधियों ने लोकतंत्र समर्थकों को 'नवंबर के अपराधी' कहा; स्पार्टकिस्ट विद्रोह कुचला गया; अनुच्छेद 48 से अस्थिरता बढ़ी।",
    ],
  },
  {
    id: "n2",
    badge: "PAGE 2 · ECONOMIC CRISES",
    enTitle: "1923 Hyperinflation, Dawes Plan & 1929 Great Depression",
    hiTitle: "1923 की अतिमुद्रास्फीति, डॉज योजना और 1929 की महामंदी",
    img: "/images/sst/class9-ch3/fig2_depression_1929.png",
    enCap: "1923 Hyperinflation & 1929 Depression",
    hiCap: "1923 अतिमुद्रास्फीति एवं 1929 महामंदी",
    enBullets: [
      "1923 Hyperinflation: France occupied Ruhr; Germany printed reckless paper currency — the Mark crashed (cartloads of notes for a loaf of bread).",
      "1924–28 Short Stability: US intervened via the Dawes Plan with short-term American loans.",
      "1929 Great Depression: Wall Street crashed (Oct 1929); US withdrew loans. Output fell 40%, 6 million unemployed, middle class feared proletarianisation.",
    ],
    hiBullets: [
      "1923 अतिमुद्रास्फीति: फ्रांस ने रूर पर कब्जा किया; जर्मनी ने अत्यधिक नोट छापे — मार्क की कीमत गिर गई।",
      "1924–28 अस्थायी स्थिरता: अमेरिका ने डॉज योजना द्वारा हर्जाने की शर्तें नरम कर अल्पकालिक ऋण दिए।",
      "1929 की महामंदी: वॉल स्ट्रीट शेयर बाजार धराशायी होने पर अमेरिकी कर्ज रुक गया; 60 लाख बेरोजगार हुए और सर्वहाराकरण का भय फैला।",
    ],
  },
  {
    id: "n3",
    badge: "PAGE 3 · HITLER'S RISE (1933)",
    enTitle: "Hitler's Rise, Fire Decree & Enabling Act (1933)",
    hiTitle: "हिटलर का उदय, अग्नि अध्यादेश और विशेषाधिकार अधिनियम (1933)",
    img: "/images/sst/class9-ch3/fig3_hitler_1933.png",
    enCap: "Destruction of Democracy (1933)",
    hiCap: "लोकतंत्र का ध्वंस (1933)",
    enBullets: [
      "Nazi Rise: Hitler joined the German Workers' Party (later Nazi Party). Vote share jumped from 2.6% (1928) to 37% (1932).",
      "1933 Dictatorship: Appointed Chancellor (30 Jan 1933); Fire Decree (28 Feb) suspended civic rights; Enabling Act (3 Mar) established dictatorship.",
      "Police State & WWII: Controlled society via Gestapo, SS, SD & concentration camps. Invaded Poland (1939), USSR (1941), defeated by Allies (May 1945).",
    ],
    hiBullets: [
      "नात्सी उदय: हिटलर ने नात्सी पार्टी का नेतृत्व किया। 1928 में 2.6% वोट से बढ़कर 1932 में 37% के साथ सबसे बड़ी पार्टी बनी।",
      "1933 तानाशाही: 30 जन. 1933 को चांसलर बने; अग्नि अध्यादेश से नागरिक अधिकार निलंबित किए और विशेषाधिकार अधिनियम से तानाशाही स्थापित की।",
      "पुलिस राज्य व द्वितीय विश्व युद्ध: गेस्तापो, SS व यातना शिविरों से नियंत्रण; 1939 पोलैंड हमला, मई 1945 में हार।",
    ],
  },
  {
    id: "n4",
    badge: "PAGE 4 · RACIAL WORLDVIEW",
    enTitle: "Nazi Racial State, Lebensraum & The Holocaust",
    hiTitle: "नात्सी नस्लवादी राज्य, लेबेन्सराउम और महाध्वंस (Holocaust)",
    img: "/images/sst/class9-ch3/fig4_racial_worldview.png",
    enCap: "Nazi Racial Hierarchy & Holocaust",
    hiCap: "नात्सी नस्लीय श्रेणीक्रम एवं महाध्वंस",
    enBullets: [
      "Racial Hierarchy: Misusing Darwin & Spencer, Hitler placed Nordic German Aryans at the top and Jews at the bottom as 'racial enemies'.",
      "Lebensraum ('Living Space'): Goal to conquer Eastern Europe (Poland, USSR) to resettle Germans and extract resources.",
      "Steps to Death (Holocaust): (1) Exclusion (1933–38, Nuremberg Laws 1935), (2) Ghettoisation (1939–41), (3) Annihilation (1941–45, Auschwitz gas chambers).",
    ],
    hiBullets: [
      "नस्लीय श्रेणीक्रम: डार्विन व स्पेंसर के विचारों को तोड़-मरोड़कर नॉर्डिक जर्मन आर्यों को शीर्ष और यहूदियों को सबसे नीचे रखा।",
      "लेबेन्सराउम ('जीवन परिधि'): जर्मनों को बसाने व संसाधनों के लिए पूर्वी यूरोप पर कब्जा करने की नीति।",
      "मौत के तीन चरण (महाध्वंस): (1) बहिष्कार (1933–38), (2) दड़बाबंदी/घेटो (1939–41), (3) सर्वनाश (1941–45, ऑशविट्ज़ गैस चैंबर)।",
    ],
  },
  {
    id: "n5",
    badge: "PAGE 5 · YOUTH & WOMEN",
    enTitle: "Youth in Nazi Germany & The Cult of Motherhood",
    hiTitle: "नात्सी जर्मनी में युवा और मातृत्व की सोच",
    img: "/images/sst/class9-ch3/fig5_youth_women.png",
    enCap: "Youth Indoctrination & Motherhood",
    hiCap: "युवा शिक्षा एवं मातृत्व नीति",
    enBullets: [
      "Nazi Schools: Jewish teachers dismissed; textbooks rewritten to teach 'racial science'; boxing taught to make boys iron-hearted.",
      "Youth Organisations: Age 10 → Jungvolk; Age 14 → Hitler Youth; Age 18 → Labour Service & Armed Forces.",
      "Cult of Motherhood: Girls taught to be 'pure-blooded Aryan mothers'; Honour Crosses awarded (Bronze 4, Silver 6, Gold 8+ children).",
    ],
    hiBullets: [
      "नात्सी स्कूल: यहूदी शिक्षक हटाए गए; 'नस्ल विज्ञान' पढ़ाया गया और लड़कों को फौलादी बनाने हेतु मुक्केबाजी सिखाई गई।",
      "युवा संगठन: 10 वर्ष → जुंगवोक; 14 वर्ष → हिटलर यूथ; 18 वर्ष → श्रम सेवा व सेना।",
      "मातृत्व नीति: लड़कियों को शुद्ध आर्य माता बनने की शिक्षा दी गई; अधिक आर्य बच्चे पैदा करने पर ऑनर क्रॉस (कांस्य 4, रजत 6, स्वर्ण 8+) मिलते थे।",
    ],
  },
  {
    id: "n6",
    badge: "PAGE 6 · PROPAGANDA & TRIALS",
    enTitle: "Art of Propaganda, Ordinary People & Knowledge of Holocaust",
    hiTitle: "प्रचार की कला, आम जनता और महाध्वंस की जानकारी",
    img: "/images/sst/class9-ch3/fig6_propaganda.png",
    enCap: "Nazi Propaganda & Nuremberg Trials",
    hiCap: "नात्सी प्रचार एवं न्यूरेंबर्ग मुकदमे",
    enBullets: [
      "Deceptive Language: Used euphemisms like special treatment, final solution, euthanasia, and evacuation; gas chambers were called 'disinfection areas'.",
      "Media & Films: Posters, radio, rallies, and films like The Eternal Jew stereotyped Jews to win public support.",
      "Ordinary People & Trials: Many stayed silent out of fear (Pastor Niemöller's poem). After WWII, the Nuremberg Tribunal prosecuted Nazis for Crimes against Humanity.",
    ],
    hiBullets: [
      "भ्रामक शब्दावली: 'हत्या' की जगह विशेष व्यवहार, अंतिम समाधान, यूथेनेसिया व निष्कासन जैसे शब्द; गैस चैंबर को 'संक्रमण-मुक्ति क्षेत्र' कहा गया।",
      "मीडिया व फिल्में: पोस्टर, रेडियो, रैलियों और द इटरनल ज्यू जैसी फिल्मों से यहूदियों के विरुद्ध घृणा फैलाई गई।",
      "आम जनता व न्याय: कई लोग भय से चुप रहे (पादरी नीमोलर की कविता)। युद्ध के बाद न्यूरेंबर्ग न्यायाधिकरण ने मानवता के विरुद्ध अपराधों पर मुकदमा चलाया।",
    ],
  },
];

const QUESTIONS: SstQuestionItem[] = [
  {
    id: "q1",
    num: "Q1",
    en: "Describe the problems faced by the Weimar Republic.",
    hi: "वाइमर गणराज्य के सामने क्या समस्याएँ थीं? वर्णन कीजिए।",
    enAns: "1. Humiliating Treaty of Versailles (loss of territory, resources, £6B reparations, War Guilt Clause) made the republic unpopular ('November Criminals'). 2. Economic crises: 1923 hyperinflation and 1929 Great Depression (6 million unemployed). 3. Political instability from proportional representation (coalition governments) and misuse of Article 48.",
    hiAns: "1. वर्साय की अपमानजनक संधि (भूभाग, संसाधन हानि, 6 अरब पाउंड हर्जाना) जिससे गणराज्य अलोकप्रिय हुआ। 2. आर्थिक संकट: 1923 की अतिमुद्रास्फीति और 1929 की महामंदी (60 लाख बेरोजगार)। 3. राजनीतिक अस्थिरता: आनुपातिक प्रतिनिधित्व व अनुच्छेद 48 का दुरुपयोग।",
    img: "/images/sst/class9-ch3/fig1_weimar_versailles.png",
    enCap: "Weimar & Versailles",
    hiCap: "वाइमर व वर्साय",
  },
  {
    id: "q2",
    num: "Q2",
    en: "Discuss why Nazism became popular in Germany by 1930.",
    hi: "1930 तक जर्मनी में नात्सीवाद क्यों लोकप्रिय हो गया? चर्चा कीजिए।",
    enAns: "1. The 1929 Great Depression collapsed banks, shut businesses, and left 6 million unemployed, creating despair. 2. Weimar coalition governments failed to solve the crisis. 3. Hitler's powerful speeches promised jobs, restoring German pride against Versailles, and building a strong nation, backed by massive rallies and propaganda.",
    hiAns: "1. 1929 की महामंदी से बैंक बंद हुए और 60 लाख लोग बेरोजगार हो गए। 2. वाइमर की गठबंधन सरकारें संकट हल करने में विफल रहीं। 3. हिटलर के प्रभावशाली भाषणों, रोजगार के वादों, वर्साय संधि के विरोध और विशाल रैलियों ने जनता को आकर्षित किया।",
    img: "/images/sst/class9-ch3/fig2_depression_1929.png",
    enCap: "1929 Great Depression",
    hiCap: "1929 महामंदी",
  },
  {
    id: "q3",
    num: "Q3",
    en: "What are the peculiar features of Nazi thinking?",
    hi: "नात्सी सोच के खास पहलू कौन-से थे?",
    enAns: "1. No equality between people, only a racial hierarchy with Nordic German Aryans at the top and Jews as arch-enemies. 2. Pseudo-scientific misuse of Darwin's 'survival of the fittest'. 3. Lebensraum (acquiring Eastern European 'living space' by war). 4. Total glorification of war, dictatorship, and obedience to the leader (Führer).",
    hiAns: "1. मनुष्यों में समानता के बजाय नस्लीय श्रेणीक्रम (नॉर्डिक आर्य शीर्ष पर व यहूदी मुख्य शत्रु)। 2. डार्विन के सिद्धांत का गलत उपयोग। 3. लेबेन्सराउम (युद्ध द्वारा पूर्वी यूरोप में 'जीवन परिधि' विस्तार)। 4. युद्ध, तानाशाही और नेता के प्रति पूर्ण समर्पण का महिमामंडन।",
    img: "/images/sst/class9-ch3/fig4_racial_worldview.png",
    enCap: "Nazi Worldview",
    hiCap: "नात्सी दृष्टिकोण",
  },
  {
    id: "q4",
    num: "Q4",
    en: "Explain why Nazi propaganda was effective in creating a hatred for Jews.",
    hi: "नात्सी प्रचार यहूदियों के प्रति घृणा पैदा करने में इतना असरदार क्यों रहा? स्पष्ट कीजिए।",
    enAns: "Nazis exploited centuries-old Christian prejudices against Jews and blamed them for Germany's WWI defeat and economic misery. They controlled all schools (rewriting textbooks), newspapers, radio, posters, and films (like The Eternal Jew), using deceptive language and stereotyping Jews as vermin so hatred seeped into everyday life.",
    hiAns: "नात्सियों ने सदियों पुराने धार्मिक पूर्वाग्रहों का फायदा उठाकर प्रथम विश्व युद्ध की हार व आर्थिक संकट का दोष यहूदियों पर मढ़ा। उन्होंने स्कूल, किताबें, रेडियो, पोस्टर और फिल्मों (जैसे द इटरनल ज्यू) पर पूरा नियंत्रण कर यहूदियों के प्रति गहरी घृणा फैला दी।",
    img: "/images/sst/class9-ch3/fig6_propaganda.png",
    enCap: "Nazi Propaganda",
    hiCap: "नात्सी प्रचार",
  },
  {
    id: "q5",
    num: "Q5",
    en: "Explain what role women had in Nazi society. Return to Chapter 1 on the French Revolution and compare the two.",
    hi: "नात्सी समाज में औरतों की क्या भूमिका थी? फ्रांसीसी क्रांति (अध्याय 1) से इसकी तुलना कीजिए।",
    enAns: "In Nazi Germany, women were not equal to men; they were told their duty was homemaking, maintaining racial purity, and bearing 'pure Aryan' children (rewarded with Honour Crosses, punished if they mixed with Jews). In contrast, during the French Revolution, women formed political clubs, demanded equal voting/political rights, and won schooling and marriage reforms.",
    hiAns: "नात्सी जर्मनी में महिलाओं को पुरुषों के बराबर नहीं माना गया; उनका मुख्य कर्तव्य घर संभालना, नस्लीय शुद्धता रखना और 'शुद्ध आर्य' बच्चे पैदा करना था (ऑनर क्रॉस से सम्मान)। इसके विपरीत फ्रांसीसी क्रांति में महिलाओं ने राजनीतिक क्लब बनाए और समान अधिकारों व शिक्षा की माँग की।",
    img: "/images/sst/class9-ch3/fig5_youth_women.png",
    enCap: "Youth & Motherhood",
    hiCap: "युवा एवं मातृत्व",
  },
  {
    id: "q6",
    num: "Q6",
    en: "In what ways did the Nazi state seek to establish total control over its people?",
    hi: "नात्सी राज्य ने अपनी जनता पर पूर्ण नियंत्रण हासिल करने के लिए कौन-कौन से तरीके अपनाए?",
    enAns: "1. Enabling Act (1933) banned all opposition parties and trade unions. 2. Special surveillance forces (Gestapo, SS, SD) arrested anyone without trial into concentration camps. 3. Total state control over schools, youth groups (Jungvolk, Hitler Youth), media, and art to brainwash citizens from childhood.",
    hiAns: "1. विशेषाधिकार अधिनियम (1933) द्वारा सभी विपक्षी दल व ट्रेड यूनियन प्रतिबंधित किए। 2. गेस्तापो व SS जैसी गुप्तचर पुलिस ने बिना मुकदमे यातना शिविरों में भेजा। 3. स्कूल, युवा संगठनों (हिटलर यूथ), मीडिया व कला पर पूर्ण सरकारी नियंत्रण स्थापित किया।",
    img: "/images/sst/class9-ch3/fig3_hitler_1933.png",
    enCap: "1933 Dictatorship",
    hiCap: "1933 तानाशाही",
  },
];

export default function Class9SstCh3Page() {
  return (
    <BilingualSstInteractiveView
      eyebrow="Class 9 SST · History Chapter 3 (NCERT)"
      heading="Nazism and the Rise of Hitler (नात्सीवाद और हिटलर का उदय) · Bilingual Notes & Worksheet"
      studentPdfUrl="https://drive.google.com/file/d/1w_BUCCZtEpTv8PYJx41p8H8_3mNG-iY6/view"
      teacherPdfUrl="https://drive.google.com/file/d/1RhDrW2FoaA-xqvI5yXihzj4jJJrhz4Mr/view"
      notes={NOTES}
      questions={QUESTIONS}
    />
  );
}
