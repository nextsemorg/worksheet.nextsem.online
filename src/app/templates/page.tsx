import Link from "next/link";

interface TemplateCard {
  id: string;
  subject: string;
  classes: string;
  folder: string;
  file: string;
  format: string;
  specs: string[];
  previewImg?: string;
}

const TEMPLATES: TemplateCard[] = [
  {
    id: "primary-cover",
    subject: "Primary Cover (Bubu = Girl, Dudu = Boy)",
    classes: "Classes 1 – 5 • All Subjects",
    folder: "template/primary_dudu_bubu_spiral_cover_template.cjs",
    file: "assets/dudu_bubu/ (bubu_colouring.png, dudu_colouring.png)",
    format: "A4 Portrait • 2-Up (Top = Girl Bubu, Bottom = Boy Dudu)",
    specs: [
      "18mm left spiral-binding gutter with 14 circular punch-hole dots",
      "Top Half: Girl Edition (Bubu) with 'Colour Bubu!' line-art box",
      "Bottom Half: Boy Edition (Dudu) with 'Colour Dudu!' line-art box",
      "Dual QR codes (NCERT Book PDF + Worksheet PDF) & Student Ownership Card"
    ],
    previewImg: "/template-previews/primary_bubu_dudu_cover.png"
  },
  {
    id: "primary-maths-kawaii",
    subject: "Primary Mathematics (Joyful Maths — Kawaii 2-Up)",
    classes: "Classes 1 – 5 • Mathematics",
    folder: "template/class-01/maths/ch01/",
    file: "template/build_class01_maths_ch01.cjs",
    format: "A4 Portrait • 2-Up (Girl Bubu + Boy Dudu per A4 Sheet)",
    specs: [
      "11 custom kawaii chibi illustrations + high-res cropped NCERT scenes",
      "Big kid-friendly checkboxes, circling, matching & 10-min Draw & Colour",
      "18mm left spiral punch-hole gutter + NCERT Book QR & link in footer",
      "Separate Student A4 PDF & Teacher Answer Key PDF"
    ],
    previewImg: "/template-previews/primary_kawaii_2up_ws.png"
  },
  {
    id: "maths-universal",
    subject: "Maths & Numericals (Class 9 Ch 13 Universal Standard)",
    classes: "Classes 6 – 12 • Maths & Accountancy (NCERT)",
    folder: "template/maths_workbook_template.cjs",
    file: "template/build_class9_workbook.cjs • template/build_class11_acc_ch03_2up.cjs",
    format: "Full A4 Portrait (15mm spiral margin) OR 2-Up A4 Portrait",
    specs: [
      "NS Header + WS X/Y Badge + Permanent 48px QR Code to Drive PDF",
      "Left: 1400px NCERT Textbook Snip | Right: Solved Sample (Step-by-Step)",
      "5 Similar Practice Questions with proportional dashed Working Boxes",
      "Spiral-Binding Cover Page 1 attached via pdf-lib (attach_covers.cjs)"
    ]
  },
  {
    id: "ts-grewal-acc",
    subject: "Accountancy — T.S. Grewal (2026–27 Edition)",
    classes: "Class 11 Commerce • CBSE",
    folder: "worksheets/Class 11/Accountancy/TS_Grewal_2026_27/",
    file: "Editable_Source/ts_grewal_template.cjs",
    format: "Normal A4 Portrait + A4 Landscape 2-Up (Left = P.1, Right = P.2)",
    specs: [
      "Clean B&W laser-print friendly academic design (minimal ink)",
      "Sections A–H: Intro, MCQs, Blanks, T/F, Match, Short/Long, HOTS, 25M Test",
      "Difficulty mix: 30% Easy, 40% Moderate, 20% Difficult, 10% HOTS",
      "Separate Worksheet_2UP.pdf, Practice_Test_2UP.pdf & Solutions_2UP.pdf"
    ],
    previewImg: "/template-previews/ts_grewal_2up_landscape.png"
  },
  {
    id: "history-arts",
    subject: "History & Humanities",
    classes: "Classes 11 – 12 • History",
    folder: "template/class-12/history/ (or build_hist12_spiral_cover.cjs)",
    file: "template/build_class12_hist_ch10_rebels.cjs",
    format: "Full A4 Portrait (15mm spiral margin) + Spiral Cover Page 1",
    specs: [
      "Laser-print friendly Spiral Cover Page 1 with timeline & key terms",
      "Source-based extracts, map/chronology questions & 3/8-mark CBSE answers",
      "Separate Student A4 PDF & Teacher Answer Key PDF on Google Drive"
    ]
  },
  {
    id: "current-affairs",
    subject: "Current Affairs / Editorial OneNote Worksheets",
    classes: "Daily UPSC / SSC / Banking Batch",
    folder: "scripts/generate_daily_editorial_onenote_pdf.mjs",
    file: "daily_editorial_sync.mjs",
    format: "A4 XP-Pen / OneNote Layout (0.5 A4 Article + 1.5 A4 Ruled Notes)",
    specs: [
      "Half-A4 crisp editorial article clipping + 1.5 A4 pages ruled note space",
      "Stored exclusively on worksheet.nextsem@gmail.com Drive (CA folder)"
    ]
  },
  {
    id: "sst-bilingual-interactive",
    subject: "SST Bilingual Notes + Interactive Answer-Reveal",
    classes: "Classes 6 – 9 • Social Science (NEP / NCF-SE 2023)",
    folder: "ideas-NextSem/templates/sst-bilingual-notes-worksheet.template.md",
    file: "src/app/sst/class-7/part2-ch3/page.tsx (+ class-6, class-8, class-9)",
    format: "A4 Bilingual Split (Top: English, Bottom: हिन्दी) + Web Interactive",
    specs: [
      "NCERT textbook images & maps embedded for maximum space utilisation",
      "Interactive 'Click here to get answer' toggle for self-practice on web",
      "Printable Bilingual A4 PDFs stored on worksheet.nextsem@gmail.com Drive"
    ]
  },
  {
    id: "bilingual-2split-a4",
    subject: "Bilingual 2-Split A4 (English Top + हिन्दी Bottom)",
    classes: "Classes 10 – 12 • Science Diagrams & History",
    folder: "worksheets/class-12/history/build_class12_part3_ch4_bilingual.cjs",
    file: "build_class12_part3_ch4_teacher_key.cjs",
    format: "A4 Portrait • Horizontal Split (Top = English, Bottom = हिन्दी)",
    specs: [
      "16mm left spiral punch-hole margin + Master Index + QR Cover Page",
      "Student Workbook: NCERT Questions with ruled Answer Space",
      "Confidential Teacher Key stored in _Private_Teacher_Keys (restricted)"
    ]
  },
  {
    id: "bca-mca-duplex-pyq",
    subject: "IGNOU BCA / MCA Handwritten PYQ Duplex Book",
    classes: "BCA / MCA • 10-Session TEE Papers (BCS-054, MCS-212)",
    folder: "template/bca-mca-spiral-handwritten/",
    file: "BCS-054_Front_Cover_Page_NextSem.pdf + Session Duplex PDFs",
    format: "Full A4 Duplex Print-Ready + Spiral Front Cover + QR Code",
    specs: [
      "Official IGNOU question screenshot + complete step-by-step solution",
      "Practice question with proportional answer space on every sheet",
      "Session-wise duplex PDFs + Front Cover linked on bca & worksheet portals"
    ]
  }
];

export default function TemplatesPage() {
  return (
    <main className="min-h-screen bg-[#080c14] text-slate-100 px-4 py-6 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4 mb-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-emerald-400">
              NextSem Worksheet Architecture
            </p>
            <h1 className="text-2xl sm:text-3xl font-black mt-1">
              Subject-Wise Worksheet Templates &amp; Formats
            </h1>
            <p className="text-sm text-slate-400 mt-1">
              Har subject ka folder path, page format (2-Up / Full A4), aur visual preview.
            </p>
          </div>
          <Link
            href="/"
            className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold transition-colors"
          >
            ← Back to Worksheets
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {TEMPLATES.map((t) => (
            <section
              key={t.id}
              className="rounded-xl border border-slate-800 bg-slate-900/70 p-5 flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-extrabold uppercase tracking-wide px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                    {t.classes}
                  </span>
                </div>
                <h2 className="text-lg font-black text-white">{t.subject}</h2>
                <div className="mt-2 space-y-1 text-xs text-slate-300">
                  <div>
                    <span className="font-bold text-slate-400">Folder: </span>
                    <code className="bg-slate-800 px-1.5 py-0.5 rounded text-sky-300 break-all">
                      {t.folder}
                    </code>
                  </div>
                  <div>
                    <span className="font-bold text-slate-400">Template File: </span>
                    <code className="bg-slate-800 px-1.5 py-0.5 rounded text-amber-300 break-all">
                      {t.file}
                    </code>
                  </div>
                  <div>
                    <span className="font-bold text-slate-400">Format: </span>
                    <span className="font-semibold text-emerald-300">{t.format}</span>
                  </div>
                </div>

                <ul className="mt-3 space-y-1.5 text-xs text-slate-300 list-disc pl-4">
                  {t.specs.map((s, idx) => (
                    <li key={idx}>{s}</li>
                  ))}
                </ul>
              </div>

              {t.previewImg && (
                <div className="rounded-lg border border-slate-700 bg-white p-2 overflow-hidden">
                  <img
                    src={t.previewImg}
                    alt={`${t.subject} Preview`}
                    className="w-full h-auto max-h-72 object-contain mx-auto"
                  />
                </div>
              )}
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
