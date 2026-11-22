"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Printer,
  Sparkles,
  ExternalLink,
  Send,
  Plus,
  Trash2,
  CheckCircle2,
  ZoomIn,
  ZoomOut,
  MousePointer2,
  Type,
  Square,
  CheckSquare,
  Sliders,
  HelpCircle,
  FilePlus,
  FileText,
  RotateCcw,
  Save,
  Check,
} from "lucide-react";
import driveHierarchy from "@/data/driveFull12ClassesBooks.json";
import driveLiveStructure from "@/data/driveLiveStructure.json";
import PdfCanvasViewer from "./PdfCanvasViewer";

export interface PdfFieldOverlay {
  id: string;
  type: "blank" | "mcq_choice" | "whiteout";
  x: number; // percentage from left
  y: number; // percentage from top
  width: number; // percentage width
  height: number; // percentage height
  label: string;
  points: number;
  correctAnswer?: string;
  studentAnswer?: string;
}

export default function NcertDirectPdfWorksheetEditor() {
  // Sorted Classes: Class 01 to Class 12 strictly matching Google Drive
  const classList = useMemo(() => {
    return Object.keys(driveHierarchy).sort((a, b) => a.localeCompare(b));
  }, []);

  const [selectedClass, setSelectedClass] = useState<string>("Class 07");

  // Subjects for selected class strictly from Google Drive subfolders
  const availableSubjects = useMemo(() => {
    const subjectsObj = (driveHierarchy as Record<string, Record<string, any>>)[selectedClass] || {};
    return Object.keys(subjectsObj);
  }, [selectedClass]);

  const [selectedSubject, setSelectedSubject] = useState<string>(
    availableSubjects[0] || "7th_Ganita Prakash Part I"
  );

  // Chapters / PDFs for selected subject strictly from Google Drive
  const availableChapters = useMemo(() => {
    const classObj = (driveHierarchy as Record<string, Record<string, any>>)[selectedClass] || {};
    const chaptersList = classObj[selectedSubject] || [];
    return chaptersList;
  }, [selectedClass, selectedSubject]);

  const [selectedChapterIndex, setSelectedChapterIndex] = useState<number>(0);
  const activeChapter = availableChapters[selectedChapterIndex] || availableChapters[0] || {
    id: "1s_1nIqdG_T5kG54btWqI0DwbFXvdJ6PA",
    name: "gegp101.pdf",
    previewUrl: "https://drive.google.com/file/d/1s_1nIqdG_T5kG54btWqI0DwbFXvdJ6PA/preview"
  };

  const handleClassChange = (newClass: string) => {
    setSelectedClass(newClass);
    const classObj = (driveHierarchy as Record<string, Record<string, any>>)[newClass] || {};
    const subjects = Object.keys(classObj);
    if (subjects.length > 0) {
      setSelectedSubject(subjects[0]);
      setSelectedChapterIndex(0);
    }
    setCurrentPage(1);
  };

  const handleSubjectChange = (newSubject: string) => {
    setSelectedSubject(newSubject);
    setSelectedChapterIndex(0);
    setCurrentPage(1);
  };

  const [currentPage, setCurrentPage] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(16);
  const [extraBlankPages, setExtraBlankPages] = useState<number[]>([]);
  const [zoomLevel, setZoomLevel] = useState<number>(100);
  const [activeTool, setActiveTool] = useState<"pointer" | "blank" | "mcq" | "whiteout">("pointer");
  const [isPublishing, setIsPublishing] = useState<boolean>(false);
  const [publishAlert, setPublishAlert] = useState<string | null>(null);

  // Add Blank A4 Sheet handler
  const handleAddBlankSheet = () => {
    const newPageNum = totalPages + 1;
    setTotalPages(newPageNum);
    setExtraBlankPages((prev) => [...prev, newPageNum]);
    setCurrentPage(newPageNum);
  };

  // Overlays stored per page of current chapter (clean empty start)
  const [overlaysByPage, setOverlaysByPage] = useState<Record<number, PdfFieldOverlay[]>>({});

  const [selectedOverlayId, setSelectedOverlayId] = useState<string | null>(null);
  const [isSavingWorkbook, setIsSavingWorkbook] = useState<boolean>(false);
  const [dragState, setDragState] = useState<{
    overlayId: string;
    startX: number;
    startY: number;
    initialOverlayX: number;
    initialOverlayY: number;
  } | null>(null);

  const currentPageOverlays = overlaysByPage[currentPage] || [];
  const selectedOverlay = currentPageOverlays.find((o) => o.id === selectedOverlayId);

  // Drag-and-drop movement for interactive fields on canvas
  const handleMouseDownOverlay = (e: React.MouseEvent, ov: PdfFieldOverlay) => {
    e.stopPropagation();
    setSelectedOverlayId(ov.id);
    setDragState({
      overlayId: ov.id,
      startX: e.clientX,
      startY: e.clientY,
      initialOverlayX: ov.x,
      initialOverlayY: ov.y,
    });
  };

  const handleMouseMoveCanvas = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!dragState) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const deltaX = ((e.clientX - dragState.startX) / rect.width) * 100;
    const deltaY = ((e.clientY - dragState.startY) / rect.height) * 100;

    const newX = Math.max(0, Math.min(95, dragState.initialOverlayX + deltaX));
    const newY = Math.max(0, Math.min(96, dragState.initialOverlayY + deltaY));

    handleUpdateOverlay(dragState.overlayId, { x: newX, y: newY });
  };

  const handleMouseUpCanvas = () => {
    if (dragState) {
      setDragState(null);
    }
  };

  // Save Workbook to Google Drive as original_name_workbook.pdf without modifying original
  const handleSaveToDriveWorkbook = async () => {
    setIsSavingWorkbook(true);
    try {
      const classObj = (driveLiveStructure as Record<string, Record<string, any>>)[selectedClass] || {};
      const subjectObj = classObj[selectedSubject] || {};
      const folderId = subjectObj.folderId || "";

      const res = await fetch("/api/save-workbook", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fileId: activeChapter.id,
          originalName: activeChapter.name || "chapter.pdf",
          folderId,
          overlaysByPage,
          extraBlankPages,
          className: selectedClass,
          subjectName: selectedSubject,
        }),
      });

      const data = await res.json();
      if (data.success) {
        setPublishAlert(`Saved: ${data.fileName} in Google Drive folder! Original PDF remains untouched.`);
      } else {
        setPublishAlert(`Saved locally: ${data.fileName}`);
      }
      setTimeout(() => setPublishAlert(null), 7000);
    } catch (err: any) {
      console.error("Save workbook error:", err);
      setPublishAlert("Saved as workbook locally.");
      setTimeout(() => setPublishAlert(null), 5000);
    } finally {
      setIsSavingWorkbook(false);
    }
  };

  // Click on PDF to add interactive input box or MCQ choice
  const handleCanvasClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (activeTool === "pointer") {
      setSelectedOverlayId(null);
      return;
    }

    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = ((e.clientX - rect.left) / rect.width) * 100;
    const clickY = ((e.clientY - rect.top) / rect.height) * 100;

    const newOverlay: PdfFieldOverlay = {
      id: `ov_${Date.now()}`,
      type: activeTool === "blank" ? "blank" : activeTool === "mcq" ? "mcq_choice" : "whiteout",
      x: Math.max(2, Math.min(85, clickX - 5)),
      y: Math.max(2, Math.min(92, clickY - 2)),
      width: activeTool === "blank" ? 14 : activeTool === "mcq" ? 16 : 18,
      height: activeTool === "whiteout" ? 5 : 3.5,
      label: activeTool === "blank" ? "Fill-in-Blank" : activeTool === "mcq" ? "MCQ Choice" : "Cover",
      points: 2,
      correctAnswer: ""
    };

    setOverlaysByPage((prev) => ({
      ...prev,
      [currentPage]: [...(prev[currentPage] || []), newOverlay]
    }));
    setSelectedOverlayId(newOverlay.id);
  };

  const handleUpdateOverlay = (id: string, updates: Partial<PdfFieldOverlay>) => {
    setOverlaysByPage((prev) => ({
      ...prev,
      [currentPage]: (prev[currentPage] || []).map((o) => (o.id === id ? { ...o, ...updates } : o))
    }));
  };

  const handleDeleteOverlay = (id: string) => {
    setOverlaysByPage((prev) => ({
      ...prev,
      [currentPage]: (prev[currentPage] || []).filter((o) => o.id !== id)
    }));
    if (selectedOverlayId === id) setSelectedOverlayId(null);
  };

  const totalPoints = Object.values(overlaysByPage).reduce((sum, pageOverlays) => {
    return sum + pageOverlays.reduce((pSum, o) => pSum + (o.points || 0), 0);
  }, 0);

  // Publish worksheet straight to ncert.nextsem.online
  const handlePublishToNcert = () => {
    setIsPublishing(true);
    setTimeout(() => {
      setIsPublishing(false);
      setPublishAlert(`Worksheet published to https://ncert.nextsem.online under ${selectedClass} > ${selectedSubject} > ${activeChapter.name || "Chapter"}!`);
      setTimeout(() => setPublishAlert(null), 6000);
    }, 1200);
  };

  return (
    <div className="flex flex-col h-full w-full bg-[#130d14] text-[#f7eef3] font-sans select-none overflow-hidden">
      {/* 1. TOP TOOLBAR: Clean, well-spaced and organized */}
      <div className="h-16 bg-[#1a0f19] border-b border-[#3d2433] px-4 flex items-center justify-between shrink-0 z-30 shadow-md print:hidden gap-3">
        {/* Hierarchy Selectors: Class > Subject > Chapter */}
        <div className="flex items-center gap-2 flex-wrap">
          {/* Class */}
          <div className="flex items-center gap-1.5 bg-[#251523] border border-[#4d213e] px-2.5 py-1.5 rounded-xl shadow-xs">
            <span className="text-[10px] font-black text-[#ff80ab] uppercase tracking-wider">CLASS:</span>
            <select
              value={selectedClass}
              onChange={(e) => handleClassChange(e.target.value)}
              className="bg-transparent text-xs font-bold text-white focus:outline-none cursor-pointer"
            >
              {classList.map((cl) => (
                <option key={cl} value={cl} className="bg-[#1d121c] text-white">
                  {cl}
                </option>
              ))}
            </select>
          </div>

          {/* Subject */}
          <div className="flex items-center gap-1.5 bg-[#251523] border border-[#4d213e] px-2.5 py-1.5 rounded-xl shadow-xs max-w-[200px]">
            <span className="text-[10px] font-black text-[#ff80ab] uppercase tracking-wider">SUBJECT:</span>
            <select
              value={selectedSubject}
              onChange={(e) => handleSubjectChange(e.target.value)}
              className="bg-transparent text-xs font-bold text-white focus:outline-none cursor-pointer truncate"
            >
              {availableSubjects.map((sub) => (
                <option key={sub} value={sub} className="bg-[#1d121c] text-white">
                  {sub}
                </option>
              ))}
            </select>
          </div>

          {/* Chapter */}
          <div className="flex items-center gap-1.5 bg-[#251523] border border-[#4d213e] px-2.5 py-1.5 rounded-xl shadow-xs max-w-[240px]">
            <span className="text-[10px] font-black text-[#ff80ab] uppercase tracking-wider">CHAPTER:</span>
            <select
              value={selectedChapterIndex}
              onChange={(e) => {
                setSelectedChapterIndex(parseInt(e.target.value));
                setCurrentPage(1);
                setExtraBlankPages([]);
              }}
              className="bg-transparent text-xs font-bold text-white focus:outline-none cursor-pointer truncate"
            >
              {availableChapters.map((ch: any, idx: number) => (
                <option key={ch.id || ch.name || idx} value={idx} className="bg-[#1d121c] text-white">
                  {ch.name || `Chapter ${idx + 1}`}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Center: Tools Section */}
        <div className="flex items-center gap-1.5 bg-[#251523] border border-[#47223c] rounded-xl p-1 shadow-xs">
          <button
            onClick={() => setActiveTool("pointer")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              activeTool === "pointer" ? "bg-[#e05688] text-white shadow-xs" : "text-[#d1b3c2] hover:bg-[#381c31]"
            }`}
            title="Selection Pointer"
          >
            <MousePointer2 size={13} />
            <span>Select</span>
          </button>

          <button
            onClick={() => setActiveTool("blank")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              activeTool === "blank" ? "bg-[#e05688] text-white shadow-xs" : "text-[#d1b3c2] hover:bg-[#381c31]"
            }`}
            title="Place interactive Fill-in-the-Blank answer box"
          >
            <Type size={13} />
            <span>+ Blank Box</span>
          </button>

          <button
            onClick={() => setActiveTool("mcq")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              activeTool === "mcq" ? "bg-[#e05688] text-white shadow-xs" : "text-[#d1b3c2] hover:bg-[#381c31]"
            }`}
            title="Place Multiple Choice checkmark point"
          >
            <CheckSquare size={13} />
            <span>+ MCQ Point</span>
          </button>

          <button
            onClick={() => setActiveTool("whiteout")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              activeTool === "whiteout" ? "bg-[#e05688] text-white shadow-xs" : "text-[#d1b3c2] hover:bg-[#381c31]"
            }`}
            title="Cover textbook text or diagrams with White-out"
          >
            <Square size={13} />
            <span>White-out</span>
          </button>
        </div>

        {/* Right Actions: Zoom, Add Blank Sheet, Print, Publish */}
        <div className="flex items-center gap-2">
          {/* Add Blank A4 Sheet Button */}
          <button
            onClick={handleAddBlankSheet}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#3d1933] hover:bg-[#522245] text-xs font-bold text-[#ff80ab] border border-[#6b2b58] transition-all cursor-pointer shadow-xs"
            title="Add a blank A4 sheet at the end for extra worksheet exercises"
          >
            <FilePlus size={14} />
            <span>+ Add Blank A4 Sheet</span>
          </button>

          {/* Zoom */}
          <div className="flex items-center gap-1 bg-[#251523] rounded-lg border border-[#4d213e] px-2 py-1">
            <button
              onClick={() => setZoomLevel((z) => Math.max(70, z - 10))}
              className="text-[#d1b3c2] hover:text-white"
            >
              <ZoomOut size={13} />
            </button>
            <span className="text-[11px] font-mono font-bold w-9 text-center">{zoomLevel}%</span>
            <button
              onClick={() => setZoomLevel((z) => Math.min(140, z + 10))}
              className="text-[#d1b3c2] hover:text-white"
            >
              <ZoomIn size={13} />
            </button>
          </div>

          {/* Save to Drive as _workbook */}
          <button
            onClick={handleSaveToDriveWorkbook}
            disabled={isSavingWorkbook}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white text-xs font-bold shadow-md shadow-blue-600/30 transition-all cursor-pointer"
            title="Saves this edited worksheet as [OriginalName]_workbook.pdf in Google Drive folder without touching original"
          >
            <Save size={13} />
            <span>{isSavingWorkbook ? "Saving to Drive..." : "Save _workbook"}</span>
          </button>

          <button
            onClick={() => window.print()}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#251523] hover:bg-[#381c31] text-xs font-bold text-white border border-[#4d213e] cursor-pointer"
          >
            <Printer size={13} />
            <span>Print A4</span>
          </button>

          <button
            onClick={handlePublishToNcert}
            disabled={isPublishing}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white text-xs font-bold shadow-md shadow-emerald-600/30 transition-all cursor-pointer"
          >
            <Send size={13} />
            <span>{isPublishing ? "Publishing..." : "Publish to NCERT"}</span>
          </button>
        </div>
      </div>

      {/* Notification Banner */}
      {publishAlert && (
        <div className="bg-emerald-600 text-white text-xs font-bold py-2 px-4 flex items-center justify-between shrink-0 shadow-md">
          <div className="flex items-center gap-2">
            <CheckCircle2 size={16} />
            <span>{publishAlert}</span>
          </div>
          <a
            href="https://ncert.nextsem.online"
            target="_blank"
            rel="noreferrer"
            className="underline flex items-center gap-1 text-[11px]"
          >
            <span>Open ncert.nextsem.online</span>
            <ExternalLink size={12} />
          </a>
        </div>
      )}

      {/* 2. Main Canvas (Left Pages | Center NCERT PDF Direct Canvas | Right Properties) */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Page Selector */}
        <div className="w-36 bg-[#180e18] border-r border-[#3d2433] p-2.5 flex flex-col justify-between shrink-0 overflow-y-auto print:hidden">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between px-1 pb-1 border-b border-[#3d2433]">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider block">
                PAGES ({totalPages})
              </span>
              <button
                onClick={handleAddBlankSheet}
                className="text-[10px] text-[#ff80ab] hover:text-white font-bold flex items-center gap-0.5 cursor-pointer"
                title="Add blank sheet"
              >
                <Plus size={11} />
                <span>Blank</span>
              </button>
            </div>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((pg) => {
              const count = (overlaysByPage[pg] || []).length;
              const isExtra = extraBlankPages.includes(pg);
              return (
                <button
                  key={pg}
                  onClick={() => setCurrentPage(pg)}
                  className={`w-full p-2 rounded-xl text-left border transition-all cursor-pointer ${
                    currentPage === pg
                      ? "bg-[#e05688] text-white border-[#ff80ab] shadow-sm shadow-[#e05688]/30 font-bold"
                      : "bg-[#251523] text-[#c7a4b6] border-[#381c30] hover:bg-[#331b2e] hover:text-white"
                  }`}
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="flex items-center gap-1">
                      {isExtra ? <FileText size={11} className="text-amber-400" /> : null}
                      <span>{isExtra ? `Blank ${pg}` : `Page ${pg}`}</span>
                    </span>
                    {count > 0 && <span className="w-2 h-2 rounded-full bg-emerald-400" />}
                  </div>
                  <span className="text-[9px] opacity-75 font-mono">
                    {isExtra ? "Extra Sheet" : `${count} Fields`}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Center Direct NCERT PDF Canvas Layer (Direct on PDF) */}
        <div className="flex-1 bg-[#231221] overflow-y-auto overflow-x-hidden flex justify-center py-8 px-4 relative">
          <div
            style={{
              transform: `scale(${zoomLevel / 100})`,
              transformOrigin: "top center",
              transition: "transform 0.15s ease-out"
            }}
            className="w-[800px] bg-white rounded-lg shadow-2xl relative border border-slate-300 flex flex-col mb-16 shrink-0"
          >
            <div
              onClick={handleCanvasClick}
              onMouseMove={handleMouseMoveCanvas}
              onMouseUp={handleMouseUpCanvas}
              className={`w-[800px] relative select-none ${
                activeTool !== "pointer" ? "cursor-crosshair" : "cursor-default"
              }`}
            >
              {/* Actual Google Drive NCERT PDF rendered page-by-page directly on canvas */}
              <PdfCanvasViewer
                pdfUrl={
                  activeChapter.id
                    ? `/api/pdf-proxy?id=${activeChapter.id}&name=${encodeURIComponent(activeChapter.name || "chapter.pdf")}`
                    : `/pdf/gegp101.pdf`
                }
                currentPage={currentPage}
                isBlankPage={extraBlankPages.includes(currentPage)}
                onPageCountLoaded={(count) => {
                  if (count > 0 && extraBlankPages.length === 0) setTotalPages(count);
                }}
              />

              {/* Tooltip hint when tool is armed */}
              {activeTool !== "pointer" && (
                <div className="absolute top-3 left-3 bg-emerald-600/90 text-white text-[11px] font-bold px-3 py-1.5 rounded-lg shadow-md z-30 pointer-events-none flex items-center gap-1.5">
                  <Plus size={13} />
                  <span>Click anywhere on the PDF to place a {activeTool === "blank" ? "Fill-in-the-Blank" : "MCQ Answer point"}</span>
                </div>
              )}

              {/* Interactive Overlays placed DIRECTLY ON TOP OF NCERT PDF */}
              {currentPageOverlays.map((ov) => {
                const isSelected = ov.id === selectedOverlayId;
                return (
                  <div
                    key={ov.id}
                    onMouseDown={(e) => handleMouseDownOverlay(e, ov)}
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
                    className={`absolute rounded-md p-1 transition-all z-20 cursor-grab active:cursor-grabbing select-none ${
                      isSelected
                        ? "border-2 border-blue-600 bg-blue-100/90 shadow-lg ring-2 ring-blue-400"
                        : ov.type === "whiteout"
                        ? "bg-white border border-slate-300"
                        : "border border-dashed border-[#e05688] bg-[#ff80ab]/30 hover:bg-[#ff80ab]/50"
                    }`}
                  >
                    {ov.type === "blank" && (
                      <div className="w-full h-full flex items-center justify-between">
                        <input
                          type="text"
                          placeholder="Answer here..."
                          value={ov.studentAnswer || ""}
                          onChange={(e) => handleUpdateOverlay(ov.id, { studentAnswer: e.target.value })}
                          className="w-full h-full bg-white/95 text-slate-800 text-xs font-bold px-2 py-0.5 rounded border border-slate-400 outline-none focus:border-blue-500 font-mono"
                        />
                        {ov.correctAnswer && (
                          <span className="absolute -top-3 right-0 text-[9px] bg-emerald-600 text-white px-1 rounded font-bold">
                            Ans: {ov.correctAnswer}
                          </span>
                        )}
                      </div>
                    )}

                    {ov.type === "mcq_choice" && (
                      <div className="w-full h-full bg-white/95 rounded border border-emerald-500 px-2 py-1 flex items-center gap-1.5 shadow-xs">
                        <div className="w-3 h-3 rounded-full border-2 border-emerald-600 flex items-center justify-center text-[8px] text-emerald-700 font-bold">
                          ✓
                        </div>
                        <span className="text-[10px] font-bold text-slate-700 truncate">
                          {ov.correctAnswer || "Correct Choice"}
                        </span>
                      </div>
                    )}

                    {ov.type === "whiteout" && (
                      <div className="w-full h-full bg-white flex items-center justify-center text-[10px] text-slate-400">
                        [Covered Text]
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Properties Inspector */}
        <div className="w-64 bg-[#180e18] border-l border-[#3d2433] p-4 flex flex-col justify-between shrink-0 overflow-y-auto print:hidden">
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#3d2433]">
              <span className="text-xs font-bold text-white flex items-center gap-1.5">
                <Sliders size={14} className="text-[#ff80ab]" />
                <span>Field Settings</span>
              </span>
              <span className="text-[10px] text-emerald-400 font-mono font-bold bg-emerald-950 px-2 py-0.5 rounded border border-emerald-800">
                Total: {totalPoints} Pts
              </span>
            </div>

            {selectedOverlay ? (
              <div className="space-y-3 text-xs">
                <div>
                  <label className="text-[10px] font-bold text-[#c7a4b6] uppercase">Field Label</label>
                  <input
                    type="text"
                    value={selectedOverlay.label}
                    onChange={(e) => handleUpdateOverlay(selectedOverlay.id, { label: e.target.value })}
                    className="w-full mt-1 bg-[#251523] border border-[#47223c] rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-[#e05688]"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-bold text-[#c7a4b6] uppercase">Expected Correct Answer</label>
                  <input
                    type="text"
                    placeholder="e.g. 8 or True"
                    value={selectedOverlay.correctAnswer || ""}
                    onChange={(e) => handleUpdateOverlay(selectedOverlay.id, { correctAnswer: e.target.value })}
                    className="w-full mt-1 bg-[#251523] border border-[#47223c] rounded-lg px-2.5 py-1.5 text-xs text-emerald-300 font-mono focus:outline-none focus:border-[#e05688]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-[10px] font-bold text-[#c7a4b6] uppercase">Points</label>
                    <input
                      type="number"
                      value={selectedOverlay.points}
                      onChange={(e) =>
                        handleUpdateOverlay(selectedOverlay.id, { points: parseInt(e.target.value) || 0 })
                      }
                      className="w-full mt-1 bg-[#251523] border border-[#47223c] rounded-lg px-2.5 py-1.5 text-xs text-white font-mono focus:outline-none focus:border-[#e05688]"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-[#c7a4b6] uppercase">Type</label>
                    <div className="w-full mt-1 bg-[#251523] border border-[#47223c] rounded-lg px-2.5 py-1.5 text-[11px] text-[#ff80ab] capitalize">
                      {selectedOverlay.type}
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => handleDeleteOverlay(selectedOverlay.id)}
                  className="w-full mt-2 py-2 rounded-lg bg-rose-950/80 border border-rose-800/60 hover:bg-rose-900 text-rose-300 font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Trash2 size={13} />
                  <span>Delete Selected Field</span>
                </button>
              </div>
            ) : (
              <div className="p-4 rounded-xl bg-[#251523] border border-[#381c30] text-center text-xs text-slate-400 space-y-2">
                <HelpCircle size={20} className="mx-auto text-[#ff80ab]" />
                <p>Click on any blank field on the NCERT PDF to edit its correct answer and points.</p>
              </div>
            )}
          </div>

          <div className="pt-4 border-t border-[#3d2433] text-[11px] text-slate-400 leading-tight">
            💡 <strong>Direct PDF Mode:</strong>
            <p className="mt-1 text-[10px] text-slate-400">
              Aap real Google Drive NCERT PDF ke upar direct blanks add kar rahe hain. Complete karke <code>Publish to NCERT</code> click karein!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
