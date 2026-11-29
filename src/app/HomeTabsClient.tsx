"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  BookOpen,
  Sparkles,
  ChevronLeft,
  LayoutGrid,
  FileCheck,
  SplitSquareVertical,
  BarChart3,
  Search,
  School,
  FileSpreadsheet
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
    <div className="flex h-screen w-screen overflow-hidden bg-[#0a0e17] text-slate-100 font-sans">
      {/* 1. Desktop & Tablet Sidebar (Hidden on mobile) */}
      <aside
        className={`${
          sidebarCollapsed ? "w-14" : "w-64"
        } hidden md:flex bg-[#0c1424] text-slate-300 flex-col justify-between shrink-0 transition-all duration-300 z-50 select-none border-r border-[#1a2942]`}
      >
        <div className="flex flex-col">
          {/* Logo & Toggle */}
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
            >
              <LayoutGrid size={18} className="text-emerald-400 shrink-0" />
              {!sidebarCollapsed && <span>Worksheets Hub</span>}
            </button>

            {/* 2. Split PDF Worksheet Studio */}
            <button
              onClick={() => setActiveView("ncert-split")}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                activeView === "ncert-split"
                  ? "bg-[#162744] text-white shadow-inner font-bold border-l-4 border-sky-400 pl-2"
                  : "text-slate-400 hover:text-white hover:bg-[#132038]"
              }`}
            >
              <SplitSquareVertical size={18} className="text-sky-400 shrink-0" />
              {!sidebarCollapsed && <span>Split Editor Studio</span>}
            </button>

            {/* 3. Universal Studio */}
            <button
              onClick={() => setActiveView("universal")}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                activeView === "universal"
                  ? "bg-[#162744] text-white shadow-inner font-bold border-l-4 border-purple-400 pl-2"
                  : "text-slate-400 hover:text-white hover:bg-[#132038]"
              }`}
            >
              <FileCheck size={18} className="text-purple-400 shrink-0" />
              {!sidebarCollapsed && <span>Universal Studio</span>}
            </button>

            {/* 4. Attendance Register */}
            <button
              onClick={() => setActiveView("attendance")}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                activeView === "attendance"
                  ? "bg-[#162744] text-white shadow-inner font-bold border-l-4 border-amber-400 pl-2"
                  : "text-slate-400 hover:text-white hover:bg-[#132038]"
              }`}
            >
              <FileSpreadsheet size={18} className="text-amber-400 shrink-0" />
              {!sidebarCollapsed && <span>Teacher Register</span>}
            </button>
          </div>
        </div>

        {/* Bottom Profile / Status */}
        <div className="p-2 border-t border-[#16233b] flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-xs font-bold shrink-0">
            NS
          </div>
          {!sidebarCollapsed && (
            <div className="flex flex-col text-[11px] leading-tight overflow-hidden">
              <span className="font-bold text-white truncate">NextSem Triad</span>
              <span className="text-emerald-400">Online Synced</span>
            </div>
          )}
        </div>
      </aside>

      {/* 2. Main Content Viewport */}
      <div className="flex-1 flex flex-col h-full overflow-hidden relative pb-16 md:pb-0">
        {activeView === "hub" && (
          <WorksheetsHubView onOpenStudio={() => setActiveView("ncert-split")} />
        )}
        {activeView === "ncert-split" && <NcertDirectPdfWorksheetEditor />}
        {activeView === "universal" && <UniversalWorkbookStudio />}
        {activeView === "attendance" && <AttendanceRegisterStudio />}

        {/* 3. Mobile Bottom Navigation Dock (Stitch Pattern - Thumb Friendly) */}
        <nav className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-[#0c1424]/95 backdrop-blur-xl border-t border-[#1a2942] z-50 flex items-center justify-around px-2 shadow-[0_-4px_20px_rgba(0,0,0,0.5)]">
          <button
            onClick={() => setActiveView("hub")}
            className={`flex flex-col items-center justify-center flex-1 h-full py-1 transition-all ${
              activeView === "hub"
                ? "text-emerald-400 font-bold scale-105"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <LayoutGrid size={20} />
            <span className="text-[10px] mt-1 font-medium tracking-wide">Home</span>
          </button>

          <button
            onClick={() => setActiveView("ncert-split")}
            className={`flex flex-col items-center justify-center flex-1 h-full py-1 transition-all ${
              activeView === "ncert-split"
                ? "text-sky-400 font-bold scale-105"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <SplitSquareVertical size={20} />
            <span className="text-[10px] mt-1 font-medium tracking-wide">Split Editor</span>
          </button>

          <button
            onClick={() => setActiveView("universal")}
            className={`flex flex-col items-center justify-center flex-1 h-full py-1 transition-all ${
              activeView === "universal"
                ? "text-purple-400 font-bold scale-105"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <FileCheck size={20} />
            <span className="text-[10px] mt-1 font-medium tracking-wide">Worksheets</span>
          </button>

          <button
            onClick={() => setActiveView("attendance")}
            className={`flex flex-col items-center justify-center flex-1 h-full py-1 transition-all ${
              activeView === "attendance"
                ? "text-amber-400 font-bold scale-105"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <FileSpreadsheet size={20} />
            <span className="text-[10px] mt-1 font-medium tracking-wide">Register</span>
          </button>
        </nav>
      </div>
    </div>
  );
}
