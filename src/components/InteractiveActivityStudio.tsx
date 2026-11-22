"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import {
  FileText,
  Sparkles,
  Plus,
  Trash2,
  ZoomIn,
  ZoomOut,
  RotateCw,
  Printer,
  Save,
  Undo2,
  Redo2,
  Move,
  MousePointer2,
  Type,
  Square,
  Highlighter,
  Pencil,
  Eraser,
  CheckSquare,
  HelpCircle,
  Split,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Settings,
  Share2,
  Copy,
  Layers,
  ListOrdered,
  Eye,
  Sliders,
  X,
  CheckCircle2,
  PlaySquare,
  AlignLeft,
  ArrowRightLeft,
  Target
} from "lucide-react";

export interface CanvasOverlay {
  id: string;
  type: "short_answer" | "mcq" | "checkbox" | "true_false" | "dropdown" | "teacher_note" | "math_formula";
  x: number; // percentage
  y: number; // percentage
  width: number; // percentage
  height: number; // percentage
  label: string;
  value?: string;
  points: number;
  options?: string[];
  correctAnswer?: string;
}

export interface ActivityPage {
  id: string;
  pageNumber: number;
  title: string;
  bgImage?: string;
  overlays: CanvasOverlay[];
}

export default function InteractiveActivityStudio() {
  const [pages, setPages] = useState<ActivityPage[]>([
    {
      id: "p1",
      pageNumber: 1,
      title: "पाठ 11: कितनी बार? - मनोरंजन पार्क की सैर",
      bgImage: "/class7_page_preview.png",
      overlays: [
        {
          id: "ov1",
          type: "short_answer",
          x: 32,
          y: 43.5,
          width: 14,
          height: 5.5,
          label: "घोड़े वाले झूले पर कुल बच्चे",
          points: 2,
          correctAnswer: "8"
        },
        {
          id: "ov2",
          type: "short_answer",
          x: 58,
          y: 75.8,
          width: 12,
          height: 5,
          label: "2 + 2 + 2 + 2 =",
          points: 1,
          correctAnswer: "8"
        },
        {
          id: "ov3",
          type: "mcq",
          x: 34,
          y: 78.5,
          width: 20,
          height: 6,
          label: "झूले के प्रकार",
          points: 1,
          options: ["घोड़े वाला", "डिब्बे वाला"],
          correctAnswer: "घोड़े वाला"
        }
      ]
    },
    {
      id: "p2",
      pageNumber: 2,
      title: "अभ्यास प्रश्न: गुणा एवं जोड़ का संबंध",
      overlays: [
        {
          id: "ov4",
          type: "short_answer",
          x: 25,
          y: 30,
          width: 18,
          height: 6,
          label: "3 × 4 =",
          points: 2,
          correctAnswer: "12"
        }
      ]
    },
    {
      id: "p3",
      pageNumber: 3,
      title: "चित्र देखकर खाली स्थान भरो",
      overlays: []
    },
    {
      id: "p4",
      pageNumber: 4,
      title: "स्वयं करके देखिए (Worksheet Practice)",
      overlays: []
    }
  ]);

  const [activePageIndex, setActivePageIndex] = useState<number>(0);
  const [selectedOverlayId, setSelectedOverlayId] = useState<string | null>("ov1");
  const [activeTab, setActiveTab] = useState<"overlays" | "math" | "authoring">("overlays");
  const [zoomLevel, setZoomLevel] = useState<number>(100);
  const [activeTool, setActiveTool] = useState<"select" | "draw" | "highlight" | "text" | "eraser">("select");
  const [isAiModalOpen, setIsAiModalOpen] = useState<boolean>(false);
  const [aiPrompt, setAiPrompt] = useState<string>("Class 7 NCERT Maths Lines and Angles practice questions with diagram blanks");
  const [activityTitle, setActivityTitle] = useState<string>("पाठ 11: कितनी बार? - NCERT Interactive Worksheet");
  const [isSaving, setIsSaving] = useState<boolean>(false);

  const activePage = pages[activePageIndex] || pages[0];
  const selectedOverlay = activePage.overlays.find((o) => o.id === selectedOverlayId);

  // Compute total points
  const totalPoints = pages.reduce((sum, page) => {
    return sum + page.overlays.reduce((pSum, o) => pSum + (o.points || 0), 0);
  }, 0);

  // Add overlay tool
  const handleAddOverlay = (type: CanvasOverlay["type"], label: string) => {
    const newOverlay: CanvasOverlay = {
      id: `ov_${Date.now()}`,
      type,
      x: 35,
      y: 40 + (activePage.overlays.length * 8) % 40,
      width: type === "mcq" ? 22 : 15,
      height: type === "mcq" ? 8 : 5.5,
      label,
      points: 2,
      options: type === "mcq" ? ["विकल्प A", "विकल्प B", "विकल्प C"] : undefined,
      correctAnswer: ""
    };

    setPages((prev) =>
      prev.map((p, idx) =>
        idx === activePageIndex ? { ...p, overlays: [...p.overlays, newOverlay] } : p
      )
    );
    setSelectedOverlayId(newOverlay.id);
  };

  const handleDeleteOverlay = (id: string) => {
    setPages((prev) =>
      prev.map((p, idx) =>
        idx === activePageIndex ? { ...p, overlays: p.overlays.filter((o) => o.id !== id) } : p
      )
    );
    if (selectedOverlayId === id) setSelectedOverlayId(null);
  };

  const handleUpdateOverlay = (id: string, updates: Partial<CanvasOverlay>) => {
    setPages((prev) =>
      prev.map((p, idx) =>
        idx === activePageIndex
          ? {
              ...p,
              overlays: p.overlays.map((o) => (o.id === id ? { ...o, ...updates } : o))
            }
          : p
      )
    );
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="flex flex-col h-full w-full bg-[#eef1f6] text-slate-800 font-sans select-none overflow-hidden">
      {/* Top Application Bar (Classwork-inspired + NextSem Polish) */}
      <div className="h-14 bg-white border-b border-slate-200 px-4 flex items-center justify-between shrink-0 z-30 shadow-xs print:hidden">
        {/* Title & Status */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-400">Edit Activity:</span>
            <input
              type="text"
              value={activityTitle}
              onChange={(e) => setActivityTitle(e.target.value)}
              className="font-bold text-sm text-slate-800 bg-transparent hover:bg-slate-100 focus:bg-white px-2 py-1 rounded border border-transparent focus:border-blue-500 outline-none w-72 transition-all"
            />
          </div>
          <span className="text-[11px] text-emerald-600 font-semibold bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full flex items-center gap-1">
            <CheckCircle2 size={12} />
            <span>Autosaved</span>
          </span>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsAiModalOpen(true)}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs shadow-md shadow-emerald-600/20 transition-all cursor-pointer active:scale-95"
          >
            <Sparkles size={14} className="text-yellow-300" />
            <span>+ AI Create</span>
          </button>

          <div className="h-6 w-[1px] bg-slate-200" />

          <button
            onClick={handlePrint}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-all cursor-pointer border border-slate-300"
            title="Print A4 Worksheet (PDF)"
          >
            <Printer size={14} />
            <span>Print PDF</span>
          </button>

          <button
            onClick={() => {
              setIsSaving(true);
              setTimeout(() => setIsSaving(false), 800);
            }}
            className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition-all shadow-sm cursor-pointer"
          >
            <Save size={14} />
            <span>{isSaving ? "Saving..." : "Save Activity"}</span>
          </button>

          <div className="px-3 py-1 bg-amber-50 border border-amber-200 rounded-lg text-xs font-bold text-amber-800 flex items-center gap-1">
            <span>Total Points:</span>
            <span className="text-blue-700 font-black text-sm">{totalPoints}</span>
          </div>
        </div>
      </div>

      {/* Ribbon Bar (Interactive Editing Tools, Page Navigation, Zoom) */}
      <div className="h-11 bg-[#fcfdfe] border-b border-slate-200 px-4 flex items-center justify-between shrink-0 print:hidden text-xs text-slate-600">
        {/* Page Switcher & Undo/Redo */}
        <div className="flex items-center gap-2">
          <div className="flex items-center bg-slate-100 rounded-lg border border-slate-300 p-0.5">
            <button
              onClick={() => setActivePageIndex((prev) => Math.max(0, prev - 1))}
              disabled={activePageIndex === 0}
              className="p-1 hover:bg-white rounded disabled:opacity-30 cursor-pointer"
            >
              <ChevronLeft size={16} />
            </button>
            <span className="px-2 font-bold text-slate-700 text-xs font-mono">
              {activePageIndex + 1} / {pages.length}
            </span>
            <button
              onClick={() => setActivePageIndex((prev) => Math.min(pages.length - 1, prev + 1))}
              disabled={activePageIndex === pages.length - 1}
              className="p-1 hover:bg-white rounded disabled:opacity-30 cursor-pointer"
            >
              <ChevronRight size={16} />
            </button>
          </div>

          <div className="h-4 w-[1px] bg-slate-300 mx-1" />

          {/* Zoom */}
          <div className="flex items-center gap-1 bg-slate-100 rounded-lg border border-slate-300 px-2 py-0.5">
            <button
              onClick={() => setZoomLevel((z) => Math.max(60, z - 10))}
              className="hover:text-slate-900 cursor-pointer p-0.5"
            >
              <ZoomOut size={14} />
            </button>
            <span className="font-mono text-[11px] font-bold w-10 text-center">{zoomLevel}%</span>
            <button
              onClick={() => setZoomLevel((z) => Math.min(150, z + 10))}
              className="hover:text-slate-900 cursor-pointer p-0.5"
            >
              <ZoomIn size={14} />
            </button>
          </div>

          <div className="h-4 w-[1px] bg-slate-300 mx-1" />

          {/* Interactive Tools Selector */}
          <div className="flex items-center gap-1 bg-slate-100 rounded-lg border border-slate-300 p-0.5">
            <button
              onClick={() => setActiveTool("select")}
              className={`p-1.5 rounded cursor-pointer ${
                activeTool === "select" ? "bg-white text-blue-600 shadow-xs font-bold" : "hover:bg-white"
              }`}
              title="Pointer / Move Elements"
            >
              <MousePointer2 size={15} />
            </button>
            <button
              onClick={() => setActiveTool("text")}
              className={`p-1.5 rounded cursor-pointer ${
                activeTool === "text" ? "bg-white text-blue-600 shadow-xs font-bold" : "hover:bg-white"
              }`}
              title="Add Teacher Text Box"
            >
              <Type size={15} />
            </button>
            <button
              onClick={() => setActiveTool("highlight")}
              className={`p-1.5 rounded cursor-pointer ${
                activeTool === "highlight" ? "bg-white text-yellow-600 shadow-xs font-bold" : "hover:bg-white"
              }`}
              title="Highlighter"
            >
              <Highlighter size={15} />
            </button>
            <button
              onClick={() => setActiveTool("draw")}
              className={`p-1.5 rounded cursor-pointer ${
                activeTool === "draw" ? "bg-white text-blue-600 shadow-xs font-bold" : "hover:bg-white"
              }`}
              title="Pencil / Draw"
            >
              <Pencil size={15} />
            </button>
            <button
              onClick={() => setActiveTool("eraser")}
              className={`p-1.5 rounded cursor-pointer ${
                activeTool === "eraser" ? "bg-white text-rose-600 shadow-xs font-bold" : "hover:bg-white"
              }`}
              title="Eraser"
            >
              <Eraser size={15} />
            </button>
          </div>
        </div>

        {/* Right Info Tags */}
        <div className="flex items-center gap-3">
          <span className="text-slate-500 font-medium text-[11px]">
            Mode: <strong className="text-slate-800">Drag to Place / Click to Edit</strong>
          </span>
          <span className="text-[11px] bg-blue-50 text-blue-700 px-2 py-0.5 rounded font-bold border border-blue-200">
            A4 Aspect Ratio (1:1.414)
          </span>
        </div>
      </div>

      {/* Main Studio Body (3-Column Layout: Thumbnails | Canvas | Toolbox) */}
      <div className="flex-1 flex overflow-hidden">
        {/* 1. Left Thumbnail Strip (Classwork-inspired) */}
        <div className="w-48 bg-[#f8fafc] border-r border-slate-200 p-3 flex flex-col justify-between shrink-0 overflow-y-auto print:hidden">
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs font-bold text-slate-500 px-1">
              <span>PAGES ({pages.length})</span>
              <button
                onClick={() => {
                  const newPage: ActivityPage = {
                    id: `p_${Date.now()}`,
                    pageNumber: pages.length + 1,
                    title: `Activity Page ${pages.length + 1}`,
                    overlays: []
                  };
                  setPages([...pages, newPage]);
                  setActivePageIndex(pages.length);
                }}
                className="hover:text-blue-600 p-1 rounded hover:bg-slate-200 cursor-pointer"
                title="Add Page"
              >
                <Plus size={15} />
              </button>
            </div>

            {pages.map((p, idx) => (
              <div
                key={p.id}
                onClick={() => setActivePageIndex(idx)}
                className={`group relative rounded-xl border-2 transition-all cursor-pointer p-1.5 bg-white ${
                  activePageIndex === idx
                    ? "border-blue-600 shadow-md ring-2 ring-blue-100"
                    : "border-slate-200 hover:border-slate-300"
                }`}
              >
                <div className="aspect-[1/1.414] bg-slate-50 rounded-lg border border-slate-100 flex flex-col items-center justify-center relative overflow-hidden text-center p-2">
                  <div className="w-full h-2 bg-slate-200 rounded mb-1.5" />
                  <div className="w-3/4 h-1.5 bg-slate-200 rounded mb-2" />
                  <div className="text-[10px] font-bold text-slate-400">Page {idx + 1}</div>
                  <span className="text-[9px] text-slate-400 font-mono mt-1">
                    {p.overlays.length} Interactivities
                  </span>

                  {p.overlays.length > 0 && (
                    <div className="absolute bottom-1 right-1 w-2.5 h-2.5 rounded-full bg-emerald-500" />
                  )}
                </div>

                <div className="mt-1 flex items-center justify-between px-1">
                  <span className="text-[10px] font-bold text-slate-600 truncate max-w-[110px]">
                    {p.title}
                  </span>
                  <span className="text-[10px] font-mono text-slate-400">{idx + 1}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-3 border-t border-slate-200">
            <button
              onClick={() => {
                const newPage: ActivityPage = {
                  id: `p_${Date.now()}`,
                  pageNumber: pages.length + 1,
                  title: `Exercise Sheet ${pages.length + 1}`,
                  overlays: []
                };
                setPages([...pages, newPage]);
                setActivePageIndex(pages.length);
              }}
              className="w-full py-2 rounded-lg bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 font-bold text-xs flex items-center justify-center gap-1.5 shadow-2xs cursor-pointer"
            >
              <Plus size={14} />
              <span>Add Blank Page</span>
            </button>
          </div>
        </div>

        {/* 2. Center Interactive Canvas Stage (A4 Sheet with Live Overlays) */}
        <div className="flex-1 bg-[#dbe2ed] overflow-auto flex items-center justify-center p-6 relative">
          <div
            style={{
              transform: `scale(${zoomLevel / 100})`,
              transformOrigin: "center center",
              transition: "transform 0.15s ease-out"
            }}
            className="w-[794px] min-h-[1123px] bg-white rounded-xl shadow-2xl border border-slate-300 relative flex flex-col justify-between overflow-hidden print:w-full print:shadow-none print:border-none print:m-0"
          >
            {/* Header of the Sheet (Official NextSem Branding) */}
            <div className="h-20 bg-gradient-to-r from-[#0c192c] to-[#183153] text-white px-8 flex items-center justify-between shrink-0 border-b-2 border-emerald-500">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white p-1 flex items-center justify-center shadow-md">
                  <Image
                    src="/logo.png"
                    alt="NextSem Logo"
                    width={32}
                    height={32}
                    className="object-contain"
                    onError={(e) => {
                      (e.target as HTMLElement).style.display = "none";
                    }}
                  />
                </div>
                <div>
                  <h2 className="text-base font-black tracking-tight flex items-center gap-1.5">
                    <span>NextSem Academy</span>
                    <span className="text-xs px-2 py-0.5 rounded bg-emerald-500 text-slate-950 font-extrabold uppercase">
                      Worksheet
                    </span>
                  </h2>
                  <p className="text-[11px] text-slate-300 font-medium">
                    National Curriculum Exercise & Comprehensive Assessment Sheet
                  </p>
                </div>
              </div>

              {/* Student Metadata Fields */}
              <div className="flex items-center gap-4 text-xs font-mono">
                <div className="flex flex-col text-right">
                  <span className="text-[10px] text-slate-400">STUDENT NAME:</span>
                  <span className="font-bold border-b border-slate-400 w-32 pb-0.5 text-left"></span>
                </div>
                <div className="flex flex-col text-right">
                  <span className="text-[10px] text-slate-400">ROLL NO:</span>
                  <span className="font-bold border-b border-slate-400 w-16 pb-0.5 text-left"></span>
                </div>
              </div>
            </div>

            {/* Canvas Interactive Content Body */}
            <div className="flex-1 p-8 relative flex flex-col justify-between">
              {/* Background Lesson Template Simulation (Matching Classwork NCERT sample) */}
              <div className="space-y-6">
                <div className="text-center space-y-1">
                  <span className="inline-block px-3 py-1 rounded-full bg-red-100 text-red-700 font-extrabold text-sm font-mono border border-red-200">
                    अध्याय 11
                  </span>
                  <h1 className="text-2xl font-black text-slate-900 tracking-tight">
                    {activePage.title}
                  </h1>
                </div>

                {/* Illustrated Problem Area */}
                <div className="border border-slate-200 rounded-2xl p-6 bg-gradient-to-b from-amber-50/40 to-white relative">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-200 text-xs font-bold text-slate-600">
                    <span className="flex items-center gap-2">
                      <Target size={15} className="text-emerald-600" />
                      <span>प्रश्नोत्तरी एवं अभ्यास (Interactive Exercise)</span>
                    </span>
                    <span className="text-slate-400">Class 7 Elementary Mathematics</span>
                  </div>

                  <div className="mt-4 space-y-4 text-sm text-slate-700 leading-relaxed">
                    <p className="font-medium">
                      मनोरंजन पार्क में एक बड़े झूले पर बच्चे झूल रहे हैं। हर एक घोड़े पर 2 बच्चे बैठ सकते हैं।
                    </p>

                    {/* Simulation illustration box */}
                    <div className="h-44 rounded-xl border border-dashed border-slate-300 bg-slate-50 flex flex-col items-center justify-center p-4 text-slate-400 text-center relative overflow-hidden">
                      <div className="w-16 h-16 rounded-full bg-red-100 text-red-600 font-black text-xl flex items-center justify-center mb-2 shadow-inner">
                        🎡
                      </div>
                      <span className="text-xs font-bold text-slate-600">
                        घोड़े वाला गोल झूला (Carousel Simulation)
                      </span>
                      <span className="text-[11px] text-slate-400">
                        (4 घोड़े × 2 बच्चे प्रति घोड़ा)
                      </span>
                    </div>

                    <div className="pt-2 text-sm font-semibold text-slate-800 space-y-3">
                      <p>1. कुल मिलाकर कितने बच्चे झूले पर बैठे हैं?</p>
                      <p className="text-slate-600">
                        संकेत: बार-बार जोड़कर या गुणा करके ज्ञात कीजिए: 2 + 2 + 2 + 2 = ?
                      </p>
                    </div>
                  </div>
                </div>

                {/* Additional Practice Lines */}
                <div className="border border-slate-200 rounded-xl p-5 bg-white space-y-3">
                  <h3 className="font-bold text-xs uppercase tracking-wider text-slate-500">
                    2. बहुविकल्पीय चयन (Choose the correct operation)
                  </h3>
                  <p className="text-xs text-slate-600">
                    चार बार 2 को जोड़ने के लिए सही गणितीय समीकरण कौन सा है?
                  </p>
                </div>
              </div>

              {/* Render Draggable/Clickable Overlays */}
              {activePage.overlays.map((ov) => {
                const isSelected = ov.id === selectedOverlayId;
                return (
                  <div
                    key={ov.id}
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedOverlayId(ov.id);
                    }}
                    style={{
                      left: `${ov.x}%`,
                      top: `${ov.y}%`,
                      width: `${ov.width}%`,
                      minHeight: `${ov.height}%`
                    }}
                    className={`absolute rounded-lg p-1.5 transition-all cursor-move select-none z-20 ${
                      isSelected
                        ? "border-2 border-blue-600 bg-blue-50/90 shadow-xl ring-4 ring-blue-500/20"
                        : "border border-blue-400 bg-blue-50/60 hover:bg-blue-100/70 shadow-xs"
                    }`}
                  >
                    <div className="flex items-center justify-between text-[10px] font-bold text-blue-900 border-b border-blue-200 pb-0.5 mb-1">
                      <span className="truncate">{ov.label}</span>
                      <span className="bg-blue-600 text-white px-1 rounded text-[9px]">
                        {ov.points} pt
                      </span>
                    </div>

                    {/* Component Type Visualization */}
                    {ov.type === "short_answer" && (
                      <div className="bg-white rounded border border-slate-300 px-2 py-1 text-xs font-mono text-slate-600 flex items-center justify-between">
                        <span>उत्तर दर्ज करें...</span>
                        {ov.correctAnswer && (
                          <span className="text-[10px] text-emerald-600 font-bold bg-emerald-50 px-1 rounded">
                            Ans: {ov.correctAnswer}
                          </span>
                        )}
                      </div>
                    )}

                    {ov.type === "mcq" && (
                      <div className="space-y-1">
                        {ov.options?.map((opt, i) => (
                          <div
                            key={i}
                            className="bg-white rounded px-2 py-0.5 text-[11px] border border-slate-200 flex items-center gap-1.5"
                          >
                            <div className="w-2.5 h-2.5 rounded-full border border-slate-400" />
                            <span className="truncate">{opt}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Resize handles when selected */}
                    {isSelected && (
                      <>
                        <div className="absolute -top-1.5 -left-1.5 w-3 h-3 bg-blue-600 rounded-full border border-white" />
                        <div className="absolute -top-1.5 -right-1.5 w-3 h-3 bg-blue-600 rounded-full border border-white" />
                        <div className="absolute -bottom-1.5 -left-1.5 w-3 h-3 bg-blue-600 rounded-full border border-white" />
                        <div className="absolute -bottom-1.5 -right-1.5 w-3 h-3 bg-blue-600 rounded-full border border-white" />
                      </>
                    )}
                  </div>
                );
              })}

              {/* Sheet Bottom Footer */}
              <div className="pt-6 border-t border-slate-200 flex items-center justify-between text-xs text-slate-400 font-mono">
                <span>NextSem Interactive Worksheet • Page {activePage.pageNumber}</span>
                <span>https://worksheet.nextsem.online</span>
              </div>
            </div>
          </div>
        </div>

        {/* 3. Right Floating "Toolbox" Panel (Exact Classwork-inspired) */}
        <div className="w-80 bg-white border-l border-slate-200 flex flex-col justify-between shrink-0 overflow-y-auto print:hidden shadow-lg z-30">
          <div>
            {/* Panel Header & Tabs */}
            <div className="p-4 border-b border-slate-200">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-blue-50 border border-blue-200 text-blue-600 flex items-center justify-center font-black text-xs">
                    🛠️
                  </div>
                  <div>
                    <h3 className="font-extrabold text-sm text-slate-900 leading-none">Toolbox</h3>
                    <span className="text-[10px] text-slate-400">Click to add interactive items</span>
                  </div>
                </div>
              </div>

              {/* Category Tabs: Overlays | Math | Authoring */}
              <div className="grid grid-cols-3 gap-1 bg-slate-100 p-1 rounded-xl">
                <button
                  onClick={() => setActiveTab("overlays")}
                  className={`py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    activeTab === "overlays"
                      ? "bg-white text-blue-600 shadow-sm"
                      : "text-slate-500 hover:text-slate-800"
                  }`}
                >
                  Overlays
                </button>
                <button
                  onClick={() => setActiveTab("math")}
                  className={`py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    activeTab === "math"
                      ? "bg-white text-blue-600 shadow-sm"
                      : "text-slate-500 hover:text-slate-800"
                  }`}
                >
                  Math
                </button>
                <button
                  onClick={() => setActiveTab("authoring")}
                  className={`py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    activeTab === "authoring"
                      ? "bg-white text-blue-600 shadow-sm"
                      : "text-slate-500 hover:text-slate-800"
                  }`}
                >
                  Authoring
                </button>
              </div>
            </div>

            {/* Toolbox Items List */}
            <div className="p-4 space-y-4">
              {activeTab === "overlays" && (
                <>
                  <div className="space-y-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      Response Overlays
                    </span>

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => handleAddOverlay("mcq", "Multiple Choice")}
                        className="p-2.5 rounded-xl border border-slate-200 hover:border-blue-500 hover:bg-blue-50/50 transition-all text-left flex items-start gap-2 group cursor-pointer"
                      >
                        <div className="w-6 h-6 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
                          <CheckCircle2 size={14} />
                        </div>
                        <div>
                          <div className="font-bold text-xs text-slate-800 group-hover:text-blue-600">
                            Multiple Choice
                          </div>
                          <div className="text-[10px] text-slate-400">A / B / C / D</div>
                        </div>
                      </button>

                      <button
                        onClick={() => handleAddOverlay("short_answer", "Fill Blank")}
                        className="p-2.5 rounded-xl border border-slate-200 hover:border-blue-500 hover:bg-blue-50/50 transition-all text-left flex items-start gap-2 group cursor-pointer"
                      >
                        <div className="w-6 h-6 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
                          <Type size={14} />
                        </div>
                        <div>
                          <div className="font-bold text-xs text-slate-800 group-hover:text-blue-600">
                            Short Answer
                          </div>
                          <div className="text-[10px] text-slate-400">Fill in blank</div>
                        </div>
                      </button>

                      <button
                        onClick={() => handleAddOverlay("checkbox", "Multi-Select")}
                        className="p-2.5 rounded-xl border border-slate-200 hover:border-blue-500 hover:bg-blue-50/50 transition-all text-left flex items-start gap-2 group cursor-pointer"
                      >
                        <div className="w-6 h-6 rounded-lg bg-amber-100 text-amber-600 flex items-center justify-center shrink-0">
                          <CheckSquare size={14} />
                        </div>
                        <div>
                          <div className="font-bold text-xs text-slate-800 group-hover:text-blue-600">
                            Checkbox
                          </div>
                          <div className="text-[10px] text-slate-400">Select all</div>
                        </div>
                      </button>

                      <button
                        onClick={() => handleAddOverlay("true_false", "True / False")}
                        className="p-2.5 rounded-xl border border-slate-200 hover:border-blue-500 hover:bg-blue-50/50 transition-all text-left flex items-start gap-2 group cursor-pointer"
                      >
                        <div className="w-6 h-6 rounded-lg bg-purple-100 text-purple-600 flex items-center justify-center shrink-0">
                          <ArrowRightLeft size={14} />
                        </div>
                        <div>
                          <div className="font-bold text-xs text-slate-800 group-hover:text-blue-600">
                            True / False
                          </div>
                          <div className="text-[10px] text-slate-400">Binary pick</div>
                        </div>
                      </button>
                    </div>
                  </div>

                  {/* Content & Drawing Tools */}
                  <div className="space-y-2 pt-2 border-t border-slate-100">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      Content Tools
                    </span>

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => handleAddOverlay("teacher_note", "Teacher Note")}
                        className="p-2.5 rounded-xl border border-slate-200 hover:border-blue-500 hover:bg-blue-50/50 transition-all text-left flex items-center gap-2 group cursor-pointer"
                      >
                        <AlignLeft size={15} className="text-slate-500 group-hover:text-blue-600" />
                        <span className="font-bold text-xs text-slate-700">Text Frame</span>
                      </button>

                      <button
                        onClick={() => handleAddOverlay("math_formula", "Math Formula")}
                        className="p-2.5 rounded-xl border border-slate-200 hover:border-blue-500 hover:bg-blue-50/50 transition-all text-left flex items-center gap-2 group cursor-pointer"
                      >
                        <Sparkles size={15} className="text-amber-500 group-hover:text-blue-600" />
                        <span className="font-bold text-xs text-slate-700">Math Formula</span>
                      </button>
                    </div>
                  </div>
                </>
              )}

              {activeTab === "math" && (
                <div className="space-y-3">
                  <div className="p-3 bg-blue-50 border border-blue-200 rounded-xl text-xs text-blue-900 font-medium">
                    📐 <strong>NextSem Math Equation Pad:</strong>
                    <p className="mt-1 text-slate-600 text-[11px]">
                      Supports LaTeX formulas, dot-grid drawing surfaces, geometric vector shapes, and step-by-step boxed answers.
                    </p>
                  </div>

                  <button
                    onClick={() => handleAddOverlay("math_formula", "LaTeX Equation")}
                    className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-sm"
                  >
                    <span>Insert LaTeX Math Box</span>
                  </button>
                </div>
              )}

              {activeTab === "authoring" && (
                <div className="space-y-3">
                  <div className="p-3 bg-purple-50 border border-purple-200 rounded-xl text-xs text-purple-900 font-medium">
                    ✨ <strong>Teacher Grading & Rubrics:</strong>
                    <p className="mt-1 text-slate-600 text-[11px]">
                      Configure auto-correction rules, instant points tallying, and student feedback tags.
                    </p>
                  </div>
                </div>
              )}

              {/* Inspector of Selected Item */}
              {selectedOverlay && (
                <div className="pt-4 border-t-2 border-slate-200 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-slate-900 flex items-center gap-1.5">
                      <Sliders size={14} className="text-blue-600" />
                      <span>Item Properties</span>
                    </span>
                    <button
                      onClick={() => handleDeleteOverlay(selectedOverlay.id)}
                      className="text-rose-600 hover:text-rose-700 p-1 rounded hover:bg-rose-50 cursor-pointer"
                      title="Delete Item"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>

                  <div className="space-y-2 text-xs">
                    <div>
                      <label className="text-[10px] font-bold text-slate-400 uppercase">Label / Question</label>
                      <input
                        type="text"
                        value={selectedOverlay.label}
                        onChange={(e) => handleUpdateOverlay(selectedOverlay.id, { label: e.target.value })}
                        className="w-full mt-1 px-2.5 py-1.5 rounded-lg border border-slate-300 font-medium text-slate-800 focus:outline-none focus:border-blue-500"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="text-[10px] font-bold text-slate-400 uppercase">Points (Weight)</label>
                        <input
                          type="number"
                          value={selectedOverlay.points}
                          onChange={(e) =>
                            handleUpdateOverlay(selectedOverlay.id, { points: parseInt(e.target.value) || 0 })
                          }
                          className="w-full mt-1 px-2.5 py-1.5 rounded-lg border border-slate-300 font-bold text-blue-600 focus:outline-none focus:border-blue-500"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-bold text-slate-400 uppercase">Correct Answer</label>
                        <input
                          type="text"
                          value={selectedOverlay.correctAnswer || ""}
                          placeholder="e.g. 8"
                          onChange={(e) =>
                            handleUpdateOverlay(selectedOverlay.id, { correctAnswer: e.target.value })
                          }
                          className="w-full mt-1 px-2.5 py-1.5 rounded-lg border border-slate-300 font-medium text-emerald-600 focus:outline-none focus:border-blue-500"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* AI Worksheet Generation Modal */}
      {isAiModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-emerald-500 text-slate-950 flex items-center justify-center font-black">
                  <Sparkles size={16} />
                </div>
                <div>
                  <h3 className="font-extrabold text-base text-slate-900">NextSem AI Worksheet Synthesizer</h3>
                  <p className="text-xs text-slate-400">Generate interactive exercise sheets automatically</p>
                </div>
              </div>
              <button
                onClick={() => setIsAiModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 p-1 rounded-lg"
              >
                <X size={18} />
              </button>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700">Topic or Textbook Chapter</label>
              <textarea
                rows={3}
                value={aiPrompt}
                onChange={(e) => setAiPrompt(e.target.value)}
                className="w-full p-3 rounded-xl border border-slate-300 text-xs text-slate-800 focus:outline-none focus:border-emerald-500 font-medium"
                placeholder="Enter chapter name, subject and grade level..."
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                onClick={() => setIsAiModalOpen(false)}
                className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100 cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  handleAddOverlay("short_answer", "AI Generated: " + aiPrompt.slice(0, 20));
                  setIsAiModalOpen(false);
                }}
                className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md shadow-emerald-600/30 cursor-pointer"
              >
                Generate Overlays
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
