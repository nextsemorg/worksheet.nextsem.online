"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  BookOpen,
  Sparkles,
  ClipboardList,
  ChevronRight,
  ChevronLeft,
  Menu,
  ExternalLink,
  Target,
  LayoutGrid,
  FileCheck
} from "lucide-react";
import NcertDirectPdfWorksheetEditor from "@/components/NcertDirectPdfWorksheetEditor";
import UniversalWorkbookStudio from "@/components/UniversalWorkbookStudio";
import AttendanceRegisterStudio from "@/components/AttendanceRegisterStudio";
import WorksheetsHubView from "@/components/WorksheetsHubView";

type ViewMode = "hub" | "ncert-split" | "universal" | "attendance";

export default function HomeTabsClient() {
  const [activeView, setActiveView] = useState<ViewMode>("hub");
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(true);

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[#090d16] text-slate-100 font-sans">
      {/* Sidebar with Navigation */}
      <aside
        className={`${
          sidebarCollapsed ? "w-14" : "w-64"
        } bg-[#0c1424] text-slate-300 flex flex-col justify-between shrink-0 transition-all duration-300 z-50 print:hidden select-none border-r border-[#1a2942]`}
      >
        <div className="flex flex-col">
          {/* Logo & Collapse Toggle */}
          <div className="h-14 flex items-center justify-between px-2.5 border-b border-[#16233b]">
            {sidebarCollapsed ? (
              <button
                onClick={() => setSidebarCollapsed(false)}
                className="w-full flex items-center justify-center p-1 rounded-lg hover:bg-[#132038] transition-colors cursor-pointer"
                title="Click to expand sidebar"
              >
                <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center shrink-0">
                  <Image
                    src="/logo-transparent.png"
                    alt="NextSem Logo"
                    width={22}
                    height={22}
                    className="object-contain"
                  />
                </div>
              </button>
            ) : (
              <>
                <button
                  onClick={() => setActiveView("hub")}
                  className="flex items-center gap-2.5 text-left focus:outline-none cursor-pointer overflow-hidden"
                >
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center shrink-0">
                    <Image
                      src="/logo-transparent.png"
                      alt="NextSem Logo"
                      width={22}
                      height={22}
                      className="object-contain"
                    />
                  </div>
                  <div className="flex flex-col leading-none">
                    <span className="font-extrabold text-base tracking-tight text-white flex items-center gap-1">
                      NextSem<span className="text-emerald-400 font-black">.worksheet</span>
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono tracking-wider">
                      STUDIO & HUB
                    </span>
                  </div>
                </button>

                <button
                  onClick={() => setSidebarCollapsed(true)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-[#132038] transition-colors cursor-pointer shrink-0"
                  title="Hide Sidebar"
                >
                  <ChevronLeft size={17} />
                </button>
              </>
            )}
          </div>

          {/* Navigation Items */}
          <div className="py-4 px-2 space-y-1.5">
            {/* 1. Hub Portal */}
            <button
              onClick={() => setActiveView("hub")}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                activeView === "hub"
                  ? "bg-[#162744] text-white shadow-inner font-bold border-l-4 border-emerald-400 pl-2"
                  : "text-slate-400 hover:text-white hover:bg-[#132038]"
              }`}
              title="Worksheet Hub & Showcase"
            >
              <LayoutGrid size={18} className="text-emerald-400" />
              {!sidebarCollapsed && <span>Worksheets Hub</span>}
            </button>

            {/* 2. NCERT Split Studio */}
            <button
              onClick={() => setActiveView("ncert-split")}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                activeView === "ncert-split"
                  ? "bg-[#162744] text-white shadow-inner font-bold border-l-4 border-pink-400 pl-2"
                  : "text-slate-400 hover:text-white hover:bg-[#132038]"
              }`}
              title="NCERT Split Worksheet Studio"
            >
              <BookOpen size={18} className="text-pink-400" />
              {!sidebarCollapsed && <span>NCERT Split Studio</span>}
            </button>

            {/* 3. AI Universal Workbook */}
            <button
              onClick={() => setActiveView("universal")}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                activeView === "universal"
                  ? "bg-[#162744] text-white shadow-inner font-bold border-l-4 border-amber-400 pl-2"
                  : "text-slate-400 hover:text-white hover:bg-[#132038]"
              }`}
              title="AI Universal Workbook"
            >
              <Sparkles size={18} className="text-amber-400" />
              {!sidebarCollapsed && <span>AI Workbook Creator</span>}
            </button>

            {/* 4. Attendance Register */}
            <button
              onClick={() => setActiveView("attendance")}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                activeView === "attendance"
                  ? "bg-[#162744] text-white shadow-inner font-bold border-l-4 border-cyan-400 pl-2"
                  : "text-slate-400 hover:text-white hover:bg-[#132038]"
              }`}
              title="Attendance Register"
            >
              <ClipboardList size={18} className="text-cyan-400" />
              {!sidebarCollapsed && <span>Attendance Register</span>}
            </button>
          </div>
        </div>

        {/* Footer Ecosystem Links */}
        <div className="p-3 border-t border-[#1a2942]">
          {!sidebarCollapsed ? (
            <div className="bg-[#101b30] rounded-xl p-3 border border-[#1a2d4b]">
              <span className="text-[11px] font-bold text-slate-200 block mb-1.5">
                Connected Portals
              </span>
              <div className="flex gap-1.5 flex-wrap">
                <a
                  href="https://ncert.nextsem.online"
                  target="_blank"
                  rel="noreferrer"
                  className="text-[10px] font-semibold px-2 py-0.5 rounded bg-pink-600/30 text-pink-300 hover:bg-pink-600 hover:text-white transition-colors flex items-center gap-1"
                >
                  <span>NCERT StudyGuide</span>
                  <ExternalLink size={9} />
                </a>
                <a
                  href="https://pdf.nextsem.online"
                  target="_blank"
                  rel="noreferrer"
                  className="text-[10px] font-semibold px-2 py-0.5 rounded bg-blue-600/30 text-blue-300 hover:bg-blue-600 hover:text-white transition-colors flex items-center gap-1"
                >
                  <span>PDF Suite</span>
                  <ExternalLink size={9} />
                </a>
              </div>
            </div>
          ) : (
            <button
              onClick={() => setSidebarCollapsed(false)}
              className="w-full flex items-center justify-center p-2 rounded-lg text-slate-400 hover:text-white hover:bg-[#132038]"
              title="Expand sidebar"
            >
              <ChevronRight size={18} />
            </button>
          )}
        </div>
      </aside>

      {/* Main Viewport */}
      <main className="flex-1 flex flex-col h-full overflow-hidden">
        {activeView === "hub" ? (
          <WorksheetsHubView onOpenStudio={() => setActiveView("ncert-split")} />
        ) : activeView === "ncert-split" ? (
          <NcertDirectPdfWorksheetEditor />
        ) : activeView === "universal" ? (
          <UniversalWorkbookStudio />
        ) : (
          <AttendanceRegisterStudio />
        )}
      </main>
    </div>
  );
}
