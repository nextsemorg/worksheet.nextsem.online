"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  BookOpen,
  Search,
  Key,
  Layers,
  FileCheck2,
  BarChart3,
  X,
  Sparkles,
  PlusCircle,
} from "lucide-react";
import WorksheetGeneratorModal from "./WorksheetGeneratorModal";

interface SubjectArchiveItem {
  id: string;
  cohort: "class12" | "class11" | "class10" | "college";
  stream: string;
  title: string;
  chapterTitle: string;
  pages: string;
  accentColor: string;
  badgeBg: string;
  badgeText: string;
  iconGlow: string;
  iconImg: string;
  iconAlt: string;
  workbookPdf: string;
  worksheetPdf: string;
  teacherKeyPdf: string;
}

const SUBJECT_ARCHIVES: SubjectArchiveItem[] = [
  {
    id: "acc11",
    cohort: "class11",
    stream: "Commerce",
    title: "Accountancy",
    chapterTitle: "Ch 17: Rectification of Errors",
    pages: "74 Pgs",
    accentColor: "#10b981",
    badgeBg: "bg-emerald-500/10",
    badgeText: "text-emerald-400",
    iconGlow: "shadow-[0_0_20px_rgba(78,222,163,0.35)]",
    iconImg:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuC3XQZ2YeZRTql10cXpuluyzGoKeBLpNvKthVfvuaukBjeLnzlmsdnaf0y6kfscKNtHeTm6bM7A_xVjwYHeCrax7SMqmxPtE92AclfMoSxtjAE1Z2wSNwY8zHkwO9TTwpd4KrIPqY4HvJj3k-DDpSQSOG8bLP1bChXq4dzbwUAz9Ezkj7g9pm7dVjw8J24ErTBpqep1O-eqVokGBZ-25oCUcoHglNlVkw2-hFWVG7s",
    iconAlt: "3D Emerald Digital Ledger",
    workbookPdf: "https://ncert.nextsem.online/class11_accountancy_ch17_workbook.pdf",
    worksheetPdf: "https://ncert.nextsem.online/errors_rectification_q1_worksheet.pdf",
    teacherKeyPdf: "https://ncert.nextsem.online/class11_accountancy_ch17_workbook.pdf",
  },
  {
    id: "chem12",
    cohort: "class12",
    stream: "Science",
    title: "Chemistry",
    chapterTitle: "Unit 7: Alcohols, Phenols & Ethers",
    pages: "54 Pgs",
    accentColor: "#7bd0ff",
    badgeBg: "bg-cyan-500/10",
    badgeText: "text-cyan-400",
    iconGlow: "shadow-[0_0_20px_rgba(56,189,248,0.35)]",
    iconImg:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBdUuVphwbJQoQGaPNEYLq_U1cCFK9Qlvl0MMZ2qdgLGtGN6fbXpAWdG0GQBSSUT3c1Y882N2TxMoGIEYv9ORUa5SDgaWYFxPTB8ZQ-m3SAJ1GEH8Ic5ye85p8NuFjTgENo_pMosjXNp6v1aSCPR8YNE179pIr94GpHQwDX0bS7j0WHhBOOKq5LSYvs4qsP_W0F-1SWpP0YPZdxEgOVEmdexukPPX4bynpYXtp6iiM",
    iconAlt: "3D Cyan Beaker with Atomic Orbitals",
    workbookPdf: "https://ncert.nextsem.online/class12_chemistry_ch7_workbook.pdf",
    worksheetPdf: "https://ncert.nextsem.online/class12_chemistry_ch7_workbook.pdf",
    teacherKeyPdf: "https://ncert.nextsem.online/class12_chemistry_ch7_workbook.pdf",
  },
  {
    id: "hist12",
    cohort: "class12",
    stream: "Humanities",
    title: "History",
    chapterTitle: "Theme 1: Bricks, Beads & Bones",
    pages: "32 Pgs",
    accentColor: "#f59e0b",
    badgeBg: "bg-amber-500/10",
    badgeText: "text-amber-400",
    iconGlow: "shadow-[0_0_20px_rgba(245,158,11,0.35)]",
    iconImg:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDirszEPTnLTOG0ijTQTa5elKZ6mb0o5-hGLOiMMDaP8KpCr2RAfClm4Spci8kcDbVEt_2OlHA0D2yQjtwVtGKAo51PGSr5jV3sx73Me11iSZQBIfJ68lxYIh7YPyiDnr80A85la5jmLhobO4gDMoXndnKAdgMuVsZ_SCPX5Sph-NooiU-8fArV6q-TQcbto-SIMzvLQETtvUHg8QTLVXNlI8v6ujxYP5fpRcync0U",
    iconAlt: "3D Golden Heritage Colonnade",
    workbookPdf: "https://ncert.nextsem.online/class12_history_ch1_workbook.pdf",
    worksheetPdf: "https://ncert.nextsem.online/class12_history_ch1_workbook.pdf",
    teacherKeyPdf: "https://ncert.nextsem.online/class12_history_ch1_workbook.pdf",
  },
  {
    id: "math07",
    cohort: "class10",
    stream: "Mathematics",
    title: "Maths",
    chapterTitle: "Chapter 1: Integers & Logic",
    pages: "88 Pgs",
    accentColor: "#c487ff",
    badgeBg: "bg-purple-500/10",
    badgeText: "text-purple-400",
    iconGlow: "shadow-[0_0_20px_rgba(221,183,255,0.35)]",
    iconImg:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBff4NKuuS3dLC4oUnGf8fMITHd_iVFR2kixTTl51qmAix7mNDq2xseAtVBS2yHJNkl3KQsEZotxFwexqGU8EqmLbSWp79J5NvaOmlOOyOHgNBLvK3L1meYdn6wZ_q9yoTiP0RE6UHcVJzTBvOMPgCUIrr0Gpq0g-BeOjrzEr-imr2HAM-rBIGIAR33xTvU-W0E8GuD23zjpN0loFiEqBo1YNPgyQ9x_WY_3CXeyd8",
    iconAlt: "3D Purple Neon Hypercube Tesseract",
    workbookPdf: "https://ncert.nextsem.online/public/pdf/class07/maths/ch01.pdf",
    worksheetPdf: "https://ncert.nextsem.online/public/pdf/class07/maths/ch01.pdf",
    teacherKeyPdf: "https://ncert.nextsem.online/public/pdf/class07/maths/ch01.pdf",
  },
];

export default function WorksheetsHubView({ onOpenStudio }: { onOpenStudio?: () => void }) {
  const [selectedCohort, setSelectedCohort] = useState<string>("class12");
  const [activeSubject, setActiveSubject] = useState<SubjectArchiveItem>(SUBJECT_ARCHIVES[0]);
  const [showStatusModal, setShowStatusModal] = useState<boolean>(false);
  const [showGeneratorModal, setShowGeneratorModal] = useState<boolean>(false);

  return (
    <div className="flex-1 overflow-y-auto bg-[#0f131c] text-[#dfe2ef] font-sans pb-28 select-none">
      {/* 1. TOP APP BAR (Stitch Google Exact Shell) */}
      <header className="sticky top-0 w-full z-50 bg-[#0f131c]/85 backdrop-blur-xl border-b border-[#1c2234] shadow-[0_1px_12px_rgba(0,0,0,0.4)]">
        <div className="h-16 px-6 max-w-5xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#262a34] flex items-center justify-center shrink-0 border border-white/5">
              <Image src="/logo-transparent.png" alt="NextSem Logo" width={22} height={22} className="object-contain" />
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-[10px] font-mono text-[#7bd0ff] tracking-widest uppercase font-bold">NEXTSEM</span>
              <span className="text-base font-bold text-white tracking-tight truncate max-w-[160px]">Hub Home</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowGeneratorModal(true)}
              className="h-10 px-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 hover:from-cyan-400 hover:to-emerald-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 shadow-md shadow-cyan-500/20 active:scale-95 transition-all cursor-pointer"
              type="button"
            >
              <PlusCircle size={16} />
              <span className="hidden sm:inline">New Worksheet / Workbook</span>
              <span className="sm:hidden">Create</span>
            </button>
            <button
              onClick={() => setShowStatusModal(true)}
              aria-label="Search Archive"
              className="w-10 h-10 flex items-center justify-center rounded-xl text-slate-400 hover:text-white hover:bg-[#262a34] transition-colors cursor-pointer"
              type="button"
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

        {/* Target Cohort / Class Selector */}
        <section className="flex flex-col space-y-2">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <span className="text-[10px] font-mono text-[#7bd0ff] tracking-widest uppercase font-bold">Select Class / Target Cohort</span>
            <span className="text-xs text-slate-400 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              Classes 1 to 12 Live
            </span>
          </div>

          <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-12 gap-1.5 w-full">
            {[
              { id: "class1", label: "C1" },
              { id: "class2", label: "C2" },
              { id: "class3", label: "C3" },
              { id: "class4", label: "C4" },
              { id: "class5", label: "C5" },
              { id: "class6", label: "C6" },
              { id: "class7", label: "C7" },
              { id: "class8", label: "C8" },
              { id: "class9", label: "C9" },
              { id: "class10", label: "C10" },
              { id: "class11", label: "C11" },
              { id: "class12", label: "C12" },
            ].map((cohort) => {
              const active = selectedCohort === cohort.id;
              return (
                <button
                  key={cohort.id}
                  onClick={() => setSelectedCohort(cohort.id)}
                  type="button"
                  className={`py-2 px-1 rounded-xl transition-all active:scale-95 cursor-pointer font-bold text-xs flex flex-col items-center justify-center ${
                    active
                      ? "bg-emerald-500 text-slate-950 shadow-[0_0_16px_rgba(78,222,163,0.45)]"
                      : "bg-[#262a34] text-slate-300 hover:text-white hover:bg-[#31353f] border border-white/5"
                  }`}
                >
                  <span className="text-[9px] opacity-75 leading-none">Class</span>
                  <span className="text-xs font-black">{cohort.label.replace('C', '')}</span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Active Chapter Action Card (The Hub Centerpiece) */}
        <section className="relative overflow-hidden rounded-3xl bg-[#121929]/90 backdrop-blur-xl p-6 shadow-[0_12px_40px_rgba(0,0,0,0.6)] border border-white/5">
          {/* Subtle Ambient Back-Glow */}
          <div className="absolute -top-16 -right-16 w-44 h-44 rounded-full bg-emerald-500/15 blur-3xl pointer-events-none"></div>
          <div className="absolute -bottom-16 -left-16 w-44 h-44 rounded-full bg-[#7bd0ff]/15 blur-3xl pointer-events-none"></div>

          <div className="relative flex flex-col space-y-5">
            {/* Title & Pedagogical Subtag */}
            <div className="flex flex-col space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-400 px-2.5 py-0.5 rounded-full bg-emerald-500/10 font-bold border border-emerald-500/20">
                  Active Focus
                </span>
                <span className="text-xs text-slate-400 font-mono">
                  {activeSubject.title} • {activeSubject.pages}
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                {activeSubject.chapterTitle}
              </h2>
            </div>

            {/* 3 Prominent Touch Action Buttons (54px Height Each) */}
            <div className="flex flex-col space-y-3">
              {/* 1: Master Workbook Button (Emerald Neon) */}
              <a
                href={activeSubject.workbookPdf}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full h-[54px] rounded-2xl bg-gradient-to-r from-emerald-500 to-[#00d084] text-slate-950 font-black px-5 flex items-center justify-between shadow-[0_0_24px_rgba(16,185,129,0.35)] active:scale-[0.98] transition-all cursor-pointer group"
              >
                <div className="flex items-center gap-3">
                  <BookOpen size={22} className="group-hover:scale-110 transition-transform" />
                  <span className="text-sm font-black">Master Workbook</span>
                </div>
                <span className="text-[10px] font-mono uppercase tracking-wider bg-slate-950/20 text-slate-950 font-black px-2.5 py-1 rounded-full">
                  A4 Interleaved
                </span>
              </a>

              {/* 2: Student Practice Sheet Button (Cyan / Purple) */}
              <a
                href={activeSubject.worksheetPdf}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full h-[54px] rounded-2xl bg-gradient-to-r from-[#00a6e0] via-[#c487ff] to-[#ddb7ff] text-slate-950 font-black px-5 flex items-center justify-between shadow-[0_0_20px_rgba(196,135,255,0.25)] active:scale-[0.98] transition-all cursor-pointer group"
              >
                <div className="flex items-center gap-3">
                  <FileCheck2 size={22} className="group-hover:scale-110 transition-transform" />
                  <span className="text-sm font-black">Student Worksheet</span>
                </div>
                <span className="text-[10px] font-mono uppercase tracking-wider bg-slate-950/20 text-slate-950 font-black px-2.5 py-1 rounded-full">
                  150w Sheet
                </span>
              </a>

              {/* 3: Teacher Solutions Button (Warm Amber) */}
              <a
                href={activeSubject.teacherKeyPdf}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full h-[54px] rounded-2xl bg-gradient-to-r from-[#f59e0b] to-[#fbbf24] text-slate-950 font-black px-5 flex items-center justify-between shadow-[0_0_20px_rgba(245,158,11,0.25)] active:scale-[0.98] transition-all cursor-pointer group"
              >
                <div className="flex items-center gap-3">
                  <Key size={22} className="group-hover:scale-110 transition-transform" />
                  <span className="text-sm font-black">Teacher Solutions</span>
                </div>
                <span className="text-[10px] font-mono uppercase tracking-wider bg-slate-950/20 text-slate-950 font-black px-2.5 py-1 rounded-full">
                  Key Overlay
                </span>
              </a>
            </div>
          </div>
        </section>

        {/* Subject Bento Grid (2 Columns, Huge 64px 3D Icons, Zero Clutter) */}
        <section className="flex flex-col space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono text-[#7bd0ff] tracking-widest uppercase font-bold">Subject Archives</span>
            <span className="text-xs text-slate-400 font-mono">4 Streams</span>
          </div>

          <div className="grid grid-cols-2 gap-5 pb-6">
            {SUBJECT_ARCHIVES.map((item) => {
              const isSelected = activeSubject.id === item.id;
              return (
                <div
                  key={item.id}
                  onClick={() => setActiveSubject(item)}
                  className={`flex flex-col items-center justify-center p-6 rounded-3xl bg-[#121929]/90 backdrop-blur-xl shadow-lg relative overflow-hidden group active:scale-95 transition-all cursor-pointer border ${
                    isSelected
                      ? "border-emerald-500/50 shadow-[0_0_24px_rgba(78,222,163,0.2)]"
                      : "border-white/5 hover:border-white/10"
                  }`}
                >
                  <div className="absolute -top-10 -right-10 w-24 h-24 rounded-full bg-white/5 blur-xl pointer-events-none"></div>

                  {/* 64x64 Custom 3D Glowing Squircle Icon */}
                  <div className={`w-16 h-16 rounded-2xl overflow-hidden flex-shrink-0 ${item.iconGlow} transition-transform group-hover:scale-105`}>
                    <img
                      className="w-full h-full object-cover"
                      alt={item.iconAlt}
                      src={item.iconImg}
                      loading="lazy"
                    />
                  </div>

                  <h3 className="text-base font-black text-white mt-4 tracking-tight text-center">
                    {item.title}
                  </h3>

                  <span className={`text-[11px] font-mono font-bold px-3 py-1 rounded-full mt-2 ${item.badgeBg} ${item.badgeText}`}>
                    {item.pages}
                  </span>
                </div>
              );
            })}
          </div>
        </section>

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
              {SUBJECT_ARCHIVES.map((item) => (
                <div key={item.id} className="p-3.5 rounded-2xl bg-[#0f131c] border border-white/5 flex items-center justify-between">
                  <div>
                    <span className="font-bold text-white text-sm block">{item.title} ({item.stream})</span>
                    <span className="text-xs text-slate-400 font-mono">{item.chapterTitle} • {item.pages}</span>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-[10px] font-mono font-black">
                    READY
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* AI WORKSHEET & WORKBOOK GENERATOR MODAL */}
      <WorksheetGeneratorModal
        isOpen={showGeneratorModal}
        onClose={() => setShowGeneratorModal(false)}
      />
    </div>
  );
}
