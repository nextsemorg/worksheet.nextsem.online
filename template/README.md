# 📑 NextSem In-Situ PDF Worksheet Generator Template
> **Repository Target**: `C:\Users\Manoj\nextsemorg\worksheet.nextsem.online\template`  
> **Core Capability**: Takes **ANY NCERT / Educational PDF**, analyzes each page, and creates a clean copy named `worksheet_ch-X.pdf` where **every single page is immediately followed by a newly inserted, customized Worksheet & Evaluation Sheet** containing:
> - **Section A**: Multiple Choice Question (MCQ with checkboxes)
> - **Section B**: Fill in the Blanks (with active recall hints & writing line)
> - **Section C**: Descriptive & Analytical Question (with ruled student response lines)
> - **Grading Box & Model Answer Key**: For instant teacher grading and self-evaluation.

---

## 📂 Template Directory Structure

```
C:\Users\Manoj\nextsemorg\worksheet.nextsem.online\template\
├── package.json                          # Dependencies & npm metadata
├── worksheet_engine.cjs                  # Core reusable PDF interleaving engine (pdf-lib based)
├── generate_interleaved_worksheet.cjs    # CLI runner accepting input PDF, output path & questions
├── sample_chapter_data.json              # Standard JSON structure schema for questions
└── README.md                             # Comprehensive usage guide & examples
```

---

## 🚀 How to Use for Any New Chapter / PDF

### Step 1: Prepare or Generate the Page-by-Page JSON Data
For a chapter with $N$ pages, prepare an array with $N$ objects in `chapter_data.json`:

```json
[
  {
    "page": 1,
    "tbPage": 29,
    "topic": "Framing India's Neighbourhood",
    "summary": "Brief 2-3 sentence overview of the core points on this page.",
    "mcq": {
      "q": "Which of the following is a maritime neighbour of India?",
      "options": ["A) Nepal", "B) Maldives", "C) Bhutan", "D) Myanmar"],
      "ans": "B) Maldives",
      "exp": "Maldives is an island nation across the Indian Ocean."
    },
    "fill": {
      "q": "Neighbours sharing sea boundaries are termed ______________ neighbours.",
      "ans": "maritime",
      "hint": "Opposite of land neighbours"
    },
    "descriptive": {
      "q": "Explain why friendly relations with maritime neighbours are vital for trade.",
      "ans": "They secure sea lines of communication and prevent piracy along vital oil shipping routes."
    }
  }
]
```

### Step 2: Run the Template CLI Command

```bash
node generate_interleaved_worksheet.cjs "<input_pdf_path>" "<output_pdf_path>" "<data_json_path>"
```

#### Example (Chapter 1: The Story of Indian Farming):
```bash
node generate_interleaved_worksheet.cjs "public/pdf/Class 07/7th SST part-2/gees201.pdf" "public/worksheet_ch-1.pdf" "src/data/class7_sst_part2_ch1_data.json"
```

#### Example (Chapter 2: India and Her Neighbours):
```bash
node generate_interleaved_worksheet.cjs "public/pdf/Class 07/7th SST part-2/gees202.pdf" "public/worksheet_ch-2.pdf" "src/data/class7_sst_part2_ch2_32pages_workbook.json"
```

---

## 🌟 Output Specification (`worksheet_ch-X.pdf`)
- If original PDF has **32 pages**, the generated PDF will have **64 pages**.
- **Odd Pages (1, 3, 5, 7, ...)**: High-resolution official textbook page.
- **Even Pages (2, 4, 6, 8, ...)**: High-resolution matching worksheet page for that preceding textbook page.
- Works seamlessly on desktop PDF readers, mobile tablets, and supports 1-click **A5 / A4 classroom printing**.
