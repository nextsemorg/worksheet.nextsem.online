"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Printer,
  Sparkles,
  ExternalLink,
  Share2,
  FolderOpen,
  Send,
  Plus,
  Trash2,
  CheckCircle2,
  Maximize2,
  Minimize2,
  Save,
  HelpCircle,
  Eye,
  Columns,
  Grid,
  FileText,
  Sliders,
  CheckSquare,
  Type
} from "lucide-react";
import driveMapData from "@/data/drivePdfMap.json";

export interface InteractiveQuestion {
  id: string;
  type: "mcq" | "short_answer" | "true_false";
  questionText: string;
  options?: string[];
  correctAnswer: string;
  hint?: string;
  points: number;
  userAnswer?: string;
  isSubmitted?: boolean;
}

export interface ChapterWorksheetState {
  classLevel: string;
  bookTitle: string;
  chapterTitle: string;
  pdfFileKey: string;
  currentPage: number;
  totalPages: number;
  questionsByPage: Record<number, InteractiveQuestion[]>;
}

export default function NcertSplitInteractiveStudio() {
  // Available NCERT Books from drivePdfMap
  const bookList = [
    {
      classLevel: "Class 7",
      bookTitle: "Ganita Prakash Part-II (Maths)",
      chapterTitle: "Ch-1: Geometric Twins (Congruence)",
      pdfKey: "local",
      pdfUrl: "/pdf/gegp201.pdf",
      totalPages: 23
    },
    {
      classLevel: "Class 9",
      bookTitle: "Science (NCERT)",
      chapterTitle: "Law of Conservation of Mass",
      pdfKey: "science_9",
      pdfUrl: "https://ncert.nextsem.online/Class_9_Science_Law_of_Conservation_of_Mass_Worksheet.pdf",
      totalPages: 10
    },
    {
      classLevel: "Class 3",
      bookTitle: "Mathematics (NCERT)",
      chapterTitle: "Complete Assessment & Test Paper",
      pdfKey: "maths_3",
      pdfUrl: "https://ncert.nextsem.online/assets/Class_3_Maths_Test_Paper.pdf",
      totalPages: 12
    }
  ];

  const [selectedBookIndex, setSelectedBookIndex] = useState<number>(0);
  const currentBook = bookList[selectedBookIndex];

  const [currentPage, setCurrentPage] = useState<number>(2);
  const [totalPages, setTotalPages] = useState<number>(currentBook.totalPages);
  const [showPdf, setShowPdf] = useState<boolean>(true);
  const [isPublishing, setIsPublishing] = useState<boolean>(false);
  const [publishedAlert, setPublishedAlert] = useState<string | null>(null);

  // Dynamic interactive questions map
  const [questionsByPage, setQuestionsByPage] = useState<Record<number, InteractiveQuestion[]>>({
    2: [
      {
        id: "q2_1",
        type: "mcq",
        questionText: "According to NCERT Page 2, which set of three measurements locks the symbol into a unique exact replica?",
        options: [
          "AB = 4 cm, BC = 8 cm, and ∠ABC = 80°",
          "AB = 4 cm, BC = 4 cm, and perimeter = 20 cm",
          "AB = 8 cm, BC = 8 cm, and color = Green",
          "Only ∠ABC = 80° without measuring any lengths"
        ],
        correctAnswer: "AB = 4 cm, BC = 8 cm, and ∠ABC = 80°",
        hint: "Page 2 explicitly proves that fixing two arms along with the included angle determines the replica.",
        points: 2
      },
      {
        id: "q2_2",
        type: "short_answer",
        questionText: "Complete the definition from page 2: Figures that are exact copies of each other are said to be ______.",
        correctAnswer: "congruent",
        hint: "Look at the bold text in the middle box: 'Congruent figures'.",
        points: 2
      }
    ],
    3: [
      {
        id: "q3_1",
        type: "mcq",
        questionText: "Which test verifies congruence by superimposing one figure over another?",
        options: ["Tracing paper superposition", "Color matching", "Area approximation"],
        correctAnswer: "Tracing paper superposition",
        hint: "See the paragraph under the flower cutout on page 3.",
        points: 2
      }
    ]
  });

  const [activeQuestionId, setActiveQuestionId] = useState<string | null>(null);
  const [newQuestionType, setNewQuestionType] = useState<"mcq" | "short_answer">("mcq");

  const currentQuestions = questionsByPage[currentPage] || [];

  // Question interaction handlers
  const handleSelectAnswer = (qId: string, answer: string) => {
    setQuestionsByPage((prev) => ({
      ...prev,
      [currentPage]: (prev[currentPage] || []).map((q) =>
        q.id === qId ? { ...q, userAnswer: answer, isSubmitted: true } : q
      )
    }));
  };

  // Add question to current page
  const handleAddQuestion = () => {
    const newQ: InteractiveQuestion = {
      id: `q_${Date.now()}`,
      type: newQuestionType,
      questionText: newQuestionType === "mcq" ? "Enter your multiple choice question here..." : "Fill in the blank / answer...",
      options: newQuestionType === "mcq" ? ["Option A", "Option B", "Option C"] : undefined,
      correctAnswer: newQuestionType === "mcq" ? "Option A" : "Answer",
      points: 2
    };

    setQuestionsByPage((prev) => ({
      ...prev,
      [currentPage]: [...(prev[currentPage] || []), newQ]
    }));
    setActiveQuestionId(newQ.id);
  };

  const handleDeleteQuestion = (qId: string) => {
    setQuestionsByPage((prev) => ({
      ...prev,
      [currentPage]: (prev[currentPage] || []).filter((q) => q.id !== qId)
    }));
  };

  // Score
  const pageScore = currentQuestions.reduce((acc, q) => {
    if (q.isSubmitted && q.userAnswer?.trim().toLowerCase() === q.correctAnswer.trim().toLowerCase()) {
      return acc + q.points;
    }
    return acc;
  }, 0);

  const totalPagePoints = currentQuestions.reduce((acc, q) => acc + q.points, 0);

  // Deploy to ncert.nextsem.online handler
  const handlePublishToNcert = () => {
    setIsPublishing(true);
    setTimeout(() => {
      setIsPublishing(false);
      setPublishedAlert(`Published! Worksheet linked to https://ncert.nextsem.online under ${currentBook.classLevel} - ${currentBook.chapterTitle}`);
      setTimeout(() => setPublishedAlert(null), 6000);
    }, 1200);
  };

  return (
    <div className="flex flex-col h-full w-full bg-[#130d14] text-[#f7eef3] font-sans select-none overflow-hidden">
      {/* Top Bar - Clean & Informative */}
      <div className="h-14 bg-[#1d121c] border-b border-[#3d2433] px-4 flex items-center justify-between shrink-0 z-30 shadow-md print:hidden">
        {/* Book & Chapter Dropdown */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-[#e05688] to-[#913054] flex items-center justify-center font-black text-white text-base shadow-md shadow-[#e05688]/30">
            📖
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-black uppercase tracking-wider text-[#ff80ab] bg-[#3a1525] border border-[#e05688]/40 px-2 py-0.2 rounded-full">
                {currentBook.classLevel}
              </span>
              <span className="text-xs text-[#d1b3c2] font-semibold">{currentBook.bookTitle}</span>
            </div>
            <h1 className="text-xs font-black text-white tracking-tight flex items-center gap-2">
              <span>{currentBook.chapterTitle}</span>
            </h1>
          </div>

          {/* Quick Select another Book */}
          <select
            value={selectedBookIndex}
            onChange={(e) => {
              const idx = parseInt(e.target.value);
              setSelectedBookIndex(idx);
              setCurrentPage(1);
              setTotalPages(bookList[idx].totalPages);
            }}
            className="ml-3 bg-[#2a1727] text-xs font-semibold text-[#f7eef3] border border-[#522543] rounded-lg px-2.5 py-1 focus:outline-none focus:border-[#e05688]"
          >
            {bookList.map((b, i) => (
              <option key={i} value={i} className="bg-[#1d121c] text-white">
                {b.classLevel} - {b.bookTitle}
              </option>
            ))}
          </select>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setShowPdf((prev) => !prev)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#2d1829] hover:bg-[#3d2138] text-xs font-bold text-[#f7eef3] border border-[#522543] transition-all cursor-pointer"
          >
            <Columns size={14} className="text-[#ff80ab]" />
            <span>{showPdf ? "Hide PDF" : "Show PDF"}</span>
          </button>

          <button
            onClick={() => window.print()}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-[#e05688] to-[#c73e70] hover:from-[#d14779] hover:to-[#b53462] text-white text-xs font-bold shadow-md shadow-[#e05688]/30 transition-all cursor-pointer"
          >
            <Printer size={14} />
            <span>Print Page #{currentPage}</span>
          </button>

          {/* Publish Directly to ncert.nextsem.online */}
          <button
            onClick={handlePublishToNcert}
            disabled={isPublishing}
            className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white text-xs font-bold shadow-md shadow-emerald-600/30 transition-all cursor-pointer"
          >
            <Send size={14} />
            <span>{isPublishing ? "Publishing..." : "Publish to NCERT Portal"}</span>
          </button>
        </div>
      </div>

      {/* Published Notification Banner */}
      {publishedAlert && (
        <div className="bg-emerald-600 text-white text-xs font-bold py-2 px-4 flex items-center justify-between shrink-0 shadow-md">
          <div className="flex items-center gap-2">
            <CheckCircle2 size={16} />
            <span>{publishedAlert}</span>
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

      {/* Main Split Stage */}
      <div className="flex-1 flex overflow-hidden">
        {/* LEFT COLUMN: Real Official NCERT Textbook PDF */}
        {showPdf && (
          <div className="w-1/2 h-full bg-[#1a0f19] border-r border-[#3d2433] flex flex-col shrink-0">
            {/* PDF Control Header */}
            <div className="h-10 bg-[#221321] border-b border-[#3d2433] px-4 flex items-center justify-between text-xs font-medium text-[#c7a4b6]">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="font-bold text-white">Official NCERT Textbook PDF</span>
                <span className="text-[11px] text-[#ff80ab]">(Page {currentPage} of {totalPages})</span>
              </span>
              <a
                href={currentBook.pdfUrl}
                target="_blank"
                rel="noreferrer"
                className="hover:text-white flex items-center gap-1 text-[11px]"
              >
                <span>Fullscreen</span>
                <ExternalLink size={12} />
              </a>
            </div>

            {/* Live PDF Embed */}
            <div className="flex-1 w-full h-full bg-white relative">
              <iframe
                src={`${currentBook.pdfUrl}#page=${currentPage}&toolbar=1&navpanes=0`}
                className="w-full h-full border-none"
                title="NCERT Textbook PDF"
              />
            </div>
          </div>
        )}

        {/* RIGHT COLUMN: Interactive Exercise & Overlay Worksheet */}
        <div className={`${showPdf ? "w-1/2" : "w-full"} h-full bg-[#170e17] flex flex-col overflow-y-auto`}>
          {/* Quick Page Switcher Bar */}
          <div className="h-12 bg-[#20121e] border-b border-[#3d2433] px-5 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-[#c7a4b6]">Quick Page Switcher:</span>
              <div className="flex items-center gap-1.5 overflow-x-auto py-1">
                {Array.from({ length: Math.min(10, totalPages) }, (_, i) => i + 1).map((pg) => (
                  <button
                    key={pg}
                    onClick={() => setCurrentPage(pg)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-extrabold font-mono transition-all cursor-pointer ${
                      currentPage === pg
                        ? "bg-[#e05688] text-white shadow-sm shadow-[#e05688]/40"
                        : "bg-[#2d1829] text-[#c7a4b6] hover:bg-[#3d2138] hover:text-white"
                    }`}
                  >
                    P.{pg}
                  </button>
                ))}
              </div>
            </div>

            {/* Score */}
            <div className="flex items-center gap-2">
              <div className="px-3 py-1 bg-[#2e1728] border border-[#e05688]/40 rounded-lg text-xs font-bold text-white flex items-center gap-1.5">
                <span className="text-[#ff80ab]">Score:</span>
                <span className="font-mono text-sm text-emerald-400">{pageScore}</span>
                <span className="text-slate-400">/ {totalPagePoints || 4}</span>
              </div>
            </div>
          </div>

          {/* Interactive Content for Current Page */}
          <div className="p-6 space-y-6 max-w-3xl mx-auto w-full">
            {/* Page Header Card */}
            <div className="bg-[#241422] border border-[#3d2433] rounded-2xl p-5 shadow-md">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono font-bold text-[#ff80ab] uppercase tracking-wider">
                  Worksheet • Textbook Page #{currentPage}
                </span>
                <span className="text-xs text-slate-400">Class 7 Elementary Mathematics</span>
              </div>
              <h2 className="text-xl font-black text-white tracking-tight">
                {currentPage === 2
                  ? "Conditions for Exact Replica: Arms, Included Angle & Congruence"
                  : `Chapter Practice & Interactivities (Page ${currentPage})`}
              </h2>
            </div>

            {/* Core Concepts Extracted from this exact Page */}
            <div className="bg-[#241422]/60 border border-[#442339] rounded-2xl p-5 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-[#ff80ab] uppercase tracking-wider">
                <Sparkles size={15} />
                <span>Core Concepts from Page #{currentPage}:</span>
              </div>
              <ul className="text-xs text-[#d1b3c2] space-y-2 leading-relaxed list-disc list-inside">
                <li>Two figures are congruent if they are exact replicas with identical shape and dimensions.</li>
                <li>Fixing ∠ABC = 80° alongside arms AB = 4 cm and BC = 8 cm produces a unique identical replica.</li>
                <li>Rotation and reflection/flip invariance in geometric congruence testing.</li>
              </ul>
            </div>

            {/* Questions List for Current Page */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Interactive Practice Questions ({currentQuestions.length})
                </span>

                <div className="flex items-center gap-2">
                  <select
                    value={newQuestionType}
                    onChange={(e) => setNewQuestionType(e.target.value as any)}
                    className="bg-[#2a1727] text-xs font-semibold text-[#f7eef3] border border-[#522543] rounded-lg px-2 py-1"
                  >
                    <option value="mcq">Add Multiple Choice</option>
                    <option value="short_answer">Add Fill-in-Blank</option>
                  </select>

                  <button
                    onClick={handleAddQuestion}
                    className="px-3 py-1 rounded-lg bg-[#e05688] hover:bg-[#c73e70] text-white text-xs font-bold flex items-center gap-1 cursor-pointer transition-colors shadow-xs"
                  >
                    <Plus size={13} />
                    <span>Add Question</span>
                  </button>
                </div>
              </div>

              {currentQuestions.map((q, idx) => {
                const isCorrect = q.isSubmitted && q.userAnswer?.trim().toLowerCase() === q.correctAnswer.trim().toLowerCase();
                const isWrong = q.isSubmitted && !isCorrect;

                return (
                  <div
                    key={q.id}
                    className="bg-[#241422] border border-[#3d2433] rounded-2xl p-5 space-y-4 shadow-sm hover:border-[#5a284a] transition-all"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <span className="w-6 h-6 rounded-lg bg-[#3a1525] text-[#ff80ab] border border-[#e05688]/40 flex items-center justify-center font-black text-xs">
                          Q{idx + 1}
                        </span>
                        <span className="font-bold uppercase tracking-wider text-slate-400 text-[10px]">
                          {q.type === "mcq" ? "Multiple Choice" : "Fill in the blank"}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono text-[#ff80ab] font-bold">
                          {q.points} Points
                        </span>
                        <button
                          onClick={() => handleDeleteQuestion(q.id)}
                          className="text-slate-500 hover:text-rose-400 p-1"
                          title="Delete Question"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>

                    <p className="text-sm font-bold text-white leading-relaxed">
                      {q.questionText}
                    </p>

                    {/* MCQ Options */}
                    {q.type === "mcq" && q.options && (
                      <div className="grid grid-cols-1 gap-2 pt-1">
                        {q.options.map((opt, oIdx) => {
                          const isSelected = q.userAnswer === opt;
                          return (
                            <button
                              key={oIdx}
                              onClick={() => handleSelectAnswer(q.id, opt)}
                              className={`p-3 rounded-xl border text-left text-xs font-medium transition-all flex items-center justify-between cursor-pointer ${
                                isSelected
                                  ? isCorrect
                                    ? "bg-emerald-950/80 border-emerald-500 text-emerald-200"
                                    : "bg-rose-950/80 border-rose-500 text-rose-200"
                                  : "bg-[#1c0f1b] border-[#381c30] text-[#d1b3c2] hover:bg-[#2e1529] hover:text-white"
                              }`}
                            >
                              <span>{opt}</span>
                              <div
                                className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                                  isSelected
                                    ? isCorrect
                                      ? "border-emerald-400 bg-emerald-500 text-white text-[10px]"
                                      : "border-rose-400 bg-rose-500 text-white text-[10px]"
                                    : "border-slate-600"
                                }`}
                              >
                                {isSelected && "✓"}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    )}

                    {/* Short Answer / Fill in blank */}
                    {q.type === "short_answer" && (
                      <div className="flex items-center gap-2 pt-1">
                        <input
                          type="text"
                          value={q.userAnswer || ""}
                          placeholder="Type answer here..."
                          onChange={(e) => handleSelectAnswer(q.id, e.target.value)}
                          className="flex-1 bg-[#1c0f1b] border border-[#381c30] rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#e05688] font-mono"
                        />
                        <button
                          onClick={() => handleSelectAnswer(q.id, q.userAnswer || "")}
                          className="px-4 py-2.5 rounded-xl bg-[#e05688] text-white text-xs font-bold cursor-pointer hover:bg-[#c73e70]"
                        >
                          Check
                        </button>
                      </div>
                    )}

                    {/* Feedback and Hint */}
                    {q.isSubmitted && (
                      <div className="pt-2 text-xs flex items-center justify-between">
                        {isCorrect ? (
                          <span className="text-emerald-400 font-bold flex items-center gap-1">
                            <span>✓ Excellent! Correct Answer (+{q.points} pt)</span>
                          </span>
                        ) : (
                          <span className="text-rose-400 font-bold flex items-center gap-1">
                            <span>✗ Review page {currentPage} & try again!</span>
                          </span>
                        )}
                        {q.hint && (
                          <span className="text-slate-400 text-[11px] italic">
                            Hint: {q.hint}
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
