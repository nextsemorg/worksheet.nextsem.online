# Class 4 — English (Santoor) Worksheet Template

Reference format: [`https://nextsem-ncert-2403.web.app/class9_maths_ch13_workbook.pdf`](https://nextsem-ncert-2403.web.app/class9_maths_ch13_workbook.pdf)

## Files
- `santoor_template_schema.json` — Chapter JSON schema (demonstrated with **Ch 1: Together We Can**, covering True/False, Fill in the Blanks, Tick/MCQs, Match the Following, Short Answers, Long/HOTS Answers, and Draw & Color).
- `santoor_student_worksheet_template.html` — HP LaserJet high-contrast monochrome A4 print template (Student In-Situ Workbook).
- `santoor_teacher_solutions_template.html` — Matching Teacher Reference (Solutions Key) template.
- `build_class4_santoor_template.cjs` — Renders Student PDF + Teacher Key PDF via Chrome Headless and interleaves with the NCERT textbook PDF via `pdf-lib`.

## Usage
```bash
node build_class4_santoor_template.cjs
```
