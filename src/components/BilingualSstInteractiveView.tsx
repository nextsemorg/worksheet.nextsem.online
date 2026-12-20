"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, BookOpen, CheckCircle2, ChevronDown, ChevronUp, Eye, EyeOff, FileText, Printer } from "lucide-react";

export interface SstNoteSection {
  id: string;
  badge: string;
  enTitle: string;
  hiTitle: string;
  img: string;
  enCap: string;
  hiCap: string;
  enBullets: string[];
  hiBullets: string[];
}

export interface SstQuestionItem {
  id: string;
  num: string;
  en: string;
  hi: string;
  enAns: string;
  hiAns: string;
  img: string;
  enCap: string;
  hiCap: string;
}

interface Props {
  eyebrow: string;
  heading: string;
  studentPdfUrl: string;
  teacherPdfUrl: string;
  notes: SstNoteSection[];
  questions: SstQuestionItem[];
}

export default function BilingualSstInteractiveView({
  eyebrow,
  heading,
  studentPdfUrl,
  teacherPdfUrl,
  notes,
  questions,
}: Props) {
  const [tab, setTab] = useState<"all" | "notes" | "worksheet">("all");
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});

  const toggleAnswer = (id: string) => {
    setRevealed((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const allShown = questions.every((q) => revealed[q.id]);
  const toggleAll = () => {
    const nextState = !allShown;
    const map: Record<string, boolean> = {};
    for (const q of questions) map[q.id] = nextState;
    setRevealed(map);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="sticky top-0 z-30 border-b border-slate-800 bg-slate-950/95 backdrop-blur print:hidden">
        <div className="max-w-5xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-700 bg-slate-900 hover:bg-slate-800 text-xs font-bold"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>All Worksheets</span>
            </Link>
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-sky-400">{eyebrow}</div>
              <h1 className="text-sm sm:text-base font-extrabold text-white">{heading}</h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={toggleAll}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold cursor-pointer"
            >
              {allShown ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              <span>{allShown ? "Hide All Answers" : "Show All Answers"}</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-700 bg-slate-900 hover:bg-slate-800 text-xs font-bold cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>Print A4</span>
            </button>
            <a
              href={studentPdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold"
            >
              <FileText className="w-4 h-4" />
              <span>Student PDF</span>
            </a>
            <a
              href={teacherPdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-emerald-500/40 bg-emerald-950/60 hover:bg-emerald-900 text-emerald-300 text-xs font-bold"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Teacher Key PDF</span>
            </a>
          </div>
        </div>

        <div className="max-w-5xl mx-auto px-4 pb-2.5 flex items-center gap-2">
          {[
            { id: "all", label: `All (${notes.length} Notes + ${questions.length} Qs)` },
            { id: "notes", label: `Notes Only (${notes.length})` },
            { id: "worksheet", label: `Interactive Worksheet (Q1–Q${questions.length})` },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id as "all" | "notes" | "worksheet")}
              className={`px-3 py-1 rounded-full text-xs font-bold cursor-pointer transition-colors ${
                tab === t.id
                  ? "bg-sky-500 text-slate-950"
                  : "bg-slate-900 text-slate-300 border border-slate-800 hover:border-slate-600"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-6 space-y-6">
        {(tab === "all" || tab === "notes") && (
          <section className="space-y-5">
            <div className="flex items-center gap-2 text-sky-400 text-xs font-black uppercase tracking-wider">
              <BookOpen className="w-4 h-4" />
              <span>Bilingual Chapter Notes (Top: English · Bottom: हिन्दी)</span>
            </div>

            {notes.map((n) => (
              <article key={n.id} className="rounded-2xl border border-slate-800 bg-slate-900/70 overflow-hidden shadow-lg">
                <div className="p-4 sm:p-5 border-t-4 border-sky-500">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="px-2.5 py-0.5 rounded bg-sky-500/20 text-sky-300 border border-sky-500/30 text-[11px] font-extrabold">
                      {n.badge} · ENGLISH
                    </span>
                  </div>
                  <h2 className="text-base sm:text-lg font-extrabold text-white mb-3">{n.enTitle}</h2>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
                    <ul className="md:col-span-2 space-y-2 text-sm text-slate-200 list-disc pl-5">
                      {n.enBullets.map((b, i) => (
                        <li key={i}>{b}</li>
                      ))}
                    </ul>
                    <div className="rounded-xl border border-slate-700 bg-white p-2 text-center">
                      <img src={n.img} alt={n.enCap} className="w-full max-h-48 object-contain mx-auto rounded" />
                      <div className="text-[11px] font-bold text-slate-700 mt-1">{n.enCap}</div>
                    </div>
                  </div>
                </div>

                <div className="border-t border-dashed border-slate-700 bg-slate-950/60 py-1 text-center text-[11px] font-bold text-slate-400">
                  ✂ Bilingual Split — Top: English | Bottom: हिन्दी
                </div>

                <div className="p-4 sm:p-5 border-t-4 border-emerald-500">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="px-2.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[11px] font-extrabold">
                      {n.badge} · हिन्दी
                    </span>
                  </div>
                  <h2 className="text-base sm:text-lg font-extrabold text-white mb-3">{n.hiTitle}</h2>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
                    <ul className="md:col-span-2 space-y-2 text-sm text-slate-200 list-disc pl-5">
                      {n.hiBullets.map((b, i) => (
                        <li key={i}>{b}</li>
                      ))}
                    </ul>
                    <div className="rounded-xl border border-slate-700 bg-white p-2 text-center">
                      <img src={n.img} alt={n.hiCap} className="w-full max-h-48 object-contain mx-auto rounded" />
                      <div className="text-[11px] font-bold text-slate-700 mt-1">{n.hiCap}</div>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </section>
        )}

        {(tab === "all" || tab === "worksheet") && (
          <section className="space-y-5">
            <div className="flex items-center gap-2 text-emerald-400 text-xs font-black uppercase tracking-wider">
              <CheckCircle2 className="w-4 h-4" />
              <span>Interactive Practice Worksheet — Click Below Each Question to Reveal Answer</span>
            </div>

            {questions.map((q) => {
              const isOpen = !!revealed[q.id];
              return (
                <article key={q.id} className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4 sm:p-5 space-y-4 shadow-lg">
                  <div className="flex flex-col sm:flex-row gap-4 justify-between">
                    <div className="space-y-2.5 flex-1">
                      <div className="inline-block px-2.5 py-0.5 rounded bg-sky-500/20 text-sky-300 border border-sky-500/30 text-xs font-black">
                        {q.num} · ENGLISH &amp; हिन्दी
                      </div>
                      <p className="text-sm sm:text-base font-bold text-white leading-relaxed">{q.en}</p>
                      <p className="text-sm sm:text-base font-semibold text-emerald-200 leading-relaxed">{q.hi}</p>
                    </div>
                    <div className="w-full sm:w-44 shrink-0 rounded-xl border border-slate-700 bg-white p-2 text-center self-start">
                      <img src={q.img} alt={q.enCap} className="w-full max-h-28 object-contain mx-auto rounded" />
                      <div className="text-[10px] font-bold text-slate-700 mt-1">
                        {q.enCap} / {q.hiCap}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4 pt-1 print:block hidden">
                    <div className="border-b border-slate-500 h-4" />
                    <div className="border-b border-slate-500 h-4" />
                    <div className="border-b border-slate-500 h-4" />
                  </div>

                  <div className="pt-1 print:hidden">
                    <button
                      type="button"
                      onClick={() => toggleAnswer(q.id)}
                      className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold cursor-pointer transition-all ${
                        isOpen
                          ? "bg-slate-800 text-slate-200 border border-slate-700"
                          : "bg-emerald-600 hover:bg-emerald-500 text-white shadow-md shadow-emerald-950/50"
                      }`}
                    >
                      {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      <span>
                        {isOpen
                          ? "Hide Answer / उत्तर छिपाएँ"
                          : "Click here to get answer / उत्तर देखने के लिए यहाँ क्लिक करें"}
                      </span>
                    </button>
                  </div>

                  {isOpen && (
                    <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/40 p-4 space-y-2.5">
                      <div>
                        <div className="text-[11px] font-black uppercase text-sky-400 mb-0.5">English Answer</div>
                        <p className="text-sm text-slate-100 leading-relaxed">{q.enAns}</p>
                      </div>
                      <div className="border-t border-emerald-800/60 pt-2">
                        <div className="text-[11px] font-black uppercase text-emerald-400 mb-0.5">हिन्दी उत्तर</div>
                        <p className="text-sm text-emerald-100 leading-relaxed">{q.hiAns}</p>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </section>
        )}
      </main>
    </div>
  );
}
