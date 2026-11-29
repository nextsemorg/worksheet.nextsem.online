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
  LayoutGrid,
  Menu,
  ChevronRight,
  Settings,
  UnfoldVertical,
  FlaskConical,
  PlusCircle,
  SplitSquareVertical,
  CloudCheck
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
  category: "commerce" | "science" | "humanities" | "bca";
  blanksCount: number;
  deltaLabel: string;
  deltaValue: string;
}

const MASTER_WORKBOOKS: MasterWorkbookMeta[] = [
  {
    classLevel: "Class 11 Commerce",
    subjectKeywords: ["acc", "accountancy", "grewal", "financial accounting"],
    chapterCode: "ch17",
    workbookPdf: "https://nextsem-ncert-2403.web.app/class11_accountancy_ch17_workbook.pdf",
    worksheetPdf: "https://nextsem-ncert-2403.web.app/class11_accountancy_ch17_worksheet.pdf",
    teacherPdf: "https://nextsem-ncert-2403.web.app/class11_accountancy_ch17_teacher_reference.pdf",
    title: "Ch 17: Rectification of Errors",
    pages: 74,
    badge: "TS Grewal Guided Journal",
    description: "Official TS Grewal 74-page interleaved format: 36 Book pages + 36 facing worksheets with pre-filled model journal entries, 3-step analytical table, and DIY practice.",
    category: "commerce",
    blanksCount: 42,
    deltaLabel: "Debit/Credit Balance Delta",
    deltaValue: "Suspense A/c • Clear (±₹0.00)"
  },
  {
    classLevel: "Class 12 Science",
    subjectKeywords: ["chemistry", "chem"],
    workbookPdf: "https://nextsem-ncert-2403.web.app/class12_chemistry_ch7_workbook.pdf",
    worksheetPdf: "https://nextsem-ncert-2403.web.app/class12_chemistry_ch7_worksheet.pdf",
    teacherPdf: "https://nextsem-ncert-2403.web.app/class12_chemistry_ch7_teacher_reference.pdf",
    title: "Unit 7: Alcohols, Phenols & Ethers",
    pages: 12,
    badge: "100% Zero-Waste · Model Entry",
    description: "Full in-situ facing workbook facing NCERT textbook (lech202.pdf). Model benchmark answers, comprehensive IUPAC & mechanism tables, and 100% ruled student working spaces.",
    category: "science",
    blanksCount: 54,
    deltaLabel: "Electrophilic Substitution",
    deltaValue: "R-OH Cleavage Dynamics (SN2 Path)"
  },
  {
    classLevel: "Class 12 Humanities",
    subjectKeywords: ["itihas", "history", "vishay", "themes in indian history-iii", "12th bharatiya itihas ke kuchh vishay-iii"],
    chapterCode: "lhhs301",
    workbookPdf: "https://nextsem-ncert-2403.web.app/class12_history_ch1_part4_workbook.pdf",
    worksheetPdf: "https://nextsem-ncert-2403.web.app/class12_history_ch1_part4_worksheet.pdf",
    teacherPdf: "https://nextsem-ncert-2403.web.app/class12_history_ch1_part4_teacher_reference.pdf",
    title: "Themes in Indian History Part II (विद्रोह और राज)",
    pages: 26,
    badge: "100% Pure Hindi Facing",
    description: "Complete 26-page pure Hindi facing workbook: Page 1 Front Theme Cover, Page 2 Dynamic Progress Index, Pages 3-26 Left NCERT Hindi Book + Right 1 Question per page (150 words).",
    category: "humanities",
    blanksCount: 32,
    deltaLabel: "Chronology & Agrarian Relations",
    deltaValue: "16th-17th Century Epoch (Ain-i Akbari)"
  },
  {
    classLevel: "College BCA",
    subjectKeywords: ["bca", "database", "sql", "normalization", "cs"],
    workbookPdf: "https://nextsem-ncert-2403.web.app/class11_accountancy_ch17_workbook.pdf",
    title: "Unit 3: Normalization & SQL Queries",
    pages: 20,
    badge: "BCNF Relational Joins",
    description: "Boyce-Codd Normal Form, functional dependencies, decomposition losslessness, and complex relational query writing.",
    category: "bca",
    blanksCount: 45,
    deltaLabel: "Relational Schema Normal Form",
    deltaValue: "3NF → BCNF Optimization"
  }
];

export default function WorksheetsHubView({ onOpenStudio }: { onOpenStudio: () => void }) {
  const [showStatusModal, setShowStatusModal] = useState<boolean>(false);
  const [statusReportClassFilter, setStatusReportClassFilter] = useState<string>("All");
  const [activeCohortFilter, setActiveCohortFilter] = useState<string>("all");
  const [showClassDropdown, setShowClassDropdown] = useState<boolean>(false);
  const [showSubjectDropdown, setShowSubjectDropdown] = useState<boolean>(false);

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

  const handleClassChange = (newClass: string) => {
    setSelectedClass(newClass);
    const classObj = (driveHierarchy as Record<string, Record<string, any>>)[newClass] || {};
    const subjects = Object.keys(classObj);
    if (subjects.length > 0) {
      setSelectedSubject(subjects[0]);
    }
    setSelectedChapterIndex(0);
    setShowClassDropdown(false);
  };

  const handleSubjectChange = (newSubject: string) => {
    setSelectedSubject(newSubject);
    setSelectedChapterIndex(0);
    setShowSubjectDropdown(false);
  };

  const activeChapter = availableChapters[selectedChapterIndex] || availableChapters[0];

  // Matched Master Workbook if available
  const matchedMasterWorkbook = useMemo(() => {
    const subLower = selectedSubject.toLowerCase();
    const chName = (availableChapters[selectedChapterIndex]?.name || "").toLowerCase();

    return MASTER_WORKBOOKS.find((wb) => {
      const matchClass = wb.classLevel.includes(selectedClass);
      const matchSub = wb.subjectKeywords.some((kw) => subLower.includes(kw));
      if (wb.chapterCode) {
        return matchClass && matchSub && (chName.includes(wb.chapterCode.toLowerCase()) || availableChapters.length <= 1);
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
    <div className="flex-1 overflow-y-auto bg-[#0f131c] text-[#dfe2ef] font-sans pb-24 md:pb-8 select-none">
      
      {/* 1. TOP APP BAR (Exact Stitch Google Design) */}
      <header className="sticky top-0 w-full z-40 bg-[#0f131c]/90 backdrop-blur-xl border-b border-[#1c2234] shadow-[0_1px_8px_rgba(0,0,0,0.35)]">
        <div className="h-16 px-4 md:px-8 max-w-6xl mx-auto flex items-center justify-between gap-3">
          {/* Logo & Brand */}
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center shrink-0">
              <Image src="/logo-transparent.png" alt="NextSem Logo" width={20} height={20} className="object-contain" />
            </div>
            <div className="flex flex-col min-w-0 leading-tight">
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-base text-white tracking-tight truncate">NextSem</span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 text-[10px] font-black uppercase tracking-wider flex items-center gap-1 shrink-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  ONLINE SYNC
                </span>
              </div>
              <span className="text-[11px] text-slate-400 font-mono tracking-wider">Studio Hub</span>
            </div>
          </div>

          {/* Right Header Icons */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setShowStatusModal(true)}
              aria-label="Search Worksheets & Status"
              className="w-10 h-10 rounded-xl bg-[#181b25] hover:bg-[#262a34] flex items-center justify-center text-slate-300 hover:text-white transition-colors cursor-pointer"
              title="Worksheet Status Inventory"
            >
              <Search size={18} />
            </button>
            <div className="w-8 h-8 rounded-full bg-emerald-500 text-slate-950 font-black text-xs flex items-center justify-center font-mono shadow-md">
              NS
            </div>
          </div>
        </div>
      </header>

      {/* 2. MAIN CONTAINER */}
      <main className="max-w-6xl mx-auto px-4 md:px-8 pt-4 flex flex-col gap-5">
        
        {/* Active Curriculum Session & Stacked Selector Pills */}
        <section className="flex flex-col gap-2.5">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-black uppercase tracking-wider text-[#7bd0ff] flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#7bd0ff] animate-ping"></span>
              ACTIVE CURRICULUM SESSION
            </span>
            <span className="font-mono text-[11px] text-slate-400 bg-[#1c1f29] px-2 py-0.5 rounded-full border border-white/5">
              v4.8.2 Live
            </span>
          </div>

          {/* Stacked Dropdown Pills (Exact Stitch Format) */}
          <div className="flex flex-col gap-2">
            
            {/* Selector Pill 1: Target Standard */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setShowClassDropdown(!showClassDropdown);
                  setShowSubjectDropdown(false);
                }}
                className="w-full bg-[#181b25] hover:bg-[#202533] active:scale-[0.99] transition-all rounded-xl p-3 flex items-center justify-between text-left shadow-sm border border-white/5 cursor-pointer"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-8 h-8 rounded-lg bg-[#7bd0ff]/15 flex items-center justify-center text-[#7bd0ff] shrink-0">
                    <School size={18} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Target Standard</p>
                    <p className="font-black text-sm text-white truncate">{selectedClass} • NCERT Curriculum</p>
                  </div>
                </div>
                <ChevronDown size={18} className={`text-slate-400 transition-transform ${showClassDropdown ? "rotate-180" : ""}`} />
              </button>

              {/* Dropdown Menu for Class */}
              {showClassDropdown && (
                <div className="absolute top-full left-0 right-0 mt-1 z-30 bg-[#1c1f29] border border-[#2d3242] rounded-xl shadow-2xl p-2 grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                  {classList.map((cl) => (
                    <button
                      key={cl}
                      onClick={() => handleClassChange(cl)}
                      className={`px-3 py-2 rounded-lg text-xs font-bold text-left transition-all ${
                        selectedClass === cl ? "bg-emerald-500 text-slate-950 font-black" : "text-slate-200 hover:bg-[#262a34]"
                      }`}
                    >
                      {cl}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Selector Pill 2: Active Syllabus Unit */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setShowSubjectDropdown(!showSubjectDropdown);
                  setShowClassDropdown(false);
                }}
                className="w-full bg-[#181b25] hover:bg-[#202533] active:scale-[0.99] transition-all rounded-xl p-3 flex items-center justify-between text-left shadow-sm border border-white/5 cursor-pointer"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/15 flex items-center justify-center text-emerald-400 shrink-0">
                    <BookOpen size={18} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Active Syllabus Unit</p>
                    <p className="font-black text-sm text-white truncate">
                      {formatStudentFriendlyBookName(selectedSubject)} • {formatChapterLabel(activeChapter?.name, selectedChapterIndex)}
                    </p>
                  </div>
                </div>
                <ChevronDown size={18} className={`text-slate-400 transition-transform ${showSubjectDropdown ? "rotate-180" : ""}`} />
              </button>

              {/* Dropdown Menu for Subjects */}
              {showSubjectDropdown && (
                <div className="absolute top-full left-0 right-0 mt-1 z-30 bg-[#1c1f29] border border-[#2d3242] rounded-xl shadow-2xl p-2 max-h-60 overflow-y-auto space-y-1">
                  {availableSubjects.map((sub) => (
                    <button
                      key={sub}
                      onClick={() => handleSubjectChange(sub)}
                      className={`w-full px-3 py-2 rounded-lg text-xs font-bold text-left transition-all flex items-center justify-between ${
                        selectedSubject === sub ? "bg-emerald-500 text-slate-950 font-black" : "text-slate-200 hover:bg-[#262a34]"
                      }`}
                    >
                      <span className="truncate">{formatStudentFriendlyBookName(sub)}</span>
                      {selectedSubject === sub && <Check size={14} />}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Quick Sync Chip Toggle */}
            <div className="flex items-center justify-between bg-[#0a0e17] px-3.5 py-2.5 rounded-xl border border-white/5 shadow-inner">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                <span className="font-bold text-xs text-white">Curiosity NCERT Live Sync</span>
              </div>
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] font-black uppercase font-mono">
                ACTIVE
              </span>
            </div>

          </div>
        </section>

        {/* 3. HERO BANNER: NEXTSEM TRIAD STUDIO (Exact Stitch Mobile Card) */}
        <section className="relative overflow-hidden rounded-2xl bg-[#1c1f29] p-5 shadow-2xl border border-white/5">
          <div className="absolute -right-10 -bottom-10 w-36 h-36 rounded-full bg-emerald-500/10 blur-2xl pointer-events-none" />
          <div className="absolute -left-10 -top-10 w-32 h-32 rounded-full bg-[#7bd0ff]/10 blur-2xl pointer-events-none" />

          <div className="relative z-10 flex flex-col gap-3.5">
            <div className="flex items-center justify-between">
              <span className="bg-emerald-500/15 text-emerald-400 font-black text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                PEDAGOGICAL ENGINE
              </span>
              <FlaskConical size={18} className="text-[#7bd0ff]" />
            </div>

            <div>
              <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">NextSem Triad Studio</h2>
              <p className="text-xs text-slate-300 leading-relaxed mt-1">
                Precision 3-in-1 instructional system orchestrating Master Workbooks, quick-fire blanks, and verified solutions synchronously.
              </p>
            </div>

            {/* Triad Visual Micro-Grid */}
            <div className="grid grid-cols-3 gap-2 text-center pt-1">
              <div className="bg-[#262a34]/80 rounded-xl p-2 flex flex-col items-center justify-center border border-white/5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 mb-1"></span>
                <span className="text-[11px] font-black text-emerald-400">Master</span>
                <span className="text-[9px] text-slate-400 font-mono">Interleaved</span>
              </div>
              <div className="bg-[#262a34]/80 rounded-xl p-2 flex flex-col items-center justify-center border border-white/5">
                <span className="w-2 h-2 rounded-full bg-[#c487ff] mb-1"></span>
                <span className="text-[11px] font-black text-[#c487ff]">Student</span>
                <span className="text-[9px] text-slate-400 font-mono">150w Practice</span>
              </div>
              <div className="bg-[#262a34]/80 rounded-xl p-2 flex flex-col items-center justify-center border border-white/5">
                <span className="w-2 h-2 rounded-full bg-[#7bd0ff] mb-1"></span>
                <span className="text-[11px] font-black text-[#7bd0ff]">Teacher</span>
                <span className="text-[9px] text-slate-400 font-mono">Direct Keys</span>
              </div>
            </div>

            {/* Quick Action CTAs */}
            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <button
                type="button"
                onClick={onOpenStudio}
                className="h-11 rounded-xl bg-emerald-500 hover:bg-emerald-400 active:scale-[0.98] text-slate-950 font-black text-xs sm:text-sm flex items-center justify-center gap-1.5 shadow-lg shadow-emerald-500/20 transition-all cursor-pointer"
              >
                <PlusCircle size={16} />
                <span>+ New Sheet</span>
              </button>
              <button
                type="button"
                onClick={onOpenStudio}
                className="h-11 rounded-xl bg-[#7bd0ff]/15 hover:bg-[#7bd0ff]/25 active:scale-[0.98] text-[#7bd0ff] font-black text-xs sm:text-sm flex items-center justify-center gap-1.5 transition-all cursor-pointer border border-[#7bd0ff]/30"
              >
                <SplitSquareVertical size={16} />
                <span>Split Editor</span>
              </button>
            </div>
          </div>
        </section>

        {/* 4. DRIVE INTEGRATION DIRECT ALERT BOX */}
        <section className="rounded-xl bg-[#262a34] p-3.5 flex gap-3 items-start border border-white/5 shadow-sm">
          <div className="w-8 h-8 rounded-lg bg-[#7bd0ff]/20 text-[#7bd0ff] flex items-center justify-center shrink-0 mt-0.5">
            <CloudCheck size={18} />
          </div>
          <div className="flex flex-col min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-black text-[#7bd0ff]">Direct NCERT Drive Injection</span>
              <span className="text-emerald-400 font-bold text-xs">✓</span>
            </div>
            <p className="text-[11px] text-slate-300 mt-0.5 leading-relaxed">
              Real Google Drive PDF ke upar direct editable blanks synced. Changes propagate immediately to all printed formats.
            </p>
          </div>
        </section>

        {/* 5. CLASS COHORTS FILTER STRIP */}
        <section className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-black uppercase tracking-wider text-slate-400">Class Cohorts</span>
            <span className="text-[11px] font-mono text-[#7bd0ff] font-bold">{filteredWorkbooks.length} Modules</span>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1 scroll-smooth" style={{ scrollbarWidth: "none" }}>
            <button
              onClick={() => setActiveCohortFilter("all")}
              className={`whitespace-nowrap px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
                activeCohortFilter === "all" ? "bg-emerald-500 text-slate-950 shadow-md font-black" : "bg-[#181b25] text-slate-300 hover:text-white"
              }`}
            >
              🔥 Trending
            </button>
            <button
              onClick={() => setActiveCohortFilter("commerce")}
              className={`whitespace-nowrap px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
                activeCohortFilter === "commerce" ? "bg-emerald-500 text-slate-950 shadow-md font-black" : "bg-[#181b25] text-slate-300 hover:text-white"
              }`}
            >
              Commerce 11/12
            </button>
            <button
              onClick={() => setActiveCohortFilter("science")}
              className={`whitespace-nowrap px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
                activeCohortFilter === "science" ? "bg-emerald-500 text-slate-950 shadow-md font-black" : "bg-[#181b25] text-slate-300 hover:text-white"
              }`}
            >
              Science 12
            </button>
            <button
              onClick={() => setActiveCohortFilter("humanities")}
              className={`whitespace-nowrap px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
                activeCohortFilter === "humanities" ? "bg-emerald-500 text-slate-950 shadow-md font-black" : "bg-[#181b25] text-slate-300 hover:text-white"
              }`}
            >
              Humanities
            </button>
            <button
              onClick={() => setActiveCohortFilter("bca")}
              className={`whitespace-nowrap px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
                activeCohortFilter === "bca" ? "bg-emerald-500 text-slate-950 shadow-md font-black" : "bg-[#181b25] text-slate-300 hover:text-white"
              }`}
            >
              BCA / College
            </button>
          </div>
        </section>

        {/* 6. SUBJECT CARDS LIST (Exact Stitch Touch Cards) */}
        <section className="flex flex-col gap-3.5">
          {filteredWorkbooks.map((wb, index) => (
            <article
              key={index}
              className="rounded-xl bg-[#181b25] p-4 flex flex-col gap-3.5 shadow-md border border-white/5 active:bg-[#202533] transition-colors"
            >
              {/* Card Header */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex flex-col min-w-0">
                  <span className="text-[11px] font-bold text-[#7bd0ff] truncate">{wb.classLevel}</span>
                  <h3 className="text-base font-black text-white mt-0.5 truncate">{wb.title}</h3>
                </div>
                <div className="flex items-center gap-1.5 px-2 py-1 rounded bg-[#31353f] shrink-0 font-mono text-[11px]">
                  <BookOpen size={12} className="text-emerald-400" />
                  <span className="text-white font-bold">{wb.pages} Pgs</span>
                  <span className="text-slate-500">•</span>
                  <span className="text-[#7bd0ff] font-bold">{wb.blanksCount} Blanks</span>
                </div>
              </div>

              {/* Micro Visual Vector Diagram (Exact Stitch Svg Pattern) */}
              <div className="h-16 w-full rounded-lg bg-[#0a0e17] px-3 py-2 flex items-center justify-between overflow-hidden relative border border-white/5">
                <div className="flex flex-col gap-0.5 min-w-0 z-10">
                  <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">{wb.deltaLabel}</span>
                  <span className="text-xs font-bold text-emerald-400">{wb.deltaValue}</span>
                </div>
                <svg className="h-9 w-28 text-emerald-400 opacity-80 shrink-0" fill="none" viewBox="0 0 112 36">
                  <path d="M2 30 L22 18 L42 24 L62 8 L82 14 L110 4" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
                  <circle cx="110" cy="4" fill="#4edea3" r="3"></circle>
                </svg>
              </div>

              {/* Action Triad Flex Pills */}
              <div className="grid grid-cols-3 gap-2">
                <a
                  href={wb.workbookPdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-9 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 active:scale-95 text-emerald-400 font-bold text-xs flex items-center justify-center gap-1.5 transition-all border border-emerald-500/30"
                >
                  <Eye size={13} />
                  <span>Master</span>
                </a>

                {wb.worksheetPdf ? (
                  <a
                    href={wb.worksheetPdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-9 rounded-lg bg-[#c487ff]/15 hover:bg-[#c487ff]/25 active:scale-95 text-[#c487ff] font-bold text-xs flex items-center justify-center gap-1.5 transition-all border border-[#c487ff]/30"
                  >
                    <FileText size={13} />
                    <span>Student</span>
                  </a>
                ) : (
                  <button
                    onClick={onOpenStudio}
                    className="h-9 rounded-lg bg-[#c487ff]/15 hover:bg-[#c487ff]/25 active:scale-95 text-[#c487ff] font-bold text-xs flex items-center justify-center gap-1.5 transition-all border border-[#c487ff]/30"
                  >
                    <FileText size={13} />
                    <span>Practice</span>
                  </button>
                )}

                {wb.teacherPdf ? (
                  <a
                    href={wb.teacherPdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-9 rounded-lg bg-[#7bd0ff]/15 hover:bg-[#7bd0ff]/25 active:scale-95 text-[#7bd0ff] font-bold text-xs flex items-center justify-center gap-1.5 transition-all border border-[#7bd0ff]/30"
                  >
                    <Award size={13} />
                    <span>Key</span>
                  </a>
                ) : (
                  <button
                    onClick={() => setShowStatusModal(true)}
                    className="h-9 rounded-lg bg-[#7bd0ff]/15 hover:bg-[#7bd0ff]/25 active:scale-95 text-[#7bd0ff] font-bold text-xs flex items-center justify-center gap-1.5 transition-all border border-[#7bd0ff]/30"
                  >
                    <Award size={13} />
                    <span>Specs</span>
                  </button>
                )}
              </div>
            </article>
          ))}
        </section>

        {/* 7. QUICK FLOATING STUDIO ASSISTANT MICRO-FOOTER ALERT */}
        <section className="rounded-xl bg-[#0a0e17] p-3 flex items-center justify-between border border-white/5 shadow-inner">
          <div className="flex items-center gap-2 min-w-0">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-ping shrink-0"></div>
            <p className="text-[11px] font-mono text-slate-400 truncate">
              PDF Canvas ready: <span className="text-white font-bold">A4 Borderless 300 DPI Laser Quality</span>
            </p>
          </div>
          <button
            onClick={() => setShowStatusModal(true)}
            className="text-xs font-bold text-[#7bd0ff] hover:underline cursor-pointer shrink-0"
          >
            Specs →
          </button>
        </section>

      </main>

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
