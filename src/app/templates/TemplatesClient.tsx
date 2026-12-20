"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  ExternalLink,
  Eye,
  FileText,
  Filter,
  LayoutTemplate,
  Search,
  X,
} from "lucide-react";
import { CLASS_OPTIONS, type ChapterRow, type SubjectRow } from "../HomeTabsClient";

export interface TemplateCard {
  id: string;
  subject: string;
  classes: string;
  folder: string;
  file: string;
  format: string;
  specs: string[];
  previewImg?: string;
}

type MediumFilter = "all" | "english" | "hindi" | "bilingual";

function extractDriveId(url?: string): string | null {
  if (!url) return null;
  const m = url.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/);
  return m ? m[1] : null;
}

function detectMedium(subj: SubjectRow, ch: ChapterRow): "english" | "hindi" | "bilingual" {
  const hay = `${subj.name} ${subj.subtitle} ${ch.num} ${ch.title} ${ch.detail}`.toLowerCase();
  if (
    hay.includes("bilingual") ||
    hay.includes("english + hindi") ||
    hay.includes("en + hi") ||
    hay.includes("top: english") ||
    (hay.includes("english") && (hay.includes("hindi") || hay.includes("हिन्दी")))
  ) {
    return "bilingual";
  }
  if (
    hay.includes("hindi") ||
    hay.includes("हिन्दी") ||
    hay.includes("vigyan") ||
    hay.includes("sarangi") ||
    hay.includes("veena") ||
    hay.includes("malhar") ||
    hay.includes("jigyasa") ||
    hay.includes("samaj") ||
    hay.includes("itihas")
  ) {
    return "hindi";
  }
  return "english";
}

function getTemplateFormatLabel(classId: string, subj: SubjectRow): string {
  const s = `${subj.name} ${subj.subtitle}`.toLowerCase();
  if (s.includes("sst") || s.includes("social")) {
    return "Bilingual Split A4 (Top: English, Bottom: हिन्दी) + Interactive";
  }
  if (s.includes("grewal") || s.includes("account")) {
    return "2-Up A4 / TS Grewal Exact Method";
  }
  if (s.includes("history")) {
    return "Full A4 / Bilingual 2-Split A4 + Spiral Cover";
  }
  if (classId.startsWith("bca") || classId.includes("ig")) {
    return "Duplex A4 Handwritten PYQ + Spiral Cover";
  }
  if (/^class-[1-5]$/.test(classId)) {
    return "2-Up Kawaii A4 (Girl Bubu + Boy Dudu)";
  }
  return "Universal A4 Workbook (QR + NCERT Snip + Working Box)";
}

export default function TemplatesClient({ templates }: { templates: TemplateCard[] }) {
  const [activeTab, setActiveTab] = useState<"pdfs" | "formats">("pdfs");
  const [selectedClass, setSelectedClass] = useState<string>("all");
  const [mediumFilter, setMediumFilter] = useState<MediumFilter>("all");
  const [onlyReady, setOnlyReady] = useState<boolean>(true);
  const [search, setSearch] = useState<string>("");
  const [previewPdf, setPreviewPdf] = useState<{
    title: string;
    driveId: string;
    driveUrl: string;
    medium: string;
  } | null>(null);

  const filteredClasses = useMemo(() => {
    const q = search.trim().toLowerCase();
    return CLASS_OPTIONS.filter((c) => selectedClass === "all" || c.id === selectedClass)
      .map((c) => {
        const subjects = c.subjects
          .map((s) => {
            const chapters = s.chapters.filter((ch) => {
              const driveId = extractDriveId(ch.url);
              if (onlyReady && !driveId) return false;
              const med = detectMedium(s, ch);
              if (mediumFilter !== "all" && med !== mediumFilter && med !== "bilingual") {
                return false;
              }
              if (!q) return true;
              const hay = `${c.badgeLabel} ${s.name} ${s.subtitle} ${ch.num} ${ch.title} ${ch.detail}`.toLowerCase();
              return hay.includes(q);
            });
            return { ...s, chapters };
          })
          .filter((s) => (onlyReady ? s.chapters.length > 0 : s.chapters.length > 0 || !q));
        return { ...c, subjects };
      })
      .filter((c) => c.subjects.length > 0);
  }, [selectedClass, mediumFilter, onlyReady, search]);

  const totalReadyPdfs = useMemo(() => {
    let count = 0;
    for (const c of CLASS_OPTIONS) {
      for (const s of c.subjects) {
        for (const ch of s.chapters) {
          if (extractDriveId(ch.url)) count++;
        }
      }
    }
    return count;
  }, []);

  return (
    <main className="min-h-screen bg-[#080c14] text-slate-100 px-4 py-6 sm:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4 mb-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-emerald-400">
              NextSem Template &amp; PDF Directory
            </p>
            <h1 className="text-2xl sm:text-3xl font-black mt-1">
              Class-Wise Bilingual PDF Templates &amp; Booklets
            </h1>
            <p className="text-sm text-slate-400 mt-1">
              Har class aur har subject ke English, हिन्दी aur Bilingual PDFs ek hi jagah view aur print karein ({totalReadyPdfs} Drive PDFs live).
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveTab("pdfs")}
              className={`inline-flex items-center gap-2 min-h-[42px] px-4 rounded-lg text-sm font-bold transition-colors ${
                activeTab === "pdfs"
                  ? "bg-emerald-600 text-white"
                  : "bg-slate-800 text-slate-300 hover:bg-slate-700"
              }`}
            >
              <FileText className="w-4 h-4" />
              All Class PDFs
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("formats")}
              className={`inline-flex items-center gap-2 min-h-[42px] px-4 rounded-lg text-sm font-bold transition-colors ${
                activeTab === "formats"
                  ? "bg-emerald-600 text-white"
                  : "bg-slate-800 text-slate-300 hover:bg-slate-700"
              }`}
            >
              <LayoutTemplate className="w-4 h-4" />
              Format Specs ({templates.length})
            </button>
            <Link
              href="/"
              className="inline-flex items-center justify-center min-h-[42px] px-4 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-bold transition-colors"
            >
              ← Back to Portal
            </Link>
          </div>
        </div>

        {activeTab === "pdfs" ? (
          <>
            {/* Class Filter Pills */}
            <div className="flex flex-wrap gap-2 mb-4">
              <button
                type="button"
                onClick={() => setSelectedClass("all")}
                className={`px-3 py-1.5 rounded-lg text-xs font-extrabold border transition-colors ${
                  selectedClass === "all"
                    ? "bg-emerald-500 text-slate-950 border-emerald-400"
                    : "bg-slate-900 text-slate-300 border-slate-700 hover:border-slate-500"
                }`}
              >
                All Classes
              </button>
              {CLASS_OPTIONS.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setSelectedClass(c.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-extrabold border transition-colors ${
                    selectedClass === c.id
                      ? "bg-emerald-500 text-slate-950 border-emerald-400"
                      : "bg-slate-900 text-slate-300 border-slate-700 hover:border-slate-500"
                  }`}
                >
                  {c.badgeLabel}
                </button>
              ))}
            </div>

            {/* Search & Medium Filters */}
            <div className="flex flex-wrap items-center gap-3 mb-6 bg-slate-900/70 border border-slate-800 rounded-xl p-3">
              <div className="relative flex-1 min-w-[220px]">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search subject, chapter, topic (e.g., Maths, SST, History, Ch 8)..."
                  className="w-full pl-9 pr-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div className="flex items-center gap-1.5">
                <Filter className="w-4 h-4 text-slate-400 mr-1" />
                {(["all", "english", "hindi", "bilingual"] as MediumFilter[]).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMediumFilter(m)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold capitalize border transition-colors ${
                      mediumFilter === m
                        ? "bg-sky-500 text-slate-950 border-sky-400"
                        : "bg-slate-950 text-slate-300 border-slate-700 hover:border-slate-500"
                    }`}
                  >
                    {m === "hindi" ? "हिन्दी" : m === "bilingual" ? "EN + हिन्दी" : m}
                  </button>
                ))}
              </div>

              <label className="inline-flex items-center gap-2 text-xs font-bold text-slate-300 cursor-pointer select-none px-2">
                <input
                  type="checkbox"
                  checked={onlyReady}
                  onChange={(e) => setOnlyReady(e.target.checked)}
                  className="rounded accent-emerald-500 w-4 h-4"
                />
                Sirf Ready PDFs dikhayein
              </label>
            </div>

            {/* Class & Subject PDF Cards */}
            {filteredClasses.length === 0 ? (
              <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-10 text-center text-slate-400">
                Is filter mein koi PDF match nahi hua. Filter change karke dekhein.
              </div>
            ) : (
              <div className="space-y-8">
                {filteredClasses.map((cls) => (
                  <section key={cls.id}>
                    <div className="flex items-center gap-3 mb-3">
                      <span className="px-3 py-1 rounded-md bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-xs font-black uppercase tracking-wider">
                        {cls.badgeLabel}
                      </span>
                      <span className="text-xs text-slate-400 font-semibold">
                        {cls.subjects.length} subject(s)
                      </span>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                      {cls.subjects.map((subj) => (
                        <div
                          key={subj.id}
                          className="rounded-xl border border-slate-800 bg-slate-900/75 p-4 flex flex-col gap-3"
                        >
                          <div className="flex items-start justify-between gap-2 border-b border-slate-800 pb-2.5">
                            <div>
                              <h2 className="text-base font-extrabold text-white flex items-center gap-2">
                                <BookOpen className="w-4 h-4 text-emerald-400 shrink-0" />
                                {subj.name}
                              </h2>
                              <p className="text-xs text-slate-400 mt-0.5">{subj.subtitle}</p>
                            </div>
                            <span className="text-[11px] font-bold px-2 py-1 rounded bg-slate-800 text-slate-300 border border-slate-700 shrink-0">
                              {getTemplateFormatLabel(cls.id, subj).split(" ")[0]} Format
                            </span>
                          </div>

                          <div className="text-[11px] text-emerald-300/90 font-semibold bg-emerald-950/30 border border-emerald-900/40 rounded-md px-2.5 py-1.5">
                            Template: {getTemplateFormatLabel(cls.id, subj)}
                          </div>

                          <div className="space-y-2">
                            {subj.chapters.map((ch, idx) => {
                              const driveId = extractDriveId(ch.url);
                              const med = detectMedium(subj, ch);
                              const medLabel =
                                med === "bilingual"
                                  ? "EN + हिन्दी"
                                  : med === "hindi"
                                    ? "हिन्दी"
                                    : "English";
                              const medBadgeCls =
                                med === "bilingual"
                                  ? "bg-purple-500/20 text-purple-300 border-purple-500/40"
                                  : med === "hindi"
                                    ? "bg-amber-500/20 text-amber-300 border-amber-500/40"
                                    : "bg-sky-500/20 text-sky-300 border-sky-500/40";

                              return (
                                <div
                                  key={`${subj.id}-${idx}`}
                                  className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-slate-950/80 border border-slate-800 px-3 py-2"
                                >
                                  <div className="min-w-0 flex-1">
                                    <div className="flex items-center gap-2 flex-wrap">
                                      <span className="text-xs font-black text-emerald-400">
                                        {ch.num}
                                      </span>
                                      <span className="text-xs font-bold text-slate-100 truncate">
                                        {ch.title}
                                      </span>
                                      <span
                                        className={`text-[10px] font-extrabold px-1.5 py-0.5 rounded border ${medBadgeCls}`}
                                      >
                                        {medLabel}
                                      </span>
                                    </div>
                                    <p className="text-[11px] text-slate-400 truncate mt-0.5">
                                      {ch.detail}
                                    </p>
                                  </div>

                                  {driveId ? (
                                    <div className="flex items-center gap-1.5 shrink-0">
                                      <button
                                        type="button"
                                        onClick={() =>
                                          setPreviewPdf({
                                            title: `${cls.badgeLabel} • ${subj.name} — ${ch.num}: ${ch.title}`,
                                            driveId,
                                            driveUrl: ch.url!,
                                            medium: medLabel,
                                          })
                                        }
                                        className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-colors"
                                      >
                                        <Eye className="w-3.5 h-3.5" />
                                        View PDF
                                      </button>
                                      <a
                                        href={ch.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1 px-2 py-1.5 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition-colors"
                                        title="Open in Google Drive"
                                      >
                                        <ExternalLink className="w-3.5 h-3.5" />
                                      </a>
                                    </div>
                                  ) : (
                                    <span className="text-[11px] font-semibold text-slate-500 px-2">
                                      Planned
                                    </span>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                ))}
              </div>
            )}
          </>
        ) : (
          /* Format Specs Tab */
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {templates.map((tpl) => (
              <div
                key={tpl.id}
                className="rounded-xl border border-slate-800 bg-slate-900/70 p-5 flex flex-col gap-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="inline-block text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                      {tpl.classes}
                    </span>
                    <h2 className="text-lg font-extrabold text-white mt-2">
                      {tpl.subject}
                    </h2>
                  </div>
                </div>

                <div className="text-xs space-y-1.5 bg-slate-950/70 border border-slate-800 rounded-lg p-3 font-mono">
                  <div>
                    <span className="text-slate-400">Folder: </span>
                    <span className="text-amber-300 break-all">{tpl.folder}</span>
                  </div>
                  <div>
                    <span className="text-slate-400">Template: </span>
                    <span className="text-sky-300 break-all">{tpl.file}</span>
                  </div>
                  <div>
                    <span className="text-slate-400">Format: </span>
                    <span className="text-emerald-300">{tpl.format}</span>
                  </div>
                </div>

                <ul className="text-sm text-slate-300 space-y-1.5 list-disc pl-5">
                  {tpl.specs.map((sp, i) => (
                    <li key={i}>{sp}</li>
                  ))}
                </ul>

                {tpl.previewImg && (
                  <div className="mt-auto pt-2">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                      Sample Output Preview
                    </p>
                    <div className="rounded-lg overflow-hidden border border-slate-700 bg-white">
                      <img
                        src={tpl.previewImg}
                        alt={`${tpl.subject} template preview`}
                        className="w-full h-auto object-contain max-h-[380px]"
                      />
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* In-Page PDF Viewer Modal */}
      {previewPdf && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6">
          <div className="w-full max-w-6xl h-[90vh] bg-slate-900 border border-slate-700 rounded-2xl overflow-hidden flex flex-col shadow-2xl">
            <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b border-slate-800 bg-slate-950">
              <div className="flex items-center gap-2 min-w-0">
                <FileText className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="text-sm font-extrabold text-white truncate">
                  {previewPdf.title}
                </span>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shrink-0">
                  {previewPdf.medium}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={previewPdf.driveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  Open in Drive
                </a>
                <button
                  type="button"
                  onClick={() => setPreviewPdf(null)}
                  className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-rose-600/20 hover:bg-rose-600/40 text-rose-300"
                  aria-label="Close PDF viewer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
            <iframe
              src={`/api/pdf-proxy?id=${encodeURIComponent(previewPdf.driveId)}&name=${encodeURIComponent(previewPdf.title.replace(/[^a-zA-Z0-9._-]/g, "_") + ".pdf")}`}
              className="w-full flex-1 bg-white"
              title={previewPdf.title}
            />
          </div>
        </div>
      )}
    </main>
  );
}
