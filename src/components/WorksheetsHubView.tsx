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
  Check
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

// Curated Master Workbooks to match user selection
interface MasterWorkbookMeta {
  classLevel: string;
  subjectKeywords: string[];
  chapterCode?: string; // e.g. "lech202", "lhhs301", "ts-grewal", "keac1"
  workbookPdf: string;
  worksheetPdf?: string;
  teacherPdf?: string;
  title: string;
  pages: number;
  badge: string;
  description: string;
}

const MASTER_WORKBOOKS: MasterWorkbookMeta[] = [
  {
    classLevel: "Class 12",
    subjectKeywords: ["chemistry ii", "chemistry 2"],
    chapterCode: "lech202",
    workbookPdf: "https://nextsem-ncert-2403.web.app/class12_chemistry_ch7_workbook.pdf",
    worksheetPdf: "https://nextsem-ncert-2403.web.app/class12_chemistry_ch7_worksheet.pdf",
    teacherPdf: "https://nextsem-ncert-2403.web.app/class12_chemistry_ch7_teacher_reference.pdf",
    title: "Unit 7: Alcohols, Phenols and Ethers (Master Interleaved Suite)",
    pages: 12,
    badge: "100% Zero-Waste · Model Entry & DIY",
    description: "Full in-situ facing workbook facing NCERT lech202.pdf. Model benchmark answers, comprehensive IUPAC & mechanism tables, and 100% ruled student working spaces."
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
    description: "Complete 26-page pure Hindi facing workbook: Page 1 Front Theme Cover, Page 2 Dynamic Progress Index, Pages 3-26 Left NCERT Hindi Book + Right 1 Question per page (150 words)."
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
    description: "Official TS Grewal 74-page interleaved format: 36 Book pages + 36 facing worksheets with pre-filled model journal entries and DIY student practice tables."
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
    description: "High-contrast laser calibrated 12-page workbook: Page 1 Cover, Page 2 Progress Tracker, Topics 1-5 Left NCERT book + Right 1 Comprehensive Question with Hints & Starter."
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
    description: "Cylinders, cones, spheres and hemispheres with geometric formulas, calculation matrices, and step-by-step NCERT exercise practice."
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
    description: "Cellular respiration, aerobic vs anaerobic mechanisms, breathing rate in animals, and spiracles in insects with diagram labeling pads."
  }
];

export default function WorksheetsHubView({ onOpenStudio }: { onOpenStudio: () => void }) {
  const [showStatusModal, setShowStatusModal] = useState<boolean>(false);
  const [statusReportClassFilter, setStatusReportClassFilter] = useState<string>("All");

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

      // If chapterCode specified, check if active chapter matches (or default to subject match if only 1 workbook)
      if (wb.chapterCode) {
        const matchCh = chName.includes(wb.chapterCode.toLowerCase()) || subLower.includes(wb.chapterCode.toLowerCase());
        return matchClass && matchSub && (matchCh || availableChapters.length <= 1);
      }

      return matchClass && matchSub;
    });
  }, [selectedClass, selectedSubject, selectedChapterIndex, availableChapters]);

  return (
    <div className="flex-1 overflow-y-auto bg-gradient-to-b from-[#080d17] via-[#0d1527] to-[#080c14] text-slate-100 p-4 sm:p-6 lg:p-8">
      <div className="max-w-6xl mx-auto space-y-6">

        {/* 1. HERO HEADER */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-emerald-950/80 via-slate-900 to-indigo-950/80 border border-emerald-500/30 p-6 sm:p-8 shadow-2xl backdrop-blur-md">
          <div className="absolute top-0 right-0 -mt-10 -mr-10 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-bold tracking-wide uppercase mb-3">
                <Sparkles size={13} className="text-emerald-400" />
                NextSem Educational Triad
              </div>
              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white mb-2 leading-tight">
                NCERT Worksheet & Workbook Hub
              </h1>
              <p className="text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
                Neeche diye gaye dropdown menu se pehle <strong>Class</strong> chunein, phir <strong>Subject</strong>, aur phir <strong>Chapter</strong> select karke instant worksheets aur solutions payein.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                onClick={() => setShowStatusModal(true)}
                className="px-4 py-2.5 rounded-xl bg-slate-800/90 hover:bg-slate-750 border border-slate-700 hover:border-emerald-500/50 text-white font-extrabold text-sm flex items-center gap-2 shadow-lg transition-all cursor-pointer"
                title="View complete Class-wise & Subject-wise Worksheet Status Inventory"
              >
                <BarChart3 size={16} className="text-emerald-400" />
                <span>Worksheet Status Report</span>
              </button>

              <button
                onClick={onOpenStudio}
                className="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-sm flex items-center gap-2 shadow-lg shadow-emerald-500/20 transition-all cursor-pointer shrink-0"
              >
                <BookOpen size={16} />
                <span>Full Split Editor</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>

        {/* 2. CASCADING DROPDOWN SELECTOR (CLASS -> SUBJECT -> CHAPTER) */}
        <div className="bg-[#0f1b2f] border border-[#1e3458] rounded-2xl p-5 sm:p-6 shadow-xl">
          <div className="flex items-center gap-2 text-xs font-bold text-emerald-400 uppercase tracking-wider mb-4">
            <FolderOpen size={15} />
            <span>Select Your NCERT Curriculum (Cascading Navigator)</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Step 1: Class Dropdown */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 text-[11px] font-black flex items-center justify-center">
                  1
                </span>
                <span>Select Class:</span>
              </label>
              <div className="relative">
                <select
                  value={selectedClass}
                  onChange={(e) => handleClassChange(e.target.value)}
                  className="w-full bg-[#13233e] hover:bg-[#162947] border border-[#23416e] focus:border-emerald-500 text-white font-bold text-sm rounded-xl px-3.5 py-3 pr-9 appearance-none focus:outline-none transition-all cursor-pointer shadow-inner"
                >
                  {classList.map((cl) => (
                    <option key={cl} value={cl} className="bg-[#0f1b2f] text-white">
                      {cl}
                    </option>
                  ))}
                </select>
                <ChevronDown size={17} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
              </div>
            </div>

            {/* Step 2: Subject Dropdown */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                <span className="w-5 h-5 rounded-full bg-indigo-500/20 text-indigo-400 text-[11px] font-black flex items-center justify-center">
                  2
                </span>
                <span>Select Subject / Book:</span>
              </label>
              <div className="relative">
                <select
                  value={selectedSubject}
                  onChange={(e) => handleSubjectChange(e.target.value)}
                  className="w-full bg-[#13233e] hover:bg-[#162947] border border-[#23416e] focus:border-indigo-500 text-white font-bold text-sm rounded-xl px-3.5 py-3 pr-9 appearance-none focus:outline-none transition-all cursor-pointer shadow-inner truncate"
                >
                  {availableSubjects.map((sub) => (
                    <option key={sub} value={sub} className="bg-[#0f1b2f] text-white">
                      {formatStudentFriendlyBookName(sub)}
                    </option>
                  ))}
                </select>
                <ChevronDown size={17} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
              </div>
            </div>

            {/* Step 3: Chapter Dropdown */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                <span className="w-5 h-5 rounded-full bg-pink-500/20 text-pink-400 text-[11px] font-black flex items-center justify-center">
                  3
                </span>
                <span>Select Chapter:</span>
              </label>
              <div className="relative">
                <select
                  value={selectedChapterIndex}
                  onChange={(e) => setSelectedChapterIndex(parseInt(e.target.value))}
                  className="w-full bg-[#13233e] hover:bg-[#162947] border border-[#23416e] focus:border-pink-500 text-white font-bold text-sm rounded-xl px-3.5 py-3 pr-9 appearance-none focus:outline-none transition-all cursor-pointer shadow-inner truncate"
                >
                  {availableChapters.length > 0 ? (
                    availableChapters.map((ch: any, idx: number) => (
                      <option key={ch.id || idx} value={idx} className="bg-[#0f1b2f] text-white">
                        {formatChapterLabel(ch.name, idx)}
                      </option>
                    ))
                  ) : (
                    <option value={0} className="bg-[#0f1b2f] text-white">
                      Full Book / All Chapters
                    </option>
                  )}
                </select>
                <ChevronDown size={17} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
              </div>
            </div>
          </div>
        </div>

        {/* 3. DYNAMIC RESULTS VIEWPORT */}
        <div className="bg-[#0e1726] border border-[#1b2b45] rounded-2xl p-6 shadow-xl space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-4 border-b border-[#1b2b45]">
            <div>
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-400 mb-1">
                Selected Curriculum Node
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-white flex items-center gap-2">
                <span>{selectedClass}</span>
                <span className="text-slate-500">/</span>
                <span className="text-indigo-300">{formatStudentFriendlyBookName(selectedSubject)}</span>
                <span className="text-slate-500">/</span>
                <span className="text-pink-300">
                  {availableChapters[selectedChapterIndex]?.name
                    ? formatChapterLabel(availableChapters[selectedChapterIndex].name, selectedChapterIndex)
                    : "Complete Section"}
                </span>
              </h2>
            </div>

            <button
              onClick={onOpenStudio}
              className="px-4 py-2 rounded-xl bg-[#1a2c47] hover:bg-[#22395d] border border-[#2b4975] text-slate-200 hover:text-white font-bold text-xs flex items-center gap-2 transition-all cursor-pointer"
            >
              <FileCheck size={14} className="text-emerald-400" />
              <span>Open in Interactive Split Editor</span>
            </button>
          </div>

          {/* Master Interleaved Workbook Alert / Suite Card */}
          {matchedMasterWorkbook ? (
            <div className="rounded-xl bg-gradient-to-br from-[#122338] to-[#0c1827] border border-emerald-500/40 p-5 shadow-lg">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-4">
                <div>
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[10px] font-extrabold mb-2">
                    <Sparkles size={11} />
                    {matchedMasterWorkbook.badge}
                  </div>
                  <h3 className="text-lg font-extrabold text-white mb-1">
                    {matchedMasterWorkbook.title}
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed max-w-3xl">
                    {matchedMasterWorkbook.description}
                  </p>
                </div>

                <div className="text-right shrink-0">
                  <span className="text-2xl font-black text-emerald-400">{matchedMasterWorkbook.pages}</span>
                  <span className="text-xs font-semibold text-slate-400 block">Total Pages</span>
                </div>
              </div>

              {/* Action Buttons for this chapter */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 border-t border-[#1d3554]">
                <a
                  href={matchedMasterWorkbook.workbookPdf}
                  target="_blank"
                  rel="noreferrer"
                  className="py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-sm transition-all"
                >
                  <Eye size={14} />
                  <span>Master Interleaved Workbook</span>
                  <ExternalLink size={12} className="opacity-70" />
                </a>

                {matchedMasterWorkbook.worksheetPdf && (
                  <a
                    href={matchedMasterWorkbook.worksheetPdf}
                    target="_blank"
                    rel="noreferrer"
                    className="py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 font-bold text-xs flex items-center justify-center gap-2 transition-colors"
                  >
                    <FileText size={14} className="text-pink-400" />
                    <span>Student Practice Worksheet</span>
                  </a>
                )}

                {matchedMasterWorkbook.teacherPdf && (
                  <a
                    href={matchedMasterWorkbook.teacherPdf}
                    target="_blank"
                    rel="noreferrer"
                    className="py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 font-bold text-xs flex items-center justify-center gap-2 transition-colors"
                  >
                    <Award size={14} className="text-amber-400" />
                    <span>Teacher Reference Solutions Key</span>
                  </a>
                )}
              </div>
            </div>
          ) : (
            /* Standard Chapter Viewer Card */
            <div className="rounded-xl bg-[#121c2c] border border-[#1e3250] p-6 text-center space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 flex items-center justify-center mx-auto">
                <BookOpen size={24} />
              </div>
              <div className="max-w-md mx-auto">
                <h3 className="text-base font-bold text-white mb-1">
                  Ready to Create or Solve Worksheets
                </h3>
                <p className="text-xs text-slate-400">
                  Is chapter ka interactive PDF canvas load karke aap instant blank boxes, MCQs aur split working spaces add kar sakte hain.
                </p>
              </div>
              <div className="flex items-center justify-center gap-3">
                <button
                  onClick={onOpenStudio}
                  className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold text-xs flex items-center gap-2 shadow-md transition-all cursor-pointer"
                >
                  <Eye size={14} />
                  <span>Open Chapter in Split Editor</span>
                  <ArrowRight size={13} />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* 4. FOOTER ECOSYSTEM */}
        <div className="rounded-xl bg-slate-900/60 border border-slate-800 p-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left text-xs">
          <div>
            <span className="font-bold text-white block mb-0.5">NextSem Educational Triad</span>
            <span className="text-slate-400">NCERT Textbooks + In-Situ Printable Worksheets + Structured Class Notes.</span>
          </div>
          <div className="flex items-center gap-3 font-semibold">
            <a href="https://ncert.nextsem.online" target="_blank" rel="noreferrer" className="text-pink-400 hover:underline">
              NCERT Books
            </a>
            <span className="text-slate-600">•</span>
            <span className="text-emerald-400">Worksheet Studio</span>
            <span className="text-slate-600">•</span>
            <a href="https://nextsem-ncert-2403.web.app/" target="_blank" rel="noreferrer" className="text-indigo-400 hover:underline">
              Portal
            </a>
          </div>
        </div>

      </div>

      {/* 5. INTERACTIVE STATUS REPORT MODAL (CLASS-WISE & SUBJECT-WISE) */}
      {showStatusModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-fadeIn">
          <div className="bg-[#0b1424] border border-[#1e3458] rounded-2xl w-full max-w-5xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
            
            {/* Modal Header */}
            <div className="p-5 border-b border-[#1b2f4e] flex items-center justify-between bg-[#0e1a30]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center">
                  <BarChart3 size={20} />
                </div>
                <div>
                  <h3 className="text-lg font-black text-white flex items-center gap-2">
                    <span>Worksheets Ecosystem Status Report</span>
                    <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                      Live Audit
                    </span>
                  </h3>
                  <p className="text-xs text-slate-400">
                    Comprehensive Class-wise & Subject-wise breakdown of Interleaved Workbooks, Student Sheets, and Teacher Solutions.
                  </p>
                </div>
              </div>

              <button
                onClick={() => setShowStatusModal(false)}
                className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            {/* Quick Summary Pill Bar */}
            <div className="px-5 py-3 bg-[#0a1220] border-b border-[#182a44] flex items-center justify-between gap-4 flex-wrap">
              <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Filter:</span>
                {["All", "Class 12", "Class 11", "Class 09", "Class 07", "Class 05", "Class 02", "Class 01", "Pre-Primary / Bridge", "Universal Grammar (Grades 5-10)"].map((lvl) => (
                  <button
                    key={lvl}
                    onClick={() => setStatusReportClassFilter(lvl)}
                    className={`px-3 py-1 rounded-lg text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                      statusReportClassFilter === lvl
                        ? "bg-emerald-500 text-slate-950 font-extrabold shadow-sm"
                        : "bg-slate-850 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800"
                    }`}
                  >
                    {lvl}
                  </button>
                ))}
              </div>

              <div className="text-xs font-semibold text-slate-400">
                Total Classes: <strong className="text-white">10 Categories</strong>
              </div>
            </div>

            {/* Modal Body: Class & Subject Inventory Table / Cards */}
            <div className="p-5 overflow-y-auto space-y-6 flex-1">
              {WORKSHEET_STATUS_DATA
                .filter((c) => statusReportClassFilter === "All" || c.classLevel === statusReportClassFilter)
                .map((c) => (
                  <div key={c.classLevel} className="rounded-xl bg-[#0f1b2f] border border-[#1e3458] overflow-hidden">
                    <div className="px-4 py-3 bg-[#13233c] border-b border-[#1b2f4e] flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <GraduationCap size={16} className="text-emerald-400" />
                        <span className="font-extrabold text-sm text-white">{c.classLevel}</span>
                        <span className="text-xs text-slate-400">• {c.subjects.length} Subjects Active</span>
                      </div>
                      <span className="text-xs font-bold text-indigo-300 bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/30">
                        {c.totalWorksheets}+ Printable Assets
                      </span>
                    </div>

                    <div className="divide-y divide-[#172942]">
                      {c.subjects.map((sub, sIdx) => (
                        <div key={sIdx} className="p-4 hover:bg-[#122138] transition-colors flex flex-col md:flex-row md:items-center justify-between gap-4">
                          <div className="space-y-1">
                            <div className="flex items-center gap-2 flex-wrap">
                              <h4 className="font-bold text-sm text-white">{sub.subject}</h4>
                              <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded border ${sub.statusColor}`}>
                                {sub.status}
                              </span>
                            </div>
                            <p className="text-xs text-slate-300">
                              <strong className="text-slate-400">Featured Topic:</strong> {sub.featuredTopic}
                            </p>
                          </div>

                          {/* Stats Badges */}
                          <div className="flex items-center gap-2 shrink-0 flex-wrap">
                            <div className="bg-[#0b1626] border border-[#1a2d48] px-3 py-1.5 rounded-lg text-center min-w-[70px]">
                              <span className="text-xs font-black text-emerald-400 block">{sub.interleavedSuites}</span>
                              <span className="text-[10px] font-semibold text-slate-400">Master Suites</span>
                            </div>
                            <div className="bg-[#0b1626] border border-[#1a2d48] px-3 py-1.5 rounded-lg text-center min-w-[70px]">
                              <span className="text-xs font-black text-pink-400 block">{sub.studentWorksheets}</span>
                              <span className="text-[10px] font-semibold text-slate-400">Student Sheets</span>
                            </div>
                            <div className="bg-[#0b1626] border border-[#1a2d48] px-3 py-1.5 rounded-lg text-center min-w-[70px]">
                              <span className="text-xs font-black text-amber-400 block">{sub.teacherKeys}</span>
                              <span className="text-[10px] font-semibold text-slate-400">Teacher Keys</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
            </div>

            {/* Modal Footer */}
            <div className="p-4 bg-[#0e1a30] border-t border-[#1b2f4e] flex items-center justify-between">
              <span className="text-xs text-slate-400">
                Tip: Use the dropdown navigator on the main screen to open and download these files directly.
              </span>
              <button
                onClick={() => setShowStatusModal(false)}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs transition-colors cursor-pointer"
              >
                Close Report
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
