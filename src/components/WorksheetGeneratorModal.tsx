"use client";

import React, { useState } from "react";
import {
  Sparkles,
  BookOpen,
  Send,
  CheckCircle2,
  Clock,
  Layers,
  FileText,
  AlertCircle,
  RefreshCw,
  FolderOpen,
} from "lucide-react";

interface SubjectOption {
  id: string;
  name: string;
  chapters: { num: number; title: string; pdfCode?: string }[];
}

const CLASS_OPTIONS: { id: string; label: string; subjects: SubjectOption[] }[] = [
  {
    id: "class-10",
    label: "Class 10 (Secondary)",
    subjects: [
      {
        id: "science",
        name: "Science (English Medium)",
        chapters: [
          { num: 1, title: "Chemical Reactions and Equations", pdfCode: "jesc101.pdf" },
          { num: 2, title: "Acids, Bases and Salts", pdfCode: "jesc102.pdf" },
          { num: 3, title: "Metals and Non-metals", pdfCode: "jesc103.pdf" },
          { num: 4, title: "Carbon and its Compounds", pdfCode: "jesc104.pdf" },
          { num: 5, title: "Life Processes", pdfCode: "jesc105.pdf" },
          { num: 6, title: "Control and Coordination", pdfCode: "jesc106.pdf" },
        ],
      },
      {
        id: "vigyan",
        name: "विज्ञान (Hindi Medium Vigyan)",
        chapters: [
          { num: 1, title: "रासायनिक अभिक्रियाएं एवं समीकरण", pdfCode: "jhsc101.pdf" },
          { num: 2, title: "अम्ल, क्षारक एवं लवण", pdfCode: "jhsc102.pdf" },
          { num: 3, title: "धातु एवं अधातु", pdfCode: "jhsc103.pdf" },
          { num: 4, title: "कार्बन एवं उसके यौगिक", pdfCode: "jhsc104.pdf" },
          { num: 5, title: "जैव प्रक्रम", pdfCode: "jhsc105.pdf" },
        ],
      },
      {
        id: "maths",
        name: "Mathematics (English)",
        chapters: [
          { num: 1, title: "Real Numbers", pdfCode: "jemh101.pdf" },
          { num: 2, title: "Polynomials", pdfCode: "jemh102.pdf" },
          { num: 3, title: "Pair of Linear Equations in Two Variables", pdfCode: "jemh103.pdf" },
        ],
      },
    ],
  },
  {
    id: "class-11",
    label: "Class 11 (Sr. Secondary)",
    subjects: [
      {
        id: "accountancy",
        name: "Accountancy (Financial Accounting-I)",
        chapters: [
          { num: 1, title: "Introduction to Accounting", pdfCode: "keac101.pdf" },
          { num: 17, title: "Rectification of Errors", pdfCode: "keac117.pdf" },
        ],
      },
      {
        id: "history",
        name: "History (Themes in World History)",
        chapters: [
          { num: 1, title: "Writing and City Life", pdfCode: "kehs101.pdf" },
        ],
      },
      {
        id: "chemistry",
        name: "Chemistry Part 1",
        chapters: [
          { num: 1, title: "Some Basic Concepts of Chemistry", pdfCode: "kech101.pdf" },
        ],
      },
    ],
  },
  {
    id: "class-12",
    label: "Class 12 (Sr. Secondary)",
    subjects: [
      {
        id: "history",
        name: "History (Bharatiya Itihas ke kuchh Vishay)",
        chapters: [
          { num: 1, title: "Theme 1: Bricks, Beads & Bones", pdfCode: "lhhs101.pdf" },
        ],
      },
      {
        id: "chemistry",
        name: "Chemistry Part 1",
        chapters: [
          { num: 7, title: "Alcohols, Phenols and Ethers", pdfCode: "lech107.pdf" },
        ],
      },
    ],
  },
  {
    id: "class-09",
    label: "Class 9",
    subjects: [
      {
        id: "science",
        name: "Science (English)",
        chapters: [
          { num: 1, title: "Matter in Our Surroundings", pdfCode: "iesc101.pdf" },
        ],
      },
      {
        id: "vigyan",
        name: "विज्ञान (Hindi)",
        chapters: [
          { num: 1, title: "हमारे आस-पास के पदार्थ", pdfCode: "ihsc101.pdf" },
        ],
      },
    ],
  },
  {
    id: "class-01",
    label: "Class 1 (Foundation)",
    subjects: [
      {
        id: "mridang",
        name: "English Mridang",
        chapters: [
          { num: 1, title: "Two Little Hands", pdfCode: "aemr101.pdf" },
        ],
      },
      {
        id: "sarangi",
        name: "Hindi Sarangi",
        chapters: [
          { num: 1, title: "मीना का परिवार", pdfCode: "ahsr101.pdf" },
        ],
      },
    ],
  },
];

export default function WorksheetGeneratorModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const [selectedClassId, setSelectedClassId] = useState(CLASS_OPTIONS[0].id);
  const currentClass = CLASS_OPTIONS.find((c) => c.id === selectedClassId) || CLASS_OPTIONS[0];

  const [selectedSubjectId, setSelectedSubjectId] = useState(currentClass.subjects[0]?.id || "");
  const currentSubject =
    currentClass.subjects.find((s) => s.id === selectedSubjectId) || currentClass.subjects[0];

  const [selectedChapterNum, setSelectedChapterNum] = useState(
    currentSubject?.chapters[0]?.num || 1
  );
  const currentChapter =
    currentSubject?.chapters.find((ch) => ch.num === selectedChapterNum) ||
    currentSubject?.chapters[0];

  const [customTitle, setCustomTitle] = useState("");
  const [customNotes, setCustomNotes] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [lastSavedId, setLastSavedId] = useState("");

  if (!isOpen) return null;

  const handleClassChange = (newClassId: string) => {
    setSelectedClassId(newClassId);
    const cls = CLASS_OPTIONS.find((c) => c.id === newClassId);
    if (cls && cls.subjects.length > 0) {
      setSelectedSubjectId(cls.subjects[0].id);
      setSelectedChapterNum(cls.subjects[0].chapters[0]?.num || 1);
    }
  };

  const handleSubjectChange = (newSubjId: string) => {
    setSelectedSubjectId(newSubjId);
    const subj = currentClass.subjects.find((s) => s.id === newSubjId);
    if (subj && subj.chapters.length > 0) {
      setSelectedChapterNum(subj.chapters[0].num);
    }
  };

  const handleSaveAndTrigger = async () => {
    setIsSubmitting(true);
    setSubmitSuccess(false);

    try {
      const payload = {
        classGrade: currentClass.label,
        subject: currentSubject.name,
        chapterNumber: selectedChapterNum.toString(),
        chapterTitle: customTitle || currentChapter?.title || `Chapter ${selectedChapterNum}`,
        sourcePdf: currentChapter?.pdfCode || "",
        notes: customNotes,
        requestedBy: "Er. Manoj (GUI Studio)",
      };

      const res = await fetch("/api/queue-worksheet", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (data.success) {
        setSubmitSuccess(true);
        setLastSavedId(data.request?.id || "Saved");
      } else {
        alert("Error saving: " + data.error);
      }
    } catch (err: any) {
      alert("Failed to submit request: " + err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md p-4 animate-in fade-in duration-200">
      <div className="bg-[#0b1329] border border-cyan-500/30 rounded-2xl w-full max-w-2xl overflow-hidden shadow-[0_0_50px_rgba(6,182,212,0.15)] flex flex-col">
        {/* Modal Header */}
        <div className="px-6 py-5 border-b border-slate-800 flex items-center justify-between bg-slate-900/60">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-600 to-emerald-500 flex items-center justify-center text-white shadow-lg shadow-cyan-500/20">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                Worksheet & Interleaved Workbook Studio
                <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                  AI Auto-Gen
                </span>
              </h2>
              <p className="text-xs text-slate-400">
                Select Class, Subject & Chapter. As soon as you save, AI triggers the generator!
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-white flex items-center justify-center transition-colors"
          >
            ✕
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-5 overflow-y-auto max-h-[75vh]">
          {submitSuccess ? (
            <div className="p-6 rounded-xl bg-emerald-950/40 border border-emerald-500/40 text-center space-y-3">
              <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto animate-bounce" />
              <h3 className="text-base font-bold text-white">Worksheet Order Saved Successfully!</h3>
              <p className="text-xs text-slate-300 max-w-md mx-auto">
                Request <span className="font-mono text-cyan-300">{lastSavedId}</span> has been queued.
                The Antigravity AI Assistant has detected your order and is ready to generate the A4
                facing workbook with Laser-Sharp printing rules.
              </p>
              <div className="pt-3 flex justify-center gap-3">
                <button
                  onClick={() => setSubmitSuccess(false)}
                  className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-200"
                >
                  Create Another
                </button>
                <button
                  onClick={onClose}
                  className="px-5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-xs font-semibold text-white shadow-lg shadow-emerald-600/30"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* Step 1: Select Class */}
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-2 flex items-center gap-1.5">
                  <span className="w-4 h-4 rounded-full bg-cyan-500/20 text-cyan-400 flex items-center justify-center text-[10px]">
                    1
                  </span>
                  Select Class / Standard
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {CLASS_OPTIONS.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => handleClassChange(c.id)}
                      className={`px-3 py-2.5 rounded-xl border text-xs font-medium text-left transition-all ${
                        selectedClassId === c.id
                          ? "bg-cyan-500/20 border-cyan-400 text-cyan-300 shadow-md shadow-cyan-500/10"
                          : "bg-slate-900/60 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200"
                      }`}
                    >
                      {c.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 2: Select Subject */}
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-2 flex items-center gap-1.5">
                  <span className="w-4 h-4 rounded-full bg-cyan-500/20 text-cyan-400 flex items-center justify-center text-[10px]">
                    2
                  </span>
                  Select Subject
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {currentClass.subjects.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => handleSubjectChange(s.id)}
                      className={`p-3 rounded-xl border text-left transition-all ${
                        selectedSubjectId === s.id
                          ? "bg-indigo-500/20 border-indigo-400 text-indigo-300 shadow-md shadow-indigo-500/10"
                          : "bg-slate-900/60 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200"
                      }`}
                    >
                      <div className="text-xs font-bold text-white">{s.name}</div>
                      <div className="text-[10px] text-slate-400 mt-0.5">
                        {s.chapters.length} pre-mapped NCERT chapters
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 3: Select Chapter */}
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-2 flex items-center gap-1.5">
                  <span className="w-4 h-4 rounded-full bg-cyan-500/20 text-cyan-400 flex items-center justify-center text-[10px]">
                    3
                  </span>
                  Select Chapter / Topic
                </label>
                <select
                  value={selectedChapterNum}
                  onChange={(e) => setSelectedChapterNum(parseInt(e.target.value))}
                  className="w-full bg-slate-900/90 border border-slate-700 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-400 transition-colors"
                >
                  {currentSubject.chapters.map((ch) => (
                    <option key={ch.num} value={ch.num}>
                      Chapter {ch.num}: {ch.title} ({ch.pdfCode || "NCERT PDF"})
                    </option>
                  ))}
                </select>
              </div>

              {/* Optional Custom Topic / Instructions */}
              <div className="space-y-3 pt-2 border-t border-slate-800/80">
                <div>
                  <label className="text-[11px] font-semibold text-slate-400 block mb-1">
                    Custom Topic / Chapter Title Override (Optional):
                  </label>
                  <input
                    type="text"
                    placeholder={currentChapter?.title || "e.g. Chemical Reactions and Equations"}
                    value={customTitle}
                    onChange={(e) => setCustomTitle(e.target.value)}
                    className="w-full bg-slate-900/60 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-semibold text-slate-400 block mb-1">
                    Special Teacher Notes / Questions Focus:
                  </label>
                  <textarea
                    rows={2}
                    placeholder="e.g. Include 10-year CBSE Board questions, ensure Hindi Noto Sans Devanagari font, 150-word ruled writing lines."
                    value={customNotes}
                    onChange={(e) => setCustomNotes(e.target.value)}
                    className="w-full bg-slate-900/60 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400 resize-none"
                  />
                </div>
              </div>
            </>
          )}
        </div>

        {/* Modal Footer */}
        {!submitSuccess && (
          <div className="px-6 py-4 border-t border-slate-800 bg-slate-900/80 flex items-center justify-between">
            <div className="text-[11px] text-slate-400 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Connected to AI Ecosystem Generator
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl text-xs font-medium text-slate-400 hover:text-white transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={isSubmitting}
                onClick={handleSaveAndTrigger}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 hover:from-cyan-400 hover:to-emerald-400 text-xs font-bold text-slate-950 flex items-center gap-2 shadow-lg shadow-cyan-500/20 disabled:opacity-50 transition-all cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" />
                    Save & Auto-Generate
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
