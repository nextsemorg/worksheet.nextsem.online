/**
 * Class 9 Social Science (History — India and the Contemporary World I)
 * Chapter 3: Nazism and the Rise of Hitler (नात्सीवाद और हिटलर का उदय)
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
    badge: "PAGE 1 · WEIMAR & VERSAILLES",
    img: "fig1_weimar_versailles.png",
    enCap: "Weimar Republic & Versailles (1918–19)",
    hiCap: "वाइमर गणराज्य एवं वर्साय संधि (1918–19)",
    enTitle: "Ch 3: Nazism and the Rise of Hitler — Weimar Republic",
    hiTitle: "अध्याय 3: नात्सीवाद और हिटलर का उदय — वाइमर गणराज्य",
    enBody: `
      <ul>
        <li><strong>Birth of Weimar Republic (1918):</strong> After Germany's defeat in WWI (1914–18), Kaiser Wilhelm II abdicated and a democratic parliament (<em>Reichstag</em>) was formed at Weimar with universal adult suffrage.</li>
        <li><strong>Treaty of Versailles (1919):</strong> Harsh peace imposed by Allies — Germany lost overseas colonies, 13% territory, 75% iron, 26% coal, was demilitarised, and forced to pay <strong>£6 billion</strong> under the War Guilt Clause.</li>
        <li><strong>Internal Crises:</strong> Socialists, Catholics &amp; Democrats ('November Criminals') were attacked by conservatives; <strong>Spartacist League</strong> uprising was crushed; proportional representation &amp; <strong>Article 48</strong> caused political instability.</li>
      </ul>`,
    hiBody: `
      <ul>
        <li><strong>वाइमर गणराज्य का जन्म (1918):</strong> प्रथम विश्व युद्ध (1914–18) में हार के बाद सम्राट कैसर ने पद त्यागा और वाइमर में सार्वभौमिक मताधिकार के साथ लोकतांत्रिक संसद (<em>राइख़्स्टाग</em>) बनी।</li>
        <li><strong>वर्साय की संधि (1919):</strong> मित्र राष्ट्रों की कठोर संधि — जर्मनी ने उपनिवेश, 13% भूभाग, 75% लौह, 26% कोयला खोया, सेना सीमित हुई और <strong>6 अरब पाउंड</strong> का हर्जाना लगा।</li>
        <li><strong>आंतरिक संकट:</strong> रूढ़िवादियों ने लोकतंत्र समर्थकों को 'नवंबर के अपराधी' कहा; <strong>स्पार्टकिस्ट विद्रोह</strong> कुचला गया; आनुपातिक प्रतिनिधित्व व <strong>अनुच्छेद 48</strong> से अस्थिरता बढ़ी।</li>
      </ul>`,
  },
  {
    type: "notes",
    badge: "PAGE 2 · ECONOMIC CRISES",
    img: "fig2_depression_1929.png",
    enCap: "1923 Hyperinflation & 1929 Depression",
    hiCap: "1923 अतिमुद्रास्फीति एवं 1929 महामंदी",
    enTitle: "1923 Hyperinflation, Dawes Plan & 1929 Great Depression",
    hiTitle: "1923 की अतिमुद्रास्फीति, डॉज योजना और 1929 की महामंदी",
    enBody: `
      <ul>
        <li><strong>1923 Hyperinflation:</strong> When Germany refused war reparations, France occupied industrial <strong>Ruhr</strong>. Germany printed reckless paper currency — the Mark crashed (cartloads of notes for a loaf of bread).</li>
        <li><strong>1924–28 Short Stability:</strong> US intervened via the <strong>Dawes Plan</strong> to ease reparation terms with short-term American loans.</li>
        <li><strong>1929 Great Depression:</strong> Wall Street Exchange crashed (Oct 1929); US withdrew loans. Industrial output fell 40%, <strong>6 million unemployed</strong>, middle class feared <em>proletarianisation</em>.</li>
      </ul>`,
    hiBody: `
      <ul>
        <li><strong>1923 अतिमुद्रास्फीति:</strong> हर्जाना न चुकाने पर फ्रांस ने औद्योगिक क्षेत्र <strong>रूर</strong> पर कब्जा किया। जर्मनी ने अत्यधिक नोट छापे — मार्क की कीमत गिर गई (ब्रेड के लिए ठेला भर नोट)।</li>
        <li><strong>1924–28 अस्थायी स्थिरता:</strong> अमेरिका ने <strong>डॉज योजना</strong> द्वारा हर्जाने की शर्तें नरम कर अल्पकालिक ऋण दिए।</li>
        <li><strong>1929 की महामंदी:</strong> वॉल स्ट्रीट शेयर बाजार धराशायी होने पर अमेरिकी कर्ज रुक गया। उत्पादन 40% गिरा, <strong>60 लाख बेरोजगार</strong> हुए और मध्य वर्ग में <em>सर्वहाराकरण</em> का भय फैला।</li>
      </ul>`,
  },
  {
    type: "notes",
    badge: "PAGE 3 · HITLER'S RISE (1933)",
    img: "fig3_hitler_1933.png",
    enCap: "Destruction of Democracy (1933)",
    hiCap: "लोकतंत्र का ध्वंस (1933)",
    enTitle: "Hitler's Rise, Fire Decree & Enabling Act (1933)",
    hiTitle: "हिटलर का उदय, अग्नि अध्यादेश और विशेषाधिकार अधिनियम (1933)",
    enBody: `
      <ul>
        <li><strong>Nazi Rise:</strong> Born 1889 (Austria), Hitler joined the German Workers' Party (later <strong>Nazi Party</strong>). Vote share jumped from 2.6% (1928) to <strong>37% (1932)</strong> via rallies &amp; promises of jobs and dignity.</li>
        <li><strong>1933 Dictatorship:</strong> Appointed Chancellor (30 Jan 1933); used the <strong>Fire Decree</strong> (28 Feb) to suspend civic rights and the <strong>Enabling Act</strong> (3 Mar) to rule by decree and ban all other parties.</li>
        <li><strong>Police State &amp; WWII:</strong> Controlled society via <strong>Gestapo</strong>, SS, SD &amp; concentration camps. Invaded Poland (Sept 1939), attacked USSR (1941), defeated by Allies (May 1945).</li>
      </ul>`,
    hiBody: `
      <ul>
        <li><strong>नात्सी उदय:</strong> 1889 (ऑस्ट्रिया) में जन्मे हिटलर ने <strong>नात्सी पार्टी</strong> का नेतृत्व किया। 1928 में 2.6% वोट से बढ़कर <strong>1932 में 37%</strong> के साथ सबसे बड़ी पार्टी बनी।</li>
        <li><strong>1933 तानाशाही:</strong> 30 जन. 1933 को चांसलर बने; <strong>अग्नि अध्यादेश</strong> (28 फर.) से नागरिक अधिकार निलंबित किए और <strong>विशेषाधिकार अधिनियम</strong> (3 मार्च) से तानाशाही स्थापित की।</li>
        <li><strong>पुलिस राज्य व द्वितीय विश्व युद्ध:</strong> <strong>गेस्तापो</strong>, SS व यातना शिविरों से नियंत्रण। 1939 में पोलैंड पर हमला, 1941 में सोवियत संघ पर हमला, मई 1945 में हार।</li>
      </ul>`,
  },
  {
    type: "notes",
    badge: "PAGE 4 · RACIAL WORLDVIEW",
    img: "fig4_racial_worldview.png",
    enCap: "Nazi Racial Hierarchy & Holocaust",
    hiCap: "नात्सी नस्लीय श्रेणीक्रम एवं महाध्वंस",
    enTitle: "Nazi Racial State, Lebensraum & The Holocaust",
    hiTitle: "नात्सी नस्लवादी राज्य, लेबेन्सराउम और महाध्वंस (Holocaust)",
    enBody: `
      <ul>
        <li><strong>Racial Hierarchy:</strong> Misusing Darwin &amp; Spencer, Hitler placed blond, blue-eyed <strong>Nordic German Aryans</strong> at the top and <strong>Jews</strong> at the bottom as 'racial enemies'.</li>
        <li><strong>Lebensraum ('Living Space'):</strong> Geopolitical goal to conquer Eastern Europe (Poland, USSR) to resettle Germans and extract resources.</li>
        <li><strong>Steps to Death (The Holocaust):</strong> (1) <em>Exclusion</em> (1933–38, Nuremberg Laws 1935), (2) <em>Ghettoisation</em> (1939–41, yellow Star of David), (3) <em>Annihilation</em> (1941–45, Auschwitz gas chambers).</li>
      </ul>`,
    hiBody: `
      <ul>
        <li><strong>नस्लीय श्रेणीक्रम:</strong> डार्विन व स्पेंसर के विचारों को तोड़-मरोड़कर <strong>नॉर्डिक जर्मन आर्यों</strong> को शीर्ष और <strong>यहूदियों</strong> को 'नस्लीय शत्रु' मानकर सबसे नीचे रखा।</li>
        <li><strong>लेबेन्सराउम ('जीवन परिधि'):</strong> जर्मनों को बसाने व संसाधनों के लिए पूर्वी यूरोप (पोलैंड, रूस) पर कब्जा करने की नीति।</li>
        <li><strong>मौत के तीन चरण (महाध्वंस):</strong> (1) <em>बहिष्कार</em> (1933–38, न्यूरेंबर्ग कानून 1935), (2) <em>दड़बाबंदी/घेटो</em> (1939–41), (3) <em>सर्वनाश</em> (1941–45, ऑशविट्ज़ गैस चैंबर)।</li>
      </ul>`,
  },
  {
    type: "notes",
    badge: "PAGE 5 · YOUTH & WOMEN",
    img: "fig5_youth_women.png",
    enCap: "Youth Indoctrination & Motherhood",
    hiCap: "युवा शिक्षा एवं मातृत्व नीति",
    enTitle: "Youth in Nazi Germany & The Cult of Motherhood",
    hiTitle: "नात्सी जर्मनी में युवा और मातृत्व की सोच",
    enBody: `
      <ul>
        <li><strong>Nazi Schools:</strong> 'Cleansed' of Jewish/politically unreliable teachers; textbooks rewritten to teach 'racial science' and worship Hitler; boxing taught to make boys iron-hearted.</li>
        <li><strong>Youth Organisations:</strong> Age 10 → <strong>Jungvolk</strong>; Age 14 → <strong>Hitler Youth</strong> (glorifying war, aggression &amp; hating Jews/communists); Age 18 → Labour Service &amp; Armed Forces.</li>
        <li><strong>Nazi Cult of Motherhood:</strong> Girls taught to be 'pure-blooded Aryan mothers' and stay away from Jews. Women bearing racially desirable children won <strong>Honour Crosses</strong> (Bronze 4, Silver 6, Gold 8+); others were publicly shamed.</li>
      </ul>`,
    hiBody: `
      <ul>
        <li><strong>नात्सी स्कूल:</strong> यहूदी/विरोधी शिक्षक हटाए गए; 'नस्ल विज्ञान' पढ़ाया गया और लड़कों को फौलादी बनाने हेतु मुक्केबाजी सिखाई गई।</li>
        <li><strong>युवा संगठन:</strong> 10 वर्ष → <strong>जुंगवोक</strong>; 14 वर्ष → <strong>हिटलर यूथ</strong> (युद्ध की प्रशंसा व यहूदियों से घृणा); 18 वर्ष → श्रम सेवा व सेना।</li>
        <li><strong>मातृत्व नीति:</strong> लड़कियों को शुद्ध आर्य माता बनने की शिक्षा दी गई। अधिक आर्य बच्चे पैदा करने पर <strong>ऑनर क्रॉस</strong> (कांस्य 4, रजत 6, स्वर्ण 8+) मिलते थे।</li>
      </ul>`,
  },
  {
    type: "notes",
    badge: "PAGE 6 · PROPAGANDA & TRIALS",
    img: "fig6_propaganda.png",
    enCap: "Nazi Propaganda & Nuremberg Trials",
    hiCap: "नात्सी प्रचार एवं न्यूरेंबर्ग मुकदमे",
    enTitle: "Art of Propaganda, Ordinary People & Knowledge of Holocaust",
    hiTitle: "प्रचार की कला, आम जनता और महाध्वंस की जानकारी",
    enBody: `
      <ul>
        <li><strong>Deceptive Language:</strong> Never used 'kill' or 'murder' in official records — used euphemisms like <em>special treatment</em>, <em>final solution</em>, <em>euthanasia</em>, and <em>evacuation</em>; gas chambers were called 'disinfection areas'.</li>
        <li><strong>Media &amp; Films:</strong> Posters, radio, rallies, and films like <em>The Eternal Jew</em> stereotyped Jews as vermin to win public support.</li>
        <li><strong>Ordinary People &amp; Resistance:</strong> Many believed Nazism brought prosperity, others stayed passive out of fear (Pastor Niemöller's poem). After WWII, the <strong>Nuremberg Tribunal</strong> prosecuted Nazis for <strong>Crimes against Humanity</strong>.</li>
      </ul>`,
    hiBody: `
      <ul>
        <li><strong>भ्रामक शब्दावली:</strong> सरकारी दस्तावेजों में 'हत्या' की जगह <em>विशेष व्यवहार</em>, <em>अंतिम समाधान</em>, <em>यूथेनेसिया</em> व <em>निष्कासन</em> जैसे शब्द; गैस चैंबर को 'संक्रमण-मुक्ति क्षेत्र' कहा गया।</li>
        <li><strong>मीडिया व फिल्में:</strong> पोस्टर, रेडियो, रैलियों और <em>द इटरनल ज्यू</em> जैसी फिल्मों से यहूदियों के विरुद्ध घृणा फैलाई गई।</li>
        <li><strong>आम जनता व न्याय:</strong> कई लोग भय से चुप रहे (पादरी नीमोलर की कविता)। युद्ध के बाद <strong>न्यूरेंबर्ग न्यायाधिकरण</strong> ने <strong>मानवता के विरुद्ध अपराधों</strong> पर मुकदमा चलाया।</li>
      </ul>`,
  },
  // WORKSHEET PAGES (Pages 7-9)
  {
    type: "worksheet",
    badge: "WORKSHEET · PART A (NCERT Q1 & Q2)",
    img: "fig1_weimar_versailles.png",
    enCap: "Weimar & Versailles",
    hiCap: "वाइमर व वर्साय",
    enTitle: "Worksheet — Weimar Republic & Popularity of Nazism",
    hiTitle: "कार्यपत्रक — वाइमर गणराज्य एवं नात्सीवाद की लोकप्रियता",
    questions: [
      {
        num: "Q1",
        en: "Describe the problems faced by the Weimar Republic.",
        hi: "वाइमर गणराज्य के सामने क्या समस्याएँ थीं? वर्णन कीजिए।",
        enAns: "1. Humiliating Treaty of Versailles (loss of territory, resources, £6B reparations, War Guilt Clause) made the republic unpopular ('November Criminals'). 2. Economic crises: 1923 hyperinflation and 1929 Great Depression (6 million unemployed). 3. Political instability from proportional representation (coalition governments) and misuse of Article 48.",
        hiAns: "1. वर्साय की अपमानजनक संधि (भूभाग, संसाधन हानि, 6 अरब पाउंड हर्जाना) जिससे गणराज्य अलोकप्रिय हुआ। 2. आर्थिक संकट: 1923 की अतिमुद्रास्फीति और 1929 की महामंदी (60 लाख बेरोजगार)। 3. राजनीतिक अस्थिरता: आनुपातिक प्रतिनिधित्व व अनुच्छेद 48 का दुरुपयोग।",
        lines: 4,
      },
      {
        num: "Q2",
        en: "Discuss why Nazism became popular in Germany by 1930.",
        hi: "1930 तक जर्मनी में नात्सीवाद क्यों लोकप्रिय हो गया? चर्चा कीजिए।",
        enAns: "1. The 1929 Great Depression collapsed banks, shut businesses, and left 6 million unemployed, creating despair. 2. Weimar coalition governments failed to solve the crisis. 3. Hitler's powerful speeches promised jobs, restoring German pride against Versailles, and building a strong nation, backed by massive rallies and propaganda.",
        hiAns: "1. 1929 की महामंदी से बैंक बंद हुए और 60 लाख लोग बेरोजगार हो गए। 2. वाइमर की गठबंधन सरकारें संकट हल करने में विफल रहीं। 3. हिटलर के प्रभावशाली भाषणों, रोजगार के वादों, वर्साय संधि के विरोध और विशाल रैलियों ने जनता को आकर्षित किया।",
        lines: 4,
      },
    ],
  },
  {
    type: "worksheet",
    badge: "WORKSHEET · PART B (NCERT Q3 & Q4)",
    img: "fig4_racial_worldview.png",
    enCap: "Nazi Worldview",
    hiCap: "नात्सी दृष्टिकोण",
    enTitle: "Worksheet — Nazi Thinking & Propaganda on Women",
    hiTitle: "कार्यपत्रक — नात्सी सोच एवं महिलाओं पर प्रचार का प्रभाव",
    questions: [
      {
        num: "Q3",
        en: "What are the peculiar features of Nazi thinking?",
        hi: "नात्सी सोच के खास पहलू कौन-से थे?",
        enAns: "1. No equality between people, only a racial hierarchy with Nordic German Aryans at the top and Jews as arch-enemies. 2. Pseudo-scientific misuse of Darwin's 'survival of the fittest'. 3. Lebensraum (acquiring Eastern European 'living space' by war). 4. Total glorification of war, dictatorship, and obedience to the leader (Führer).",
        hiAns: "1. मनुष्यों में समानता के बजाय नस्लीय श्रेणीक्रम (नॉर्डिक आर्य शीर्ष पर व यहूदी मुख्य शत्रु)। 2. डार्विन के सिद्धांत का गलत उपयोग। 3. लेबेन्सराउम (युद्ध द्वारा पूर्वी यूरोप में 'जीवन परिधि' विस्तार)। 4. युद्ध, तानाशाही और नेता के प्रति पूर्ण समर्पण का महिमामंडन।",
        lines: 4,
      },
      {
        num: "Q4",
        en: "Explain why Nazi propaganda was effective in creating a hatred for Jews.",
        hi: "नात्सी प्रचार यहूदियों के प्रति घृणा पैदा करने में इतना असरदार क्यों रहा? स्पष्ट कीजिए।",
        enAns: "Nazis exploited centuries-old Christian prejudices against Jews and blamed them for Germany's WWI defeat and economic misery. They controlled all schools (rewriting textbooks), newspapers, radio, posters, and films (like The Eternal Jew), using deceptive language and stereotyping Jews as vermin so hatred seeped into everyday life.",
        hiAns: "नात्सियों ने सदियों पुराने धार्मिक पूर्वाग्रहों का फायदा उठाकर प्रथम विश्व युद्ध की हार व आर्थिक संकट का दोष यहूदियों पर मढ़ा। उन्होंने स्कूल, किताबें, रेडियो, पोस्टर और फिल्मों (जैसे द इटरनल ज्यू) पर पूरा नियंत्रण कर यहूदियों के प्रति गहरी घृणा फैला दी।",
        lines: 4,
      },
    ],
  },
  {
    type: "worksheet",
    badge: "WORKSHEET · PART C (NCERT Q5 & Q6)",
    img: "fig5_youth_women.png",
    enCap: "Youth & Motherhood",
    hiCap: "युवा एवं मातृत्व",
    enTitle: "Worksheet — Role of Women & Total Control Over Society",
    hiTitle: "कार्यपत्रक — नात्सी समाज में औरतों की भूमिका एवं पूर्ण नियंत्रण",
    questions: [
      {
        num: "Q5",
        en: "Explain what role women had in Nazi society. Return to Chapter 1 on the French Revolution and compare the two.",
        hi: "नात्सी समाज में औरतों की क्या भूमिका थी? फ्रांसीसी क्रांति (अध्याय 1) से इसकी तुलना कीजिए।",
        enAns: "In Nazi Germany, women were not equal to men; they were told their duty was homemaking, maintaining racial purity, and bearing 'pure Aryan' children (rewarded with Honour Crosses, punished if they mixed with Jews). In contrast, during the French Revolution, women formed political clubs, demanded equal voting/political rights, and won schooling and marriage reforms.",
        hiAns: "नात्सी जर्मनी में महिलाओं को पुरुषों के बराबर नहीं माना गया; उनका मुख्य कर्तव्य घर संभालना, नस्लीय शुद्धता रखना और 'शुद्ध आर्य' बच्चे पैदा करना था (ऑनर क्रॉस से सम्मान)। इसके विपरीत फ्रांसीसी क्रांति में महिलाओं ने राजनीतिक क्लब बनाए और समान अधिकारों व शिक्षा की माँग की।",
        lines: 4,
      },
      {
        num: "Q6",
        en: "In what ways did the Nazi state seek to establish total control over its people?",
        hi: "नात्सी राज्य ने अपनी जनता पर पूर्ण नियंत्रण हासिल करने के लिए कौन-कौन से तरीके अपनाए?",
        enAns: "1. Enabling Act (1933) banned all opposition parties and trade unions. 2. Special surveillance forces (Gestapo, SS, SD) arrested anyone without trial into concentration camps. 3. Total state control over schools, youth groups (Jungvolk, Hitler Youth), media, and art to brainwash citizens from childhood.",
        hiAns: "1. विशेषाधिकार अधिनियम (1933) द्वारा सभी विपक्षी दल व ट्रेड यूनियन प्रतिबंधित किए। 2. गेस्तापो व SS जैसी गुप्तचर पुलिस ने बिना मुकदमे यातना शिविरों में भेजा। 3. स्कूल, युवा संगठनों (हिटलर यूथ), मीडिया व कला पर पूर्ण सरकारी नियंत्रण स्थापित किया।",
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
            <span class="meta">Class 9 SST · History Ch 3</span>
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
            <span class="meta">कक्षा 9 सामाजिक विज्ञान · इतिहास अध्याय 3</span>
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
<title>Class 9 SST Ch-3 Bilingual Notes & Worksheet</title>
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
