# Class 7 Social Science (Part-2) - Worksheet & In-Situ Workbook Template

यह फोल्डर **Class 7 Social Science Part-2** के चैप्टर्स की **NCERT Textbook + In-Situ Workbook (Interleaved PDF)** तैयार करने का स्टैंडर्ड टेम्पलेट है।

---

## 📁 फोल्डर संरचना (Directory Structure)

```
template/class-07/sst-part-2/
├── README.md                     # यह गाइड व निर्देश
├── chapter_template.json         # नए चैप्टर का डेटा तैयार करने के लिए स्कीमा/ब्लूप्रिंट
├── ch-02_data.json               # Chapter 2 का 32-पेज पूर्ण प्रश्नोत्तर डेटा (Bilingual EN/HI)
├── generate_worksheet.cjs        # इंटरलीव्ड PDF जनरेटर CLI स्क्रिप्ट
└── worksheet_ch-02.pdf           # पहले से जनरेटेड 32-पेज प्रिंटेबल व डिजिटल PDF (Output)
```

---

## 🚀 नया चैप्टर (उदा. Chapter 3 या 4) कैसे जनरेट करें?

### 1. डेटा फाइल तैयार करें (`ch-0X_data.json`)
`chapter_template.json` की नकल करें और हर टेक्स्टबुक पेज के लिए निम्नलिखित फॉर्मेट में प्रश्न लिखें:
```json
[
  {
    "page": 1,
    "tbPage": 1,
    "topic": "विषय का शीर्षक (Bilingual)",
    "summary": "उस पेज का मुख्य सार / संकल्पना",
    "mcq": {
      "q": "पेज आधारित बहुविकल्पीय प्रश्न?",
      "options": ["A) विकल्प", "B) सही विकल्प", "C) विकल्प", "D) विकल्प"],
      "ans": "B) सही विकल्प",
      "exp": "विस्तृत व्याख्या व कारण"
    },
    "fill": {
      "q": "रिक्त स्थान पूर्ति वाक्य ______________.",
      "ans": "सही शब्द",
      "hint": "संकेत / Hint"
    },
    "descriptive": {
      "q": "वर्णनात्मक विश्लेषणात्मक प्रश्न?",
      "ans": "मॉडल उत्तर (2-3 पंक्तियों में)"
    }
  }
]
```

### 2. कमांड चलाएं:
```bash
cd "C:\Users\Manoj\nextsemorg\worksheet.nextsem.online\template\class-07\sst-part-2"
node generate_worksheet.cjs 2
```
या कस्टम पाथ के साथ:
```bash
node generate_worksheet.cjs <chNum> "<inputPdfPath>" "<dataJsonPath>" "<outputPdfPath>"
```

---

## 🌐 लाइव लिंक्स व रिसोर्सेज
- **वेब पोर्टल लाइव लिंक**: `https://ncert.nextsem.online/?class=7&subject=c7-social-science&book=part-2`
- **स्थानीय PDF पाथ**: `C:\Users\Manoj\nextsemorg\worksheet.nextsem.online\template\class-07\sst-part-2\worksheet_ch-02.pdf`
- **पब्लिक सर्वर पाथ**: `http://localhost:3002/worksheet_ch-2.pdf`
