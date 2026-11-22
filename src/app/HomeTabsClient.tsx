"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  FileText,
  FolderPlus,
  Plus,
  Sparkles,
  BookOpen,
  ClipboardList,
  Users,
  GraduationCap,
  Bell,
  Library,
  HelpCircle,
  ChevronRight,
  ExternalLink,
  Search,
  Filter,
  CheckCircle,
  Layers,
  ArrowRight,
  Target
} from "lucide-react";
import UniversalWorkbookStudio from "@/components/UniversalWorkbookStudio";
import WorksheetStudio from "@/components/WorksheetStudio";
import AttendanceRegisterStudio from "@/components/AttendanceRegisterStudio";
import InteractiveActivityStudio from "@/components/InteractiveActivityStudio";

type ViewMode = "dashboard" | "interactive-canvas" | "universal" | "maths-ncert" | "attendance" | "library" | "students" | "classes";

export default function HomeTabsClient() {
  const [activeView, setActiveView] = useState<ViewMode>("dashboard");
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>("");

  const recentTemplates = [
    {
      title: "Class 7 - Lines & Angles (Part 2)",
      subject: "Mathematics",
      type: "NCERT Split Exercise",
      badge: "Class 7",
      color: "from-pink-500 to-rose-600",
      view: "maths-ncert" as ViewMode,
      date: "Updated Today"
    },
    {
      title: "Comprehensive English Grammar & Reading Comprehension",
      subject: "English",
      type: "Universal Workbook",
      badge: "Class 6-8",
      color: "from-purple-500 to-indigo-600",
      view: "universal" as ViewMode,
      date: "AI Generated"
    },
    {
      title: "Monthly Student Attendance & Progress Register",
      subject: "Management",
      type: "Printable Ledger",
      badge: "All Classes",
      color: "from-emerald-500 to-teal-600",
      view: "attendance" as ViewMode,
      date: "30-Day Grid"
    },
    {
      title: "Science: Observation & Experiment Report Sheet",
      subject: "Science",
      type: "Lab Report Frame",
      badge: "Class 7-10",
      color: "from-blue-500 to-cyan-600",
      view: "universal" as ViewMode,
      date: "Vector Charts"
    }
  ];

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[#f4f6f9] text-slate-800 font-sans">
      {/* Left Modern Dark Navy Sidebar inspired by Classwork.com */}
      <aside
        className={`${
          sidebarCollapsed ? "w-16" : "w-64"
        } bg-[#0c192c] text-slate-300 flex flex-col justify-between shrink-0 transition-all duration-300 z-50 print:hidden select-none border-r border-[#1a2d4b]`}
      >
        <div className="flex flex-col">
          {/* Logo & Brand Header */}
          <div className="h-16 flex items-center justify-between px-4 border-b border-[#162744]">
            <button
              onClick={() => setActiveView("dashboard")}
              className="flex items-center gap-2.5 text-left focus:outline-none cursor-pointer"
            >
              <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center shrink-0">
                <Image
                  src="/logo-transparent.png"
                  alt="NextSem Logo"
                  width={24}
                  height={24}
                  className="object-contain"
                  onError={(e) => {
                    (e.target as HTMLElement).style.display = "none";
                  }}
                />
              </div>
              {!sidebarCollapsed && (
                <div className="flex flex-col leading-none">
                  <span className="font-extrabold text-base tracking-tight text-white flex items-center gap-1">
                    NextSem<span className="text-emerald-400 font-black">.worksheet</span>
                  </span>
                  <span className="text-[10px] text-slate-400 font-mono tracking-wider">
                    STUDIO SUITE
                  </span>
                </div>
              )}
            </button>
          </div>

          {/* Navigation Links */}
          <div className="py-4 px-2 space-y-1">
            <button
              onClick={() => setActiveView("dashboard")}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                activeView === "dashboard"
                  ? "bg-[#183153] text-white shadow-inner font-bold border-l-4 border-emerald-400 pl-2"
                  : "text-slate-400 hover:text-white hover:bg-[#13243d]"
              }`}
              title="Dashboard / Activities"
            >
              <Layers size={18} className={activeView === "dashboard" ? "text-emerald-400" : ""} />
              {!sidebarCollapsed && <span>Dashboard</span>}
            </button>

            <button
              onClick={() => setActiveView("interactive-canvas")}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                activeView === "interactive-canvas"
                  ? "bg-[#183153] text-white shadow-inner font-bold border-l-4 border-emerald-400 pl-2"
                  : "text-slate-400 hover:text-white hover:bg-[#13243d]"
              }`}
              title="Interactive Worksheet Editor (Classwork Canvas)"
            >
              <Target size={18} className="text-emerald-400" />
              {!sidebarCollapsed && <span>Interactive Editor</span>}
            </button>

            <button
              onClick={() => setActiveView("universal")}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                activeView === "universal"
                  ? "bg-[#183153] text-white shadow-inner font-bold border-l-4 border-emerald-400 pl-2"
                  : "text-slate-400 hover:text-white hover:bg-[#13243d]"
              }`}
              title="AI Workbook Studio"
            >
              <Sparkles size={18} className="text-amber-400" />
              {!sidebarCollapsed && <span>AI Workbook Creator</span>}
            </button>

            <button
              onClick={() => setActiveView("maths-ncert")}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                activeView === "maths-ncert"
                  ? "bg-[#183153] text-white shadow-inner font-bold border-l-4 border-emerald-400 pl-2"
                  : "text-slate-400 hover:text-white hover:bg-[#13243d]"
              }`}
              title="NCERT Split Exercises"
            >
              <BookOpen size={18} className="text-pink-400" />
              {!sidebarCollapsed && <span>NCERT Exercise Studio</span>}
            </button>

            <button
              onClick={() => setActiveView("attendance")}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                activeView === "attendance"
                  ? "bg-[#183153] text-white shadow-inner font-bold border-l-4 border-emerald-400 pl-2"
                  : "text-slate-400 hover:text-white hover:bg-[#13243d]"
              }`}
              title="Attendance Register"
            >
              <ClipboardList size={18} className="text-cyan-400" />
              {!sidebarCollapsed && <span>Attendance Register</span>}
            </button>

            <div className="pt-4 pb-2 px-3">
              <div className="h-[1px] bg-[#1a2d4b]" />
            </div>

            <button
              onClick={() => setActiveView("dashboard")}
              className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-slate-400 hover:text-white hover:bg-[#13243d] transition-colors cursor-pointer"
            >
              <Users size={18} />
              {!sidebarCollapsed && <span>Students</span>}
            </button>

            <button
              onClick={() => setActiveView("dashboard")}
              className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-slate-400 hover:text-white hover:bg-[#13243d] transition-colors cursor-pointer"
            >
              <GraduationCap size={18} />
              {!sidebarCollapsed && <span>Classes</span>}
            </button>

            <button
              onClick={() => setActiveView("dashboard")}
              className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-slate-400 hover:text-white hover:bg-[#13243d] transition-colors cursor-pointer"
            >
              <Library size={18} />
              {!sidebarCollapsed && <span>Worksheet Library</span>}
            </button>

            <button
              onClick={() => setActiveView("dashboard")}
              className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-slate-400 hover:text-white hover:bg-[#13243d] transition-colors cursor-pointer"
            >
              <Bell size={18} />
              {!sidebarCollapsed && <span>Notifications</span>}
            </button>
          </div>
        </div>

        {/* Bottom Help & Eco Quick Links */}
        <div className="p-3 border-t border-[#1a2d4b] space-y-2">
          {!sidebarCollapsed ? (
            <>
              <div className="bg-[#13243d] rounded-xl p-3 border border-[#1d3559]">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-200 mb-1">
                  <HelpCircle size={15} className="text-blue-400" />
                  <span>NextSem Ecosystem</span>
                </div>
                <p className="text-[11px] text-slate-400 leading-tight mb-2">
                  Integrated with PDF Editor & Study Guides.
                </p>
                <div className="flex gap-1.5 flex-wrap">
                  <a
                    href="https://pdf.nextsem.online"
                    target="_blank"
                    rel="noreferrer"
                    className="text-[10px] font-semibold px-2 py-0.5 rounded bg-blue-600/30 text-blue-300 hover:bg-blue-600 hover:text-white transition-colors flex items-center gap-1"
                  >
                    <span>PDF Suite</span>
                    <ExternalLink size={9} />
                  </a>
                  <a
                    href="https://nextsem.online"
                    target="_blank"
                    rel="noreferrer"
                    className="text-[10px] font-semibold px-2 py-0.5 rounded bg-emerald-600/30 text-emerald-300 hover:bg-emerald-600 hover:text-white transition-colors flex items-center gap-1"
                  >
                    <span>NextSem Academy</span>
                    <ExternalLink size={9} />
                  </a>
                </div>
              </div>
            </>
          ) : (
            <button
              onClick={() => setSidebarCollapsed(false)}
              className="w-full flex items-center justify-center p-2 rounded-lg text-slate-400 hover:text-white hover:bg-[#13243d]"
              title="Expand Sidebar"
            >
              <ChevronRight size={18} />
            </button>
          )}
        </div>
      </aside>

      {/* Main Content View Area */}
      <main className="flex-1 flex flex-col h-full overflow-hidden">
        {/* Top Classwork-style Header Bar with Action Buttons */}
        <header className="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between shrink-0 print:hidden z-40">
          <div className="flex items-center gap-3">
            <span className="text-base font-bold text-slate-800">
              {activeView === "dashboard" && "Dashboard / Activities"}
              {activeView === "universal" && "AI Universal Workbook Studio"}
              {activeView === "maths-ncert" && "NCERT Exercise Split Studio"}
              {activeView === "attendance" && "Class Attendance Ledger Studio"}
            </span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 font-semibold border border-slate-300">
              Print Ready A4 (Vector PDF)
            </span>
          </div>

          {/* Quick Action Button Group */}
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setActiveView("interactive-canvas")}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                activeView === "interactive-canvas"
                  ? "bg-[#183153] text-white shadow-inner font-bold border-l-4 border-emerald-400 pl-2"
                  : "text-slate-400 hover:text-white hover:bg-[#13243d]"
              }`}
              title="Interactive Worksheet Editor (Classwork Canvas)"
            >
              <Target size={18} className="text-emerald-400" />
              {!sidebarCollapsed && <span>Interactive Editor</span>}
            </button>

            <button
              onClick={() => setActiveView("universal")}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-all shadow-sm cursor-pointer"
            >
              <Plus size={15} />
              <span>New Worksheet</span>
            </button>

            <button
              onClick={() => setActiveView("attendance")}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-all border border-slate-300 cursor-pointer"
            >
              <FolderPlus size={15} className="text-slate-600" />
              <span>Attendance Ledger</span>
            </button>
          </div>
        </header>

        {/* View Switcher Container */}
        <div className="flex-1 overflow-y-auto">
          {activeView === "dashboard" ? (
            <div className="max-w-6xl mx-auto p-6 md:p-8 space-y-8">
              {/* Hero / Quick Creator Banner */}
              <div className="bg-gradient-to-r from-[#0c192c] to-[#183153] rounded-2xl p-6 md:p-8 text-white shadow-md relative overflow-hidden">
                <div className="relative z-10 max-w-2xl">
                  <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold uppercase tracking-wider font-mono">
                    Professional Teacher & School Workspace
                  </span>
                  <h1 className="text-2xl md:text-3xl font-black tracking-tight mt-3 mb-2">
                    Design & Print High-Precision Worksheets in Seconds
                  </h1>
                  <p className="text-slate-300 text-sm leading-relaxed mb-6">
                    Create vector-sharp worksheets for Mathematics, Science, English, and SST. Formatted cleanly with OneNote dot-grids, step-by-step answering spaces, and official school headers.
                  </p>
                  <div className="flex items-center gap-3 flex-wrap">
                    <button
                      onClick={() => setActiveView("universal")}
                      className="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-black text-xs transition-all shadow-lg shadow-emerald-500/30 cursor-pointer flex items-center gap-2"
                    >
                      <Sparkles size={16} />
                      <span>Create with AI Workbook Studio</span>
                    </button>
                    <button
                      onClick={() => setActiveView("maths-ncert")}
                      className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs backdrop-blur-sm transition-all border border-white/20 cursor-pointer flex items-center gap-2"
                    >
                      <BookOpen size={16} />
                      <span>Open NCERT Exercise Studio</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Ready-to-Use Activity Templates */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h2 className="text-lg font-black text-slate-900 tracking-tight">Active Worksheets & Activities</h2>
                    <p className="text-xs text-slate-500">Pick any template to preview, customize, and print to A4 PDF.</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {recentTemplates.map((item, idx) => (
                    <div
                      key={idx}
                      onClick={() => setActiveView(item.view)}
                      className="bg-white rounded-xl border border-slate-200 p-5 hover:shadow-lg hover:border-slate-300 transition-all cursor-pointer flex flex-col justify-between group"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <span className={`text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full text-white bg-gradient-to-r ${item.color}`}>
                            {item.subject}
                          </span>
                          <span className="text-[11px] font-medium text-slate-400">{item.badge}</span>
                        </div>
                        <h3 className="font-bold text-slate-800 text-sm group-hover:text-blue-600 transition-colors line-clamp-2 mb-1">
                          {item.title}
                        </h3>
                        <p className="text-xs text-slate-500">{item.type}</p>
                      </div>

                      <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
                        <span>{item.date}</span>
                        <span className="text-blue-600 font-bold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                          <span>Open</span>
                          <ArrowRight size={13} />
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Feature Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                  <div className="w-10 h-10 rounded-lg bg-pink-50 border border-pink-100 flex items-center justify-center text-pink-600 mb-3">
                    <BookOpen size={20} />
                  </div>
                  <h4 className="font-bold text-sm text-slate-800 mb-1">NCERT Textbook Splitter</h4>
                  <p className="text-xs text-slate-500 leading-relaxed mb-3">
                    Splits textbooks into single-page micro exercises with exact solutions and step-by-step boxes.
                  </p>
                  <button
                    onClick={() => setActiveView("maths-ncert")}
                    className="text-xs font-bold text-pink-600 hover:text-pink-700 flex items-center gap-1 cursor-pointer"
                  >
                    <span>Launch Splitter</span>
                    <ArrowRight size={12} />
                  </button>
                </div>

                <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                  <div className="w-10 h-10 rounded-lg bg-purple-50 border border-purple-100 flex items-center justify-center text-purple-600 mb-3">
                    <Sparkles size={20} />
                  </div>
                  <h4 className="font-bold text-sm text-slate-800 mb-1">AI Universal Workbooks</h4>
                  <p className="text-xs text-slate-500 leading-relaxed mb-3">
                    Upload any syllabus PDF or topic to automatically synthesize printable A4 practice sheets.
                  </p>
                  <button
                    onClick={() => setActiveView("universal")}
                    className="text-xs font-bold text-purple-600 hover:text-purple-700 flex items-center gap-1 cursor-pointer"
                  >
                    <span>Generate Workbook</span>
                    <ArrowRight size={12} />
                  </button>
                </div>

                <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                  <div className="w-10 h-10 rounded-lg bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 mb-3">
                    <ClipboardList size={20} />
                  </div>
                  <h4 className="font-bold text-sm text-slate-800 mb-1">Class Attendance Ledgers</h4>
                  <p className="text-xs text-slate-500 leading-relaxed mb-3">
                    30-day student roll grid with automatic Sunday markers, holiday counters, and principal signature lines.
                  </p>
                  <button
                    onClick={() => setActiveView("attendance")}
                    className="text-xs font-bold text-emerald-600 hover:text-emerald-700 flex items-center gap-1 cursor-pointer"
                  >
                    <span>Open Attendance Studio</span>
                    <ArrowRight size={12} />
                  </button>
                </div>
              </div>
            </div>
          ) : activeView === "interactive-canvas" ? (
            <InteractiveActivityStudio />
          ) : activeView === "universal" ? (
            <UniversalWorkbookStudio />
          ) : activeView === "maths-ncert" ? (
            <WorksheetStudio />
          ) : (
            <AttendanceRegisterStudio />
          )}
        </div>
      </main>
    </div>
  );
}
