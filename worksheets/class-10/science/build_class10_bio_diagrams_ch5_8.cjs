const fs = require("fs");
const path = require("path");
const cp = require("child_process");
const QRCode = require("c:\\Users\\Manoj\\nextsemorg\\ncert.nextsem.online\\node_modules\\qrcode");

const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const CROP_DIR = "C:/Users/Manoj/.gemini/antigravity/brain/3ae888fe-e94b-4467-b784-ad5deda772d5/scratch/jesc_ch5_8_crops";
const OUT_DIR = "C:\\Users\\Manoj\\.gemini\\antigravity\\brain\\3ae888fe-e94b-4467-b784-ad5deda772d5\\scratch";
const DRIVE_PDF_URL = "https://drive.google.com/file/d/1fZoJ1M9uy35wwJdnB_ys6JwjmmhkjKFy/view";

const logoSvg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="18" height="18" style="vertical-align: middle; flex-shrink: 0;">
  <rect x="6" y="6" width="88" height="88" rx="20" fill="#0f172a" stroke="#04AA6D" stroke-width="4" />
  <path d="M 26 72 V 28 L 48 72 V 28" fill="none" stroke="#04AA6D" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M 76 38 C 76 27, 56 27, 56 39 C 56 50, 76 50, 76 62 C 76 73, 56 73, 56 64" fill="none" stroke="#FFFFFF" stroke-width="9" stroke-linecap="round" />
</svg>`;

const DIAGRAMS = [
  {
    ch: "Ch 5: Life Processes", chHi: "अध्याय 5: जैव प्रक्रम", fig: "Fig. 5.3",
    title: "Open and Closed Stomatal Pore", titleHi: "खुला तथा बंद रंध्र (Stomata)",
    img: "fig5_3_stomata.png",
    labels: [
      ["Guard cells", "Swell when water enters (opening pore) and shrink when water leaves (closing pore)."],
      ["Stomatal pore", "Tiny pore on leaf surface for CO₂/O₂ gas exchange and transpiration (water vapour loss)."],
      ["Chloroplast", "Green plastids in guard cells that perform photosynthesis and regulate turgor pressure."]
    ],
    labelsHi: [
      ["द्वार कोशिकाएँ (Guard cells)", "जल प्रवेश करने पर फूलती हैं (रंध्र खुलता है) और जल निकलने पर सिकुड़ती हैं (रंध्र बंद होता है)।"],
      ["रंध्र छिद्र (Stomatal pore)", "पत्ती की सतह पर सूक्ष्म छिद्र जो गैसों के आदान-प्रदान (CO₂/O₂) और वाष्पोत्सर्जन में सहायक है।"],
      ["हरितलवक (Chloroplast)", "द्वार कोशिकाओं में प्रकाश-संश्लेषण करता है और स्फीति दाब को नियंत्रित करता है।"]
    ],
    tip: "Guard cells have thicker inner walls; turgidity opens stomata, flaccidity closes them.",
    tipHi: "द्वार कोशिकाओं की आंतरिक भित्ति मोटी होती है; जल आने (स्फीति) से रंध्र खुलते हैं और जल जाने से बंद होते हैं।"
  },
  {
    ch: "Ch 5: Life Processes", chHi: "अध्याय 5: जैव प्रक्रम", fig: "Fig. 5.6",
    title: "Human Alimentary Canal (Digestive System)", titleHi: "मानव आहार नाल (पाचन तंत्र)",
    img: "fig5_6_alimentary.png",
    labels: [
      ["Mouth & Tongue", "Teeth crush food; salivary amylase digests starch into sugar."],
      ["Oesophagus", "Carries food to stomach by rhythmic peristaltic movements."],
      ["Stomach", "Secretes HCl (acidic medium), Pepsin (digests protein), and Mucus (protects lining)."],
      ["Liver & Gall bladder", "Liver makes bile (stored in gall bladder) to emulsify fats & make food alkaline."],
      ["Pancreas", "Secretes Trypsin (proteins), Lipase (fats), and Amylase (carbs)."],
      ["Small & Large intestine", "Small intestine: complete digestion & absorption (villi). Large intestine: absorbs water."]
    ],
    labelsHi: [
      ["मुख एवं जीभ", "दाँत भोजन चबाते हैं; लार एमाइलेज स्टार्च को शर्करा में बदलता है।"],
      ["ग्रसिका (Oesophagus)", "क्रमाकुंचन गति द्वारा भोजन को मुख से आमाशय तक पहुँचाती है।"],
      ["आमाशय (Stomach)", "HCl (अम्लीय माध्यम), पेप्सिन (प्रोटीन पाचन) और श्लेष्मा (आंतरिक सुरक्षा) स्रावित करता है।"],
      ["यकृत एवं पित्ताशय", "यकृत पित्त रस बनाता है (पित्ताशय में संग्रहित) जो वसा का इमल्सीकरण करता है।"],
      ["अग्न्याशय (Pancreas)", "ट्रिप्सिन (प्रोटीन), लाइपेज (वसा) और एमाइलेज (कार्बोहाइड्रेट) स्रावित करता है।"],
      ["क्षुद्रांत्र एवं बृहदांत्र", "क्षुद्रांत्र में पूर्ण पाचन व अवशोषण (दीर्घरोम); बृहदांत्र में जल का अवशोषण होता है।"]
    ],
    tip: "Herbivores have a longer small intestine (for cellulose) than carnivores (shorter for meat).",
    tipHi: "शाकाहारी जंतुओं की क्षुद्रांत्र (सेल्यूलोज़ पाचन हेतु) मांसाहारी जंतुओं की तुलना में लंबी होती है।"
  },
  {
    ch: "Ch 5: Life Processes", chHi: "अध्याय 5: जैव प्रक्रम", fig: "Fig. 5.9",
    title: "Human Respiratory System", titleHi: "मानव श्वसन तंत्र",
    img: "fig5_9_respiratory.png",
    labels: [
      ["Nasal passage", "Filters dust using fine hairs & mucus, and warms/moistens inhaled air."],
      ["Pharynx & Larynx", "Pharynx is common air-food passage; Larynx (voice box) produces sound."],
      ["Trachea & Cartilage rings", "Windpipe; C-shaped cartilage rings prevent trachea from collapsing."],
      ["Bronchi & Bronchioles", "Branching air tubes inside lungs leading to alveolar sacs."],
      ["Alveoli", "Balloon-like sacs with blood capillaries providing large surface area for O₂/CO₂ exchange."],
      ["Ribs & Diaphragm", "Ribs lift up & diaphragm flattens during inhalation to expand chest cavity."]
    ],
    labelsHi: [
      ["नासा द्वार", "महीन बाल और श्लेष्मा धूल छानते हैं तथा वायु को गर्म व नम बनाते हैं।"],
      ["ग्रसनी एवं कंठ", "ग्रसनी वायु-भोजन का साझा मार्ग; कंठ (Larynx) ध्वनि उत्पन्न करता है।"],
      ["श्वासनली व उपास्थि वलय", "वायु नली; C-आकार के उपास्थि वलय श्वासनली को पिचकने से बचाते हैं।"],
      ["श्वसनी व श्वसनिका", "फेफड़ों के भीतर विभाजित वायु नलिकाएँ जो कूपिका तक जाती हैं।"],
      ["कूपिका (Alveoli)", "गुब्बारे जैसी रचनाएँ जिनमें रुधिर केशिकाएँ O₂ और CO₂ का विनिमय करती हैं।"],
      ["पसलियाँ व डायाफ्राम", "अंतःश्वसन में पसलियाँ ऊपर उठती हैं और डायाफ्राम चपटा होकर वक्ष गुहा बढ़ाता है।"]
    ],
    tip: "Haemoglobin in RBCs carries O₂; CO₂ is mostly transported dissolved in blood plasma.",
    tipHi: "हीमोग्लोबिन O₂ का परिवहन करता है; CO₂ मुख्यतः रुधिर प्लाज्मा में घुलित अवस्था में जाती है।"
  },
  {
    ch: "Ch 5: Life Processes", chHi: "अध्याय 5: जैव प्रक्रम", fig: "Fig. 5.10",
    title: "Human Heart (Schematic Sectional View)", titleHi: "मानव हृदय (अनुप्रस्थ काट)",
    img: "fig5_10_heart.png",
    labels: [
      ["Vena Cava", "Brings deoxygenated blood from upper & lower body into right atrium."],
      ["Right atrium & ventricle", "Receives deoxygenated blood and pumps it to lungs via pulmonary artery."],
      ["Pulmonary arteries & veins", "Arteries carry deoxygenated blood to lungs; veins bring oxygenated blood to left atrium."],
      ["Left atrium & ventricle", "Receives oxygenated blood; thick-walled left ventricle pumps it to entire body."],
      ["Aorta", "Largest artery carrying oxygenated blood from left ventricle to all body organs."],
      ["Septum", "Dividing muscular wall preventing mixing of oxygenated and deoxygenated blood."]
    ],
    labelsHi: [
      ["महाशिरा (Vena Cava)", "ऊपरी व निचले शरीर से विऑक्सीजनित रुधिर दाएँ आलिंद में लाती है।"],
      ["दायाँ आलिंद व निलय", "विऑक्सीजनित रुधिर प्राप्त कर फुफ्फुस धमनी द्वारा फेफड़ों में पंप करते हैं।"],
      ["फुफ्फुस धमनी व शिरा", "धमनी फेफड़ों तक अशुद्ध रक्त ले जाती है; शिरा शुद्ध रक्त बाएँ आलिंद में लाती है।"],
      ["बायाँ आलिंद व निलय", "शुद्ध रक्त प्राप्त करते हैं; मोटी भित्ति वाला बायाँ निलय पूरे शरीर में रक्त पंप करता है।"],
      ["महाधमनी (Aorta)", "सबसे बड़ी धमनी जो बाएँ निलय से ऑक्सीजनित रुधिर शरीर के सभी अंगों तक ले जाती है।"],
      ["विभाजिका (Septum)", "मांसल दीवार जो शुद्ध और अशुद्ध रुधिर को आपस में मिलने से रोकती है।"]
    ],
    tip: "Ventricles have thicker muscular walls than atria because they pump blood under high pressure.",
    tipHi: "निलय की पेशीय भित्ति आलिंद से मोटी होती है क्योंकि उन्हें उच्च दाब पर रक्त पंप करना होता है।"
  },
  {
    ch: "Ch 5: Life Processes", chHi: "अध्याय 5: जैव प्रक्रम", fig: "Fig. 5.11",
    title: "Double Circulation (O₂ & CO₂ Transport)", titleHi: "दोहरा परिसंचरण (O₂ व CO₂ परिवहन)",
    img: "fig5_11_circ.png",
    labels: [
      ["Lung capillaries", "Site of gas exchange: blood releases CO₂ and picks up O₂."],
      ["Pulmonary circulation", "Right ventricle → Pulmonary artery → Lungs → Pulmonary vein → Left atrium."],
      ["Systemic circulation", "Left ventricle → Aorta → Body capillaries → Vena cava → Right atrium."],
      ["Artery vs Vein", "Arteries: thick elastic walls (high pressure). Veins: valves prevent backflow."]
    ],
    labelsHi: [
      ["फुफ्फुस केशिकाएँ", "गैस विनिमय स्थल: रुधिर CO₂ छोड़ता है और O₂ ग्रहण करता है।"],
      ["फुफ्फुसीय परिसंचरण", "दायाँ निलय → फुफ्फुस धमनी → फेफड़े → फुफ्फुस शिरा → बायाँ आलिंद।"],
      ["दैहिक परिसंचरण", "बायाँ निलय → महाधमनी → शरीर केशिकाएँ → महाशिरा → दायाँ आलिंद।"],
      ["धमनी बनाम शिरा", "धमनी: मोटी लचीली भित्ति (उच्च दाब)। शिरा: वाल्व रक्त को उल्टा बहने से रोकते हैं।"]
    ],
    tip: "Birds & mammals need double circulation for high O₂ supply to maintain constant body temperature.",
    tipHi: "पक्षी व स्तनधारी शरीर का तापमान स्थिर रखने हेतु अधिक O₂ के लिए दोहरा परिसंचरण उपयोग करते हैं।"
  },
  {
    ch: "Ch 5: Life Processes", chHi: "अध्याय 5: जैव प्रक्रम", fig: "Fig. 5.13",
    title: "Excretory System in Human Beings", titleHi: "मानव उत्सर्जन तंत्र",
    img: "fig5_13_excretory.png",
    labels: [
      ["Left & Right Kidneys", "Bean-shaped organs filtering nitrogenous wastes (urea) and excess water from blood."],
      ["Renal artery & vein", "Renal artery brings blood with urea to kidney; renal vein carries filtered blood out."],
      ["Ureters", "Pair of tubes carrying urine from kidneys to urinary bladder."],
      ["Urinary bladder & Urethra", "Bladder stores urine temporarily; Urethra expels urine under nervous control."]
    ],
    labelsHi: [
      ["बायाँ एवं दायाँ वृक्क (Kidneys)", "सेम के बीज जैसे अंग जो रुधिर से यूरिया व अतिरिक्त जल को छानते हैं।"],
      ["वृक्क धमनी व शिरा", "धमनी यूरिया-युक्त रक्त वृक्क में लाती है; शिरा शुद्ध रक्त बाहर ले जाती है।"],
      ["मूत्रवाहिनी (Ureters)", "दो नलिकाएँ जो दोनों वृक्कों से मूत्र को मूत्राशय तक ले जाती हैं।"],
      ["मूत्राशय व मूत्रमार्ग", "मूत्राशय अस्थायी रूप से मूत्र संग्रह करता है; मूत्रमार्ग द्वारा बाहर निकाला जाता है।"]
    ],
    tip: "Left kidney sits slightly higher than the right kidney due to the liver above the right kidney.",
    tipHi: "दाईं ओर यकृत होने के कारण बायाँ वृक्क दाएँ वृक्क से थोड़ा ऊपर स्थित होता है।"
  },
  {
    ch: "Ch 5: Life Processes", chHi: "अध्याय 5: जैव प्रक्रम", fig: "Fig. 5.14",
    title: "Structure of a Nephron (Filtration Unit)", titleHi: "वृक्काणु (Nephron) की संरचना",
    img: "fig5_14_nephron.png",
    labels: [
      ["Renal artery branch", "Brings blood containing urea, glucose, salts, and water into glomerulus."],
      ["Glomerulus", "Cluster of thin-walled capillaries performing ultrafiltration under pressure."],
      ["Bowman's capsule", "Cup-shaped structure collecting the initial glomerular filtrate."],
      ["Tubular part of nephron", "Selectively reabsorbs glucose, amino acids, salts, and required water."],
      ["Collecting duct", "Collects final urine from nephrons and empties it into the ureter."]
    ],
    labelsHi: [
      ["वृक्क धमनी शाखा", "यूरिया, ग्लूकोज़, लवण और जल युक्त रुधिर को केशिकागुच्छ में लाती है।"],
      ["केशिकागुच्छ (Glomerulus)", "पतली भित्ति वाली केशिकाओं का गुच्छा जो उच्च दाब पर सूक्ष्म निस्पंदन करता है।"],
      ["बोमन संपुट", "कप के आकार की रचना जो प्रारंभिक निस्पंद (filtrate) को एकत्र करती है।"],
      ["वृक्काणु का नलिकाकार भाग", "ग्लूकोज़, अमीनो अम्ल, लवण व आवश्यक जल का चयनात्मक पुनःअवशोषण करता है।"],
      ["संग्राहक वाहिनी", "अनेक वृक्काणुओं से अंतिम मूत्र एकत्र कर मूत्रवाहिनी में भेजती है।"]
    ],
    tip: "~180 L initial filtrate forms daily, but only 1–2 L is excreted due to tubular reabsorption.",
    tipHi: "प्रतिदिन ~180 लीटर आरंभिक निस्पंद बनता है, पर पुनःअवशोषण के कारण केवल 1–2 लीटर मूत्र उत्सर्जित होता है।"
  },
  {
    ch: "Ch 6: Control & Coordination", chHi: "अध्याय 6: नियंत्रण एवं समन्वय", fig: "Fig. 6.1",
    title: "Structure of Neuron & Neuromuscular Junction", titleHi: "तंत्रिका कोशिका (न्यूरॉन) व तंत्रिकापेशी संधि",
    img: "fig6_1_neuron.png",
    labels: [
      ["Dendrite", "Acquires information/stimulus and initiates an electrical impulse."],
      ["Cell body & Nucleus", "Contains cytoplasm & nucleus; passes impulse from dendrite to axon."],
      ["Axon", "Long fibre conducting electrical impulse away from cell body."],
      ["Nerve ending", "Converts electrical impulse into chemical signal across synapse."],
      ["Neuromuscular junction", "Synapse between axon ending and muscle fibre triggering contraction."]
    ],
    labelsHi: [
      ["द्रुमिका (Dendrite)", "सूचना/उद्दीपन ग्रहण करती है और विद्युत आवेग उत्पन्न करती है।"],
      ["कोशिकाकाय व केंद्रक", "कोशिकाद्रव्य व केंद्रक युक्त भाग जो आवेग को एक्सॉन तक भेजता है।"],
      ["तंत्रिकाक्ष (Axon)", "लंबा तंतु जो विद्युत आवेग को कोशिकाकाय से दूर आगे ले जाता है।"],
      ["तंत्रिका का अंतिम सिरा", "सिनेप्स पर विद्युत आवेग को रासायनिक संकेत में बदलता है।"],
      ["तंत्रिकापेशी संधि", "न्यूरॉन व पेशी तंतु के बीच की संधि जो पेशी संकुचन शुरू करती है।"]
    ],
    tip: "Impulse travels one-way: Dendrite → Cell body → Axon → Nerve ending → Synapse.",
    tipHi: "आवेग एक ही दिशा में चलता है: द्रुमिका → कोशिकाकाय → एक्सॉन → अंतिम सिरा → सिनेप्स।"
  },
  {
    ch: "Ch 6: Control & Coordination", chHi: "अध्याय 6: नियंत्रण एवं समन्वय", fig: "Fig. 6.2",
    title: "Reflex Arc", titleHi: "प्रतिवर्ती चाप (Reflex Arc)",
    img: "fig6_2_reflex.png",
    labels: [
      ["Receptors in skin", "Detect heat/pain stimulus and generate an electrical impulse."],
      ["Sensory neuron", "Carries sensory impulse from skin receptors to spinal cord (CNS)."],
      ["Relay neuron", "Connects sensory & motor neurons in spinal cord for instant reflex."],
      ["Motor neuron", "Carries motor command from spinal cord to effector muscle."],
      ["Effector (Arm muscle)", "Contracts immediately to pull hand away; message also goes to brain."]
    ],
    labelsHi: [
      ["त्वचा में ग्राही (Receptors)", "ऊष्मा/दर्द का उद्दीपन ग्रहण कर विद्युत आवेग उत्पन्न करते हैं।"],
      ["संवेदी तंत्रिका कोशिका", "आवेग को ग्राही से मेरुरज्जु (CNS) तक ले जाती है।"],
      ["प्रतिसारण (Relay) न्यूरॉन", "मेरुरज्जु में संवेदी व प्रेरक न्यूरॉन को जोड़कर त्वरित प्रतिक्रिया कराता है।"],
      ["प्रेरक तंत्रिका कोशिका", "मेरुरज्जु से आदेश को कार्यकारी पेशी तक पहुँचाती है।"],
      ["कार्यकर (हाथ की पेशी)", "तुरंत सिकुड़कर हाथ हटाती है; साथ ही मस्तिष्क को भी सूचना भेजी जाती है।"]
    ],
    tip: "Reflex arcs evolved for instant survival action without waiting for slow brain thinking.",
    tipHi: "प्रतिवर्ती चाप मस्तिष्क के धीमे सोचने की प्रतीक्षा किए बिना त्वरित सुरक्षा के लिए विकसित हुए हैं।"
  },
  {
    ch: "Ch 6: Control & Coordination", chHi: "अध्याय 6: नियंत्रण एवं समन्वय", fig: "Fig. 6.3",
    title: "Human Brain", titleHi: "मानव मस्तिष्क",
    img: "fig6_3_brain.png",
    labels: [
      ["Cranium (Skull)", "Bony box protecting the brain along with cerebrospinal fluid."],
      ["Fore-Brain (Cerebrum)", "Main thinking part; memory, sight, hearing, voluntary actions & hunger."],
      ["Hypothalamus & Pituitary", "Regulates temperature/hunger and controls master Pituitary gland."],
      ["Mid-brain", "Controls involuntary reflex movements of head, neck, and eye pupil."],
      ["Hind-brain: Pons & Medulla", "Medulla controls involuntary actions: BP, heartbeat, salivation, vomiting."],
      ["Hind-brain: Cerebellum", "Controls precision of voluntary actions (walking, cycling) & body balance."]
    ],
    labelsHi: [
      ["कपाल (Cranium / Skull)", "अस्थियों का सुरक्षा कवच जो प्रमस्तिष्क द्रव के साथ मस्तिष्क की रक्षा करता है।"],
      ["अग्र-मस्तिष्क (प्रमस्तिष्क)", "मुख्य सोचने वाला भाग; स्मृति, दृष्टि, श्रवण, ऐच्छिक क्रियाएँ व भूख केंद्र।"],
      ["हाइपोथैलेमस व पीयूष ग्रंथि", "तापमान/भूख नियंत्रित करता है व मास्टर पीयूष ग्रंथि को नियंत्रित करता है।"],
      ["मध्य-मस्तिष्क", "सिर, गर्दन व आँख की पुतली की अनैच्छिक प्रतिवर्ती क्रियाएँ नियंत्रित करता है।"],
      ["पोंस व मेडुला (पश्च-मस्तिष्क)", "मेडुला अनैच्छिक क्रियाएँ (रक्तदाब, हृदय धड़कन, लार आना, वमन) नियंत्रित करता है।"],
      ["अनुमस्तिष्क (Cerebellum)", "ऐच्छिक क्रियाओं की परिशुद्धि (सीधे चलना, साइकिल चलाना) व शरीर संतुलन बनाता है।"]
    ],
    tip: "Medulla = involuntary actions (BP, vomiting); Cerebellum = posture, balance & precision.",
    tipHi: "मेडुला = अनैच्छिक क्रियाएँ (BP, वमन); अनुमस्तिष्क = शरीर का संतुलन व परिशुद्धि।"
  },
  {
    ch: "Ch 6: Control & Coordination", chHi: "अध्याय 6: नियंत्रण एवं समन्वय", fig: "Fig. 6.7",
    title: "Endocrine Glands in Human Beings", titleHi: "मानव में अंतःस्रावी ग्रंथियाँ",
    img: "fig6_7_endocrine.png",
    labels: [
      ["Hypothalamus & Pituitary", "Growth Hormone regulates growth (deficiency → dwarfism, excess → gigantism)."],
      ["Thyroid gland", "Needs iodine to make Thyroxin for metabolism (deficiency → goitre)."],
      ["Pancreas", "Secretes Insulin to regulate/lower blood sugar level (deficiency → diabetes)."],
      ["Adrenal glands", "Secrete Adrenaline ('fight or flight'): boosts heartbeat & breathing rate."],
      ["Testis & Ovary", "Testis → Testosterone (male puberty); Ovary → Oestrogen (female puberty)."]
    ],
    labelsHi: [
      ["हाइपोथैलेमस व पीयूष ग्रंथि", "वृद्धि हॉर्मोन स्रावित करती है (कमी → बौनापन, अधिकता → भीमकायता)।"],
      ["थायरॉइड (अवटु) ग्रंथि", "थायरॉक्सिन बनाने हेतु आयोडीन आवश्यक है (कमी से गॉयटर/घेंघा रोग)।"],
      ["अग्न्याशय (Pancreas)", "इंसुलिन स्रावित कर रक्त शर्करा नियंत्रित करता है (कमी से मधुमेह/Diabetes)।"],
      ["अधिवृक्क (Adrenal) ग्रंथि", "एड्रीनलीन स्रावित करती है: आपातकाल में हृदय गति व श्वसन दर बढ़ाती है।"],
      ["वृषण व अंडाशय", "वृषण → टेस्टोस्टेरॉन (नर यौवन); अंडाशय → एस्ट्रोजन (मादा यौवन लक्षण)।"]
    ],
    tip: "Feedback mechanism controls timing and quantity of hormone secretion.",
    tipHi: "पुनर्भरण क्रियाविधि (Feedback mechanism) हॉर्मोन स्राव के समय व मात्रा को नियंत्रित करती है।"
  },
  {
    ch: "Ch 7: Reproduction", chHi: "अध्याय 7: जीव जनन कैसे करते हैं", fig: "Fig. 7.3",
    title: "Regeneration in Planaria", titleHi: "प्लेनेरिया में पुनरुद्भवन (Regeneration)",
    img: "fig7_3_planaria.png",
    labels: [
      ["Cut body pieces", "If Planaria is cut into many pieces, each piece can grow into a complete organism."],
      ["Specialised cells", "Proliferate rapidly to form a mass of cells, then differentiate into tissues/organs."],
      ["Exam Distinction", "Regeneration is NOT true reproduction; organisms do not depend on being cut to reproduce."]
    ],
    labelsHi: [
      ["कटे हुए शरीर के टुकड़े", "प्लेनेरिया को कई टुकड़ों में काटने पर प्रत्येक टुकड़ा पूर्ण जीव में विकसित हो जाता है।"],
      ["विशिष्ट कोशिकाएँ", "तेजी से विभाजन कर कोशिकाओं का समूह बनाती हैं जो विभेदित होकर अंग बनाती हैं।"],
      ["परीक्षा अंतर", "पुनरुद्भवन वास्तविक जनन नहीं है; जीव जनन के लिए काटे जाने पर निर्भर नहीं रहते।"]
    ],
    tip: "Planaria & Hydra can regenerate; Amoeba & Leishmania reproduce by binary fission.",
    tipHi: "प्लेनेरिया व हाइड्रा में पुनरुद्भवन होता है; अमीबा व लेस्मानिया में द्विखंडन होता है।"
  },
  {
    ch: "Ch 7: Reproduction", chHi: "अध्याय 7: जीव जनन कैसे करते हैं", fig: "Fig. 7.4",
    title: "Budding in Hydra", titleHi: "हाइड्रा में मुकुलन (Budding)",
    img: "fig7_4_hydra.png",
    labels: [
      ["Parent Hydra body", "Multicellular freshwater organism with regenerative cells."],
      ["Bud", "Outgrowth formed by repeated cell division at one specific site."],
      ["Tentacles & Detachment", "Bud grows tentacles, matures, and detaches as an independent Hydra."]
    ],
    labelsHi: [
      ["जनक हाइड्रा शरीर", "पुनर्योजी कोशिकाओं वाला बहुकोशिकीय जलीय जीव।"],
      ["मुकुल (Bud)", "एक विशेष स्थान पर बार-बार कोशिका विभाजन से बना उभार।"],
      ["स्पर्शक व विलगन", "मुकुल में स्पर्शक विकसित होते हैं और पूर्ण होने पर जनक से अलग होकर नया जीव बनता है।"]
    ],
    tip: "Both Yeast (unicellular) and Hydra (multicellular) reproduce asexually by budding.",
    tipHi: "यीस्ट (एककोशिकीय) और हाइड्रा (बहुकोशिकीय) दोनों में अलैंगिक जनन मुकुलन द्वारा होता है।"
  },
  {
    ch: "Ch 7: Reproduction", chHi: "अध्याय 7: जीव जनन कैसे करते हैं", fig: "Fig. 7.7",
    title: "Longitudinal Section of a Bisexual Flower", titleHi: "उभयलिंगी पुष्प की अनुदैर्ध्य काट",
    img: "fig7_7_flower.png",
    labels: [
      ["Sepal", "Green outer whorl protecting the flower in the bud stage."],
      ["Petal", "Brightly coloured whorl attracting insects for pollination."],
      ["Stamen (Anther + Filament)", "Male part: Anther produces pollen grains; Filament is supporting stalk."],
      ["Pistil (Stigma, Style, Ovary)", "Female part: Stigma receives pollen, Style connects to Ovary (contains ovules)."]
    ],
    labelsHi: [
      ["बाह्यदल (Sepal)", "हरा बाहरी चक्र जो कली अवस्था में पुष्प की रक्षा करता है।"],
      ["पंखुड़ी / दल (Petal)", "चमकीला रंगीन भाग जो परागण हेतु कीटों को आकर्षित करता है।"],
      ["पुंकेसर (परागकोश + तंतु)", "नर जननांग: परागकोश में परागकण बनते हैं; तंतु आधार डंठल है।"],
      ["स्त्रीकेसर (वर्तिकाग्र, वर्तिका, अंडाशय)", "मादा जननांग: वर्तिकाग्र परागकण ग्रहण करता है; अंडाशय में बीजांड होते हैं।"]
    ],
    tip: "Unisexual: papaya, watermelon. Bisexual: Hibiscus, mustard.",
    tipHi: "एकलिंगी पुष्प: पपीता, तरबूज। उभयलिंगी पुष्प: गुड़हल (Hibiscus), सरसों।"
  },
  {
    ch: "Ch 7: Reproduction", chHi: "अध्याय 7: जीव जनन कैसे करते हैं", fig: "Fig. 7.8",
    title: "Germination of Pollen on Stigma", titleHi: "वर्तिकाग्र पर परागकण का अंकुरण",
    img: "fig7_8_pollen.png",
    labels: [
      ["Pollen grain & Stigma", "Pollen lands on sticky stigma during self or cross-pollination."],
      ["Pollen tube", "Grows through the style to carry male germ-cell into the ovule."],
      ["Ovary & Ovule", "After fertilisation: Ovule becomes Seed; Ovary ripens into Fruit."],
      ["Female germ-cell (Egg)", "Fuses with male germ-cell (fertilisation) to form a zygote."]
    ],
    labelsHi: [
      ["परागकण एवं वर्तिकाग्र", "स्व-परागण या पर-परागण द्वारा परागकण चिपचिपे वर्तिकाग्र पर पहुँचता है।"],
      ["पराग नलिका (Pollen tube)", "वर्तिका से होकर नर युग्मक को अंडाशय के बीजांड तक ले जाती है।"],
      ["अंडाशय व बीजांड", "निषेचन के बाद: बीजांड → बीज बनता है और अंडाशय → फल में बदलता है।"],
      ["मादा युग्मक (अंड कोशिका)", "नर युग्मक से संलयन (निषेचन) कर युग्मनज (Zygote) बनाती है।"]
    ],
    tip: "Post-fertilisation: Zygote → Embryo, Ovule → Seed, Ovary → Fruit.",
    tipHi: "निषेचन के बाद: युग्मनज → भ्रूण, बीजांड → बीज, अंडाशय → फल बनते हैं।"
  },
  {
    ch: "Ch 7: Reproduction", chHi: "अध्याय 7: जीव जनन कैसे करते हैं", fig: "Fig. 7.10",
    title: "Human Male Reproductive System", titleHi: "मानव नर जनन तंत्र",
    img: "fig7_10_male.png",
    labels: [
      ["Testis & Scrotum", "Located outside abdomen in scrotum (2–3°C cooler for sperm formation); secretes testosterone."],
      ["Vas deferens", "Duct delivering sperms from testis toward the urethra."],
      ["Seminal vesicle & Prostate", "Add fluid secretions to nourish sperms and ease transport (semen)."],
      ["Urethra & Penis", "Urethra is common passage for urine and sperms; Penis transfers sperms."]
    ],
    labelsHi: [
      ["वृषण व वृषणकोष (Scrotum)", "उदर गुहा के बाहर स्थित (शुक्राणु निर्माण हेतु 2–3°C कम ताप); टेस्टोस्टेरॉन स्रावित करते हैं।"],
      ["शुक्रवाहिनी (Vas deferens)", "शुक्राणुओं को वृषण से मूत्रमार्ग की ओर ले जाने वाली नलिका।"],
      ["शुक्राशय व प्रोस्टेट ग्रंथि", "शुक्राणुओं को पोषण और तरल माध्यम (परिवहन हेतु) प्रदान करते हैं।"],
      ["मूत्रमार्ग व शिश्न", "मूत्रमार्ग मूत्र और शुक्राणु दोनों का साझा मार्ग है; शिश्न शुक्राणु स्थानांतरित करता है।"]
    ],
    tip: "Testes lie in scrotum because sperm production needs temperature lower than 37°C.",
    tipHi: "वृषण उदर के बाहर वृषणकोष में होते हैं क्योंकि शुक्राणु निर्माण के लिए शरीर (37°C) से कम ताप चाहिए।"
  },
  {
    ch: "Ch 7: Reproduction", chHi: "अध्याय 7: जीव जनन कैसे करते हैं", fig: "Fig. 7.11",
    title: "Human Female Reproductive System", titleHi: "मानव मादा जनन तंत्र",
    img: "fig7_11_female.png",
    labels: [
      ["Ovary", "Produces female germ-cells (eggs) and hormones (oestrogen, progesterone)."],
      ["Oviduct (Fallopian tube)", "Carries egg from ovary; exact site of FERTILISATION."],
      ["Uterus", "Muscular organ where embryo implants (via placenta) and grows for ~9 months."],
      ["Cervix & Vagina", "Cervix is lower neck of uterus opening into vagina (birth canal)."]
    ],
    labelsHi: [
      ["अंडाशय (Ovary)", "मादा युग्मक (अंड) व हॉर्मोन (एस्ट्रोजन, प्रोजेस्टेरोन) उत्पन्न करता है।"],
      ["अंडवाहिका (Fallopian tube)", "अंड को अंडाशय से ले जाती है; यहीं पर निषेचन (Fertilisation) होता है।"],
      ["गर्भाशय (Uterus)", "पेशीय थैली जहाँ भ्रूण प्लेसेंटा द्वारा स्थापित होकर ~9 माह विकसित होता है।"],
      ["ग्रीवा व योनि", "ग्रीवा गर्भाशय का निचला संकरा भाग है जो योनि (जन्म नाल) में खुलता है।"]
    ],
    tip: "Placenta is a disc-like tissue supplying glucose & O₂ to embryo and removing wastes.",
    tipHi: "प्लेसेंटा (अपरा) तश्तरीनुमा ऊतक है जो भ्रूण को माता से ग्लूकोज़ व O₂ देता है और अपशिष्ट हटाता है।"
  },
  {
    ch: "Ch 8: Heredity", chHi: "अध्याय 8: आनुवंशिकता", fig: "Fig. 8.3",
    title: "Mendel's Monohybrid Cross (F₁ & F₂)", titleHi: "मेंडल का एकसंकर संकरण (F₁ व F₂)",
    img: "fig8_3_monohybrid.png",
    labels: [
      ["Parents (TT × tt)", "Pure Tall pea plant (TT) crossed with pure Short pea plant (tt)."],
      ["F₁ Generation (All Tt)", "All plants are Tall (Tt) since 'T' is dominant over recessive 't'."],
      ["F₂ Phenotypic Ratio (3 : 1)", "Selfing Tt × Tt gives 3 Tall : 1 Short (75% Tall, 25% Short)."],
      ["F₂ Genotypic Ratio (1 : 2 : 1)", "1 Pure Tall (TT) : 2 Hybrid Tall (Tt) : 1 Pure Short (tt)."]
    ],
    labelsHi: [
      ["जनक पीढ़ी (TT × tt)", "शुद्ध लंबे मटर के पौधे (TT) का शुद्ध बौने पौधे (tt) से संकरण।"],
      ["F₁ पीढ़ी (सभी Tt)", "सभी पौधे लंबे (Tt) होते हैं क्योंकि 'T' प्रभावी और 't' अप्रभावी लक्षण है।"],
      ["F₂ लक्षणप्ररूप अनुपात (3 : 1)", "Tt × Tt स्वपरागण से 3 लंबे : 1 बौना पौधा प्राप्त होता है।"],
      ["F₂ जीनप्ररूप अनुपात (1 : 2 : 1)", "1 शुद्ध लंबा (TT) : 2 संकर लंबा (Tt) : 1 शुद्ध बौना (tt)।"]
    ],
    tip: "In F₁, both T and t are inherited, but only dominant T expresses; t needs tt.",
    tipHi: "F₁ में T और t दोनों वंशागत होते हैं, पर केवल प्रभावी T प्रकट होता है; t के लिए tt आवश्यक है।"
  },
  {
    ch: "Ch 8: Heredity", chHi: "अध्याय 8: आनुवंशिकता", fig: "Fig. 8.6",
    title: "Sex Determination in Human Beings", titleHi: "मानव में लिंग निर्धारण",
    img: "fig8_6_sexdeter.png",
    labels: [
      ["Parents (Male XY × Female XX)", "22 autosome pairs + 1 sex chromosome pair: Male = XY, Female = XX."],
      ["Gametes", "Mother produces only 'X' eggs; Father produces 50% 'X' and 50% 'Y' sperms."],
      ["Zygote & Offspring (50%:50%)", "X + X → XX (Girl/Female); Y + X → XY (Boy/Male)."],
      ["Key Conclusion", "Sex of child is determined by chromosome inherited from FATHER."]
    ],
    labelsHi: [
      ["जनक (नर XY × मादा XX)", "22 जोड़ी अलिंग गुणसूत्र + 1 जोड़ी लिंग गुणसूत्र: नर = XY, मादा = XX।"],
      ["युग्मक (Gametes)", "माता केवल 'X' अंड बनाती है; पिता 50% 'X' और 50% 'Y' शुक्राणु बनाते हैं।"],
      ["युग्मनज व संतति (50%:50%)", "X + X → XX (लड़की/मादा); Y + X → XY (लड़का/नर)।"],
      ["मुख्य निष्कर्ष", "संतान का लिंग पिता से प्राप्त होने वाले गुणसूत्र (X या Y) से निर्धारित होता है।"]
    ],
    tip: "In some reptiles (turtles/snails), egg incubation temperature determines sex!",
    tipHi: "कुछ सरीसृपों (कछुए/घोंघे) में निषेचित अंडे के ऊष्मायन ताप से लिंग निर्धारण होता है।"
  }
];

const CSS = `
  @page { size: A4 portrait; margin: 0; }
  * { box-sizing: border-box; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
  body { margin: 0; padding: 0; background: #fff; font-family: 'Plus Jakarta Sans', 'Noto Sans Devanagari', 'Nirmala UI', Arial, sans-serif; color: #0f172a; }
  .sheet-page {
    width: 210mm; height: 297mm; margin: 0 auto; padding: 5mm 8mm 5mm 16mm;
    background: #fff; page-break-after: always; page-break-inside: avoid; overflow: hidden;
    display: flex; flex-direction: column; justify-content: space-between;
    position: relative;
  }
  .punch { position: absolute; left: 5mm; top: 8mm; bottom: 8mm; width: 6mm; border-right: 1.5px dashed #94a3b8; }

  .hdr { display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid #0f172a; padding-bottom: 4px; margin-bottom: 6px; }
  .badge { border: 1.5px solid #0f172a; padding: 2px 7px; border-radius: 4px; font-size: 7.5pt; font-weight: 900; background: #f0fdf4; color: #065f46; }
  .cov-hero { border: 2px solid #0f172a; border-left: 5px solid #04AA6D; border-radius: 8px; padding: 12px 14px; margin: 10px 0; background: #f8fafc; display: flex; justify-content: space-between; align-items: center; gap: 12px; }
  .cov-idx { border: 1.5px solid #0f172a; border-radius: 6px; padding: 9px 12px; }
  .cov-idx h3 { margin: 0 0 6px 0; font-size: 10pt; font-weight: 900; text-transform: uppercase; }
  .cov-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 3px 12px; font-size: 7.9pt; font-weight: 700; }
  .cov-own { border: 1.5px solid #0f172a; border-radius: 6px; padding: 9px 14px; display: grid; grid-template-columns: 1fr 1fr; gap: 7px 16px; font-size: 9pt; font-weight: 800; margin-top: 8px; }
  .ln { border-bottom: 1px solid #0f172a; height: 16px; }

  .half-block {
    height: 136mm;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding: 3px 0;
  }
  .half-divider {
    border-top: 2px dashed #475569;
    position: relative;
    margin: 2px 0;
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
    background: #0f172a; color: #fff; padding: 3px 8px; border-radius: 4px;
    font-size: 8.2pt; font-weight: 800; display: flex; justify-content: space-between; align-items: center;
    margin-bottom: 4px;
  }
  .sec-bar.hi { background: #1e3a8a; }
  .lang-pill { background: #10b981; color: #0f172a; padding: 1px 6px; border-radius: 3px; font-size: 7pt; font-weight: 900; }
  .lang-pill.hi { background: #fde047; color: #0f172a; }

  .split-row {
    flex: 1;
    display: flex;
    gap: 7px;
    align-items: stretch;
    min-height: 0;
  }
  .diag-col {
    width: 39%;
    flex-shrink: 0;
    border: 1.5px solid #475569;
    border-radius: 5px;
    padding: 4px;
    background: #fff;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
  }
  .diag-img {
    width: 100%;
    max-height: 112mm;
    object-fit: contain;
    display: block;
  }
  .info-col {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    min-width: 0;
  }
  .lbl-table { width: 100%; border-collapse: collapse; font-size: 7.4pt; }
  .lbl-table th { background: #0f172a; color: #fff; text-align: left; padding: 3.5px 6px; font-size: 7.3pt; font-weight: 800; }
  .lbl-table.hi th { background: #1e3a8a; }
  .lbl-table td { padding: 3.2px 6px; border: 1px solid #cbd5e1; vertical-align: top; line-height: 1.28; }
  .lbl-table tr:nth-child(even) td { background: #f8fafc; }
  .lbl-name { font-weight: 900; color: #0f172a; width: 32%; }

  .tip-box {
    border: 1.2px solid #04AA6D; background: #f0fdf4; border-radius: 4px;
    padding: 3.5px 7px; font-size: 7.3pt; font-weight: 700; color: #065f46; margin-top: 3px;
  }
  .tip-box.hi {
    border-color: #2563eb; background: #eff6ff; color: #1e3a8a;
  }
  .ftr { display: flex; justify-content: space-between; align-items: center; border-top: 1.5px solid #0f172a; padding-top: 2px; font-size: 7.2pt; font-weight: 800; color: #334155; }
`;

function renderCover(qrSvg) {
  const totalPages = DIAGRAMS.length + 1;
  const rows = DIAGRAMS.map((d, i) => `<div>• <strong>P.${i + 2} (${d.fig}):</strong> ${d.title} / ${d.titleHi}</div>`).join("");
  return `
  <div class="sheet-page">
    <div class="punch"></div>
    <div>
      <div class="hdr">
        <div style="display:flex;align-items:center;gap:8px;">
          ${logoSvg}
          <div>
            <div style="font-size:13pt;font-weight:900;">NCERT WS by NextSem</div>
            <div style="font-size:8.5pt;font-weight:800;color:#475569;">CBSE Class 10 Biology (Ch 5–8) • Bilingual A4 Atlas (English + हिन्दी)</div>
          </div>
        </div>
        <span class="badge">TOP: ENGLISH • BOTTOM: हिन्दी</span>
      </div>

      <div class="cov-hero">
        <div>
          <div style="font-size:9pt;font-weight:900;color:#065f46;letter-spacing:0.05em;">CLASS 10 CBSE BOARD EXAM • FULL A4 (BILINGUAL SPLIT)</div>
          <h1 style="margin:4px 0 6px 0;font-size:19pt;font-weight:900;line-height:1.15;">Biology Diagrams, Labels &amp; Functions (Ch 5 – Ch 8)</h1>
          <div style="font-size:9pt;font-weight:700;color:#334155;">Each A4 Page Divided Horizontally: Top Half in English • Bottom Half in हिन्दी (${DIAGRAMS.length} Official NCERT Diagrams)</div>
        </div>
        <div style="width:74px;height:74px;border:1.5px solid #0f172a;padding:3px;background:#fff;border-radius:6px;flex-shrink:0;">${qrSvg}</div>
      </div>

      <div class="cov-idx">
        <h3>Master Index — ${DIAGRAMS.length} Bilingual Diagram Sheets (English + हिन्दी)</h3>
        <div class="cov-grid">${rows}</div>
      </div>
    </div>

    <div>
      <div class="cov-own">
        <div>Student Name / नाम: <div class="ln"></div></div>
        <div>Class / Roll No: <div class="ln"></div></div>
        <div>Subject: Class 10 Biology (Ch 5–8)</div>
        <div>Author: Er. Manoj Kumar • NextSem Academy</div>
      </div>
      <div class="ftr" style="margin-top:8px;">
        <span>NCERT WS by NextSem • Spiral Margin: 16mm • Full A4 (English + हिन्दी)</span>
        <span>Page 1 of ${totalPages}</span>
      </div>
    </div>
  </div>`;
}

function renderPages() {
  const totalPages = DIAGRAMS.length + 1;
  return DIAGRAMS.map((d, idx) => {
    const pageNo = idx + 2;
    const imgUri = `file:///${CROP_DIR}/${d.img}`;
    return `
    <div class="sheet-page">
      <div class="punch"></div>

      <!-- TOP HALF: ENGLISH -->
      <div class="half-block">
        <div class="sec-bar">
          <span>${logoSvg} &nbsp; ${d.fig}: ${d.title} (${d.ch})</span>
          <span class="lang-pill">ENGLISH</span>
        </div>
        <div class="split-row">
          <div class="diag-col">
            <img class="diag-img" src="${imgUri}" alt="${d.title}" />
          </div>
          <div class="info-col">
            <table class="lbl-table">
              <thead><tr><th>Part / Label</th><th>Function (CBSE Exam Key)</th></tr></thead>
              <tbody>
                ${d.labels.map(([name, fn]) => `<tr><td class="lbl-name">${name}</td><td>${fn}</td></tr>`).join("")}
              </tbody>
            </table>
            <div class="tip-box"><strong>Board Tip:</strong> ${d.tip}</div>
          </div>
        </div>
      </div>

      <div class="half-divider"><span>ENGLISH (TOP) &nbsp;▲&nbsp;|&nbsp;▼&nbsp; हिन्दी (BOTTOM)</span></div>

      <!-- BOTTOM HALF: HINDI -->
      <div class="half-block">
        <div class="sec-bar hi">
          <span>${d.fig}: ${d.titleHi} (${d.chHi})</span>
          <span class="lang-pill hi">हिन्दी</span>
        </div>
        <div class="split-row">
          <div class="diag-col">
            <img class="diag-img" src="${imgUri}" alt="${d.titleHi}" />
          </div>
          <div class="info-col">
            <table class="lbl-table hi">
              <thead><tr><th>भाग / लेबल</th><th>कार्य (बोर्ड परीक्षा बिंदु)</th></tr></thead>
              <tbody>
                ${d.labelsHi.map(([name, fn]) => `<tr><td class="lbl-name">${name}</td><td>${fn}</td></tr>`).join("")}
              </tbody>
            </table>
            <div class="tip-box hi"><strong>परीक्षा टिप:</strong> ${d.tipHi}</div>
          </div>
        </div>
      </div>

      <div class="ftr">
        <span>NCERT WS by NextSem • Class 10 Biology (Ch 5–8) • English + हिन्दी</span>
        <span>Page ${pageNo} of ${totalPages}</span>
      </div>
    </div>`;
  }).join("");
}

(async () => {
  const qrSvg = await QRCode.toString(DRIVE_PDF_URL, { type: "svg", margin: 0 });
  const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${CSS}</style></head><body>${renderCover(qrSvg)}${renderPages()}</body></html>`;
  const htmlPath = path.join(OUT_DIR, "class10_science_bio_ch5_8_diagrams_a4.html");
  const pdfPath = path.join(OUT_DIR, "class10_science_bio_ch5_8_diagrams_a4.pdf");
  fs.writeFileSync(htmlPath, html, "utf8");
  const prof = path.join(process.env.TEMP, "chrome_c10bio_" + Date.now());
  cp.execFileSync(CHROME, ["--headless=new", "--disable-gpu", `--user-data-dir=${prof}`, "--no-pdf-header-footer", `--print-to-pdf=${pdfPath}`, "file:///" + htmlPath.replace(/\\/g, "/")], { stdio: "inherit" });
  fs.rmSync(prof, { recursive: true, force: true });
  console.log("Built Bilingual:", pdfPath, fs.statSync(pdfPath).size, "bytes");
})();
