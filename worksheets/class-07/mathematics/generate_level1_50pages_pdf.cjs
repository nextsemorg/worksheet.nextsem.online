const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// 25 Days Matrix:
// Each Day produces 1 physical A4 page (Portrait: 210mm x 297mm)
// Containing TWO vertically stacked worksheets:
// 1. Top Half (148.5mm): Classwork (CW) - 1 Hour (Guided)
// 2. Dotted Center Cut Line (✂)
// 3. Bottom Half (148.5mm): Homework (HW) - 2 Hours (Independent Practice) + Parent Checkpoint

const curriculum = [
  {
    day: 1,
    title: "दिन 1: वर्णमाला, स्वर एवं शुरुआती अंक ज्ञान",
    theme: "शुरुआती कदम (Beginning Step)",
    cw: {
      eng: { letter: "A a", word: "APPLE / ANT", phonic: "/æ/ - ऐ", task: "Trace uppercase 'A' and lowercase 'a' on 4-line tracks. Circle the letter 'A' in: [AXE, BAG, CAT, ANT]." },
      hin: { letter: "अ, आ", word: "अनार, आम", task: "स्वर 'अ' और 'आ' सुंदर अक्षरों में लिखो। चित्र पहचान कर पहला वर्ण लिखो: 🍎 (....), 🥭 (....)" },
      math: { concept: "गिनती 1 से 5 (Counting 1 to 5)", task: "वस्तुओं को गिनकर सही संख्या लिखो: ⭐️⭐️⭐️ = [  ], 🍎🍎 = [  ], ✏️✏️✏️✏️ = [  ] | संख्या रेखा पर 1 से 5 तक बिंदु बनाओ।" }
    },
    hw: {
      eng: { task: "Draw an APPLE and trace 'A a' 5 times. Write 3 words starting with letter A: 1. _______ 2. _______ 3. _______" },
      hin: { task: "'अ' से 'आ' तक 3 बार लिखो। 'अ' वाले 2 शब्द और 'आ' वाले 2 शब्द घर पर बड़ों से पूछकर लिखो।" },
      math: { task: "1 से 5 तक उल्टी गिनती लिखो: 5, 4, __, __, 1 | 3 और 5 में से बड़ी संख्या पर गोला लगाओ (Circle bigger number): ( 3 , 5 )" }
    }
  },
  {
    day: 2,
    title: "दिन 2: अक्षर B & C, इ & ई, और अंक 6 से 10",
    theme: "ध्वनि और मात्रा परिचय",
    cw: {
      eng: { letter: "B b & C c", word: "BALL, CAT", phonic: "/b/ - ब, /k/ - क", task: "Trace 'B b' and 'C c'. Match sound: B -> [ ⚽ Ball ], C -> [ 🐱 Cat ]. Circle 'C' in: [CUP, BOY, CAN]." },
      hin: { letter: "इ, ई", word: "इमली, ईख", task: "स्वर 'इ' (ह्रस्व) और 'ई' (दीर्घ) लिखो। इमली (इ) और ईख (ई) के चित्रों से मिलान करो।" },
      math: { concept: "गिनती 6 से 10 (Counting 6 to 10)", task: "6, 7, 8, 9, 10 के समूह गिनो। छूटी हुई संख्या भरो: 6, __, 8, __, 10." }
    },
    hw: {
      eng: { task: "Write 4 words with 'B' and 4 words with 'C'. Colour the Balloon with 'B' inside." },
      hin: { task: "'इ' और 'ई' वाले 2-2 शब्द लिखो। 'अ, आ, इ, ई' को क्रम से 3 बार लिखो।" },
      math: { task: "1 से 10 तक सीधी व उल्टी गिनती लिखो। डिब्बों में 8 गेंदे (●) बनाओ।" }
    }
  },
  {
    day: 3,
    title: "दिन 3: D & E, उ & ऊ, संख्या तुलना (<, >, =)",
    theme: "तुलना और पहचान",
    cw: {
      eng: { letter: "D d & E e", word: "DOG, EGG", phonic: "/d/ - ड, /e/ - ए", task: "Trace 'D d' and 'E e'. Fill blank: D __ G, E __ G. Underline words with 'E': [BED, PEN, SUN]." },
      hin: { letter: "उ, ऊ", word: "उल्लू, ऊन", task: "'उ' और 'ऊ' में अंतर समझकर लिखो। उल्लू की आँखें (उ), ऊन का गोला (ऊ)।" },
      math: { concept: "बड़ा और छोटा अंक (Comparison)", task: "चिह्न लगाओ (<, >, =): 4 [  ] 7, 9 [  ] 6, 5 [  ] 5, 8 [  ] 2." }
    },
    hw: {
      eng: { task: "Find and write 5 things in your house starting with D and E. Practice 4-line tracing." },
      hin: { task: "'उ' और 'ऊ' को 4 बार लिखो। अ, आ, इ, ई, उ, ऊ को बिना देखे लिखो।" },
      math: { task: "दी गई संख्याओं में सबसे बड़ी संख्या पर चौकोर (🔲) और सबसे छोटी पर गोला (⭕) बनाओ: [ 4, 9, 2, 7, 1 ]" }
    }
  },
  {
    day: 4,
    title: "दिन 4: F & G, ऋ & ए, जोड़ की शुरुआत (+1)",
    theme: "एक और जोड़ना (Adding One)",
    cw: {
      eng: { letter: "F f & G g", word: "FISH, GUN", phonic: "/f/ - फ, /g/ - ग", task: "Trace 'F f' and 'G g'. Write rhyming word: FAN - PAN, GET - NET. Circle 'g' in [frog, dog]." },
      hin: { letter: "ऋ, ए, ऐ", word: "ऋषि, एक, ऐनक", task: "'ए' और 'ऐ' का उच्चारण और लेखन। ऐनक और एक का मिलान करो।" },
      math: { concept: "जोड़ की संकल्पना (+1)", task: "चित्र जोड़ो: 🍏 + 🍏 = [ 2 ] | 3 + 1 = [  ], 6 + 1 = [  ], 8 + 1 = [  ]." }
    },
    hw: {
      eng: { task: "Trace and write letters A to G in capital and small. Read aloud 5 times." },
      hin: { task: "'अ' से 'ऐ' तक 2 बार लिखो। अपने माता-पिता को पढ़कर सुनाओ।" },
      math: { task: "10 सवाल हल करो: 1+1, 2+1, 3+1, 4+1, 5+1, 6+1, 7+1, 8+1, 9+1, 0+1." }
    }
  },
  {
    day: 5,
    title: "दिन 5: H & I, ओ & औ, संख्या रेखा पर छलांग",
    theme: "आगे बढ़ना (Number Line)",
    cw: {
      eng: { letter: "H h & I i", word: "HAT, ICE / INK", phonic: "/h/ - ह, /ɪ/ - इ", task: "Trace 'H h' and 'I i'. 3-letter CVC read: H-A-T = HAT, H-E-N = HEN. Pin, Tin, Win." },
      hin: { letter: "ओ, औ, अं, अः", word: "ओखली, औरत, अंगूर", task: "स्वर माला पूरी करो: अ, आ, __, ई, उ, __, ऋ, ए, ऐ, __, औ, __, अः।" },
      math: { concept: "संख्या रेखा (Number Line Jump)", task: "संख्या रेखा 0-10 पर कूदें: 2 पर खड़े होकर 3 कदम आगे कूदो = [ 5 ] | 4 + 3 = [  ]." }
    },
    hw: {
      eng: { task: "Match capital to small letters: A-a, B-b, C-c, D-d, E-e, F-f, G-g, H-h, I-i." },
      hin: { task: "पूरे 13 स्वर (अ से अः) 2 बार सुंदर लिखावट में लिखो।" },
      math: { task: "संख्या रेखा बनाकर 5+2 और 3+4 को दर्शाइए और हल लिखिए।" }
    }
  },
  {
    day: 6,
    title: "दिन 6: J & K, क-वर्ग (क, ख, ग, घ, ङ), जोड़ (+2)",
    theme: "व्यंजन का आरंभ (First Consonants)",
    cw: {
      eng: { letter: "J j & K k", word: "JUG, KITE", phonic: "/dʒ/ - ज, /k/ - क", task: "Trace 'J j' and 'K k'. Word hunt: J-U-G, K-I-D, J-A-M. Circle word with 'K': [KITE, CAT, MILK]." },
      hin: { letter: "क, ख, ग, घ, ङ", word: "कमल, खरगोश, गमला, घर", task: "क-वर्ग के 5 व्यंजन लिखो। चित्र पहचानो: 🪷 -> [ क ], 🏠 -> [ घ ]." },
      math: { concept: "जोड़ +2 (Counting by 2s)", task: "2 जोड़ो: 2 + 2 = [  ], 4 + 2 = [  ], 6 + 2 = [  ], 7 + 2 = [  ]." }
    },
    hw: {
      eng: { task: "Write 3-letter words: JAM, JAR, KID, KEY. Draw a small Kite and colour it." },
      hin: { task: "क, ख, ग, घ, ङ को 3 पंक्तियों में लिखो। 'घर' और 'कमल' का चित्र बनाकर रंग भरो।" },
      math: { task: "जोड़ करो: 5+2=__, 8+2=__, 3+2=__, 1+2=__, 0+2=__. सीढ़ी पर 2-2 कदम चढ़ो।" }
    }
  },
  {
    day: 7,
    title: "दिन 7: L & M, च-वर्ग (च, छ, ज, झ, ञ), घटाव (-1)",
    theme: "कम करना (Taking Away)",
    cw: {
      eng: { letter: "L l & M m", word: "LION, MANGO / MAT", phonic: "/l/ - ल, /m/ - म", task: "Trace 'L l' and 'M m'. Read CVC: M-A-T = MAT, M-A-N = MAN, L-O-G = LOG. Underline 'm'." },
      hin: { letter: "च, छ, ज, झ, ञ", word: "चम्मच, छाता, जहाज, झंडा", task: "च-वर्ग लिखो। दो अक्षर वाले सरल शब्द पढ़ो: ज + ल = जल, क + ल = कल।" },
      math: { concept: "घटाव की समझ (-1)", task: "चित्र काटो: 🍎🍎🍎 (1 काटा) = [ 2 ] | 5 - 1 = [  ], 9 - 1 = [  ], 4 - 1 = [  ]." }
    },
    hw: {
      eng: { task: "Write 5 words starting with L and 5 with M. Practice 'L' and 'M' 4-line." },
      hin: { task: "दो अक्षर वाले 5 शब्द लिखो (जैसे: जल, कल, चल, फल, घर) और 2 बार ज़ोर से पढ़ो।" },
      math: { task: "10 घटाव हल करो: 2-1, 3-1, 4-1, 5-1, 6-1, 7-1, 8-1, 9-1, 10-1, 1-1." }
    }
  },
  {
    day: 8,
    title: "दिन 8: N & O, ट-वर्ग (ट, ठ, ड, ढ, ण), दहाई का बंडल (Tens)",
    theme: "10 का समूह (Group of 10)",
    cw: {
      eng: { letter: "N n & O o", word: "NEST / NET, OX / OWL", phonic: "/n/ - न, /ɒ/ - ऑ", task: "Trace 'N n' and 'O o'. CVC practice: N-E-T = NET, P-O-T = POT, H-O-T = HOT. Write 'O' words." },
      hin: { letter: "ट, ठ, ड, ढ, ण", word: "टमाटर, ठठेरा, डमरू, ढोलक", task: "ट-वर्ग लिखो। शब्द बनाओ: ट + ब = टब, ड + र = डर, ठ + ग = ठग।" },
      math: { concept: "10 का बंडल (10 Ones = 1 Ten)", task: "10 तीलियों का 1 बंडल बनाओ: 묶 = 1 दहाई (10) | 1 बंडल + 2 तीली = [ 12 ], 1 बंडल + 4 तीली = [  ]." }
    },
    hw: {
      eng: { task: "Match words to pictures: NET, NUT, OWL, OX. Read 5 sight words: [A, AN, IN, ON, NO]." },
      hin: { task: "टब, डर, फल, चल, नल को 3-3 बार लिखो और घर पर वाक्य बोलो: 'नल पर चल'।" },
      math: { task: "दहाई-इकाई समझो: 13 = 1 दहाई + 3 इकाई, 15 = __ दहाई + __ इकाई, 18 = __ दहाई + __ इकाई." }
    }
  },
  {
    day: 9,
    title: "दिन 9: P & Q, त-वर्ग (त, थ, द, ध, न), 11 से 15 तक संख्या ज्ञान",
    theme: "विस्तार और रचना",
    cw: {
      eng: { letter: "P p & Q q", word: "PEN / PIN, QUEEN", phonic: "/p/ - प, /kw/ - क्व", task: "Trace 'P p' and 'Q q'. Write rhyming: PIN - BIN - TIN, PAN - CAN - FAN. Circle 'P'." },
      hin: { letter: "त, थ, द, ध, न", word: "तरबूज, थर्मस, दवात, धनुष, नल", task: "त-वर्ग लिखो। शब्द पढ़ो: न + ल = नल, थ + न = थन, द + स = दस।" },
      math: { concept: "संख्या 11 से 15", task: "शब्दों और अंकों में: 11 (ग्यारह), 12 (बारह), 13 (तेरह), 14 (चौदह), 15 (पंद्रह)। बीच की संख्या: 12 [  ] 14." }
    },
    hw: {
      eng: { task: "Write letters from A to Q. Circle all vowels (A, E, I, O)." },
      hin: { task: "'दस फल चक', 'नल पर जल भर' - दोनों वाक्यों को 3 बार सुंदर लिखो।" },
      math: { task: "11 से 15 तक अंक और नाम 2 बार लिखो। जोड़ो: 10 + 3 = __, 10 + 5 = __." }
    }
  },
  {
    day: 10,
    title: "दिन 10: R & S, प-वर्ग (प, फ, ब, भ, म), 16 से 20 और शून्य (0)",
    theme: "शून्य का अर्थ (Zero Concept)",
    cw: {
      eng: { letter: "R r & S s", word: "RAT / RED, SUN / SIT", phonic: "/r/ - र, /s/ - स", task: "Trace 'R r' and 'S s'. Read: S-U-N = SUN, R-E-D = RED, S-I-T = SIT. Colour the Sun yellow." },
      hin: { letter: "प, फ, ब, भ, म", word: "पतंग, फल, बत्तख, भालू, मछली", task: "प-वर्ग लिखो। शब्द जोड़: प + ल = पल, फ + ल = फल, ब + स = बस।" },
      math: { concept: "संख्या 16-20 और शून्य (0)", task: "16 से 20 तक गिनती पूरी करो: 16, __, 18, __, 20 | शून्य का अर्थ: 4 चिड़िया थीं, 4 उड़ गईं = [ 0 ]." }
    },
    hw: {
      eng: { task: "Write 4 words with R and 4 with S. Read aloud: A RED SUN, A FAT RAT." },
      hin: { task: "'बस पर चढ़', 'घर चल कर पढ़' - दो वाक्य लिखो और माता-पिता को सुनाओ।" },
      math: { task: "हल करो: 5 - 0 = __, 5 + 0 = __, 7 - 7 = __ | 1 से 20 तक गिनती लिखो।" }
    }
  },
  {
    day: 11,
    title: "दिन 11: T & U, य, र, ल, व, जोड़ (चित्र + ऊर्ध्वाधर Column)",
    theme: "खड़ा जोड़ (Vertical Addition)",
    cw: {
      eng: { letter: "T t & U u", word: "TUB / TOP, UMBRELLA / UP", phonic: "/t/ - ट, /ʌ/ - अ", task: "Trace 'T t' and 'U u'. Read: T-O-P = TOP, C-U-P = CUP, B-U-S = BUS. Circle 'u' in [SUN, MUG]." },
      hin: { letter: "य, र, ल, व (अंतःस्थ)", word: "यज्ञ, रथ, लट्टू, वन", task: "य, र, ल, व लिखो। 3 अक्षर के सरल शब्द: क + ल + म = कलम, म + ह + ल = महल।" },
      math: { concept: "खड़ा जोड़ (Column Addition)", task: "  3      5      6\n+ 2    + 4    + 3\n----   ----   ----" }
    },
    hw: {
      eng: { task: "Draw a CUP and a TUB. Trace letters T and U. Fill blank: C __ P, T __ B." },
      hin: { task: "तीन अक्षर वाले बिना मात्रा के 5 शब्द लिखो: कलम, महल, पवन, गगन, चरण।" },
      math: { task: "हल करो: 4+3, 6+2, 5+5, 7+1, 8+2, 2+7 खंभे (column) के रूप में।" }
    }
  },
  {
    day: 12,
    title: "दिन 12: V & W, श, ष, स, ह, घटाव (खड़ा Column Subtraction)",
    theme: "खड़ा घटाव (Column Subtraction)",
    cw: {
      eng: { letter: "V v & W w", word: "VAN, WATCH / WEB", phonic: "/v/ - व, /w/ - व", task: "Trace 'V v' and 'W w'. Read: V-A-N = VAN, W-E-T = WET, W-I-N = WIN. Differentiate V and W." },
      hin: { letter: "श, ष, स, ह (ऊष्म)", word: "शलजम, षट्कोण, सेब, हाथी", task: "श, ष, स, ह लिखो। शब्द बनाओ: स + ब = सब, श + ह + द = शहद।" },
      math: { concept: "खड़ा घटाव (Column Subtraction)", task: "  7      9      8\n- 3    - 4    - 5\n----   ----   ----" }
    },
    hw: {
      eng: { task: "Write 3 words with V and 3 words with W. Trace 4-line V and W." },
      hin: { task: "'सड़क पर मत चल', 'कलम पकड़' वाक्य लिखो। श और स की आवाज का अंतर समझो।" },
      math: { task: "खड़े घटाव हल करो: 8-2, 6-4, 9-5, 5-3, 7-6, 4-4." }
    }
  },
  {
    day: 13,
    title: "दिन 13: X, Y, Z, संयुक्त व्यंजन (क्ष, त्र, ज्ञ, श्र), पूर्ववर्ती व परवर्ती (Before & After)",
    theme: "वर्णमाला पूर्णता एवं संख्या क्रम",
    cw: {
      eng: { letter: "X x, Y y, Z z", word: "X-RAY / BOX, YAK, ZIP / ZOO", phonic: "/ks/, /j/, /z/", task: "Complete Alphabet A to Z. Write missing letters: M, __, O, __, Q, __, S, __, U." },
      hin: { letter: "क्ष, त्र, ज्ञ, श्र", word: "क्षत्रिय, त्रिशूल, ज्ञानी, श्रमिक", task: "संयुक्त व्यंजन लिखो। पूरी वर्णमाला (क से ज्ञ) का सस्वर वाचन करो।" },
      math: { concept: "पहले और बाद की संख्या (Before & After)", task: "पहले क्या आता है? [  ] 8, [  ] 15 | बाद में क्या आता है? 11 [  ], 19 [  ]." }
    },
    hw: {
      eng: { task: "Write A to Z in capital and small letters side by side: Aa, Bb, Cc... Zz." },
      hin: { task: "क से ज्ञ तक पूरी वर्णमाला सुंदर अक्षरों में एक चार्ट की तरह लिखो।" },
      math: { task: "बीच की संख्या भरो: 7 [  ] 9, 13 [  ] 15, 17 [  ] 19, 10 [  ] 12, 18 [  ] 20." }
    }
  },
  {
    day: 14,
    title: "दिन 14: Sight Words (I, AM, HE, SHE), आ की मात्रा (ा), जोड़-घटाव मिश्रित",
    theme: "मात्राओं की पहली दुनिया",
    cw: {
      eng: { letter: "Sight Words", word: "I, AM, A, HE, SHE, IS", phonic: "Sight Recognition", task: "Read: I AM A BOY. / SHE IS A GIRL. Fill blank: HE [ IS / AM ] HAPPY." },
      hin: { letter: "आ की मात्रा (ा)", word: "क + ा = का, र + ा = रा", task: "मात्रा जोड़ो: क + ा + न = कान, न + ा + क = नाक, ह + ा + थ = हाथ। शरीर के अंग!" },
      math: { concept: "मिश्रित अभ्यास (+ और -)", task: "चिह्न देखकर करो: 5 + 3 = [  ], 8 - 2 = [  ], 9 + 1 = [  ], 6 - 0 = [  ]." }
    },
    hw: {
      eng: { task: "Write 4 sentences using 'I AM' and 'SHE IS': 1. I am happy. 2. She is good..." },
      hin: { task: "आ की मात्रा वाले 5 शब्द लिखो: आम, कान, नाक, राजा, बाजा।" },
      math: { task: "10 सवाल हल करो (5 जोड़ + 5 घटाव) और जांच स्वयं करो।" }
    }
  },
  {
    day: 15,
    title: "दिन 15: CVC 'a' Family (CAT, BAT, RAT), इ की मात्रा (ि), 20 से 30 गिनती",
    theme: "शब्द निर्माण (CVC & Chhoti Ee)",
    cw: {
      eng: { letter: "-at and -an family", word: "CAT, RAT, BAT, MAN, PAN, FAN", phonic: "Rhyme family", task: "Match word to picture. Write rhyming words for: CAT -> [  ], PAN -> [  ]." },
      hin: { letter: "इ की मात्रा (ि) - छोटी 'इ'", word: "द + ि + न = दिन, क + ि + ल + ा = किला", task: "छोटी इ की मात्रा आगे से लगती है: स + ि + र = सिर, ग + ि + न = गिन।" },
      math: { concept: "गिनती 21 से 30 (Counting 21 to 30)", task: "2 दहाई 1 इकाई = 21, 2 दहाई 5 इकाई = 25 | छूटे अंक भरो: 21, 22, __, 24, __, 26, __, 28, 29, 30." }
    },
    hw: {
      eng: { task: "Write 6 words ending in '-AT' and 6 ending in '-AN'. Read 3 times." },
      hin: { task: "छोटी 'ि' की मात्रा वाले 6 शब्द लिखो: दिन, पिन, सिर, किला, किसान, किताब।" },
      math: { task: "21 से 30 तक गिनती दो बार लिखो। 25 और 29 में से कौन बड़ा है?" }
    }
  },
  {
    day: 16,
    title: "दिन 16: CVC 'e' Family (PEN, BED, RED), ई की मात्रा (ी), बढ़ते क्रम (Ascending Order)",
    theme: "बड़ा 'ई' और आरोही क्रम",
    cw: {
      eng: { letter: "-en and -ed family", word: "PEN, HEN, TEN, BED, RED, FED", phonic: "Short e sound", task: "Read and copy: A RED HEN ON A BED. Circle 'e' words: [PIG, PEN, FOX, RED]." },
      hin: { letter: "ई की मात्रा (ी) - बड़ी 'ई'", word: "प + ा + न + ी = पानी, न + ी + ल + ा = नीला", task: "बड़ी ई की मात्रा पीछे से लगती है: म + ा + ल + ी = माली, च + ा + ब + ी = चाबी।" },
      math: { concept: "बढ़ते क्रम में लिखो (Ascending Order)", task: "छोटे से बड़ा सजाओ: [ 8, 3, 12, 5 ] -> [ 3, 5, 8, 12 ] | [ 15, 7, 20, 2 ] -> [  ]." }
    },
    hw: {
      eng: { task: "Draw a RED BED and a BLUE PEN. Write 3 sentences with HEN, PEN, RED." },
      hin: { task: "बड़ी 'ी' की मात्रा वाले 6 शब्द लिखो: पानी, रानी, चाबी, हाथी, नदी, दादी।" },
      math: { task: "3 समूहों को छोटे से बड़े क्रम (Ascending) में लिखो: (a) 14, 9, 21, 6 (b) 19, 11, 25, 4." }
    }
  },
  {
    day: 17,
    title: "दिन 17: CVC 'i' Family (PIN, LIP, SIT), उ की मात्रा (ु), घटते क्रम (Descending Order)",
    theme: "घटते क्रम और छोटा 'उ'",
    cw: {
      eng: { letter: "-in, -ip, -it family", word: "PIN, TIN, BIN, LIP, ZIP, SIT", phonic: "Short i sound", task: "Fill in: P __ N, L __ P, S __ T. Read: A PIN IN A TIN." },
      hin: { letter: "उ की मात्रा (ु) - छोटा 'उ'", word: "प + ु + ल = पुल, ग + ु + ल + ा + ब = गुलाब", task: "नीचे घुमावदार पूँछ: क + ु + ल = कुल, म + ु + ख = मुख, ध + ु + न = धुन।" },
      math: { concept: "घटते क्रम में लिखो (Descending Order)", task: "बड़े से छोटा सजाओ: [ 6, 18, 9, 14 ] -> [ 18, 14, 9, 6 ] | [ 22, 10, 28, 5 ] -> [  ]." }
    },
    hw: {
      eng: { task: "Write 6 words with '-IN' and '-IP'. Sentence: 'The boy has a big pin.'" },
      hin: { task: "छोटा 'ु' की मात्रा वाले 5 शब्द लिखो: पुल, धुन, सुख, मुख, गुलाब।" },
      math: { task: "संख्याओं को बड़े से छोटे क्रम में लिखो: (a) 12, 25, 8, 19 (b) 30, 15, 20, 5." }
    }
  },
  {
    day: 18,
    title: "दिन 18: CVC 'o' Family (POT, DOG, BOX), ऊ की मात्रा (ू), 31 से 40 गिनती",
    theme: "बड़ा 'ऊ' और दशक 30",
    cw: {
      eng: { letter: "-ot, -og, -ox family", word: "POT, HOT, DOG, LOG, BOX, FOX", phonic: "Short o sound", task: "Read sentence: A DOG ON A LOG. Match: FOX -> 🦊, POT -> 🏺, DOG -> 🐶." },
      hin: { letter: "ऊ की मात्रा (ू) - बड़ा 'ऊ'", word: "द + ू + ध = दूध, फ + ू + ल = फूल", task: "नीचे लटकती पूँछ: स + ू + र + ज = सूरज, भ + ा + ल + ू = भालू, च + ू + ह + ा = चूहा।" },
      math: { concept: "गिनती 31 से 40 (Counting 31 to 40)", task: "3 दहाई = 30 | 31, 32, __, 34, __, 36, __, 38, 39, 40. 3 दहाई 8 इकाई = [ 38 ]." }
    },
    hw: {
      eng: { task: "Write 5 words ending in -OG and 5 in -OT. Colour the HOT POT." },
      hin: { task: "बड़ा 'ू' की मात्रा वाले 6 शब्द लिखो: दूध, फूल, सूरज, आलू, भालू, चाकू।" },
      math: { task: "31 से 40 तक गिनती लिखो। 34 = __ दहाई + __ इकाई, 39 = __ दहाई + __ इकाई." }
    }
  },
  {
    day: 19,
    title: "दिन 19: CVC 'u' Family (SUN, BUG, CUP), ए और ऐ की मात्रा (े, ै), दो अंकों का सरल जोड़",
    theme: "मात्रा विस्तार एवं 2-अंकीय जोड़",
    cw: {
      eng: { letter: "-un, -ug, -up family", word: "SUN, RUN, BUG, MUG, CUP, PUP", phonic: "Short u sound", task: "Read: A BUG ON A RUG. Rhyme: SUN - RUN - BUN, CUP - PUP - UP." },
      hin: { letter: "ए (े) और ऐ (ै) की मात्रा", word: "स + े + ब = सेब, प + ै + र = पैर", task: "एक चोटी (े): केला, सेब, मेला | दो चोटी (ै): पैसा, मैना, बैल।" },
      math: { concept: "दो अंकों का सरल जोड़ (No carry)", task: "  12      23      14\n+ 13    + 12    + 21\n----    ----    ----" }
    },
    hw: {
      eng: { task: "Write 6 short 'u' words. Frame 2 sentences: 1. I drink milk in a cup." },
      hin: { task: "3 शब्द 'े' के और 3 शब्द 'ै' के लिखो: सेब, केला, मेला, बैल, पैसा, मैना।" },
      math: { task: "हल करो: 15+12, 20+14, 11+18, 22+13, 30+10." }
    }
  },
  {
    day: 20,
    title: "दिन 20: Prepositions (IN, ON, UNDER), ओ और औ की मात्रा (ो, ौ), दो अंकों का सरल घटाव",
    theme: "स्थान सूचक शब्द और घटाव",
    cw: {
      eng: { letter: "Prepositions", word: "IN, ON, UNDER", phonic: "Position concept", task: "Look & tick: The ball is [ ON / UNDER ] the table. The bird is [ IN / ON ] the nest." },
      hin: { letter: "ओ (ो) और औ (ौ) की मात्रा", word: "म + ो + र = मोर, न + ौ + क + ा = नौका", task: "एक डंडा एक चोटी (ो): तोता, मोर, कोट | एक डंडा दो चोटी (ौ): पौधा, नौका, कौआ।" },
      math: { concept: "दो अंकों का सरल घटाव (No borrow)", task: "  28      35      47\n- 14    - 12    - 23\n----    ----    ----" }
    },
    hw: {
      eng: { task: "Draw: 1. An apple ON a book. 2. A ball UNDER a chair. Label them." },
      hin: { task: "ओ (ो) और औ (ौ) वाले 4-4 शब्द लिखो: मोर, तोता, गोल, पौधा, नौका, खिलौना।" },
      math: { task: "घटाव हल करो: 29-15, 38-16, 45-21, 33-11, 24-12." }
    }
  },
  {
    day: 21,
    title: "दिन 21: Opposite Words (BIG/SMALL, HOT/COLD), अनुस्वार व चंद्रबिंदु (ं, ँ), 41 से 50 गिनती",
    theme: "विलोम और 50 तक पूर्णता",
    cw: {
      eng: { letter: "Opposites", word: "BIG-SMALL, HOT-COLD, UP-DOWN", phonic: "Concept Pairs", task: "Match: BIG 🐘 -> 🐁 SMALL, HOT ☀️ -> ❄️ COLD, HAPPY 😊 -> 😢 SAD." },
      hin: { letter: "अनुस्वार (ं) और चंद्रबिंदु (ँ)", word: "पंख, पतंग, चाँद, आँख", task: "बिंदी लगाओ: प + ं + ख = पंख, ह + ं + स = हंस | चाँद, आँख, गाँव पर चंद्रबिंदु।" },
      math: { concept: "गिनती 41 से 50 (Counting 41 to 50)", task: "41, 42, __, 44, 45, __, 47, __, 49, 50 | 5 दहाई = 50 पूरा हुआ।" }
    },
    hw: {
      eng: { task: "Write 5 opposite pairs: BIG-SMALL, UP-DOWN, IN-OUT, DAY-NIGHT, HOT-COLD." },
      hin: { task: "3 शब्द बिंदी वाले (रंग, पतंग, शंख) और 3 शब्द चंद्रबिंदु वाले (चाँद, आँख, दाँत) लिखो।" },
      math: { task: "41 से 50 तक गिनती 2 बार लिखो। 1 से 50 तक में 5 के पहाड़े वाले अंक खोजो: 5, 10, 15, 20..." }
    }
  },
  {
    day: 22,
    title: "दिन 22: Simple Reading Sentences, वाक्य पठन, शाब्दिक प्रश्न (Word Problems +)",
    theme: "पढ़ना और समझना (Reading Comprehension)",
    cw: {
      eng: { letter: "Short Story Reading", word: "SAM AND HIS CAT", phonic: "Fluency passage", task: "Read: 'Sam has a cat. The cat is fat. The cat sat on a mat.' Q: What does Sam have? [  ]" },
      hin: { letter: "सरल कहानी पठन", word: "रोहन और उसकी पतंग", task: "पढ़ो: 'रोहन की पतंग उड़ गई। पतंग लाल और पीली थी। रोहन खुश हुआ।' प्रश्न: पतंग का रंग क्या था?" },
      math: { concept: "जोड़ का शाब्दिक प्रश्न (Addition Word Problem)", task: "रोहन के पास 5 पेंसिल थीं। माँ ने 3 और दीं। अब कुल कितनी? [ 5 + 3 = 8 पेंसिल ]" }
    },
    hw: {
      eng: { task: "Read the story to parents and copy all 3 sentences in neat handwriting." },
      hin: { task: "कहानी अपनी कॉपी में लिखो और एक सुंदर पतंग बनाकर रंग भरो।" },
      math: { task: "हल करो: 1. एक पेड़ पर 6 चिड़िया बैठी थीं, 4 और आ गईं। कुल कितनी चिड़िया? [ __ + __ = __ ]" }
    }
  },
  {
    day: 23,
    title: "दिन 23: Action Words (VERBS: RUN, JUMP), क्रिया शब्द (दौड़ना, खाना), शाब्दिक प्रश्न (Word Problems -)",
    theme: "काम वाले शब्द (Action Verbs)",
    cw: {
      eng: { letter: "Action Words (Verbs)", word: "RUN, JUMP, EAT, SLEEP, READ", phonic: "Daily actions", task: "Match: 🏃 -> RUN, 📖 -> READ, 🍎 -> EAT. Circle the action: 'The boy can JUMP.'" },
      hin: { letter: "काम वाले शब्द (क्रिया)", word: "हँसना, रोना, पढ़ना, लिखना, खेलना", task: "खाली स्थान भरो: राम किताब ________ है (पढ़ता / उड़ता)। बच्चे मैदान में ________ हैं (खेलते)।" },
      math: { concept: "घटाव का शाब्दिक प्रश्न (Subtraction Word Problem)", task: "टोकरी में 9 सेब थे। मीना ने 3 सेब खा लिए। अब टोकरी में कितने बचे? [ 9 - 3 = 6 सेब ]" }
    },
    hw: {
      eng: { task: "Write 5 things you can do: I can read. I can run. I can write..." },
      hin: { task: "सुबह से शाम तक आप क्या-क्या करते हो? 4 काम लिखो (जैसे: जागना, नहाना, पढ़ना, खेलना)।" },
      math: { task: "हल करो: 1. एक दुकान में 12 पतंगें थीं। 4 पतंगें बिक गईं। कितनी बचीं? [ 12 - 4 = __ ]" }
    }
  },
  {
    day: 24,
    title: "दिन 24: Grand Review Drill (महा-पुनरावृत्ति), वर्णमाला व संख्या 1-50 स्पीड टेस्ट",
    theme: "आत्मविश्वास और गति (Speed & Accuracy)",
    cw: {
      eng: { letter: "Speed Phonics & Sight Words", word: "ALL VOWELS DRILL", phonic: "Comprehensive", task: "Spell test: C_T, P_N, S_N, H_N, F_X. Read 10 sight words in 30 seconds." },
      hin: { letter: "स्वर और मात्रा अभ्यास", word: "सभी मात्राओं का मिश्रण", task: "मात्रा पहचानो: क + ा = [  ], क + ि = [  ], क + ी = [  ], क + ु = [  ], क + े = [  ]।" },
      math: { concept: "स्पीड मैथ (1 से 50 अभ्यास)", task: "तेजी से करो: 7+5=__, 14-6=__, 20+15=__, 30-10=__, 42 के बाद = __, 39 से पहले = __." }
    },
    hw: {
      eng: { task: "Write a small paragraph about yourself: 'My name is ___. I study in Class ___.'" },
      hin: { task: "अपने परिवार के सदस्यों के नाम सुंदर लिखावट में लिखो (मात्राओं का ध्यान रखें)।" },
      math: { task: "1 से 50 तक की 10-10 की छलांग लिखो: 10, 20, 30, 40, 50. 5 सवालों की स्वयं परीक्षा लो।" }
    }
  },
  {
    day: 25,
    title: "दिन 25: सेतु कोर्स लेवल-1 सिद्धि परीक्षा एवं स्वर्ण पदक (Graduation)",
    theme: "सफलता एवं प्रमाण पत्र (Gold Medal Milestone)",
    cw: {
      eng: { letter: "Final Mastery Test", word: "Reading, Writing & Phonics", phonic: "100% Basics Mastered", task: "1. Write Aa to Zz neatly. 2. Read passage aloud without stopping. 3. Name 5 colours." },
      hin: { letter: "अंतिम प्रवीणता परीक्षा", word: "वर्ण, मात्रा एवं वाक्य निर्माण", task: "1. अ से ज्ञ तक सही क्रम। 2. पाँच मात्राओं के 2-2 शब्द। 3. तीन सरल वाक्य बिना गलती के लिखो।" },
      math: { concept: "अंतिम गणितीय दक्षता परीक्षा", task: "1. 1 से 50 गिनती व उल्टी गिनती। 2. दो अंकों का जोड़ व घटाव। 3. बड़ी संख्या व समस्या समाधान।" }
    },
    hw: {
      eng: { task: "Decorate your Level-1 Certificate! Read a full storybook page to grandparents/parents." },
      hin: { task: "अपने शिक्षक और माता-पिता को धन्यवाद का एक छोटा संदेश लिखो।" },
      math: { task: "दैनिक जीवन में गणित: अपने घर की 5 वस्तुओं को गिनकर लिखो (कुर्सियाँ, थालियाँ, पंखे, आदि)।" }
    }
  }
];

function buildHtml() {
  let pagesHtml = '';

  curriculum.forEach((c) => {
    pagesHtml += `
    <div class="sheet-a4">
      <!-- TOP WORKSHEET: CLASSWORK (1 HOUR) -->
      <div class="half-worksheet cw-half">
        <div class="header-band cw-band">
          <div class="badge-day">DAY ${c.day} / 25</div>
          <div class="title-cluster">
            <div class="main-title">🌟 सेतु अभ्यासिका (BRIDGE WORKBOOK) • लेवल - 1</div>
            <div class="sub-title">${c.title} • <span class="theme-pill">${c.theme}</span></div>
          </div>
          <div class="badge-type cw-type">
            <span class="icon">🏫</span>
            <div class="type-text">
              <strong>कक्षा कार्य (CW)</strong>
              <small>अवधि: 1 घंटा (Guided)</small>
            </div>
          </div>
        </div>

        <div class="student-meta-strip">
          <div class="meta-item"><strong>विद्यार्थी का नाम:</strong> _______________________</div>
          <div class="meta-item"><strong>कक्षा:</strong> ______</div>
          <div class="meta-item"><strong>दिनांक:</strong> ____________</div>
          <div class="meta-item score-pill"><strong>शिक्षक हस्ताक्षर / ग्रेड:</strong> [ ⭐⭐⭐⭐⭐ ]</div>
        </div>

        <div class="grid-3col">
          <!-- ENGLISH BOX -->
          <div class="subject-card eng-card">
            <div class="subj-head">
              <span class="subj-tag eng-tag">ENGLISH (20 MIN)</span>
              <span class="focus-key">Phonics: ${c.cw.eng.phonic}</span>
            </div>
            <div class="core-highlight">
              <div class="letter-display">${c.cw.eng.letter}</div>
              <div class="word-display">${c.cw.eng.word}</div>
            </div>
            <div class="four-line-track">
              <div class="track-line line-red"></div>
              <div class="track-line line-blue"></div>
              <div class="track-line line-blue dashed"></div>
              <div class="track-line line-red"></div>
              <div class="track-sample">${c.cw.eng.letter} ${c.cw.eng.letter} ${c.cw.eng.letter} ${c.cw.eng.letter}</div>
            </div>
            <div class="task-instruction">
              <strong>कार्य:</strong> ${c.cw.eng.task}
            </div>
          </div>

          <!-- HINDI BOX -->
          <div class="subject-card hin-card">
            <div class="subj-head">
              <span class="subj-tag hin-tag">हिन्दी (20 मिनट)</span>
              <span class="focus-key">वर्ण / शब्द ज्ञान</span>
            </div>
            <div class="core-highlight">
              <div class="letter-display hin-font">${c.cw.hin.letter}</div>
              <div class="word-display hin-font">${c.cw.hin.word}</div>
            </div>
            <div class="hindi-shirorckha-track">
              <div class="shir-line"></div>
              <div class="hin-guide-text">${c.cw.hin.letter} • ${c.cw.hin.letter} • ${c.cw.hin.letter}</div>
              <div class="shir-line-base"></div>
            </div>
            <div class="task-instruction">
              <strong>कार्य:</strong> ${c.cw.hin.task}
            </div>
          </div>

          <!-- MATHS BOX -->
          <div class="subject-card math-card">
            <div class="subj-head">
              <span class="subj-tag math-tag">गणित (20 मिनट)</span>
              <span class="focus-key">${c.cw.math.concept}</span>
            </div>
            <div class="math-problem-box">
              <pre class="math-text">${c.cw.math.task}</pre>
            </div>
          </div>
        </div>

        <div class="footer-tip">
          <span>💡 <strong>शिक्षक निर्देश:</strong> छात्र को स्वयं पेन/पेंसिल चलाने दें। हर सही उत्तर पर मुस्कुरा कर शाबाशी दें।</span>
          <span class="page-stamp">पेज ${c.day * 2 - 1} / 50</span>
        </div>
      </div>

      <!-- CENTER CUTTING LINE (✂) -->
      <div class="cut-divider">
        <span class="scissors">✂</span>
        <span class="cut-label">यहाँ से सीधा काटें (CUT HORIZONTALLY HERE FOR TWO SEPARATE SHEETS)</span>
        <span class="scissors">✂</span>
      </div>

      <!-- BOTTOM WORKSHEET: HOMEWORK (2 HOURS) -->
      <div class="half-worksheet hw-half">
        <div class="header-band hw-band">
          <div class="badge-day hw-day">DAY ${c.day} / 25</div>
          <div class="title-cluster">
            <div class="main-title">🏠 सेतु स्वाध्याय अभ्यास (HOME WORKBOOK) • लेवल - 1</div>
            <div class="sub-title">${c.title} • <span class="theme-pill">स्वतंत्र अभ्यास (Self Study)</span></div>
          </div>
          <div class="badge-type hw-type">
            <span class="icon">🏡</span>
            <div class="type-text">
              <strong>गृह कार्य (HW)</strong>
              <small>अवधि: 2 घंटे (घर पर अभ्यास)</small>
            </div>
          </div>
        </div>

        <div class="student-meta-strip hw-strip">
          <div class="meta-item"><strong>विद्यार्थी:</strong> _______________________</div>
          <div class="meta-item"><strong>दिनांक:</strong> ____________</div>
          <div class="meta-item time-badge">⏱️ कुल समय: 120 मिनट</div>
          <div class="meta-item parent-check">
            <input type="checkbox" /> <strong>अभिभावक ने कार्य देखा</strong> [ हस्ताक्षर: ____________ ]
          </div>
        </div>

        <div class="grid-3col">
          <!-- ENGLISH HW -->
          <div class="subject-card eng-card hw-bg">
            <div class="subj-head">
              <span class="subj-tag eng-tag">ENGLISH HW (30 MIN)</span>
            </div>
            <div class="task-instruction hw-instruction">
              <strong>Home Task:</strong>
              <p>${c.hw.eng.task}</p>
            </div>
            <div class="writing-grid-hw">
              <div class="hw-line"></div>
              <div class="hw-line"></div>
              <div class="hw-line"></div>
            </div>
          </div>

          <!-- HINDI HW -->
          <div class="subject-card hin-card hw-bg">
            <div class="subj-head">
              <span class="subj-tag hin-tag">हिन्दी गृहकार्य (30 मिनट)</span>
            </div>
            <div class="task-instruction hw-instruction">
              <strong>घर का अभ्यास:</strong>
              <p>${c.hw.hin.task}</p>
            </div>
            <div class="writing-grid-hw">
              <div class="hw-line"></div>
              <div class="hw-line"></div>
              <div class="hw-line"></div>
            </div>
          </div>

          <!-- MATHS HW -->
          <div class="subject-card math-card hw-bg">
            <div class="subj-head">
              <span class="subj-tag math-tag">गणित गृहकार्य (60 मिनट)</span>
            </div>
            <div class="task-instruction hw-instruction">
              <strong>गणित अभ्यास:</strong>
              <p>${c.hw.math.task}</p>
            </div>
            <div class="math-scratch-pad">
              <span class="scratch-label">रफ कार्य / हल के लिए जगह:</span>
            </div>
          </div>
        </div>

        <div class="footer-tip hw-footer">
          <span>👨‍👩‍👧 <strong>अभिभावक ध्यान दें:</strong> बच्चे को प्रतिदिन नियमित 2 घंटे अभ्यास कराएं। पूरा होने पर हस्ताक्षर करें।</span>
          <span class="page-stamp">पेज ${c.day * 2} / 50</span>
        </div>
      </div>
    </div>
    `;
  });

  return `<!DOCTYPE html>
<html lang="hi">
<head>
<meta charset="UTF-8">
<title>NextSem Bridge Workbook Level-1 (50 Pages Printable)</title>
<link href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@500;600;700;800&family=Nunito:wght@600;700;800;900&display=swap" rel="stylesheet">
<style>
  @page {
    size: A4 portrait;
    margin: 0;
  }
  * {
    box-sizing: border-box;
    -webkit-print-color-adjust: exact !important;
    print-color-adjust: exact !important;
  }
  body {
    margin: 0;
    padding: 0;
    background: #e2e8f0;
    font-family: 'Nunito', 'Baloo 2', -apple-system, sans-serif;
    color: #0f172a;
    line-height: 1.35;
  }

  .sheet-a4 {
    width: 210mm;
    height: 297mm;
    margin: 0 auto 15mm auto;
    background: #ffffff;
    box-shadow: 0 10px 30px rgba(0,0,0,0.18);
    position: relative;
    page-break-after: always;
    page-break-inside: avoid;
    overflow: hidden;
    display: flex;
    flex-direction: column;
  }

  /* Half Worksheet: EXACT 148.5mm - cut line adjustment */
  .half-worksheet {
    width: 210mm;
    height: 145.5mm;
    padding: 6mm 8mm;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    box-sizing: border-box;
    background: #ffffff;
  }

  /* CENTER CUTTING DIVIDER */
  .cut-divider {
    height: 6mm;
    width: 210mm;
    display: flex;
    align-items: center;
    justify-content: center;
    border-top: 2px dashed #94a3b8;
    background: #f8fafc;
    color: #475569;
    font-size: 8pt;
    font-weight: 700;
    letter-spacing: 0.5px;
    user-select: none;
  }
  .cut-divider .scissors {
    font-size: 11pt;
    margin: 0 8px;
    transform: rotate(90deg);
  }

  /* HEADER BAND */
  .header-band {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 4px 10px;
    border-radius: 8px;
    border: 1.5px solid #cbd5e1;
    margin-bottom: 4px;
  }
  .cw-band {
    background: linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%);
    border-color: #3b82f6;
  }
  .hw-band {
    background: linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%);
    border-color: #10b981;
  }

  .badge-day {
    background: #1e3a8a;
    color: #ffffff;
    font-weight: 900;
    font-size: 11pt;
    padding: 3px 8px;
    border-radius: 6px;
    letter-spacing: 0.5px;
    white-space: nowrap;
  }
  .hw-day {
    background: #065f46;
  }

  .title-cluster {
    flex: 1;
    text-align: center;
    padding: 0 8px;
  }
  .main-title {
    font-family: 'Baloo 2', sans-serif;
    font-size: 11pt;
    font-weight: 800;
    color: #0f172a;
    letter-spacing: -0.2px;
  }
  .sub-title {
    font-size: 8pt;
    font-weight: 600;
    color: #334155;
  }
  .theme-pill {
    background: #ffffff;
    padding: 1px 6px;
    border-radius: 10px;
    border: 1px solid #94a3b8;
    font-weight: 700;
    color: #0369a1;
  }

  .badge-type {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 3px 8px;
    border-radius: 6px;
    border: 1px solid #94a3b8;
  }
  .cw-type {
    background: #dbeafe;
    border-color: #2563eb;
  }
  .hw-type {
    background: #dcfce7;
    border-color: #059669;
  }
  .badge-type .icon {
    font-size: 14pt;
  }
  .type-text strong {
    display: block;
    font-size: 8.5pt;
    color: #0f172a;
    line-height: 1.1;
  }
  .type-text small {
    font-size: 6.8pt;
    color: #475569;
    font-weight: 700;
  }

  /* STUDENT STRIP */
  .student-meta-strip {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 7.8pt;
    background: #f8fafc;
    border: 1px solid #e2e8f0;
    border-radius: 6px;
    padding: 3px 8px;
    margin-bottom: 5px;
  }
  .hw-strip {
    background: #fafaf9;
    border-color: #e7e5e4;
  }
  .score-pill {
    background: #fef08a;
    padding: 1px 6px;
    border-radius: 4px;
    border: 1px solid #eab308;
    color: #713f12;
  }
  .time-badge {
    background: #e0e7ff;
    color: #3730a3;
    padding: 1px 6px;
    border-radius: 4px;
    font-weight: 700;
  }
  .parent-check {
    display: flex;
    align-items: center;
    gap: 4px;
  }

  /* 3 COLUMN SUBJECT GRID */
  .grid-3col {
    display: grid;
    grid-template-columns: 1fr 1fr 1.05fr;
    gap: 6px;
    flex: 1;
    min-height: 0;
  }

  .subject-card {
    border-radius: 8px;
    border: 1.5px solid #cbd5e1;
    padding: 5px 7px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    background: #ffffff;
  }
  .eng-card {
    border-color: #38bdf8;
    background: #f0f9ff;
  }
  .hin-card {
    border-color: #fb923c;
    background: #fff7ed;
  }
  .math-card {
    border-color: #a855f7;
    background: #faf5ff;
  }

  .hw-bg {
    background: #ffffff !important;
  }

  .subj-head {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px dashed #cbd5e1;
    padding-bottom: 3px;
    margin-bottom: 4px;
  }
  .subj-tag {
    font-size: 7.5pt;
    font-weight: 900;
    padding: 1px 6px;
    border-radius: 4px;
    letter-spacing: 0.3px;
  }
  .eng-tag { background: #0284c7; color: white; }
  .hin-tag { background: #ea580c; color: white; }
  .math-tag { background: #9333ea; color: white; }

  .focus-key {
    font-size: 6.8pt;
    color: #475569;
    font-weight: 700;
  }

  .core-highlight {
    display: flex;
    align-items: center;
    justify-content: space-around;
    background: #ffffff;
    border: 1px solid #cbd5e1;
    border-radius: 6px;
    padding: 2px 4px;
    margin-bottom: 4px;
  }
  .letter-display {
    font-size: 14pt;
    font-weight: 900;
    color: #1e293b;
  }
  .word-display {
    font-size: 8.5pt;
    font-weight: 800;
    color: #0369a1;
  }
  .hin-font {
    font-family: 'Baloo 2', sans-serif;
    color: #c2410c;
  }

  /* 4-Line English Track */
  .four-line-track {
    background: #ffffff;
    border: 1px solid #e2e8f0;
    border-radius: 4px;
    padding: 4px 6px;
    position: relative;
    height: 26px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    margin-bottom: 4px;
  }
  .track-line {
    width: 100%;
    height: 1px;
  }
  .line-red { background: #ef4444; }
  .line-blue { background: #3b82f6; }
  .line-blue.dashed { border-top: 1px dashed #3b82f6; background: transparent; }
  .track-sample {
    position: absolute;
    top: 3px;
    left: 10px;
    font-size: 13pt;
    font-weight: 700;
    color: #94a3b8;
    letter-spacing: 12px;
    font-family: 'Nunito', sans-serif;
  }

  /* Hindi Shirorekha Track */
  .hindi-shirorckha-track {
    background: #ffffff;
    border: 1px solid #fed7aa;
    border-radius: 4px;
    padding: 3px 6px;
    position: relative;
    height: 26px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    margin-bottom: 4px;
  }
  .shir-line { width: 100%; height: 1.5px; background: #ea580c; }
  .shir-line-base { width: 100%; height: 1px; background: #fdba74; border-top: 1px dashed #fdba74; }
  .hin-guide-text {
    font-family: 'Baloo 2', sans-serif;
    font-size: 11pt;
    font-weight: 700;
    color: #9a3412;
    text-align: center;
    letter-spacing: 10px;
  }

  /* Math Problem Box */
  .math-problem-box {
    background: #ffffff;
    border: 1px solid #e9d5ff;
    border-radius: 6px;
    padding: 4px 6px;
    flex: 1;
    display: flex;
    align-items: center;
  }
  .math-text {
    margin: 0;
    font-family: 'Nunito', monospace;
    font-size: 7.8pt;
    font-weight: 700;
    color: #1e1b4b;
    white-space: pre-wrap;
    line-height: 1.35;
  }

  /* Task instructions */
  .task-instruction {
    font-size: 7.2pt;
    color: #334155;
    background: #f8fafc;
    border: 1px solid #e2e8f0;
    border-radius: 4px;
    padding: 3px 5px;
    margin-top: auto;
  }
  .hw-instruction {
    font-size: 7.8pt;
    line-height: 1.35;
    background: #fafaf9;
    padding: 5px;
    border-radius: 5px;
    border: 1px solid #e7e5e4;
    min-height: 52px;
  }
  .hw-instruction p {
    margin: 2px 0 0 0;
    color: #1c1917;
  }

  /* HW Lines & Scratchpad */
  .writing-grid-hw {
    margin-top: 5px;
    display: flex;
    flex-direction: column;
    gap: 9px;
  }
  .hw-line {
    border-bottom: 1px dashed #94a3b8;
    width: 100%;
    height: 1px;
  }
  .math-scratch-pad {
    margin-top: 5px;
    border: 1px dashed #c084fc;
    background: #faf5ff;
    border-radius: 4px;
    height: 38px;
    padding: 2px 4px;
  }
  .scratch-label {
    font-size: 6.5pt;
    color: #7e22ce;
    font-style: italic;
    font-weight: 700;
  }

  /* FOOTER */
  .footer-tip {
    font-size: 6.8pt;
    color: #475569;
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-top: 1px solid #e2e8f0;
    padding-top: 2px;
    margin-top: 4px;
  }
  .hw-footer {
    border-color: #cbd5e1;
    color: #0f172a;
    font-weight: 600;
  }
  .page-stamp {
    font-weight: 900;
    font-size: 7.5pt;
    background: #e2e8f0;
    padding: 1px 6px;
    border-radius: 4px;
    color: #1e293b;
  }
</style>
</head>
<body>
${pagesHtml}
</body>
</html>`;
}

const outHtmlPath = path.join(__dirname, 'level1_bridge_workbook_50pages_2up_A4.html');
const outPdfPath = path.join(__dirname, 'level1_bridge_workbook_50pages_2up_A4.pdf');

fs.writeFileSync(outHtmlPath, buildHtml(), 'utf8');
console.log(`HTML generated successfully at: ${outHtmlPath}`);

// Compile to PDF via Chrome headless
const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const chromeCmd = `"${chromePath}" --headless=new --disable-gpu --no-pdf-header-footer --print-to-pdf="${outPdfPath}" "${outHtmlPath}"`;

console.log('Rendering 50-page PDF via Chrome headless...');
try {
  execSync(chromeCmd);
  console.log(`SUCCESS! 50-Page PDF created at: ${outPdfPath}`);
  const stats = fs.statSync(outPdfPath);
  console.log(`PDF File Size: ${(stats.size / (1024 * 1024)).toFixed(2)} MB`);
} catch (err) {
  console.error('Error generating PDF:', err);
}
