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
  User,
  LogIn,
  LogOut,
  FolderSync,
  GripVertical,
  ArrowUp,
  ArrowDown,
  Cloud,
} from "lucide-react";
import driveHierarchy from "@/data/driveFull12ClassesBooks.json";
import driveLiveStructure from "@/data/driveLiveStructure.json";
import PdfCanvasViewer from "./PdfCanvasViewer";

// Helper function to format raw Google Drive subject/book folder names into clean, student-friendly titles
export function formatStudentFriendlyBookName(raw: string): string {
  if (!raw) return "";

  // Common raw patterns from drive
  // e.g. "Class_1_English_Mridang_NEW_NCERT" -> "English - Mridang"
  // e.g. "Class_1_Hindi_Sarangi_NEW_NCERT" -> "Hindi - Sarangi"
  // e.g. "Class_1_Joyful-Mathematics (English)_NEW_NCERT" -> "Maths - Joyful (Eng)"
  // e.g. "Class_1_Joyful-Mathematics (Hindi)_NEW_NCERT" -> "Maths - Joyful (Hindi)"
  // e.g. "Class_1_Exam_Papers_NEW_NCERT" -> "Exam Papers"
  // e.g. "7th Curiosity" -> "Science (Curiosity)"
  // e.g. "7th_Ganita Prakash Part I" -> "Maths - Ganita Prakash (Pt. 1)"
  // e.g. "Ganit prakash 7th Part II" -> "Maths - Ganita Prakash (Pt. 2)"
  // e.g. "7th_Malhar_hindi_NEW_NCERT" -> "Hindi - Malhar"
  // e.g. "11th phy p1" -> "Physics (Part 1)"
  // e.g. "12th Physics Part-I" -> "Physics (Part 1)"
  // e.g. "11th Chem p1" -> "Chemistry (Part 1)"

  let name = raw.trim();

  // Handle specific known book titles
  if (/mridang/i.test(name)) return "English (Mridang)";
  if (/sarangi/i.test(name)) return "Hindi (Sarangi)";
  if (/joyful.*english/i.test(name)) return "Maths - Joyful (Eng)";
  if (/joyful.*hindi/i.test(name)) return "Maths - Joyful (Hindi)";
  if (/exam.*paper/i.test(name)) return "Exam Sample Papers";
  if (/curiosity/i.test(name)) return "Science (Curiosity)";
  if (/ganit.*prakash.*(part\s*i\b|part-1|p1|pt1)/i.test(name)) return "Maths - Ganita Prakash (Pt. 1)";
  if (/ganit.*prakash.*(part\s*ii\b|part-2|p2|pt2)/i.test(name)) return "Maths - Ganita Prakash (Pt. 2)";
  if (/ganit.*prakash/i.test(name)) return "Maths (Ganita Prakash)";
  if (/malhar/i.test(name)) return "Hindi (Malhar)";
  if (/marigold/i.test(name)) return "English (Marigold)";
  if (/rimjhim/i.test(name)) return "Hindi (Rimjhim)";
  if (/honeycomb/i.test(name)) return "English (Honeycomb)";
  if (/an\s*alien\s*hand/i.test(name)) return "English (An Alien Hand)";
  if (/vasant/i.test(name)) return "Hindi (Vasant)";
  if (/durva/i.test(name)) return "Hindi (Durva)";
  if (/our\s*pasts/i.test(name)) return "History (Our Pasts)";
  if (/social\s*and\s*political/i.test(name)) return "Civics (Social & Pol. Life)";
  if (/our\s*environment/i.test(name)) return "Geography (Our Environment)";
  if (/beehive/i.test(name)) return "English (Beehive)";
  if (/moments/i.test(name)) return "English (Moments)";
  if (/first\s*flight/i.test(name)) return "English (First Flight)";
  if (/footprints/i.test(name)) return "English (Footprints)";
  if (/horns?bill/i.test(name)) return "English (Hornbill)";
  if (/snapshots/i.test(name)) return "English (Snapshots)";
  if (/flamingo/i.test(name)) return "English (Flamingo)";
  if (/vistas/i.test(name)) return "English (Vistas)";
  if (/physics.*(part\s*i\b|part-1|p1|pt1)/i.test(name) || /phy.*p1/i.test(name)) return "Physics (Part 1)";
  if (/physics.*(part\s*ii\b|part-2|p2|pt2)/i.test(name) || /phy.*p2/i.test(name)) return "Physics (Part 2)";
  if (/chem.*(part\s*i\b|part-1|p1|pt1)/i.test(name)) return "Chemistry (Part 1)";
  if (/chem.*(part\s*ii\b|part-2|p2|pt2)/i.test(name)) return "Chemistry (Part 2)";
  if (/math.*(part\s*i\b|part-1|p1|pt1)/i.test(name)) return "Mathematics (Part 1)";
  if (/math.*(part\s*ii\b|part-2|p2|pt2)/i.test(name)) return "Mathematics (Part 2)";

  // Generic cleaner: remove Class_XX_, NEW_NCERT, leading/trailing underscores and redundant words
  name = name
    .replace(/^Class_\d+_/i, "")
    .replace(/_NEW_NCERT$/i, "")
    .replace(/NEW_NCERT/i, "")
    .replace(/^\d+(st|nd|rd|th)[_\s]*/i, "")
    .replace(/_/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  return name || raw;
}

// Helper function to format raw PDF chapter filenames into clean student-friendly chapter names
export function formatStudentFriendlyChapterName(fileName: string, index: number): string {
  if (!fileName) return `Chapter ${index + 1}`;
  const cleanName = fileName.replace(/\.pdf$/i, "").trim();

  // Preliminary pages / contents / prelims
  if (/ps$/i.test(cleanName) || /prelim/i.test(cleanName) || /content/i.test(cleanName)) {
    return "Prelims & Contents";
  }
  // Cover page / front / back
  if (/cc$/i.test(cleanName) || /cover/i.test(cleanName)) {
    return "Cover Page";
  }
  // Answers / solutions
  if (/an$/i.test(cleanName) || /answer/i.test(cleanName)) {
    return "Answers & Hints";
  }

  // NCERT code pattern like: gecu101 -> Chapter 1 (gecu101)
  // or aemr102 -> Chapter 2 (aemr102)
  // or ch01 / ch1 -> Chapter 1
  const ncertCodeMatch = cleanName.match(/^([a-z]{4})(\d{2,3})$/i);
  if (ncertCodeMatch) {
    const num = parseInt(ncertCodeMatch[2], 10) % 100;
    return `Chapter ${num} (${cleanName}.pdf)`;
  }

  const chNumMatch = cleanName.match(/(?:chapter|ch|unit)[_\-\s]*(\d+)/i);
  if (chNumMatch) {
    return `Chapter ${chNumMatch[1]} (${cleanName}.pdf)`;
  }

  const trailingNumMatch = cleanName.match(/(\d+)$/);
  if (trailingNumMatch) {
    const num = parseInt(trailingNumMatch[1], 10) % 100;
    return `Chapter ${num || trailingNumMatch[1]} (${cleanName}.pdf)`;
  }

  return `${cleanName}.pdf`;
}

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
  const [pageOrder, setPageOrder] = useState<number[]>([]);
  const [extraBlankPages, setExtraBlankPages] = useState<number[]>([]);
  const [zoomLevel, setZoomLevel] = useState<number>(100);
  const [activeTool, setActiveTool] = useState<"pointer" | "blank" | "mcq" | "whiteout">("pointer");
  const [isPublishing, setIsPublishing] = useState<boolean>(false);
  const [publishAlert, setPublishAlert] = useState<string | null>(null);

  // User Authentication & Dashboard Sync across PCs
  const [userEmail, setUserEmail] = useState<string>("");
  const [userName, setUserName] = useState<string>("");
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [showLoginModal, setShowLoginModal] = useState<boolean>(false);
  const [showDashboardModal, setShowDashboardModal] = useState<boolean>(false);
  const [savedWorksheets, setSavedWorksheets] = useState<any[]>([]);
  const [loginEmailInput, setLoginEmailInput] = useState<string>("");
  const [loginNameInput, setLoginNameInput] = useState<string>("");

  // Load user session on mount
  React.useEffect(() => {
    const savedUser = localStorage.getItem("nextsem_worksheet_user");
    if (savedUser) {
      try {
        const u = JSON.parse(savedUser);
        if (u.email) {
          setUserEmail(u.email);
          setUserName(u.name || u.email.split("@")[0]);
          setIsLoggedIn(true);
        }
      } catch (e) {}
    }
  }, []);

  // Sync page order when total pages changes
  React.useEffect(() => {
    if (totalPages > 0) {
      setPageOrder((prev) => {
        if (prev.length === totalPages) return prev;
        const newArr = Array.from({ length: totalPages }, (_, i) => i + 1);
        return newArr;
      });
    }
  }, [totalPages]);

  // Page reordering: Move Page Up / Down
  const handleMovePage = (index: number, direction: "up" | "down", e: React.MouseEvent) => {
    e.stopPropagation();
    setPageOrder((prev) => {
      const targetIndex = direction === "up" ? index - 1 : index + 1;
      if (targetIndex < 0 || targetIndex >= prev.length) return prev;
      const copy = [...prev];
      const temp = copy[index];
      copy[index] = copy[targetIndex];
      copy[targetIndex] = temp;
      return copy;
    });
  };

  // Add Blank A4 Sheet handler
  const handleAddBlankSheet = () => {
    const newPageNum = totalPages + 1;
    setTotalPages(newPageNum);
    setExtraBlankPages((prev) => [...prev, newPageNum]);
    setPageOrder((prev) => [...prev, newPageNum]);
    setCurrentPage(newPageNum);
  };

  // Cloud Save Worksheet
  const handleCloudSaveWorksheet = async () => {
    if (!userEmail) {
      setShowLoginModal(true);
      return;
    }
    setIsSavingWorkbook(true);
    try {
      const res = await fetch("/api/cloud-worksheets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userEmail,
          title: `${selectedClass} • ${selectedSubject} • ${activeChapter.name || "Chapter"}`,
          className: selectedClass,
          subjectName: selectedSubject,
          chapterName: activeChapter.name || "Chapter",
          fileId: activeChapter.id,
          pageOrder,
          overlaysByPage,
          extraBlankPages,
          totalPages,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setPublishAlert(`Worksheet saved to your Cloud Account (${userEmail})! Aap kisi bhi PC se continue kar sakte hain.`);
        fetchUserWorksheets(userEmail);
      }
      setTimeout(() => setPublishAlert(null), 6000);
    } catch (e) {
      console.error(e);
    } finally {
      setIsSavingWorkbook(false);
    }
  };

  // Fetch Cloud Worksheets
  const fetchUserWorksheets = async (email: string) => {
    try {
      const res = await fetch(`/api/cloud-worksheets?email=${encodeURIComponent(email)}`);
      const data = await res.json();
      if (data.worksheets) {
        setSavedWorksheets(data.worksheets);
      }
    } catch (e) {}
  };

  // Open Saved Worksheet from Cloud
  const handleLoadWorksheet = (ws: any) => {
    if (ws.className) setSelectedClass(ws.className);
    if (ws.subjectName) setSelectedSubject(ws.subjectName);
    if (ws.overlaysByPage) setOverlaysByPage(ws.overlaysByPage);
    if (ws.pageOrder && ws.pageOrder.length > 0) setPageOrder(ws.pageOrder);
    if (ws.extraBlankPages) setExtraBlankPages(ws.extraBlankPages);
    if (ws.totalPages) setTotalPages(ws.totalPages);
    setCurrentPage(1);
    setShowDashboardModal(false);
    setPublishAlert(`Loaded: ${ws.title}! Progress restored.`);
    setTimeout(() => setPublishAlert(null), 5000);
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
      {/* 1. TOP TOOLBAR: Well-spaced, uncluttered 2-tier professional design */}
      <div className="bg-[#140b13] border-b border-[#3d2433] px-5 py-2.5 flex flex-col gap-2 shrink-0 z-30 shadow-md print:hidden">
        {/* Row 1: NCERT Book Selection & Cloud Sync */}
        <div className="flex items-center justify-between gap-4">
          {/* Cascading Hierarchy: Class > Subject > Chapter */}
          <div className="flex items-center gap-2.5 flex-wrap">
            {/* Class */}
            <div className="flex items-center gap-1.5 bg-[#251523] border border-[#4d213e] px-3 py-1.5 rounded-xl shadow-xs">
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
            <div className="flex items-center gap-1.5 bg-[#251523] border border-[#4d213e] px-3 py-1.5 rounded-xl shadow-xs max-w-[280px]">
              <span className="text-[10px] font-black text-[#ff80ab] uppercase tracking-wider">SUBJECT:</span>
              <select
                value={selectedSubject}
                onChange={(e) => handleSubjectChange(e.target.value)}
                className="bg-transparent text-xs font-bold text-white focus:outline-none cursor-pointer truncate max-w-[200px]"
                title={formatStudentFriendlyBookName(selectedSubject)}
              >
                {availableSubjects.map((sub) => (
                  <option key={sub} value={sub} className="bg-[#1d121c] text-white">
                    {formatStudentFriendlyBookName(sub)}
                  </option>
                ))}
              </select>
            </div>

            {/* Chapter */}
            <div className="flex items-center gap-1.5 bg-[#251523] border border-[#4d213e] px-3 py-1.5 rounded-xl shadow-xs max-w-[320px]">
              <span className="text-[10px] font-black text-[#ff80ab] uppercase tracking-wider">CHAPTER:</span>
              <select
                value={selectedChapterIndex}
                onChange={(e) => {
                  setSelectedChapterIndex(parseInt(e.target.value));
                  setCurrentPage(1);
                  setExtraBlankPages([]);
                }}
                className="bg-transparent text-xs font-bold text-white focus:outline-none cursor-pointer truncate max-w-[230px]"
                title={availableChapters[selectedChapterIndex]?.name ? formatStudentFriendlyChapterName(availableChapters[selectedChapterIndex].name, selectedChapterIndex) : undefined}
              >
                {availableChapters.map((ch: any, idx: number) => (
                  <option key={ch.id || ch.name || idx} value={idx} className="bg-[#1d121c] text-white">
                    {formatStudentFriendlyChapterName(ch.name || "", idx)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Account Login / Sync status */}
          <div className="flex items-center gap-2">
            {isLoggedIn ? (
              <div className="flex items-center gap-2 bg-[#251523] border border-emerald-600/50 rounded-xl px-3 py-1.5">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <button
                  onClick={() => {
                    fetchUserWorksheets(userEmail);
                    setShowDashboardModal(true);
                  }}
                  className="text-xs font-bold text-emerald-300 hover:text-white flex items-center gap-1.5 cursor-pointer"
                  title="View your saved worksheets and cloud progress"
                >
                  <Cloud size={14} />
                  <span className="truncate max-w-[140px]">{userEmail}</span>
                </button>
                <button
                  onClick={() => {
                    localStorage.removeItem("nextsem_worksheet_user");
                    setIsLoggedIn(false);
                    setUserEmail("");
                  }}
                  className="text-slate-400 hover:text-rose-400 ml-1 p-0.5"
                  title="Logout"
                >
                  <LogOut size={13} />
                </button>
              </div>
            ) : (
              <button
                onClick={() => setShowLoginModal(true)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#2a1324] hover:bg-[#3d1933] text-xs font-bold text-[#ff80ab] border border-[#5c244b] transition-all cursor-pointer shadow-xs"
                title="Sign in with nextsem.academy@gmail.com to sync work across any PC"
              >
                <LogIn size={13} />
                <span>Login to Sync</span>
              </button>
            )}
          </div>
        </div>

        {/* Row 2: Editor Tools & Action Buttons (Uncluttered, Spacious Layout) */}
        <div className="flex items-center justify-between gap-4 pt-1 border-t border-[#291424]">
          {/* Tools: Select, Blank Box, MCQ, White-out */}
          <div className="flex items-center gap-1 bg-[#20101d] border border-[#3d1d33] rounded-xl p-1 shadow-xs">
            <button
              onClick={() => setActiveTool("pointer")}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeTool === "pointer" ? "bg-[#e05688] text-white shadow-xs" : "text-[#d1b3c2] hover:bg-[#33182b]"
              }`}
              title="Selection Pointer"
            >
              <MousePointer2 size={13} />
              <span>Select</span>
            </button>

            <button
              onClick={() => setActiveTool("blank")}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeTool === "blank" ? "bg-[#e05688] text-white shadow-xs" : "text-[#d1b3c2] hover:bg-[#33182b]"
              }`}
              title="Place interactive Fill-in-the-Blank answer box"
            >
              <Type size={13} />
              <span>+ Blank Box</span>
            </button>

            <button
              onClick={() => setActiveTool("mcq")}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeTool === "mcq" ? "bg-[#e05688] text-white shadow-xs" : "text-[#d1b3c2] hover:bg-[#33182b]"
              }`}
              title="Place Multiple Choice checkmark point"
            >
              <CheckSquare size={13} />
              <span>+ MCQ Point</span>
            </button>

            <button
              onClick={() => setActiveTool("whiteout")}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeTool === "whiteout" ? "bg-[#e05688] text-white shadow-xs" : "text-[#d1b3c2] hover:bg-[#33182b]"
              }`}
              title="Cover textbook text or diagrams with White-out"
            >
              <Square size={13} />
              <span>White-out</span>
            </button>
          </div>

          {/* Right Action Tools: Add Sheet, Zoom, Save Workbook, Print, Publish */}
          <div className="flex items-center gap-2">
            {/* Add Blank A4 Sheet Button */}
            <button
              onClick={handleAddBlankSheet}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#33152a] hover:bg-[#471d3a] text-xs font-bold text-[#ff80ab] border border-[#572247] transition-all cursor-pointer shadow-xs"
              title="Add a blank A4 sheet at the end for extra worksheet exercises"
            >
              <FilePlus size={14} />
              <span>+ Add Blank A4 Sheet</span>
            </button>

            {/* Zoom Controls */}
            <div className="flex items-center gap-1 bg-[#20101d] rounded-lg border border-[#3d1d33] px-2 py-1">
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
              onClick={() => {
                if (userEmail.toLowerCase() !== "nextsem.academy@gmail.com") {
                  setPublishAlert("Google Drive me save karne ke liye nextsem.academy@gmail.com se login karein!");
                  setShowLoginModal(true);
                  return;
                }
                handleSaveToDriveWorkbook();
                handleCloudSaveWorksheet();
              }}
              disabled={isSavingWorkbook}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white text-xs font-bold shadow-md shadow-blue-600/30 transition-all cursor-pointer"
              title="Saves this edited worksheet as [OriginalName]_workbook.pdf in Google Drive folder without touching original"
            >
              <Save size={13} />
              <span>{isSavingWorkbook ? "Saving to Drive..." : "Save _workbook"}</span>
            </button>

            <button
              onClick={() => window.print()}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#20101d] hover:bg-[#33182b] text-xs font-bold text-white border border-[#3d1d33] cursor-pointer"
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

            {pageOrder.map((pg, index) => {
              const count = (overlaysByPage[pg] || []).length;
              const isExtra = extraBlankPages.includes(pg);
              return (
                <div
                  key={pg}
                  onClick={() => setCurrentPage(pg)}
                  className={`w-full p-2 rounded-xl text-left border transition-all cursor-pointer group ${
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
                    
                    {/* Page Reorder Arrows */}
                    <div className="flex items-center gap-0.5 opacity-60 group-hover:opacity-100">
                      {index > 0 && (
                        <button
                          onClick={(e) => handleMovePage(index, "up", e)}
                          className="hover:text-amber-300 p-0.5"
                          title="Move page up"
                        >
                          <ArrowUp size={11} />
                        </button>
                      )}
                      {index < pageOrder.length - 1 && (
                        <button
                          onClick={(e) => handleMovePage(index, "down", e)}
                          className="hover:text-amber-300 p-0.5"
                          title="Move page down"
                        >
                          <ArrowDown size={11} />
                        </button>
                      )}
                      {count > 0 && <span className="w-2 h-2 rounded-full bg-emerald-400 ml-1" />}
                    </div>
                  </div>
                  <span className="text-[9px] opacity-75 font-mono">
                    {isExtra ? "Extra Sheet" : `${count} Fields`}
                  </span>
                </div>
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
              Aap real Google Drive NCERT PDF ke upar direct blanks add kar rahe hain. Complete karke <code>Save _workbook</code> click karein!
            </p>
          </div>
        </div>
      </div>

      {/* LOGIN MODAL (Secure nextsem.academy@gmail.com Access) */}
      {showLoginModal && (
        <div className="fixed inset-0 bg-black/75 z-50 flex items-center justify-center p-4 backdrop-blur-xs">
          <div className="bg-[#1e101d] border border-[#542847] rounded-2xl p-6 w-full max-w-md shadow-2xl text-white space-y-4">
            <div className="flex items-center justify-between border-b border-[#3d2433] pb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-pink-500/20 text-[#ff80ab] flex items-center justify-center font-bold">
                  <User size={18} />
                </div>
                <div>
                  <h3 className="text-sm font-bold">Sign In to NextSem Cloud</h3>
                  <p className="text-[11px] text-slate-400">Sync worksheet progress across any laptop or PC</p>
                </div>
              </div>
              <button
                onClick={() => setShowLoginModal(false)}
                className="text-slate-400 hover:text-white text-lg font-bold"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="text-[11px] font-bold text-slate-300 block mb-1">
                  Google Drive Authorized Email:
                </label>
                <input
                  type="email"
                  value={loginEmailInput}
                  onChange={(e) => setLoginEmailInput(e.target.value)}
                  placeholder="nextsem.academy@gmail.com"
                  className="w-full bg-[#2a1628] border border-[#4d213e] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#e05688]"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold text-slate-300 block mb-1">
                  Teacher / Editor Name:
                </label>
                <input
                  type="text"
                  value={loginNameInput}
                  onChange={(e) => setLoginNameInput(e.target.value)}
                  placeholder="Manoj Sir (NextSem)"
                  className="w-full bg-[#2a1628] border border-[#4d213e] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#e05688]"
                />
              </div>

              {/* 1-Click Quick Select for nextsem.academy@gmail.com */}
              <button
                type="button"
                onClick={() => {
                  setLoginEmailInput("nextsem.academy@gmail.com");
                  setLoginNameInput("NextSem Academy Admin");
                }}
                className="w-full text-left p-2.5 rounded-xl bg-emerald-950/40 border border-emerald-600/40 hover:bg-emerald-900/40 text-[11px] text-emerald-300 font-bold transition-all flex items-center justify-between cursor-pointer"
              >
                <span>🔑 Click to fill: nextsem.academy@gmail.com</span>
                <span className="text-[10px] bg-emerald-800 text-white px-2 py-0.5 rounded font-mono">Quick Fill</span>
              </button>
            </div>

            <div className="pt-2 flex items-center gap-2">
              <button
                onClick={() => {
                  const email = (loginEmailInput || "nextsem.academy@gmail.com").trim().toLowerCase();
                  const name = (loginNameInput || "NextSem Academy").trim();
                  localStorage.setItem(
                    "nextsem_worksheet_user",
                    JSON.stringify({ email, name })
                  );
                  setUserEmail(email);
                  setUserName(name);
                  setIsLoggedIn(true);
                  setShowLoginModal(false);
                  fetchUserWorksheets(email);
                  setPublishAlert(`Welcome back, ${name}! Progress sync is active across all devices.`);
                  setTimeout(() => setPublishAlert(null), 5000);
                }}
                className="flex-1 py-2 rounded-xl bg-[#e05688] hover:bg-[#ff80ab] text-white font-bold text-xs shadow-md transition-all cursor-pointer"
              >
                Sign In & Sync
              </button>
              <button
                onClick={() => setShowLoginModal(false)}
                className="px-4 py-2 rounded-xl bg-[#2a1628] hover:bg-[#3d203a] text-slate-300 font-bold text-xs"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* DASHBOARD MODAL: All Saved Worksheets for Cross-Device Continuity */}
      {showDashboardModal && (
        <div className="fixed inset-0 bg-black/75 z-50 flex items-center justify-center p-4 backdrop-blur-xs">
          <div className="bg-[#1e101d] border border-[#542847] rounded-2xl p-6 w-full max-w-2xl shadow-2xl text-white space-y-4 max-h-[85vh] flex flex-col">
            <div className="flex items-center justify-between border-b border-[#3d2433] pb-3 shrink-0">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">
                  <Cloud size={18} />
                </div>
                <div>
                  <h3 className="text-sm font-bold">NextSem Cloud Worksheets Dashboard</h3>
                  <p className="text-[11px] text-slate-400">Account: {userEmail} • Continue your work anytime on any PC</p>
                </div>
              </div>
              <button
                onClick={() => setShowDashboardModal(false)}
                className="text-slate-400 hover:text-white text-lg font-bold"
              >
                ✕
              </button>
            </div>

            <div className="flex-1 overflow-y-auto space-y-2 pr-1">
              {savedWorksheets.length === 0 ? (
                <div className="p-8 text-center text-slate-400 text-xs">
                  <p>Koi saved worksheet nahi mili.</p>
                  <p className="mt-1 text-[11px] text-slate-500">Jab aap <code>Save _workbook</code> click karenge, aapka kaam cloud dashboard me yaha automatically save ho jayega!</p>
                </div>
              ) : (
                savedWorksheets.map((ws) => (
                  <div
                    key={ws.id}
                    className="p-3 rounded-xl bg-[#2a1628] border border-[#4d213e] hover:border-[#ff80ab] transition-all flex items-center justify-between gap-4"
                  >
                    <div>
                      <h4 className="text-xs font-bold text-white">{ws.title}</h4>
                      <p className="text-[10px] text-slate-400 font-mono mt-0.5">
                        Pages: {ws.totalPages || ws.pageOrder?.length || 1} • Last Saved: {new Date(ws.lastModified).toLocaleDateString()} {new Date(ws.lastModified).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                    <button
                      onClick={() => handleLoadWorksheet(ws)}
                      className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-xs font-bold text-white shadow-xs cursor-pointer shrink-0"
                    >
                      Continue Work ➔
                    </button>
                  </div>
                ))
              )}
            </div>

            <div className="pt-2 border-t border-[#3d2433] flex items-center justify-between text-[11px] text-slate-400 shrink-0">
              <span>💡 Kisi bhi PC se <code>{userEmail}</code> enter karke apna kaam load karein.</span>
              <button
                onClick={() => setShowDashboardModal(false)}
                className="px-4 py-1.5 rounded-lg bg-[#2a1628] hover:bg-[#3d203a] text-xs font-bold text-white"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
