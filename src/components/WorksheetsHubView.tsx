"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import {
  BookOpen,
  Download,
  ExternalLink,
  Key,
  Layers,
  Sparkles,
  Search,
  CheckCircle2,
  BarChart3,
  X,
  FileCheck2,
} from "lucide-react";

interface MasterWorkbookItem {
  id: string;
  category: "commerce" | "science" | "humanities" | "bca" | "maths";
  classLevel: string;
  subjectTitle: string;
  pages: number;
  workbookPdf: string;
  worksheetPdf?: string;
  teacherKeyPdf?: string;
  gradientId: string;
  svgIcon: React.ReactNode;
}

const MASTER_WORKBOOKS_DATA: MasterWorkbookItem[] = [
  {
    id: "acc11",
    category: "commerce",
    classLevel: "Class 11",
    subjectTitle: "Accountancy",
    pages: 74,
    workbookPdf: "https://ncert.nextsem.online/class11_accountancy_ch17_workbook.pdf",
    worksheetPdf: "https://ncert.nextsem.online/errors_rectification_q1_worksheet.pdf",
    teacherKeyPdf: "https://ncert.nextsem.online/class11_accountancy_ch17_workbook.pdf",
    gradientId: "grad_acc",
    svgIcon: (
      <svg className="w-14 h-14 filter drop-shadow-[0_8px_16px_rgba(16,185,129,0.35)] transition-transform group-hover:scale-105" fill="none" viewBox="0 0 64 64">
        <rect fill="url(#grad_acc)" height="64" rx="18" width="64" />
        <path d="M22 20H42C43.1 20 44 20.9 44 22V42C44 43.1 43.1 44 42 44H22C20.9 44 20 43.1 20 42V22C20 20.9 20.9 20 22 20Z" stroke="#4edea3" strokeLinecap="round" strokeWidth="2.5" />
        <path d="M28 32H36M32 26V38" stroke="#ffffff" strokeLinecap="round" strokeWidth="2.5" />
        <circle cx="40" cy="24" fill="#4edea3" r="2" />
        <defs>
          <linearGradient id="grad_acc" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
            <stop stopColor="#003824" />
            <stop offset="1" stopColor="#00180e" />
          </linearGradient>
        </defs>
      </svg>
    ),
  },
  {
    id: "chem12",
    category: "science",
    classLevel: "Class 12",
    subjectTitle: "Chemistry",
    pages: 54,
    workbookPdf: "https://ncert.nextsem.online/class12_chemistry_ch7_workbook.pdf",
    worksheetPdf: "https://ncert.nextsem.online/class12_chemistry_ch7_workbook.pdf",
    teacherKeyPdf: "https://ncert.nextsem.online/class12_chemistry_ch7_workbook.pdf",
    gradientId: "grad_chem",
    svgIcon: (
      <svg className="w-14 h-14 filter drop-shadow-[0_8px_16px_rgba(56,189,248,0.35)] transition-transform group-hover:scale-105" fill="none" viewBox="0 0 64 64">
        <rect fill="url(#grad_chem)" height="64" rx="18" width="64" />
        <path d="M30 20V28L22 40C21.2 41.3 22.1 43 23.6 43H40.4C41.9 43 42.8 41.3 42 40L34 28V20" stroke="#7bd0ff" strokeLinecap="round" strokeWidth="2.5" />
        <path d="M27 20H37" stroke="#7bd0ff" strokeLinecap="round" strokeWidth="2.5" />
        <circle cx="32" cy="36" fill="#ffffff" r="2.5" />
        <circle cx="37" cy="33" fill="#7bd0ff" r="1.5" />
        <defs>
          <linearGradient id="grad_chem" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
            <stop stopColor="#00354a" />
            <stop offset="1" stopColor="#001824" />
          </linearGradient>
        </defs>
      </svg>
    ),
  },
  {
    id: "hist12",
    category: "humanities",
    classLevel: "Class 12",
    subjectTitle: "History",
    pages: 26,
    workbookPdf: "https://ncert.nextsem.online/class12_history_ch1_workbook.pdf",
    worksheetPdf: "https://ncert.nextsem.online/class12_history_ch1_workbook.pdf",
    teacherKeyPdf: "https://ncert.nextsem.online/class12_history_ch1_workbook.pdf",
    gradientId: "grad_hist",
    svgIcon: (
      <svg className="w-14 h-14 filter drop-shadow-[0_8px_16px_rgba(245,158,11,0.35)] transition-transform group-hover:scale-105" fill="none" viewBox="0 0 64 64">
        <rect fill="url(#grad_hist)" height="64" rx="18" width="64" />
        <path d="M24 22C24 20.8954 24.8954 20 26 20H38C39.1046 20 40 20.8954 40 22V40C40 41.1046 39.1046 42 38 42H26C24.8954 42 24 41.1046 24 40V22Z" stroke="#fbbf24" strokeWidth="2.5" />
        <path d="M29 27H35M29 33H35M29 37H33" stroke="#ffffff" strokeLinecap="round" strokeWidth="2" />
        <defs>
          <linearGradient id="grad_hist" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
            <stop stopColor="#4a3000" />
            <stop offset="1" stopColor="#241700" />
          </linearGradient>
        </defs>
      </svg>
    ),
  },
  {
    id: "math07",
    category: "maths",
    classLevel: "Class 07",
    subjectTitle: "Maths",
    pages: 42,
    workbookPdf: "https://ncert.nextsem.online/public/pdf/class07/maths/ch01.pdf",
    worksheetPdf: "https://ncert.nextsem.online/public/pdf/class07/maths/ch01.pdf",
    teacherKeyPdf: "https://ncert.nextsem.online/public/pdf/class07/maths/ch01.pdf",
    gradientId: "grad_math",
    svgIcon: (
      <svg className="w-14 h-14 filter drop-shadow-[0_8px_16px_rgba(196,135,255,0.35)] transition-transform group-hover:scale-105" fill="none" viewBox="0 0 64 64">
        <rect fill="url(#grad_math)" height="64" rx="18" width="64" />
        <path d="M32 20L44 32L32 44L20 32L32 20Z" stroke="#ddb7ff" strokeLinejoin="round" strokeWidth="2.5" />
        <path d="M32 26V38M26 32H38" stroke="#ffffff" strokeLinecap="round" strokeWidth="2" />
        <defs>
          <linearGradient id="grad_math" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
            <stop stopColor="#490080" />
            <stop offset="1" stopColor="#230040" />
          </linearGradient>
        </defs>
      </svg>
    ),
  },
  {
    id: "cs12",
    category: "bca",
    classLevel: "Class 12",
    subjectTitle: "Comp Sci",
    pages: 45,
    workbookPdf: "https://ncert.nextsem.online/class12_chemistry_ch7_workbook.pdf",
    worksheetPdf: "https://ncert.nextsem.online/class12_chemistry_ch7_workbook.pdf",
    teacherKeyPdf: "https://ncert.nextsem.online/class12_chemistry_ch7_workbook.pdf",
    gradientId: "grad_cs",
    svgIcon: (
      <svg className="w-14 h-14 filter drop-shadow-[0_8px_16px_rgba(0,166,224,0.35)] transition-transform group-hover:scale-105" fill="none" viewBox="0 0 64 64">
        <rect fill="url(#grad_cs)" height="64" rx="18" width="64" />
        <rect height="15" rx="3" stroke="#7bd0ff" strokeWidth="2.5" width="22" x="21" y="22" />
        <path d="M26 42H38M32 37V42" stroke="#ffffff" strokeLinecap="round" strokeWidth="2.5" />
        <path d="M25 28L28 30L25 32" stroke="#7bd0ff" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
        <defs>
          <linearGradient id="grad_cs" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
            <stop stopColor="#004c69" />
            <stop offset="1" stopColor="#002433" />
          </linearGradient>
        </defs>
      </svg>
    ),
  },
  {
    id: "phys12",
    category: "science",
    classLevel: "Class 12",
    subjectTitle: "Physics",
    pages: 62,
    workbookPdf: "https://ncert.nextsem.online/class12_chemistry_ch7_workbook.pdf",
    worksheetPdf: "https://ncert.nextsem.online/class12_chemistry_ch7_workbook.pdf",
    teacherKeyPdf: "https://ncert.nextsem.online/class12_chemistry_ch7_workbook.pdf",
    gradientId: "grad_phys",
    svgIcon: (
      <svg className="w-14 h-14 filter drop-shadow-[0_8px_16px_rgba(123,208,255,0.35)] transition-transform group-hover:scale-105" fill="none" viewBox="0 0 64 64">
        <rect fill="url(#grad_phys)" height="64" rx="18" width="64" />
        <ellipse cx="32" cy="32" rx="14" ry="6" stroke="#7bd0ff" strokeWidth="2" transform="rotate(-30 32 32)" />
        <ellipse cx="32" cy="32" rx="14" ry="6" stroke="#ddb7ff" strokeWidth="2" transform="rotate(30 32 32)" />
        <circle cx="32" cy="32" fill="#ffffff" r="3" />
        <defs>
          <linearGradient id="grad_phys" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
            <stop stopColor="#192a56" />
            <stop offset="1" stopColor="#0a1024" />
          </linearGradient>
        </defs>
      </svg>
    ),
  },
];

export default function WorksheetsHubView({ onOpenStudio }: { onOpenStudio?: () => void }) {
  const [selectedCohort, setSelectedCohort] = useState<string>("all");
  const [activeItem, setActiveItem] = useState<MasterWorkbookItem>(MASTER_WORKBOOKS_DATA[0]);
  const [showStatusModal, setShowStatusModal] = useState<boolean>(false);

  const filteredItems = useMemo(() => {
    if (selectedCohort === "all") return MASTER_WORKBOOKS_DATA;
    return MASTER_WORKBOOKS_DATA.filter((item) => {
      if (selectedCohort === "class12") return item.classLevel === "Class 12";
      if (selectedCohort === "class11") return item.classLevel === "Class 11";
      if (selectedCohort === "class07") return item.classLevel === "Class 07";
      return item.category === selectedCohort;
    });
  }, [selectedCohort]);

  return (
    <div className="flex-1 overflow-y-auto bg-[#0f131c] text-[#dfe2ef] font-sans pb-28 select-none">
      {/* 1. TOP APP BAR */}
      <header className="sticky top-0 w-full z-40 bg-[#0f131c]/90 backdrop-blur-xl border-b border-[#1c2234] shadow-[0_1px_8px_rgba(0,0,0,0.35)]">
        <div className="h-16 px-6 max-w-5xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center shrink-0">
              <Image src="/logo-transparent.png" alt="NextSem Logo" width={22} height={22} className="object-contain" />
            </div>
            <div className="flex flex-col leading-tight">
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-base text-white tracking-tight">NextSem</span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 text-[10px] font-black uppercase tracking-wider flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  SYNCED
                </span>
              </div>
              <span className="text-[11px] text-slate-400 font-mono">Curriculum Hub</span>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setShowStatusModal(true)}
              aria-label="Search Worksheets & Status"
              className="w-10 h-10 rounded-xl bg-[#181b25] hover:bg-[#262a34] flex items-center justify-center text-slate-300 hover:text-white transition-colors cursor-pointer"
            >
              <Search size={18} />
            </button>
            <div className="w-8 h-8 rounded-full bg-emerald-500 text-slate-950 font-black text-xs flex items-center justify-center font-mono shadow-md">
              NS
            </div>
          </div>
        </div>
      </header>

      {/* 2. MAIN SPACIOUS CONTAINER */}
      <main className="max-w-5xl mx-auto px-6 pt-6 flex flex-col gap-6">

        {/* Workspace Subheading */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#1c1f29] border border-white/5 flex items-center justify-center text-emerald-400 shadow-sm">
              <Layers size={20} />
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] font-mono tracking-widest text-[#7bd0ff] uppercase font-bold">WORKSPACE</span>
              <span className="text-lg font-black text-white tracking-tight">Interactive Workbooks</span>
            </div>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span className="text-[10px] font-mono font-bold text-emerald-400 uppercase tracking-wider">Active</span>
          </div>
        </div>

        {/* Cohort Selector Horizontal Carousel */}
        <div className="flex flex-col gap-2.5">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400 font-bold">SELECT COHORT</span>
            <span className="text-[11px] font-mono text-[#7bd0ff]">AY 2024-25</span>
          </div>
          <div className="flex items-center gap-3 overflow-x-auto pb-1" style={{ scrollbarWidth: "none" }}>
            {[
              { id: "all", label: "All Subjects", badge: "ALL" },
              { id: "class12", label: "Class 12", badge: "12" },
              { id: "class11", label: "Class 11", badge: "11" },
              { id: "class07", label: "Class 07", badge: "07" },
              { id: "bca", label: "College", badge: "UG" },
            ].map((cohort) => {
              const active = selectedCohort === cohort.id;
              return (
                <button
                  key={cohort.id}
                  onClick={() => setSelectedCohort(cohort.id)}
                  className={`flex-shrink-0 flex items-center gap-3 px-5 py-3 rounded-2xl transition-all cursor-pointer ${
                    active
                      ? "bg-[#262a34] text-white shadow-[0_0_16px_rgba(78,222,163,0.18)] border border-emerald-500/30"
                      : "bg-[#181b25] text-slate-400 hover:text-white hover:bg-[#202533] border border-white/5"
                  }`}
                >
                  <span
                    className={`w-7 h-7 rounded-xl flex items-center justify-center text-xs font-black font-mono shadow-sm ${
                      active ? "bg-emerald-500 text-slate-950" : "bg-[#31353f] text-slate-300"
                    }`}
                  >
                    {cohort.badge}
                  </span>
                  <span className={`text-sm font-bold ${active ? "text-emerald-400" : ""}`}>
                    {cohort.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Selection Hero Quick Actions */}
        <div className="relative overflow-hidden rounded-3xl bg-[#181b25] p-6 border border-white/5 shadow-xl">
          <div className="absolute -right-8 -top-8 w-40 h-40 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />
          <div className="absolute -left-8 -bottom-8 w-40 h-40 bg-[#7bd0ff]/10 rounded-full blur-2xl pointer-events-none" />

          <div className="flex items-center justify-between mb-4 relative z-10">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-white uppercase tracking-wider">{activeItem.classLevel}</span>
              <span className="text-slate-500">•</span>
              <span className="text-xs font-black text-emerald-400">{activeItem.subjectTitle}</span>
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 text-[10px] font-mono font-bold">
                {activeItem.pages} PGS
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-emerald-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
              <span className="text-[10px] font-mono font-bold tracking-wide">READY</span>
            </div>
          </div>

          {/* 3 Big Chunky Action Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 relative z-10">
            {/* 1: Master Workbook */}
            <a
              href={activeItem.workbookPdf}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center justify-center gap-2.5 p-5 rounded-2xl bg-[#1c1f29] hover:bg-[#262a34] active:scale-[0.98] transition-all border border-emerald-500/20 group text-center cursor-pointer"
            >
              <div className="w-14 h-14 rounded-2xl bg-emerald-500/15 text-emerald-400 flex items-center justify-center shadow-[0_0_16px_rgba(78,222,163,0.25)] group-hover:scale-105 transition-transform">
                <BookOpen size={28} />
              </div>
              <span className="text-sm font-black text-white">Workbook</span>
              <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-wider">Interleaved A4</span>
            </a>

            {/* 2: Student Worksheet */}
            <a
              href={activeItem.worksheetPdf || activeItem.workbookPdf}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center justify-center gap-2.5 p-5 rounded-2xl bg-[#1c1f29] hover:bg-[#262a34] active:scale-[0.98] transition-all border border-[#7bd0ff]/20 group text-center cursor-pointer"
            >
              <div className="w-14 h-14 rounded-2xl bg-[#7bd0ff]/15 text-[#7bd0ff] flex items-center justify-center shadow-[0_0_16px_rgba(123,208,255,0.25)] group-hover:scale-105 transition-transform">
                <FileCheck2 size={28} />
              </div>
              <span className="text-sm font-black text-white">Worksheet</span>
              <span className="text-[10px] font-mono text-[#7bd0ff] uppercase tracking-wider">150w Student</span>
            </a>

            {/* 3: Solutions / Teacher Keys */}
            <a
              href={activeItem.teacherKeyPdf || activeItem.workbookPdf}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center justify-center gap-2.5 p-5 rounded-2xl bg-[#1c1f29] hover:bg-[#262a34] active:scale-[0.98] transition-all border border-[#c487ff]/20 group text-center cursor-pointer"
            >
              <div className="w-14 h-14 rounded-2xl bg-[#c487ff]/15 text-[#c487ff] flex items-center justify-center shadow-[0_0_16px_rgba(196,135,255,0.25)] group-hover:scale-105 transition-transform">
                <Key size={28} />
              </div>
              <span className="text-sm font-black text-white">Solutions</span>
              <span className="text-[10px] font-mono text-[#c487ff] uppercase tracking-wider">Teacher Key</span>
            </a>
          </div>
        </div>

        {/* Modules Header */}
        <div className="flex items-center justify-between pt-1">
          <div className="flex items-center gap-2.5">
            <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400 font-bold">CORE MODULES</span>
            <span className="px-2.5 py-0.5 rounded-full bg-[#262a34] text-[#7bd0ff] font-mono text-[11px] font-bold">
              {filteredItems.length}
            </span>
          </div>
        </div>

        {/* 2-Column Subject Grid with 20px gap and huge icons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pb-6">
          {filteredItems.map((item) => {
            const isSelected = activeItem.id === item.id;
            return (
              <div
                key={item.id}
                onClick={() => setActiveItem(item)}
                className={`flex flex-col p-6 rounded-3xl transition-all active:scale-[0.98] shadow-md group cursor-pointer border ${
                  isSelected
                    ? "bg-[#1c1f29] border-emerald-500/40 shadow-[0_0_20px_rgba(78,222,163,0.15)]"
                    : "bg-[#181b25] border-white/5 hover:bg-[#1c1f29] hover:border-white/10"
                }`}
              >
                {/* 64px Glowing Squircle Icon */}
                <div className="mb-4">
                  {item.svgIcon}
                </div>

                <div className="flex items-baseline justify-between">
                  <span className="text-lg font-black text-white truncate tracking-tight">{item.subjectTitle}</span>
                  <span className="text-xs font-mono text-slate-400">{item.classLevel}</span>
                </div>

                <div className="flex items-center justify-between mt-4 pt-3 border-t border-white/5">
                  <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 font-mono text-xs font-black tracking-wider">
                    {item.pages} PGS
                  </span>
                  <span className="text-xs font-mono font-bold text-[#7bd0ff] group-hover:text-emerald-400 transition-colors flex items-center gap-1">
                    Select
                    <span className="text-sm">→</span>
                  </span>
                </div>
              </div>
            );
          })}
        </div>

      </main>

      {/* STATUS INVENTORY MODAL */}
      {showStatusModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="w-full max-w-2xl bg-[#181b25] border border-white/10 rounded-3xl flex flex-col overflow-hidden shadow-2xl p-6">
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <div className="flex items-center gap-2.5">
                <BarChart3 size={20} className="text-emerald-400" />
                <h3 className="text-base font-black text-white">NextSem Curriculum Status</h3>
              </div>
              <button
                onClick={() => setShowStatusModal(false)}
                className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <div className="py-4 space-y-3 max-h-[60vh] overflow-y-auto">
              {MASTER_WORKBOOKS_DATA.map((item) => (
                <div key={item.id} className="p-3.5 rounded-2xl bg-[#0f131c] border border-white/5 flex items-center justify-between">
                  <div>
                    <span className="font-bold text-white text-sm block">{item.subjectTitle} ({item.classLevel})</span>
                    <span className="text-xs text-slate-400 font-mono">{item.pages} Pages • Interleaved A4</span>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-[10px] font-mono font-black">
                    COMPLETED
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
