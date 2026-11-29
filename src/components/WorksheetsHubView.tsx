"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import {
  BookOpen,
  Sparkles,
  Download,
  Eye,
  FileText,
  Search,
  ExternalLink,
  Award,
  Layers,
  GraduationCap,
  ArrowRight,
  Filter,
  CheckCircle2,
  Calendar,
  Users,
  ChevronDown,
  FileCheck,
  FolderOpen,
  BarChart3,
  X,
  Check,
  School,
  Flame,
  LayoutGrid
} from "lucide-react";
import driveHierarchy from "@/data/driveFull12ClassesBooks.json";
import { formatStudentFriendlyBookName } from "./NcertDirectPdfWorksheetEditor";
import { WORKSHEET_STATUS_DATA } from "@/data/worksheetStatusReportData";

// Helper for chapter names
function formatChapterLabel(rawName: string, index: number): string {
  if (!rawName) return `Chapter ${index + 1}`;
  const clean = rawName.replace(/\.pdf$/i, "");
  return `Chapter ${index + 1} (${clean})`;
}

interface MasterWorkbookMeta {
  classLevel: string;
  subjectKeywords: string[];
  chapterCode?: string;
  workbookPdf: string;
  worksheetPdf?: string;
  teacherPdf?: string;
  title: string;
  pages: number;
  badge: string;
  description: string;
  category: "commerce" | "science" | "humanities" | "general";
}

const MASTER_WORKBOOKS: MasterWorkbookMeta[] = [
  {
    classLevel: "Class 12",
    subjectKeywords: ["chemistry", "chem"],
    workbookPdf: "https://nextsem-ncert-2403.web.app/class12_chemistry_ch7_workbook.pdf",
    worksheetPdf: "https://nextsem-ncert-2403.web.app/class12_chemistry_ch7_worksheet.pdf",
    teacherPdf: "https://nextsem-ncert-2403.web.app/class12_chemistry_ch7_teacher_reference.pdf",
    title: "Unit 7: Alcohols, Phenols and Ethers (Master Interleaved Suite)",
    pages: 12,
    badge: "100% Zero-Waste · Model Entry & DIY",
    description: "Full in-situ facing workbook facing NCERT textbook (lech202.pdf). Model benchmark answers, comprehensive IUPAC & mechanism tables, and 100% ruled student working spaces.",
    category: "science"
  },
  {
    classLevel: "Class 12",
    subjectKeywords: ["itihas", "history", "vishay", "themes in indian history-iii", "12th bharatiya itihas ke kuchh vishay-iii"],
    chapterCode: "lhhs301",
    workbookPdf: "https://nextsem-ncert-2403.web.app/class12_history_ch1_part4_workbook.pdf",
    worksheetPdf: "https://nextsem-ncert-2403.web.app/class12_history_ch1_part4_worksheet.pdf",
    teacherPdf: "https://nextsem-ncert-2403.web.app/class12_history_ch1_part4_teacher_reference.pdf",
    title: "विषय 10: देहात में विद्रोह / उपनिवेशवाद और देहात (दक्कन दंगा)",
    pages: 26,
    badge: "100% Pure Hindi Facing",
    description: "Complete 26-page pure Hindi facing workbook: Page 1 Front Theme Cover, Page 2 Dynamic Progress Index, Pages 3-26 Left NCERT Hindi Book + Right 1 Question per page (150 words).",
    category: "humanities"
  },
  {
    classLevel: "Class 11",
    subjectKeywords: ["acc", "accountancy", "grewal", "financial accounting"],
    chapterCode: "ch17",
    workbookPdf: "https://nextsem-ncert-2403.web.app/class11_accountancy_ch17_workbook.pdf",
    worksheetPdf: "https://nextsem-ncert-2403.web.app/class11_accountancy_ch17_worksheet.pdf",
    teacherPdf: "https://nextsem-ncert-2403.web.app/class11_accountancy_ch17_teacher_reference.pdf",
    title: "Chapter 17: Rectification of Errors (TS Grewal 74-Page Master Suite)",
    pages: 74,
    badge: "TS Grewal Guided Journal",
    description: "Official TS Grewal 74-page interleaved format: 36 Book pages + 36 facing worksheets with pre-filled model journal entries, 3-step analytical table, and DIY student practice tables.",
    category: "commerce"
  },
  {
    classLevel: "Class 11",
    subjectKeywords: ["itihas", "history"],
    chapterCode: "khhs101",
    workbookPdf: "https://nextsem-ncert-2403.web.app/class11_history_ch1_150words_descriptive_worksheet.pdf",
    worksheetPdf: "https://nextsem-ncert-2403.web.app/class11_history_ch1_150words_descriptive_worksheet.pdf",
    title: "अध्याय 1: लेखन कला और शहरी जीवन (मेसोपोटामिया)",
    pages: 12,
    badge: "150-Word Single Question Standard",
    description: "High-contrast laser calibrated 12-page workbook: Page 1 Cover, Page 2 Progress Tracker, Topics 1-5 Left NCERT book + Right 1 Comprehensive Question with Hints & Starter.",
    category: "humanities"
  },
  {
    classLevel: "Class 09",
    subjectKeywords: ["math", "mathematics"],
    workbookPdf: "https://nextsem-ncert-2403.web.app/class9_maths_ch13_workbook.pdf",
    worksheetPdf: "https://nextsem-ncert-2403.web.app/class9_maths_ch13_worksheet.pdf",
    teacherPdf: "https://nextsem-ncert-2403.web.app/class9_maths_ch13_teacher_reference.pdf",
    title: "Chapter 13: Surface Areas and Volumes (3D Mensuration)",
    pages: 28,
    badge: "3D Geometric Vectors",
    description: "Cylinders, cones, spheres and hemispheres with geometric formulas, calculation matrices, and step-by-step NCERT exercise practice.",
    category: "general"
  },
  {
    classLevel: "Class 07",
    subjectKeywords: ["sci", "science", "curiosity"],
    workbookPdf: "https://nextsem-ncert-2403.web.app/class7_science_ch10_workbook.pdf",
    worksheetPdf: "https://nextsem-ncert-2403.web.app/class7_science_ch10_worksheet.pdf",
    teacherPdf: "https://nextsem-ncert-2403.web.app/class7_science_ch10_teacher_reference.pdf",
    title: "Chapter 10: Respiration in Organisms",
    pages: 18,
    badge: "Observation Frames",
    description: "Cellular respiration, aerobic vs anaerobic mechanisms, breathing rate in animals, and spiracles in insects with diagram labeling pads.",
    category: "general"
  }
];

export default function WorksheetsHubView({ onOpenStudio }: { onOpenStudio: () => void }) {
  const [showStatusModal, setShowStatusModal] = useState<boolean>(false);
  const [statusReportClassFilter, setStatusReportClassFilter] = useState<string>("All");
  const [activeCohortFilter, setActiveCohortFilter] = useState<string>("all");

  // Cascading Dropdown States
  const classList = useMemo(() => {
    return Object.keys(driveHierarchy);
  }, []);

  const [selectedClass, setSelectedClass] = useState<string>("Class 12");

  // Available subjects for selected class
  const availableSubjects = useMemo(() => {
    const subjectsObj = (driveHierarchy as Record<string, Record<string, any>>)[selectedClass] || {};
    return Object.keys(subjectsObj);
  }, [selectedClass]);

  const [selectedSubject, setSelectedSubject] = useState<string>(
    availableSubjects[4] || availableSubjects[0] || "chemistry II"
  );

  // Available chapters for selected subject
  const availableChapters = useMemo(() => {
    const classObj = (driveHierarchy as Record<string, Record<string, any>>)[selectedClass] || {};
    const chaptersList = classObj[selectedSubject] || [];
    return chaptersList;
  }, [selectedClass, selectedSubject]);

  const [selectedChapterIndex, setSelectedChapterIndex] = useState<number>(0);

  // Event Handlers for Cascading
  const handleClassChange = (newClass: string) => {
    setSelectedClass(newClass);
    const classObj = (driveHierarchy as Record<string, Record<string, any>>)[newClass] || {};
    const subjects = Object.keys(classObj);
    if (subjects.length > 0) {
      setSelectedSubject(subjects[0]);
    }
    setSelectedChapterIndex(0);
  };

  const handleSubjectChange = (newSubject: string) => {
    setSelectedSubject(newSubject);
    setSelectedChapterIndex(0);
  };

  const activeChapter = availableChapters[selectedChapterIndex] || availableChapters[0];

  // Matched Master Workbook if available
  const matchedMasterWorkbook = useMemo(() => {
    const subLower = selectedSubject.toLowerCase();
    const chName = (availableChapters[selectedChapterIndex]?.name || "").toLowerCase();

    return MASTER_WORKBOOKS.find((wb) => {
      const matchClass = wb.classLevel === selectedClass || (wb.classLevel === "Class 12" && selectedClass === "Class 12") || (wb.classLevel === "Class 11" && selectedClass === "Class 11") || (wb.classLevel === "Class 09" && selectedClass === "Class 09") || (wb.classLevel === "Class 07" && selectedClass === "Class 07");
      const matchSub = wb.subjectKeywords.some((kw) => subLower.includes(kw));

      if (wb.chapterCode) {
        const matchCh = chName.includes(wb.chapterCode.toLowerCase()) || subLower.includes(wb.chapterCode.toLowerCase());
        return matchClass && matchSub && (matchCh || availableChapters.length <= 1);
      }

      return matchClass && matchSub;
    });
  }, [selectedClass, selectedSubject, selectedChapterIndex, availableChapters]);

  // Filtered Cards based on cohort
  const filteredWorkbooks = useMemo(() => {
    if (activeCohortFilter === "all") return MASTER_WORKBOOKS;
    return MASTER_WORKBOOKS.filter((wb) => wb.category === activeCohortFilter);
  }, [activeCohortFilter]);

  return (
    <div className="flex-1 overflow-y-auto bg-[#0a0e17] text-slate-100 p-3 sm:p-6 lg:p-8 select-none">
      <div className="max-w-6xl mx-auto space-y-4 sm:space-y-6">

        {/* 1. TOP MOBILE/APP BAR (Stitch Inspired) */}
        <div className="flex items-center justify-between pb-1 sm:hidden border-b border-[#16233b]">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center shrink-0">
              <Image src="/logo-transparent.png" alt="NextSem Logo" width={18} height={18} className="object-contain" />
            </div>
            <div>
              <div className="text-sm font-extrabold text-white flex items-center gap-1.5 leading-none">
                NextSem <span className="text-emerald-400 font-black">Hub</span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              </div>
              <span className="text-[10px] text-slate-400 font-mono">Mobile App View</span>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setShowStatusModal(true)}
              className="p-1.5 rounded-lg bg-[#16233b] text-slate-300 hover:text-white"
              title="Status Report"
            >
              <BarChart3 size={16} className="text-emerald-400" />
            </button>
            <button
              onClick={onOpenStudio}
              className="px-2.5 py-1 rounded-lg bg-emerald-500 text-slate-950 font-black text-xs flex items-center gap-1 shadow-md"
            >
              <BookOpen size={13} />
              <span>Split</span>
            </button>
          </div>
        </div>

        {/* 2. HERO HEADER (Desktop & Tablet) */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-emerald-950/80 via-[#0d1627] to-indigo-950/80 border border-emerald-500/30 p-4 sm:p-8 shadow-2xl backdrop-blur-md">
          <div className="absolute top-0 right-0 -mt-10 -mr-10 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 sm:gap-6">
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-[11px] sm:text-xs font-bold tracking-wide uppercase mb-2">
                <Sparkles size={12} className="text-emerald-400" />
                <span>NextSem Educational Triad Engine</span>
              </div>
              <h1 className="text-xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white mb-1.5 leading-tight">
                NCERT Worksheet & Workbook Hub
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
                Interleaved Master Workbooks (A4 Facing Pages), 150-Word Guided Student Worksheets, aur Verified Teacher Keys in 1-Click.
              </p>
            </div>

            <div className="hidden sm:flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                onClick={() => setShowStatusModal(true)}
                className="px-3.5 py-2 rounded-xl bg-slate-800/90 hover:bg-slate-750 border border-slate-700 hover:border-emerald-500/50 text-white font-extrabold text-xs sm:text-sm flex items-center gap-2 shadow-lg transition-all cursor-pointer"
                title="View complete Class-wise & Subject-wise Worksheet Status Inventory"
              >
                <BarChart3 size={15} className="text-emerald-400" />
                <span>Status Report</span>
              </button>

              <button
                onClick={onOpenStudio}
                className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs sm:text-sm flex items-center gap-2 shadow-lg shadow-emerald-500/20 transition-all cursor-pointer shrink-0"
              >
                <BookOpen size={15} />
                <span>Split Editor</span>
                <ArrowRight size={13} />
              </button>
            </div>
          </div>
        </div>

        {/* 3. CASCADING DROPDOWN SELECTOR (CLASS -> SUBJECT -> CHAPTER) */}
        <div className="bg-[#0f1b2f] border border-[#1e3458] rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-xl">
          <div className="flex items-center justify-between mb-3 sm:mb-4">
            <div className="flex items-center gap-2 text-xs font-bold text-emerald-400 uppercase tracking-wider">
              <FolderOpen size={14} />
              <span>Cascading Curriculum Navigator</span>
            </div>
            <span className="text-[10px] font-mono text-slate-400 bg-[#162744] px-2 py-0.5 rounded-full">
              Live Synced
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
            {/* Step 1: Class Dropdown */}
            <div className="flex flex-col gap-1">
              <label className="text-[11px] sm:text-xs font-bold text-slate-300 flex items-center gap-1.5">
                <span className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] font-black flex items-center justify-center">
                  1
                </span>
                <span>Select Class:</span>
              </label>
              <div className="relative">
                <select
                  value={selectedClass}
                  onChange={(e) => handleClassChange(e.target.value)}
                  className="w-full bg-[#13233e] hover:bg-[#162947] border border-[#23416e] focus:border-emerald-500 text-white font-bold text-xs sm:text-sm rounded-lg sm:rounded-xl px-3 py-2.5 sm:py-3 pr-8 appearance-none focus:outline-none transition-all cursor-pointer shadow-inner"
                >
                  {classList.map((cl) => (
                    <option key={cl} value={cl} className="bg-[#0f1b2f] text-white">
                      {cl}
                    </option>
                  ))}
                </select>
                <ChevronDown size={15} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
              </div>
            </div>

            {/* Step 2: Subject Dropdown */}
            <div className="flex flex-col gap-1">
              <label className="text-[11px] sm:text-xs font-bold text-slate-300 flex items-center gap-1.5">
                <span className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-indigo-500/20 text-indigo-400 text-[10px] font-black flex items-center justify-center">
                  2
                </span>
                <span>Select Subject / Book:</span>
              </label>
              <div className="relative">
                <select
                  value={selectedSubject}
                  onChange={(e) => handleSubjectChange(e.target.value)}
                  className="w-full bg-[#13233e] hover:bg-[#162947] border border-[#23416e] focus:border-indigo-500 text-white font-bold text-xs sm:text-sm rounded-lg sm:rounded-xl px-3 py-2.5 sm:py-3 pr-8 appearance-none focus:outline-none transition-all cursor-pointer shadow-inner truncate"
                >
                  {availableSubjects.map((sub) => (
                    <option key={sub} value={sub} className="bg-[#0f1b2f] text-white">
                      {formatStudentFriendlyBookName(sub)}
                    </option>
                  ))}
                </select>
                <ChevronDown size={15} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
              </div>
            </div>

            {/* Step 3: Chapter Dropdown */}
            <div className="flex flex-col gap-1 sm:col-span-2 md:col-span-1">
              <label className="text-[11px] sm:text-xs font-bold text-slate-300 flex items-center gap-1.5">
                <span className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-pink-500/20 text-pink-400 text-[10px] font-black flex items-center justify-center">
                  3
                </span>
                <span>Select Chapter:</span>
              </label>
              <div className="relative">
                <select
                  value={selectedChapterIndex}
                  onChange={(e) => setSelectedChapterIndex(Number(e.target.value))}
                  className="w-full bg-[#13233e] hover:bg-[#162947] border border-[#23416e] focus:border-pink-500 text-white font-bold text-xs sm:text-sm rounded-lg sm:rounded-xl px-3 py-2.5 sm:py-3 pr-8 appearance-none focus:outline-none transition-all cursor-pointer shadow-inner truncate"
                >
                  {availableChapters.map((ch: any, idx: number) => (
                    <option key={ch.name || idx} value={idx} className="bg-[#0f1b2f] text-white">
                      {formatChapterLabel(ch.name, idx)}
                    </option>
                  ))}
                </select>
                <ChevronDown size={15} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
              </div>
            </div>
          </div>
        </div>

        {/* 4. ACTIVE CHAPTER HERO DISPLAY CARD */}
        <div className="bg-[#0d1627] border border-[#1a2d4b] rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-xl">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-4 border-b border-[#182844]">
            <div className="min-w-0">
              <span className="text-[10px] sm:text-xs font-mono font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                Selected Curriculum Node
              </span>
              <h2 className="text-base sm:text-xl font-black text-white mt-0.5 truncate">
                {selectedClass} / {formatStudentFriendlyBookName(selectedSubject)} / {formatChapterLabel(activeChapter?.name, selectedChapterIndex)}
              </h2>
            </div>

            <button
              onClick={onOpenStudio}
              className="w-full sm:w-auto px-4 py-2 rounded-xl bg-[#13233e] hover:bg-[#182b4a] border border-[#23416e] text-sky-400 font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all cursor-pointer shrink-0"
            >
              <BookOpen size={15} />
              <span>Open in Interactive Split Editor</span>
            </button>
          </div>

          {/* Conditional: Matched Curated Suite or Dynamic Canvas Card */}
          {matchedMasterWorkbook ? (
            <div className="mt-4 p-4 sm:p-5 rounded-xl bg-gradient-to-r from-emerald-950/40 via-[#101b30] to-[#12223d] border border-emerald-500/40 shadow-lg">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
                <div className="min-w-0">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] sm:text-xs font-black uppercase tracking-wider mb-1">
                    <Sparkles size={11} />
                    <span>{matchedMasterWorkbook.badge}</span>
                  </div>
                  <h3 className="text-sm sm:text-lg font-black text-white truncate">
                    {matchedMasterWorkbook.title}
                  </h3>
                  <p className="text-xs text-slate-300 line-clamp-2 mt-0.5">
                    {matchedMasterWorkbook.description}
                  </p>
                </div>

                <div className="text-right shrink-0">
                  <span className="text-xl sm:text-2xl font-black text-emerald-400">
                    {matchedMasterWorkbook.pages}
                  </span>
                  <span className="text-[10px] text-slate-400 block font-mono">Total Pages</span>
                </div>
              </div>

              {/* Action Triad Buttons (Full width on mobile) */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3 pt-2">
                <a
                  href={matchedMasterWorkbook.workbookPdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-10 sm:h-11 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 active:scale-[0.98] transition-transform"
                >
                  <Eye size={16} />
                  <span>Master Interleaved Workbook</span>
                  <ExternalLink size={12} />
                </a>

                {matchedMasterWorkbook.worksheetPdf && (
                  <a
                    href={matchedMasterWorkbook.worksheetPdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-10 sm:h-11 rounded-xl bg-[#1c223c] hover:bg-[#252d4e] border border-purple-500/40 text-purple-300 font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 active:scale-[0.98] transition-transform"
                  >
                    <FileText size={16} className="text-purple-400" />
                    <span>Student Practice Worksheet</span>
                    <ExternalLink size={12} />
                  </a>
                )}

                {matchedMasterWorkbook.teacherPdf && (
                  <a
                    href={matchedMasterWorkbook.teacherPdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-10 sm:h-11 rounded-xl bg-[#231e17] hover:bg-[#2e261c] border border-amber-500/40 text-amber-300 font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 active:scale-[0.98] transition-transform"
                  >
                    <Award size={16} className="text-amber-400" />
                    <span>Teacher Solutions Key</span>
                    <ExternalLink size={12} />
                  </a>
                )}
              </div>
            </div>
          ) : (
            <div className="mt-4 p-5 rounded-xl bg-[#09111e] border border-[#162744] text-center flex flex-col items-center justify-center gap-3">
              <div className="w-10 h-10 rounded-full bg-sky-500/10 text-sky-400 flex items-center justify-center">
                <BookOpen size={20} />
              </div>
              <div>
                <h4 className="text-sm sm:text-base font-bold text-white">
                  Ready to Create or Solve Worksheets
                </h4>
                <p className="text-xs text-slate-400 max-w-md mt-0.5">
                  Is chapter ka interactive PDF canvas load karke aap instant blank boxes, MCQs aur split working spaces add kar sakte hain.
                </p>
              </div>
              <button
                onClick={onOpenStudio}
                className="px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-black text-xs sm:text-sm flex items-center gap-2 shadow-md active:scale-95 transition-transform"
              >
                <BookOpen size={14} />
                <span>Open Chapter in Split Editor →</span>
              </button>
            </div>
          )}
        </div>

        {/* 5. COHORT CATEGORY PILLS (Stitch Horizontal Scroll Pattern) */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <Flame size={14} className="text-amber-400" />
              <span>Curated Interleaved Master Suites</span>
            </span>
            <span className="text-[11px] font-mono text-emerald-400 font-bold">
              {filteredWorkbooks.length} Active Suites
            </span>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1 scroll-smooth" style={{ scrollbarWidth: "none" }}>
            <button
              onClick={() => setActiveCohortFilter("all")}
              className={`whitespace-nowrap px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
                activeCohortFilter === "all"
                  ? "bg-emerald-500 text-slate-950 shadow-md"
                  : "bg-[#13233e] text-slate-300 hover:text-white"
              }`}
            >
              All Subjects
            </button>
            <button
              onClick={() => setActiveCohortFilter("commerce")}
              className={`whitespace-nowrap px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
                activeCohortFilter === "commerce"
                  ? "bg-emerald-500 text-slate-950 shadow-md"
                  : "bg-[#13233e] text-slate-300 hover:text-white"
              }`}
            >
              Commerce (11 & 12)
            </button>
            <button
              onClick={() => setActiveCohortFilter("science")}
              className={`whitespace-nowrap px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
                activeCohortFilter === "science"
                  ? "bg-emerald-500 text-slate-950 shadow-md"
                  : "bg-[#13233e] text-slate-300 hover:text-white"
              }`}
            >
              Science (11 & 12)
            </button>
            <button
              onClick={() => setActiveCohortFilter("humanities")}
              className={`whitespace-nowrap px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
                activeCohortFilter === "humanities"
                  ? "bg-emerald-500 text-slate-950 shadow-md"
                  : "bg-[#13233e] text-slate-300 hover:text-white"
              }`}
            >
              Humanities / History
            </button>
          </div>
        </div>

        {/* 6. CURATED WORKBOOK CARDS GRID (Stitch Touch Responsive Cards) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredWorkbooks.map((wb, index) => (
            <div
              key={index}
              className="rounded-xl sm:rounded-2xl bg-[#0d1627] border border-[#1a2d4b] hover:border-emerald-500/50 p-4 sm:p-5 flex flex-col justify-between gap-4 transition-all hover:shadow-xl shadow-md"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 uppercase tracking-wide">
                    {wb.classLevel}
                  </span>
                  <span className="text-xs font-mono font-bold text-slate-400">
                    {wb.pages} Pages
                  </span>
                </div>

                <h3 className="text-sm sm:text-base font-extrabold text-white leading-snug line-clamp-2">
                  {wb.title}
                </h3>
                <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                  {wb.description}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[#162744]">
                <a
                  href={wb.workbookPdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-9 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Eye size={13} />
                  <span>Workbook</span>
                </a>

                {wb.teacherPdf ? (
                  <a
                    href={wb.teacherPdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-9 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 text-amber-300 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <Award size={13} />
                    <span>Teacher Key</span>
                  </a>
                ) : (
                  <a
                    href={wb.worksheetPdf || wb.workbookPdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-9 rounded-lg bg-purple-500/15 hover:bg-purple-500/25 text-purple-300 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <FileText size={13} />
                    <span>Worksheet</span>
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* 7. FOOTER BRANDING STRIP */}
        <footer className="pt-4 border-t border-[#182844] flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-2">
          <div className="flex items-center gap-2">
            <span className="font-extrabold text-white">NextSem Educational Triad</span>
            <span>•</span>
            <span>NCERT Books + In-Situ Printable Worksheets + Structured Class Notes</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="https://nextsem-ncert-2403.web.app/" target="_blank" rel="noreferrer" className="text-emerald-400 hover:underline">
              NCERT Books
            </a>
            <a href="https://nextsem-ncert-2403.web.app/ts-grewal-class11" target="_blank" rel="noreferrer" className="text-sky-400 hover:underline">
              T.S. Grewal Hub
            </a>
          </div>
        </footer>

      </div>

      {/* STATUS REPORT MODAL */}
      {showStatusModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="w-full max-w-4xl max-h-[85vh] bg-[#0c1424] border border-[#1e3458] rounded-2xl flex flex-col overflow-hidden shadow-2xl">
            <div className="p-4 sm:p-5 border-b border-[#182844] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <BarChart3 size={18} className="text-emerald-400" />
                <h3 className="text-base font-extrabold text-white">
                  NextSem Worksheet Inventory Status Report
                </h3>
              </div>
              <button
                onClick={() => setShowStatusModal(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
              >
                <X size={18} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                {["All", "Class 12", "Class 11", "Class 09", "Class 07"].map((c) => (
                  <button
                    key={c}
                    onClick={() => setStatusReportClassFilter(c)}
                    className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
                      statusReportClassFilter === c
                        ? "bg-emerald-500 text-slate-950 font-black"
                        : "bg-[#13233e] text-slate-300 hover:text-white"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>

              <div className="space-y-4">
                {WORKSHEET_STATUS_DATA.filter(
                  (item) => statusReportClassFilter === "All" || item.classLevel === statusReportClassFilter
                ).map((classItem, idx) => (
                  <div key={idx} className="bg-[#09111e] rounded-xl p-3 border border-[#182844] space-y-2">
                    <div className="flex items-center justify-between pb-2 border-b border-[#182844]">
                      <span className="font-extrabold text-emerald-400 text-sm">
                        {classItem.classLevel}
                      </span>
                      <span className="text-[11px] font-mono text-slate-400">
                        Total {classItem.totalWorksheets} Sets
                      </span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {classItem.subjects.map((sub, sIdx) => (
                        <div key={sIdx} className="p-2 rounded-lg bg-[#0e1726] border border-[#1b2b48] flex items-center justify-between text-xs">
                          <div>
                            <span className="font-bold text-white block">{sub.subject}</span>
                            <span className="text-[10px] text-slate-400">{sub.featuredTopic}</span>
                          </div>
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold border shrink-0 ${sub.statusColor}`}>
                            {sub.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
