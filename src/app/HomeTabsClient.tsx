"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import {
  Sparkles,
  Sun,
  Moon,
  BookOpen,
  PlusCircle,
  ChevronRight,
  ArrowLeft,
  Menu,
  X,
  ExternalLink,
  FileText,
  Clock,
  CheckCircle2,
  LayoutTemplate
} from "lucide-react";
import WorksheetGeneratorModal from "@/components/WorksheetGeneratorModal";

const DRIVE_ROOT = "https://drive.google.com/drive/folders/1YEr6b6qGpaRpYBgdItVr1VHmrOFWVgAq";
const DRIVE_CLASS_04 = "https://drive.google.com/drive/folders/14ugfobVsgQDMyJk4A1kGpx_Fn8ZDcah_";
const DRIVE_CLASS_07 = "https://drive.google.com/drive/folders/1LugBLictoPqPGwEQdadTmgIu4SSKRfxg";
const DRIVE_CLASS_09 = "https://drive.google.com/drive/folders/14fDDkABpVU-q62DPIfBT0h8B3pf3_d_Q";
const DRIVE_CLASS_11 = "https://drive.google.com/drive/folders/1xA9T6v3IaqfOH4LMGXjpZTLpqDCiQQ4Q";
const DRIVE_CLASS_12 = "https://drive.google.com/drive/folders/1ktWE0zhOpFpPMnAXostjai-o8Zs45nCr";

function getOfficialNcertCoverUrl(classId: string, subjectName: string): string | null {
  const numMatch = classId.match(/class-(\d+)/);
  if (!numMatch) return null;
  const c = Number(numMatch[1]);
  const s = subjectName.toLowerCase();
  const byClass: Record<number, Array<[RegExp, string]>> = {
    1: [[/english|mridang/, "aemr1"], [/math|joyful/, "aejm1"], [/hindi|sarangi/, "ahsr1"], [/urdu|shahnai/, "aush1"]],
    2: [[/english|mridang/, "bemr1"], [/math|joyful/, "bejm1"], [/hindi|sarangi/, "bhsr1"], [/urdu|shahnai/, "bush1"]],
    3: [[/english|santoor/, "cesa1"], [/math|mela/, "cemm1"], [/hindi|veena/, "chve1"], [/world|wondrous|evs/, "ceev1"], [/art/, "ceap1"], [/physical/, "ceky1"], [/urdu/, "curi1"]],
    4: [[/english|santoor/, "desa1"], [/math|mela/, "demm1"], [/hindi|veena/, "dhve1"], [/world|wondrous|evs/, "deev1"], [/art/, "deap1"], [/physical/, "deky1"], [/urdu/, "duri1"]],
    5: [[/english|santoor/, "eesa1"], [/math|mela/, "eemm1"], [/hindi|veena/, "ehve1"], [/world|wondrous|looking|evs/, "eeev1"], [/art/, "eeap1"], [/physical/, "eeky1"], [/urdu/, "euri1"]],
    6: [[/english|poorvi/, "fepr1"], [/math|ganita/, "fegp1"], [/hindi|malhar/, "fhml1"], [/science|curiosity/, "fecu1"], [/social|exploring/, "fees1"], [/sanskrit/, "fsdk1"], [/art/, "feap1"], [/physical/, "feky1"], [/vocation/, "fevs1"], [/urdu/, "furi1"]],
    7: [[/english|poorvi/, "gepr1"], [/math|ganita/, "gegp1"], [/hindi|malhar/, "ghml1"], [/science|vigyan|curiosity/, "gecu1"], [/social/, "gees1"], [/sanskrit/, "gsdk1"], [/art/, "geap1"], [/physical/, "geky1"], [/vocation/, "gevs1"], [/urdu/, "gukh1"]],
    8: [[/english|honeydew/, "hehd1"], [/math|ganita/, "hegp1"], [/hindi|vasant/, "hhvs1"], [/science|vigyan/, "hesc1"], [/social/, "hees1"], [/sanskrit/, "hsrk1"], [/art/, "heap1"], [/physical/, "heky1"], [/vocation/, "hevs1"], [/urdu/, "huap1"]],
    9: [[/english/, "iebe1"], [/math/, "iemh1"], [/hindi/, "ihks1"], [/science/, "iesc1"], [/social/, "iess1"], [/sanskrit/, "issm1"], [/physical/, "iehp1"]],
    10: [[/english/, "jeff1"], [/math/, "jemh1"], [/hindi/, "jhks1"], [/vigyan/, "jhsc1"], [/science/, "jesc1"], [/social/, "jess1"], [/sanskrit/, "jssm1"], [/physical/, "jehp1"]],
    11: [[/account/, "keac1"], [/history/, "kehs1"], [/econom/, "keec1"], [/math/, "kemh1"], [/physic/, "keph1"], [/chemist/, "kech1"], [/bio(?!tech)/, "kebo1"], [/business/, "kebs1"], [/computer/, "kecs1"], [/english/, "kehb1"], [/politic/, "keps1"], [/geograph/, "kegy1"], [/sanskrit/, "kssk1"], [/hindi/, "khar1"], [/psycholog/, "kepy1"], [/sociolog/, "kesy1"], [/home/, "kehs1"], [/informatic/, "keip1"], [/physical/, "kehp1"], [/biotech/, "kebt1"], [/fine art/, "kefa1"]],
    12: [[/account/, "leac1"], [/history.*hindi|भारतीय/, "lhhs1"], [/history/, "lehs1"], [/econom/, "leec1"], [/math/, "lemh1"], [/physic/, "leph1"], [/chemist/, "lech1"], [/bio(?!tech)/, "lebo1"], [/business/, "lebs1"], [/computer/, "lecs1"], [/english/, "lefl1"], [/politic/, "leps1"], [/geograph/, "legy1"], [/sanskrit/, "lssk1"], [/hindi/, "lhar1"], [/psycholog/, "lepy1"], [/sociolog/, "lesy1"], [/home/, "lehs1"], [/informatic/, "leip1"], [/biotech/, "lebt1"], [/fine art/, "lefa1"]]
  };
  const rules = byClass[c] || [];
  const hit = rules.find(([rx]) => rx.test(s));
  return hit ? `https://ncert.nic.in/textbook/pdf/${hit[1]}cc.jpg` : null;
}

export interface ChapterRow {
  num: string;
  title: string;
  detail: string;
  available: boolean;
  url?: string;
}

export interface SubjectRow {
  id: string;
  name: string;
  subtitle: string;
  accent: string;
  available: boolean;
  chapters: ChapterRow[];
}

export interface ClassOption {
  id: string;
  topLabel: string;
  mainLabel: string;
  badgeLabel: string;
  subjects: SubjectRow[];
}

export const CLASS_OPTIONS: ClassOption[] = [
  {
    id: "class-1",
    topLabel: "Grade",
    mainLabel: "1",
    badgeLabel: "Class 1",
    subjects: [
      { id: "c1-eng", name: "English (Mridang / मृदंग)", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      {
        id: "c1-math",
        name: "Mathematics (Joyful-Mathematics / आनंदमय गणित)",
        subtitle: "Ch 1 & Ch 10 Ready • Spiral Cover + Diagram-Rich A4 Sheets (worksheet.nextsem@gmail.com)",
        accent: "#04AA6D",
        available: true,
        chapters: [
          {
            num: "🐱 Ch 1",
            title: "Finding the Furry Cat! — Pre-number Concepts (Student A4 Workbook)",
            detail: "9 Pages • Spiral Cover + 8 Diagram-Rich A4 Sheets (Google Drive)",
            available: true,
            url: "https://drive.google.com/drive/folders/1GS-KYYjhqQtvkYSEt2asZz2SxgfTr8sM"
          },
          {
            num: "🐱 Ch 1 Key",
            title: "Finding the Furry Cat! — Pre-number Concepts (Teacher Answer Key)",
            detail: "9 Pages • Complete Visual Solutions Key (Google Drive)",
            available: true,
            url: "https://drive.google.com/file/d/1N9_5i9lWW1TkMS9Y-my9KQwJFymBGQTv/view"
          },
          { num: "📏 Ch 2", title: "What is Long? What is Round? (Shapes)", detail: "Worksheet in queue — Coming Soon", available: false },
          { num: "🥭 Ch 3", title: "Mango Treat (Numbers 1 to 9)", detail: "Worksheet in queue — Coming Soon", available: false },
          { num: "🔟 Ch 4", title: "Making 10 (Numbers 10 to 20)", detail: "Worksheet in queue — Coming Soon", available: false },
          { num: "➕ Ch 5", title: "How Many? (Addition & Subtraction of Single Digit Numbers)", detail: "Worksheet in queue — Coming Soon", available: false },
          { num: "🥕 Ch 6", title: "Vegetable Farm (Addition & Subtraction up to 20)", detail: "Worksheet in queue — Coming Soon", available: false },
          { num: "👪 Ch 7", title: "Lina’s Family (Measurement)", detail: "Worksheet in queue — Coming Soon", available: false },
          { num: "🔢 Ch 8", title: "Fun with Numbers (Numbers 21 to 99)", detail: "Worksheet in queue — Coming Soon", available: false },
          { num: "🎨 Ch 9", title: "Utsav (Patterns)", detail: "Worksheet in queue — Coming Soon", available: false },
          {
            num: "☀️ Ch 10",
            title: "How do I Spend my Day? (Student A4 Workbook)",
            detail: "7 Pages • Spiral Cover + 6 NCERT A4 Sheets (Google Drive)",
            available: true,
            url: "https://drive.google.com/file/d/1eoCllmMnRJIzY9I50urBMsZYjfAanvHN/view"
          },
          {
            num: "☀️ Ch 10 Key",
            title: "How do I Spend my Day? (Teacher Answer Key)",
            detail: "7 Pages • Complete Solutions Key (Google Drive)",
            available: true,
            url: "https://drive.google.com/file/d/1h9ZkG2TmX7Are6iHpH9wygbuhvKPyQr_/view"
          },
          { num: "✖️ Ch 11", title: "How Many Times? (Multiplication)", detail: "Worksheet in queue — Coming Soon", available: false },
          { num: "🪙 Ch 12", title: "How Much Can We Spend? (Money)", detail: "Worksheet in queue — Coming Soon", available: false },
          { num: "🧸 Ch 13", title: "So Many Toys (Data Handling)", detail: "Worksheet in queue — Coming Soon", available: false }
        ]
      },
      { id: "c1-hindi", name: "Hindi (Sarangi / सारंगी)", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      { id: "c1-urdu", name: "Urdu (Shahnai / شہنائی)", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] }
    ]
  },
  {
    id: "class-2",
    topLabel: "Grade",
    mainLabel: "2",
    badgeLabel: "Class 2",
    subjects: [
      {
        id: "c2-eng",
        name: "English (Mridang / मृदंग)",
        subtitle: "1 Workbook Ready • Google Drive PDF",
        accent: "#3b82f6",
        available: true,
        chapters: [
          {
            num: "Unit 1",
            title: "CCE Std-2 English Practice Workbook",
            detail: "Google Drive PDF (worksheet.nextsem@gmail.com)",
            available: true,
            url: "https://drive.google.com/file/d/13uNfdotHhC35U5LLnCVb0w6T-Md6So8c/view"
          },
          { num: "Ch 1", title: "My Bicycle", detail: "Worksheet in queue", available: false },
          { num: "Ch 2", title: "Picture Reading", detail: "Worksheet in queue", available: false }
        ]
      },
      {
        id: "c2-math",
        name: "Mathematics (Joyful-Mathematics / आनंदमय गणित)",
        subtitle: "Ch 10 Ready • Spiral Cover + A4 Sheets (worksheet.nextsem@gmail.com)",
        accent: "#0284c7",
        available: true,
        chapters: [
          {
            num: "Ch 10",
            title: "Fun at the Fair (Student A4 Workbook)",
            detail: "11 Pages • Spiral Cover + 10 NCERT A4 Sheets (Google Drive)",
            available: true,
            url: "https://drive.google.com/file/d/1jr_qzIVac4IXaZTc8e0GQu_GUKxJtjl3/view"
          },
          {
            num: "Ch 10 Key",
            title: "Fun at the Fair (Teacher Answer Key)",
            detail: "11 Pages • Complete Solutions Key (Google Drive)",
            available: true,
            url: "https://drive.google.com/file/d/1-_C79Z3gM7LjWOyRIRX33Ic71mM8HBNc/view"
          }
        ]
      },
      { id: "c2-hindi", name: "Hindi (Sarangi / सारंगी)", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      { id: "c2-urdu", name: "Urdu (Shahnai / شہنائی)", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] }
    ]
  },
  {
    id: "class-3",
    topLabel: "Grade",
    mainLabel: "3",
    badgeLabel: "Class 3",
    subjects: [
      {
        id: "c3-math",
        name: "Mathematics (Maths Mela / गणित मेला)",
        subtitle: "Ch 10 Ready • Spiral Cover + A4 Sheets (worksheet.nextsem@gmail.com)",
        accent: "#d97706",
        available: true,
        chapters: [
          {
            num: "Ch 10",
            title: "Fun at Class Party! (Student A4 Workbook)",
            detail: "11 Pages • Spiral Cover + 10 NCERT A4 Sheets (Google Drive)",
            available: true,
            url: "https://drive.google.com/file/d/1dtVvsfv2xfA4ZvvDreqRoy7vQ7FZhiiv/view"
          },
          {
            num: "Ch 10 Key",
            title: "Fun at Class Party! (Teacher Answer Key)",
            detail: "11 Pages • Complete Solutions Key (Google Drive)",
            available: true,
            url: "https://drive.google.com/file/d/1o9CjPNyvooT78fjjDlJ1A25aLJvbruSb/view"
          }
        ]
      },
      { id: "c3-eng", name: "English (Santoor / सन्तूर)", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      { id: "c3-hindi", name: "Hindi (Veena / वीणा)", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      { id: "c3-evs", name: "The World Around Us / Our Wondrous World", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      { id: "c3-arts", name: "Arts", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      { id: "c3-pe", name: "Physical Education and Well Being", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      { id: "c3-urdu", name: "Urdu", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] }
    ]
  },
  {
    id: "class-4",
    topLabel: "Grade",
    mainLabel: "4",
    badgeLabel: "Class 4",
    subjects: [
      {
        id: "c4-eng",
        name: "English (Santoor)",
        subtitle: "12 Chapters Ready • Google Drive (worksheet.nextsem@gmail.com)",
        accent: "#0ea5e9",
        available: true,
        chapters: [
          { num: "Ch 1", title: "Together We Can", detail: "Google Drive Student & Key A4 PDF", available: true, url: "https://drive.google.com/file/d/1gL_IFxHJFUDntrGZYDAxZB5kBg7RmaYu/view" },
          { num: "Ch 2", title: "The Tinkling Bells", detail: "Google Drive Student & Key A4 PDF", available: true, url: DRIVE_CLASS_04 },
          { num: "Ch 3", title: "Be Smart, Be Safe", detail: "Google Drive Student & Key A4 PDF", available: true, url: DRIVE_CLASS_04 },
          { num: "Ch 4", title: "One Thing at a Time", detail: "Google Drive Student & Key A4 PDF", available: true, url: DRIVE_CLASS_04 },
          { num: "Ch 5", title: "The Old Stag", detail: "Google Drive Student & Key A4 PDF", available: true, url: DRIVE_CLASS_04 },
          { num: "Ch 6", title: "Braille", detail: "Google Drive Student & Key A4 PDF", available: true, url: DRIVE_CLASS_04 },
          { num: "Ch 7", title: "Fit Body, Fit Mind, Fit Nation", detail: "Google Drive Student & Key A4 PDF", available: true, url: DRIVE_CLASS_04 },
          { num: "Ch 8", title: "The Lagori Champions", detail: "Google Drive Student & Key A4 PDF", available: true, url: DRIVE_CLASS_04 },
          { num: "Ch 9", title: "Hekko", detail: "Google Drive Student & Key A4 PDF", available: true, url: DRIVE_CLASS_04 },
          { num: "Ch 10", title: "The Swing", detail: "Google Drive Student & Key A4 PDF", available: true, url: DRIVE_CLASS_04 },
          { num: "Ch 11", title: "Magical Mountains", detail: "Google Drive Student & Key A4 PDF", available: true, url: DRIVE_CLASS_04 },
          { num: "Ch 12", title: "Maheshwar", detail: "Google Drive Student & Key A4 PDF", available: true, url: DRIVE_CLASS_04 }
        ]
      },
      {
        id: "c4-math",
        name: "Mathematics (Maths Mela / गणित मेला)",
        subtitle: "14 Chapters Ready • Google Drive (worksheet.nextsem@gmail.com)",
        accent: "#10b981",
        available: true,
        chapters: [
          { num: "Ch 1", title: "Shapes Around Us", detail: "Google Drive Student & Key A4 PDF", available: true, url: DRIVE_CLASS_04 },
          { num: "Ch 2", title: "Hide and Seek", detail: "Google Drive Student & Key A4 PDF", available: true, url: DRIVE_CLASS_04 },
          { num: "Ch 3", title: "Patterns Around Us", detail: "Google Drive Student & Key A4 PDF", available: true, url: DRIVE_CLASS_04 },
          { num: "Ch 4", title: "Thousands Around Us", detail: "Google Drive Student & Key A4 PDF", available: true, url: DRIVE_CLASS_04 },
          { num: "Ch 5", title: "Sharing and Measuring", detail: "Google Drive Student & Key A4 PDF", available: true, url: DRIVE_CLASS_04 },
          { num: "Ch 6", title: "Measuring Length", detail: "Google Drive Student & Key A4 PDF", available: true, url: DRIVE_CLASS_04 },
          { num: "Ch 7", title: "The Cleanest Village", detail: "Google Drive Student & Key A4 PDF", available: true, url: DRIVE_CLASS_04 },
          { num: "Ch 8", title: "Weigh It, Pour It", detail: "Google Drive Student & Key A4 PDF", available: true, url: DRIVE_CLASS_04 },
          { num: "Ch 9", title: "Equal Groups", detail: "Google Drive Student & Key A4 PDF", available: true, url: DRIVE_CLASS_04 },
          {
            num: "Ch 10",
            title: "Elephants, Tigers, and Leopards (Student A4 Workbook)",
            detail: "13 Pages • Spiral Cover + 12 NCERT A4 Sheets (Google Drive)",
            available: true,
            url: "https://drive.google.com/file/d/1q-S6nOqAXFmqCpDXDMq30ZKNo3sITAUM/view"
          },
          {
            num: "Ch 10 Key",
            title: "Elephants, Tigers, and Leopards (Teacher Answer Key)",
            detail: "13 Pages • Complete Solutions Key (Google Drive)",
            available: true,
            url: "https://drive.google.com/file/d/1jwbHNcNuD-Qr8sitc3nbIDEbWHl8_85c/view"
          },
          { num: "Ch 11", title: "Fun with Symmetry", detail: "Google Drive Student & Key A4 PDF", available: true, url: DRIVE_CLASS_04 },
          { num: "Ch 12", title: "Clocks and Calendar", detail: "Google Drive Student & Key A4 PDF", available: true, url: DRIVE_CLASS_04 },
          { num: "Ch 13", title: "Transport Museum", detail: "Google Drive Student & Key A4 PDF", available: true, url: DRIVE_CLASS_04 },
          { num: "Ch 14", title: "Data Handling", detail: "Google Drive Student & Key A4 PDF", available: true, url: DRIVE_CLASS_04 }
        ]
      },
      {
        id: "c4-evs",
        name: "Environmental Studies (Our Wondrous World / हमारा अद्भुत संसार)",
        subtitle: "10 Chapters Ready • Google Drive (worksheet.nextsem@gmail.com)",
        accent: "#14b8a6",
        available: true,
        chapters: [
          { num: "Ch 1", title: "Living Together", detail: "Google Drive Student & Key A4 PDF", available: true, url: DRIVE_CLASS_04 },
          { num: "Ch 2", title: "Exploring Our Neighbourhood", detail: "Google Drive Student & Key A4 PDF", available: true, url: DRIVE_CLASS_04 },
          { num: "Ch 3", title: "Nature Trail", detail: "Google Drive Student & Key A4 PDF", available: true, url: DRIVE_CLASS_04 },
          { num: "Ch 4", title: "Growing Up with Nature", detail: "Google Drive Student & Key A4 PDF", available: true, url: DRIVE_CLASS_04 },
          { num: "Ch 5", title: "Food for Health", detail: "Google Drive Student & Key A4 PDF", available: true, url: DRIVE_CLASS_04 },
          { num: "Ch 6", title: "Happy and Healthy Living", detail: "Google Drive Student & Key A4 PDF", available: true, url: DRIVE_CLASS_04 },
          { num: "Ch 7", title: "How Things Work", detail: "Google Drive Student & Key A4 PDF", available: true, url: DRIVE_CLASS_04 },
          { num: "Ch 8", title: "How Things Are Made", detail: "Google Drive Student & Key A4 PDF", available: true, url: DRIVE_CLASS_04 },
          { num: "Ch 9", title: "Different Lands, Different Lives", detail: "Google Drive Student & Key A4 PDF", available: true, url: DRIVE_CLASS_04 },
          { num: "Ch 10", title: "Our Sky", detail: "Google Drive Student & Key A4 PDF", available: true, url: DRIVE_CLASS_04 }
        ]
      },
      { id: "c4-hindi", name: "Hindi (Veena / वीणा)", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      { id: "c4-arts", name: "Arts", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      { id: "c4-pe", name: "Physical Education and Well Being", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      { id: "c4-urdu", name: "Urdu", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] }
    ]
  },
  {
    id: "class-5",
    topLabel: "Grade",
    mainLabel: "5",
    badgeLabel: "Class 5",
    subjects: [
      {
        id: "c5-math",
        name: "Mathematics (Math Mela / गणित मेला)",
        subtitle: "Ch 10 Ready • Spiral Cover + A4 Sheets (worksheet.nextsem@gmail.com)",
        accent: "#e11d48",
        available: true,
        chapters: [
          {
            num: "Ch 10",
            title: "Symmetrical Designs (Student A4 Workbook)",
            detail: "7 Pages • Spiral Cover + 6 NCERT A4 Sheets (Google Drive)",
            available: true,
            url: "https://drive.google.com/file/d/1v3ye8ykcPV0OuFmIELHWV4dBtOzRGlQz/view"
          },
          {
            num: "Ch 10 Key",
            title: "Symmetrical Designs (Teacher Answer Key)",
            detail: "7 Pages • Complete Solutions Key (Google Drive)",
            available: true,
            url: "https://drive.google.com/file/d/1rvbjgNUxmEMg0EPTozhCIOY8rnShdmg-/view"
          }
        ]
      },
      { id: "c5-eng", name: "English (Santoor / संतूर)", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      { id: "c5-hindi", name: "Hindi (Veena / वीणा)", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      { id: "c5-evs", name: "The World Around Us / Looking Around", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      { id: "c5-arts", name: "Arts", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      { id: "c5-pe", name: "Physical Education and Well Being", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      { id: "c5-urdu", name: "Urdu", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] }
    ]
  },
  {
    id: "class-6",
    topLabel: "Grade",
    mainLabel: "6",
    badgeLabel: "Class 6",
    subjects: [
      { id: "c6-math", name: "Mathematics (Ganita Prakash / गणित प्रकाश)", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      { id: "c6-sci", name: "Science (Curiosity / जिज्ञासा)", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      {
        id: "c6-sst",
        name: "Social Science (Exploring Society: India and Beyond)",
        subtitle: "Ch 3 Ready • Interactive + Google Drive PDF",
        accent: "#f59e0b",
        available: true,
        chapters: [
          {
            num: "Ch 3 Web",
            title: "Landforms and Life (Interactive Notes + Click-to-Get-Answer)",
            detail: "Bilingual Top-English / Bottom-Hindi + Clickable Answers",
            available: true,
            url: "/sst/class-6/ch3"
          },
          {
            num: "Ch 3 PDF",
            title: "Landforms and Life (9-Page Bilingual Notes & Worksheet PDF)",
            detail: "Top: English, Bottom: हिन्दी • Official NCERT Images (Google Drive)",
            available: true,
            url: "https://drive.google.com/file/d/1UtumdVApFRVjCq3iLsvAUS8a9HhCh7KK/view"
          },
          {
            num: "Ch 3 Key",
            title: "Landforms and Life (9-Page Bilingual Teacher Key PDF)",
            detail: "Complete Bilingual Answers • Google Drive PDF",
            available: true,
            url: "https://drive.google.com/file/d/14QDgtpEzbcVCR5D3Npxw1Jqsq3pBB1Zd/view"
          }
        ]
      },
      { id: "c6-eng", name: "English (Poorvi / पूर्वी)", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      { id: "c6-hindi", name: "Hindi (Malhar / मल्हार)", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      { id: "c6-sanskrit", name: "Sanskrit", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      { id: "c6-arts", name: "Arts", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      { id: "c6-pe", name: "Physical Education and Well Being", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      { id: "c6-voc", name: "Vocational Education", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      { id: "c6-urdu", name: "Urdu", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] }
    ]
  },
  {
    id: "class-7",
    topLabel: "Grade",
    mainLabel: "7",
    badgeLabel: "Class 7",
    subjects: [
      {
        id: "c7-sci",
        name: "Vigyan / Science (Curiosity / जिज्ञासा)",
        subtitle: "1 Chapter Ready • Google Drive (worksheet.nextsem@gmail.com)",
        accent: "#06b6d4",
        available: true,
        chapters: [
          { num: "Ch 1", title: "The Ever-Evolving World of Science", detail: "Worksheet in queue", available: false },
          {
            num: "Ch 9",
            title: "Vigyan Ch 9 Teacher Key & Practice Pack",
            detail: "Google Drive PDF (worksheet.nextsem@gmail.com)",
            available: true,
            url: DRIVE_CLASS_07
          },
          { num: "Ch 10", title: "Respiration in Organisms", detail: "Worksheet in queue", available: false }
        ]
      },
      {
        id: "c7-sst",
        name: "Social Science (समाज का अध्ययन: भारत और उसके आगे)",
        subtitle: "Part 2 Ch 2 & Ch 3 Ready • Interactive + Google Drive PDF",
        accent: "#f59e0b",
        available: true,
        chapters: [
          { num: "Part 2 Ch 1", title: "Medieval Society & Kingdoms", detail: "Worksheet in queue", available: false },
          {
            num: "Part 2 Ch 2",
            title: "New Kings and Kingdoms (Hindi Laser Worksheet)",
            detail: "Google Drive PDF (worksheet.nextsem@gmail.com)",
            available: true,
            url: "https://drive.google.com/file/d/1_HnRJwFpfW3TOdP1jpDOmRDqbiY9ZqPH/view"
          },
          {
            num: "Part 2 Ch 3 Web",
            title: "Empires & Kingdoms (Interactive Notes + Click-to-Get-Answer)",
            detail: "Bilingual Top-English / Bottom-Hindi + Clickable Answers",
            available: true,
            url: "/sst/class-7/part2-ch3"
          },
          {
            num: "Part 2 Ch 3 PDF",
            title: "Empires & Kingdoms (11-Page Bilingual Notes & Worksheet PDF)",
            detail: "Top: English, Bottom: हिन्दी • Official NCERT Images (Google Drive)",
            available: true,
            url: "https://drive.google.com/file/d/1qNlrvEFiAnizC188nd8HLumwXr8PvHk2/view"
          },
          {
            num: "Part 2 Ch 3 Key",
            title: "Empires & Kingdoms (11-Page Bilingual Teacher Key PDF)",
            detail: "Complete Bilingual Answers • Google Drive PDF",
            available: true,
            url: "https://drive.google.com/file/d/16ywePPsJpnETi47JXyiXXKuaIuMN2fNs/view"
          }
        ]
      },
      { id: "c7-math", name: "Mathematics (Ganita Prakash Part I & II)", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      { id: "c7-eng", name: "English (Poorvi / पूर्वी)", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      { id: "c7-hindi", name: "Hindi (Malhar / मल्हार)", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      { id: "c7-sanskrit", name: "Sanskrit", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      { id: "c7-arts", name: "Arts", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      { id: "c7-pe", name: "Physical Education and Well Being", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      { id: "c7-voc", name: "Vocational Education", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      { id: "c7-urdu", name: "Urdu", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] }
    ]
  },
  {
    id: "class-8",
    topLabel: "Grade",
    mainLabel: "8",
    badgeLabel: "Class 8",
    subjects: [
      { id: "c8-math", name: "Mathematics (Ganita Prakash / गणित प्रकाश)", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      { id: "c8-sci", name: "Science (Vigyan)", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      {
        id: "c8-sst",
        name: "Social Science (Exploring Society: India and Beyond)",
        subtitle: "Ch 3 Ready • Interactive + Google Drive PDF",
        accent: "#f59e0b",
        available: true,
        chapters: [
          {
            num: "Ch 3 Web",
            title: "The Rise of the Marathas (Interactive Notes + Click-to-Get-Answer)",
            detail: "Bilingual Top-English / Bottom-Hindi + Clickable Answers",
            available: true,
            url: "/sst/class-8/ch3"
          },
          {
            num: "Ch 3 PDF",
            title: "The Rise of the Marathas (9-Page Bilingual Notes & Worksheet PDF)",
            detail: "Top: English, Bottom: हिन्दी • Official NCERT Images (Google Drive)",
            available: true,
            url: "https://drive.google.com/file/d/1Lra16N0E3UjjC1ilcEpg_JUKiDh3mJSW/view"
          },
          {
            num: "Ch 3 Key",
            title: "The Rise of the Marathas (9-Page Bilingual Teacher Key PDF)",
            detail: "Complete Bilingual Answers • Google Drive PDF",
            available: true,
            url: "https://drive.google.com/file/d/1twiD_luyvmU0c3k4MqYu8asgvaWNjNsK/view"
          }
        ]
      },
      { id: "c8-eng", name: "English (Honeydew & It So Happened)", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      { id: "c8-hindi", name: "Hindi (Vasant & Bharat Ki Khoj)", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      { id: "c8-sanskrit", name: "Sanskrit", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      { id: "c8-arts", name: "Arts", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      { id: "c8-pe", name: "Physical Education and Well Being", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      { id: "c8-voc", name: "Vocational Education", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      { id: "c8-urdu", name: "Urdu", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] }
    ]
  },
  {
    id: "class-9",
    topLabel: "Grade",
    mainLabel: "9",
    badgeLabel: "Class 9",
    subjects: [
      {
        id: "c9-math",
        name: "Mathematics (Ganita Manjari Part I & II)",
        subtitle: "3 Chapters Ready • Google Drive A4 Workbooks",
        accent: "#8b5cf6",
        available: true,
        chapters: [
          {
            num: "Ch 1",
            title: "Number Systems (100-Page Workbook + Teacher Key)",
            detail: "Google Drive PDF (worksheet.nextsem@gmail.com)",
            available: true,
            url: DRIVE_CLASS_09
          },
          { num: "Ch 2", title: "Polynomials", detail: "Worksheet in queue", available: false },
          {
            num: "Ch 13",
            title: "Two Variables, One Line (दो चर, एक रेखा)",
            detail: "61p Complete A4 Workbook (Google Drive)",
            available: true,
            url: "https://drive.google.com/file/d/1ml8eXZwbURVHwDEFx3sNe6CEve6sdKiu/view"
          },
          {
            num: "Ch 14",
            title: "Math of Space: Surface Area & Volume (Part II)",
            detail: "16p Complete A4 Workbook + 75 Qs (Google Drive)",
            available: true,
            url: "https://drive.google.com/file/d/1JkYJNf43YCjpuNo0O9W4wRLXcZnKRtRq/view"
          }
        ]
      },
      {
        id: "c9-sci",
        name: "Science (Exploration)",
        subtitle: "1 Chapter Ready • Google Drive PDF",
        accent: "#06b6d4",
        available: true,
        chapters: [
          { num: "Ch 1", title: "Matter in Our Surroundings", detail: "Worksheet in queue", available: false },
          {
            num: "Ch 7",
            title: "Science Ch 7 (P.1–3 Workbook + Teacher Key)",
            detail: "Google Drive PDF (worksheet.nextsem@gmail.com)",
            available: true,
            url: DRIVE_CLASS_09
          }
        ]
      },
      { id: "c9-eng", name: "English (Kaveri / Beehive & Moments)", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      { id: "c9-hindi", name: "Hindi (गंगा / Kshitij & Kritika)", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      {
        id: "c9-sst",
        name: "Social Science (Understanding Society — NCF-SE 2023)",
        subtitle: "Part-2 Ch 3 Ready • Interactive + Google Drive PDF",
        accent: "#f59e0b",
        available: true,
        chapters: [
          {
            num: "Part 2 Ch 3 Web",
            title: "Resistance and Resilience (1000–1700 CE) (Interactive Notes + Click-to-Get-Answer)",
            detail: "Bilingual Top-English / Bottom-Hindi + Clickable Answers",
            available: true,
            url: "/sst/class-9/ch3"
          },
          {
            num: "Part 2 Ch 3 PDF",
            title: "Resistance and Resilience (9-Page Bilingual Notes & Worksheet PDF)",
            detail: "Top: English, Bottom: हिन्दी • Visual Diagrams (Google Drive)",
            available: true,
            url: "https://drive.google.com/file/d/1w_BUCCZtEpTv8PYJx41p8H8_3mNG-iY6/view"
          },
          {
            num: "Part 2 Ch 3 Key",
            title: "Resistance and Resilience (9-Page Bilingual Teacher Key PDF)",
            detail: "Complete Bilingual Answers • Google Drive PDF",
            available: true,
            url: "https://drive.google.com/file/d/1RhDrW2FoaA-xqvI5yXihzj4jJJrhz4Mr/view"
          }
        ]
      },
      { id: "c9-sanskrit", name: "Sanskrit", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      { id: "c9-arts", name: "Arts", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      { id: "c9-urdu", name: "Urdu", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      { id: "c9-pe", name: "Physical Education and Well Being", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      { id: "c9-ict", name: "ICT", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      { id: "c9-skill", name: "Skill Education", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] }
    ]
  },
  {
    id: "class-10",
    topLabel: "Grade",
    mainLabel: "10",
    badgeLabel: "Class 10",
    subjects: [
      { id: "c10-math", name: "Mathematics", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      {
        id: "c10-sci",
        name: "Science (Biology Ch 5–8 Diagrams Atlas)",
        subtitle: "Bilingual A4 Diagrams (English + हिन्दी) • Google Drive PDF",
        accent: "#10b981",
        available: true,
        chapters: [
          {
            num: "Ch 5–8",
            title: "CBSE Biology Diagrams, Labels & Functions (Top: English, Bottom: हिन्दी)",
            detail: "20-Page A4 Bilingual Atlas • 19 Official NCERT Diagrams (Google Drive)",
            available: true,
            url: "https://drive.google.com/file/d/1fZoJ1M9uy35wwJdnB_ys6JwjmmhkjKFy/view"
          }
        ]
      },
      { id: "c10-vigyan", name: "विज्ञान (Vigyan - Hindi)", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      { id: "c10-sst", name: "Social Science", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      { id: "c10-eng", name: "English (First Flight & Footprints)", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      { id: "c10-hindi", name: "Hindi (क्षितिज एवं कृतिका)", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      { id: "c10-sanskrit", name: "Sanskrit", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      { id: "c10-urdu", name: "Urdu", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      { id: "c10-hpe", name: "Health and Physical Education", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] }
    ]
  },
  {
    id: "class-11",
    topLabel: "Grade",
    mainLabel: "11",
    badgeLabel: "Class 11",
    subjects: [
      {
        id: "c11-acc",
        name: "Accountancy (Financial Accounting)",
        subtitle: "4 Chapters Ready • Google Drive Spiral A4 Workbooks",
        accent: "#10b981",
        available: true,
        chapters: [
          {
            num: "Ch 1",
            title: "Introduction to Accounting",
            detail: "Spiral Cover + P.1–8 A4 Workbook (Google Drive)",
            available: true,
            url: "https://drive.google.com/file/d/1q7rd6auDuS9Tdxwa6bqvntCo_u3mcjj4/view"
          },
          {
            num: "Ch 2",
            title: "Theory Base of Accounting",
            detail: "Spiral Cover + P.1–8 A4 Workbook (Google Drive)",
            available: true,
            url: "https://drive.google.com/file/d/1SyUyQv0eQwbwo3IMYVPn-0E4oWeOwC9-/view"
          },
          { num: "Ch 3", title: "Recording of Transactions - I", detail: "Worksheet in queue", available: false },
          { num: "Ch 4", title: "Recording of Transactions - II", detail: "Worksheet in queue", available: false },
          {
            num: "Ch 8 PDF",
            title: "Journal — Complete 25 Practical Problems (Student Workbook)",
            detail: "27 Pages Duplex A4 • 1 Question / Full Page (Google Drive)",
            available: true,
            url: "https://drive.google.com/file/d/1APP9pkbQzC6uSJGf_KELndQF6eJXE4y1/view"
          },
          {
            num: "Ch 17",
            title: "Rectification of Errors (TS Grewal)",
            detail: "Master Student Workbook + Teacher Key (Google Drive)",
            available: true,
            url: DRIVE_CLASS_11
          }
        ]
      },
      {
        id: "c11-hist",
        name: "History (Themes in World History)",
        subtitle: "3 Chapters Ready • Google Drive Printable Worksheets",
        accent: "#f59e0b",
        available: true,
        chapters: [
          {
            num: "Ch 1",
            title: "Writing and City Life (लेखन कला और शहरी जीवन)",
            detail: "150-Word Descriptive A4 Worksheet (Google Drive)",
            available: true,
            url: DRIVE_CLASS_11
          },
          {
            num: "Ch 4",
            title: "The Three Orders (तीन वर्ग)",
            detail: "70Q Test Pack + Fill in the Blanks + Key (Google Drive)",
            available: true,
            url: DRIVE_CLASS_11
          },
          {
            num: "Ch 7",
            title: "Changing Cultural Traditions (बदलती सांस्कृतिक परंपराएँ)",
            detail: "Interleaved Descriptive A4 Sheets (Google Drive)",
            available: true,
            url: DRIVE_CLASS_11
          }
        ]
      },
      { id: "c11-eco", name: "Economics (Statistics & Indian Economic Development)", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      { id: "c11-math", name: "Mathematics", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      { id: "c11-phy", name: "Physics", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      { id: "c11-chem", name: "Chemistry", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      { id: "c11-bio", name: "Biology", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      { id: "c11-bst", name: "Business Studies", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      { id: "c11-cs", name: "Computer Science", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      { id: "c11-eng", name: "English Core (Hornbill & Snapshots)", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      { id: "c11-pol", name: "Political Science", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      { id: "c11-geo", name: "Geography", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      { id: "c11-sanskrit", name: "Sanskrit", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      { id: "c11-psy", name: "Psychology", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      { id: "c11-hindi", name: "Hindi", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      { id: "c11-soc", name: "Sociology", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      { id: "c11-urdu", name: "Urdu", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      { id: "c11-home", name: "Home Science", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      { id: "c11-cwt", name: "Creative Writing and Translation", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      { id: "c11-fine", name: "Fine Art", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      { id: "c11-ip", name: "Informatics Practices", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      { id: "c11-hpe", name: "Health and Physical Education", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      { id: "c11-bio-tech", name: "Biotechnology", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      { id: "c11-sangeet", name: "Sangeet", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      { id: "c11-ktpi", name: "Knowledge Traditions Practices of India", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] }
    ]
  },
  {
    id: "class-12",
    topLabel: "Grade",
    mainLabel: "12",
    badgeLabel: "Class 12",
    subjects: [
      {
        id: "c12-hist-en",
        name: "History — Themes in Indian History (English & Bilingual)",
        subtitle: "3 Chapters Ready • Google Drive A4 Workbooks",
        accent: "#f59e0b",
        available: true,
        chapters: [
          {
            num: "Ch 1",
            title: "Bricks, Beads and Bones (The Harappan Civilisation)",
            detail: "Part-I Student + Teacher Key A4 PDF (Google Drive)",
            available: true,
            url: DRIVE_CLASS_12
          },
          { num: "Ch 2", title: "Kings, Farmers and Towns", detail: "Worksheet in queue", available: false },
          {
            num: "Ch 10",
            title: "Rebels and the Raj (1857 Revolt)",
            detail: "Spiral Cover + A4 Workbook (Google Drive)",
            available: true,
            url: "https://drive.google.com/file/d/1VjjvLVltgbmV-WD3MQ7jzO6S3H9tx0k3/view"
          },
          { num: "Ch 11", title: "Mahatma Gandhi and the Nationalist Movement", detail: "Worksheet in queue", available: false },
          {
            num: "Part 3 Ch 4",
            title: "Framing the Constitution / संविधान का निर्माण (Bilingual Qs + Answer Space)",
            detail: "12p A4 Top-English / Bottom-Hindi Questions Only (Google Drive)",
            available: true,
            url: "https://drive.google.com/file/d/1P_nYm0qjWBZsRcR7A6jKTYJc8DHNIg2l/view"
          }
        ]
      },
      {
        id: "c12-hist-hi",
        name: "History — भारतीय इतिहास के कुछ विषय (Hindi Medium)",
        subtitle: "1 Workbook Ready • Google Drive A4 PDF",
        accent: "#d97706",
        available: true,
        chapters: [
          {
            num: "अध्याय 1",
            title: "ईंटें, मनके तथा अस्थियाँ (हड़प्पा सभ्यता)",
            detail: "Hindi Student + Teacher Key A4 PDF (Google Drive)",
            available: true,
            url: DRIVE_CLASS_12
          },
          { num: "अध्याय 2", title: "राजा, किसान और नगर", detail: "Worksheet in queue", available: false }
        ]
      },
      { id: "c12-math", name: "Mathematics", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      { id: "c12-phy", name: "Physics", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      { id: "c12-chem", name: "Chemistry", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      { id: "c12-bio", name: "Biology", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      { id: "c12-cs", name: "Computer Science", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      { id: "c12-eng", name: "English Core", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      { id: "c12-acc", name: "Accountancy", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      { id: "c12-bst", name: "Business Studies", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      { id: "c12-eco", name: "Economics", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      { id: "c12-geo", name: "Geography (भूगोल)", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      { id: "c12-pol", name: "Political Science (समकालीन विश्व राजनीति)", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      { id: "c12-sanskrit", name: "Sanskrit", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      { id: "c12-hindi", name: "Hindi", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      { id: "c12-psy", name: "Psychology", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      { id: "c12-soc", name: "Sociology", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      { id: "c12-home", name: "Home Science", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      { id: "c12-urdu", name: "Urdu", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      { id: "c12-cwt", name: "Creative Writing & Translation", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      { id: "c12-fine", name: "Fine Art", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      { id: "c12-ip", name: "Informatics Practices", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      { id: "c12-biotech", name: "Biotechnology", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] },
      { id: "c12-sangeet", name: "Sangeet", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] }
    ]
  },
  {
    id: "college-bca",
    topLabel: "IGNOU",
    mainLabel: "BCA",
    badgeLabel: "IGNOU BCA",
    subjects: [
      {
        id: "bca-bcs054",
        name: "BCS-054: Numerical Techniques (10 Sessions Duplex PYQs)",
        subtitle: "Front Cover + Master 189p PDF + 10 Session-Wise Print PDFs • Google Drive",
        accent: "#10b981",
        available: true,
        chapters: [
          {
            num: "Cover",
            title: "BCS-054 Front Cover Page (Spiral & Duplex Ready)",
            detail: "1-Page A4 Cover with Master Index, QR Code & Student Box (Google Drive)",
            available: true,
            url: "https://drive.google.com/file/d/1J8i-Cqgmd0QBYw0xRbD8cV7VWYvz-Bwv/view"
          },
          {
            num: "Master",
            title: "BCS-054 Complete 10-Session Handwritten PYQ Book (189 Pages)",
            detail: "June 2026 – Dec 2021 • 187 Complete Questions (1 Question / Full A4 Page)",
            available: true,
            url: "https://drive.google.com/file/d/1pP2UwwGbz4x6-5FEzc-2i105qb0Je1b1/view"
          },
          {
            num: "Jun 26",
            title: "June 2026 TEE — Complete Solved Paper (20 Pages)",
            detail: "18 Questions (Q1(a)–Q5) • Duplex A4 Print Ready",
            available: true,
            url: "https://drive.google.com/file/d/1XLu7NRqs_4aBk5VrOtK0HIh3m73nbdft/view"
          },
          {
            num: "Dec 25",
            title: "Dec 2025 TEE — Complete Solved Paper (20 Pages)",
            detail: "18 Questions (Q1(a)–Q5) • Duplex A4 Print Ready",
            available: true,
            url: "https://drive.google.com/file/d/1U0RCsf7zwYoJzcLxZSO7MGTuRRwhexql/view"
          },
          {
            num: "Jun 25",
            title: "June 2025 TEE — Complete Solved Paper (19 Pages)",
            detail: "17 Questions (Q1(a)–Q5) • Duplex A4 Print Ready",
            available: true,
            url: "https://drive.google.com/file/d/1MZkHetwy0RrCRTJGOz2ENFYmOP0n7YuX/view"
          },
          {
            num: "Dec 24",
            title: "Dec 2024 TEE — Complete Solved Paper (23 Pages)",
            detail: "21 Questions (Q1(a)–Q5) • Duplex A4 Print Ready",
            available: true,
            url: "https://drive.google.com/file/d/1HIPFnr8CzQqRQ-bazWmaVI0qgH-G_vii/view"
          },
          {
            num: "Jun 24",
            title: "June 2024 TEE — Complete Solved Paper (22 Pages)",
            detail: "20 Questions (Q1(a)–Q5) • Duplex A4 Print Ready",
            available: true,
            url: "https://drive.google.com/file/d/1_Mh1ZxxvXmbmTtXkz5lVqoTYle4us59L/view"
          },
          {
            num: "Dec 23",
            title: "Dec 2023 TEE — Complete Solved Paper (20 Pages)",
            detail: "18 Questions (Q1(a)–Q5) • Duplex A4 Print Ready",
            available: true,
            url: "https://drive.google.com/file/d/1zB20fw3Qt_sFQ5Vb-H8Gyr46D8jfXKIx/view"
          },
          {
            num: "Jun 23",
            title: "June 2023 TEE — Complete Solved Paper (20 Pages)",
            detail: "18 Questions (Q1(a)–Q5) • Duplex A4 Print Ready",
            available: true,
            url: "https://drive.google.com/file/d/1ZmSBmo1P_-iQm7mJ7bHrwwOM1H97TMhV/view"
          },
          {
            num: "Dec 22",
            title: "Dec 2022 TEE — Complete Solved Paper (20 Pages)",
            detail: "18 Questions (Q1(a)–Q5) • Duplex A4 Print Ready",
            available: true,
            url: "https://drive.google.com/file/d/1mlYyepDxHnPjY8cHieZvXe20b8PhpqxL/view"
          },
          {
            num: "Jun 22",
            title: "June 2022 TEE — Complete Solved Paper (20 Pages)",
            detail: "18 Questions (Q1(a)–Q5) • Duplex A4 Print Ready",
            available: true,
            url: "https://drive.google.com/file/d/1wAFgI3_dqWFOmys0S8F_d6gupe2n7_NL/view"
          },
          {
            num: "Dec 21",
            title: "Dec 2021 TEE — Complete Solved Paper (23 Pages)",
            detail: "21 Questions (Q1(a)–Q5) • Duplex A4 Print Ready",
            available: true,
            url: "https://drive.google.com/file/d/1EfI1qJBcSYTipKrPRiKXG-OYdR9vSfgI/view"
          }
        ]
      },
      {
        id: "bca-begla136",
        name: "BEGLA-136: English at the Workplace (Duplex PYQ Workbook)",
        subtitle: "26 Pages • Complete Papers (Jun 26 & Dec 25) + Question Screenshots + 12pt Solutions",
        accent: "#0ea5e9",
        available: true,
        chapters: [
          {
            num: "Workbook",
            title: "BEGLA-136 Complete Duplex PYQ Workbook (26 Pages)",
            detail: "Cover + Formats + Full Question Papers + 22 Screenshot Solutions (Google Drive)",
            available: true,
            url: "https://drive.google.com/file/d/11VPgsYrmursd2RCIp1CSS7utztxCStw8/view"
          }
        ]
      },
      { id: "bca-all", name: "C, C++, Java & DBMS Lab Worksheets", subtitle: "Worksheets in queue — Coming Soon", accent: "#64748b", available: false, chapters: [] }
    ]
  },
  {
    id: "grammar",
    topLabel: "English",
    mainLabel: "ENG",
    badgeLabel: "Grammar",
    subjects: [
      {
        id: "gram-all",
        name: "English Grammar (4-Topic Masterclass)",
        subtitle: "4 Topics Ready • 40p Student & Teacher Key",
        accent: "#f43f5e",
        available: true,
        chapters: [
          {
            num: "Topic 1–4",
            title: "Homophones, Verb Forms, Punctuation & Letters",
            detail: "40p Master Workbook (Google Drive)",
            available: true,
            url: DRIVE_ROOT
          }
        ]
      }
    ]
  },
  {
    id: "class-ca",
    topLabel: "Daily",
    mainLabel: "CA",
    badgeLabel: "Current Affairs",
    subjects: [
      {
        id: "ca-ie",
        name: "The Indian Express — Editorial OneNote Worksheets",
        subtitle: "1 Edition Ready • OneNote + XP-Pen (worksheet.nextsem@gmail.com Drive)",
        accent: "#b91c1c",
        available: true,
        chapters: [
          {
            num: "07 Dec",
            title: "IE Delhi 07-12-2026 — Half-A4 Article + 1.5p A4 Notes Worksheet",
            detail: "16-Page XP-Pen Worksheet (0.5 A4 Article + 1.5 A4 Notes per section)",
            available: true,
            url: "https://drive.google.com/file/d/1cx9FI1irEvZK_L2WfALbq7l0CwPWmVDS/view"
          }
        ]
      }
    ]
  }
];

export default function HomeTabsClient() {
  const [isDark, setIsDark] = useState<boolean>(true);
  const [selectedClassId, setSelectedClassId] = useState<string>("class-1");
  const [selectedSubjectId, setSelectedSubjectId] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const [generatorOpen, setGeneratorOpen] = useState<boolean>(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("ws_theme");
      const dark = saved !== "light";
      setIsDark(dark);
      document.documentElement.classList.remove("light", "dark");
      document.documentElement.classList.add(dark ? "dark" : "light");

      // Support direct deep links from ncert.nextsem.online (?ch=c11-acc-ch1 or ?class=11)
      const params = new URLSearchParams(window.location.search);
      const chParam = params.get("ch") || "";
      const classParam = params.get("class") || "";
      const m = chParam.match(/^c(\d+)-/i);
      const targetClassNum = classParam || (m ? m[1] : "");
      if (targetClassNum) {
        const clsObj = CLASS_OPTIONS.find((c) => c.id === `class-${targetClassNum.toLowerCase()}`);
        if (clsObj) {
          setSelectedClassId(clsObj.id);
          const matchedSubj = clsObj.subjects.find(
            (s) => s.available && (chParam ? chParam.toLowerCase().startsWith(s.id.toLowerCase()) : targetClassNum.toLowerCase() === "ca")
          );
          if (matchedSubj) setSelectedSubjectId(matchedSubj.id);
        }
      }
    } catch {
      document.documentElement.classList.add("dark");
    }
  }, []);

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.remove("light", "dark");
    document.documentElement.classList.add(next ? "dark" : "light");
    try {
      localStorage.setItem("ws_theme", next ? "dark" : "light");
    } catch {}
  };

  const selectedClass = useMemo(
    () => CLASS_OPTIONS.find((c) => c.id === selectedClassId) || CLASS_OPTIONS[0],
    [selectedClassId]
  );

  const selectedSubject = useMemo(
    () => selectedClass.subjects.find((s) => s.id === selectedSubjectId) || null,
    [selectedClass, selectedSubjectId]
  );

  const readySubjectsCount = useMemo(
    () => selectedClass.subjects.filter((s) => s.available).length,
    [selectedClass]
  );

  return (
    <div
      className="min-h-screen flex flex-col font-sans"
      style={{ background: "var(--bg-primary)", color: "var(--text-primary)" }}
    >
      {/* 1. NCERT-Style Top Navbar */}
      <header
        className="sticky top-0 z-50 backdrop-blur-xl border-b"
        style={{
          background: isDark ? "rgba(8, 12, 20, 0.9)" : "rgba(255, 255, 255, 0.92)",
          borderColor: "var(--border-color)"
        }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Toggle quick navigation menu"
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg border cursor-pointer transition-colors"
              style={{
                background: "var(--bg-card)",
                borderColor: "var(--border-color)",
                color: "var(--text-secondary)"
              }}
            >
              {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() => setSelectedSubjectId(null)}
              className="flex items-center gap-2.5 shrink-0 cursor-pointer text-left"
            >
              <div className="w-8 h-8 rounded-lg bg-[#059669]/20 border border-[#10b981]/50 text-[#10b981] font-black text-[11px] tracking-tight flex items-center justify-center shadow-sm">
                WS
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-sm font-black tracking-wide" style={{ color: "var(--text-primary)" }}>
                  WORKSHEET
                </span>
                <span className="text-[9px] font-bold tracking-widest uppercase text-[#3b82f6] mt-0.5">
                  WORKSHEETS &bull; NEXTSEM
                </span>
              </div>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/templates"
              className="inline-flex items-center gap-1.5 h-9 px-3 rounded-lg border text-xs font-bold transition-colors"
              style={{
                background: "var(--bg-card)",
                borderColor: "var(--border-color)",
                color: "var(--text-primary)"
              }}
            >
              <LayoutTemplate className="w-3.5 h-3.5 text-[#10b981]" />
              <span className="hidden sm:inline">Templates</span>
            </Link>

            <button
              type="button"
              onClick={() => setGeneratorOpen(true)}
              className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg bg-[#059669] hover:bg-[#047857] text-white text-xs font-bold shadow-sm transition-colors cursor-pointer"
            >
              <PlusCircle className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Create Worksheet</span>
              <span className="sm:hidden">Create</span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? "Switch to Light Theme" : "Switch to Dark Theme"}
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg border cursor-pointer transition-colors"
              style={{
                background: "var(--bg-card)",
                borderColor: "var(--border-color)",
                color: isDark ? "#fbbf24" : "#334155"
              }}
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div
            className="border-t px-4 sm:px-6 py-3"
            style={{
              background: "var(--bg-card)",
              borderColor: "var(--border-color)"
            }}
          >
            <div className="max-w-6xl mx-auto flex flex-wrap items-center gap-4 text-xs font-bold" style={{ color: "var(--text-secondary)" }}>
              <a href="https://ncert.nextsem.online" target="_blank" rel="noopener noreferrer" className="hover:text-[#10b981] inline-flex items-center gap-1">
                NCERT Studyguide <ExternalLink className="w-3 h-3" />
              </a>
              <a href="https://bca.nextsem.online" target="_blank" rel="noopener noreferrer" className="hover:text-[#10b981] inline-flex items-center gap-1">
                IGNOU BCA <ExternalLink className="w-3 h-3" />
              </a>
              <a href="https://nextsem.online" target="_blank" rel="noopener noreferrer" className="hover:text-[#10b981] inline-flex items-center gap-1">
                Nextsem Coding Labs <ExternalLink className="w-3 h-3" />
              </a>
              <a href={DRIVE_ROOT} target="_blank" rel="noopener noreferrer" className="text-[#10b981] inline-flex items-center gap-1">
                Google Drive (worksheet.nextsem) <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        )}
      </header>

      {/* 2. Main Content */}
      <main className="flex-1 w-full max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
        {!selectedSubject ? (
          <>
            {/* Hero Header */}
            <div className="text-center mb-8">
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#10b981]/10 border border-[#10b981]/30 text-[#10b981] text-[11px] font-extrabold uppercase tracking-wider mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                Nextsem Printable A4 Worksheets
              </div>
              <h1 className="text-2xl sm:text-3xl font-black tracking-tight" style={{ color: "var(--text-primary)" }}>
                Select Your Class &amp; Subject
              </h1>
              <p className="mt-1.5 text-xs sm:text-sm" style={{ color: "var(--text-muted)" }}>
                Choose a Class and Subject to open its Chapter-wise Google Drive Worksheet Table
              </p>
            </div>

            {/* STEP 1 • CHOOSE CLASS */}
            <section
              className="rounded-2xl border p-4 sm:p-5 mb-7 shadow-sm"
              style={{
                background: "var(--bg-card)",
                borderColor: "var(--border-color)"
              }}
            >
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#3b82f6]">
                  Step 1 &bull; Choose Class
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#10b981] text-white text-[11px] font-extrabold">
                  {selectedClass.badgeLabel} Selected
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {CLASS_OPTIONS.map((cls) => {
                  const hasAnyWorksheet = cls.subjects.some((s) => s.available);
                  const isSelected = cls.id === selectedClass.id;
                  return (
                    <button
                      key={cls.id}
                      type="button"
                      onClick={() => {
                        setSelectedClassId(cls.id);
                        setSelectedSubjectId(null);
                      }}
                      className={`relative rounded-xl py-3 px-3 text-center border transition-all cursor-pointer ${
                        !hasAnyWorksheet
                          ? isSelected
                            ? "opacity-65 grayscale border-slate-500"
                            : "opacity-45 grayscale hover:opacity-70"
                          : isSelected
                          ? "bg-gradient-to-r from-[#10b981] to-[#059669] text-white border-transparent shadow-md shadow-emerald-500/20"
                          : "hover:border-[#10b981]/50"
                      }`}
                      style={
                        isSelected && hasAnyWorksheet
                          ? undefined
                          : {
                              background: isDark ? "rgba(255,255,255,0.02)" : "#f8fafc",
                              borderColor: "var(--border-color)",
                              color: "var(--text-primary)"
                            }
                      }
                    >
                      <div
                        className={`text-[10px] font-semibold ${
                          isSelected && hasAnyWorksheet ? "text-emerald-50" : ""
                        }`}
                        style={isSelected && hasAnyWorksheet ? undefined : { color: "var(--text-muted)" }}
                      >
                        {cls.topLabel}
                      </div>
                      <div className="text-lg font-black leading-tight mt-0.5">{cls.mainLabel}</div>
                      {!hasAnyWorksheet && (
                        <span className="block text-[9px] font-bold uppercase tracking-wider mt-0.5 text-slate-400">
                          Soon
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </section>

            {/* STEP 2 • CHOOSE SUBJECT (ALL NCERT SUBJECTS LISTED) */}
            <section>
              <div className="flex items-center justify-between gap-2 mb-3.5 px-0.5">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#10b981]">
                  Step 2 &bull; Choose Subject ({selectedClass.badgeLabel.toUpperCase()})
                </span>
                <span className="text-[11px] font-semibold" style={{ color: "var(--text-muted)" }}>
                  {readySubjectsCount} Ready &bull; {selectedClass.subjects.length - readySubjectsCount} Upcoming
                </span>
              </div>

              <div className="space-y-3">
                {selectedClass.subjects.map((sub) => {
                  const coverUrl = getOfficialNcertCoverUrl(selectedClass.id, sub.name);
                  return (
                  <div
                    key={sub.id}
                    className={`rounded-2xl border p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 transition-all ${
                      sub.available
                        ? "hover:border-[#10b981]/50"
                        : "opacity-45 grayscale cursor-not-allowed select-none"
                    }`}
                    style={{
                      background: "var(--bg-card)",
                      borderColor: "var(--border-color)"
                    }}
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div
                        className="w-11 h-14 rounded-lg shrink-0 flex items-center justify-center border overflow-hidden"
                        style={{
                          background: `${sub.accent}18`,
                          borderColor: `${sub.accent}38`,
                          color: sub.accent
                        }}
                      >
                        {coverUrl ? (
                          <img
                            src={coverUrl}
                            alt={sub.name}
                            className="w-full h-full object-cover"
                            loading="lazy"
                            onError={(e) => {
                              e.currentTarget.style.display = "none";
                            }}
                          />
                        ) : (
                          <FileText className="w-5 h-5" />
                        )}
                      </div>
                      <div className="min-w-0">
                        <h2 className="text-sm sm:text-base font-extrabold truncate" style={{ color: "var(--text-primary)" }}>
                          {sub.name}
                        </h2>
                        <p className="text-xs truncate mt-0.5" style={{ color: "var(--text-muted)" }}>
                          {sub.subtitle}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                      {sub.available ? (
                        <button
                          type="button"
                          onClick={() => setSelectedSubjectId(sub.id)}
                          className="inline-flex items-center gap-1 px-3.5 py-2 rounded-lg bg-[#10b981]/12 hover:bg-[#10b981]/20 border border-[#10b981]/40 text-[#10b981] text-xs font-extrabold transition-colors cursor-pointer"
                        >
                          <BookOpen className="w-3.5 h-3.5" />
                          Chapters
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      ) : (
                        <span
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border text-[11px] font-bold"
                          style={{
                            background: isDark ? "rgba(255,255,255,0.03)" : "#f1f5f9",
                            borderColor: "var(--border-color)",
                            color: "var(--text-muted)"
                          }}
                        >
                          <Clock className="w-3 h-3" />
                          Coming Soon
                        </span>
                      )}
                    </div>
                  </div>
                  );
                })}
              </div>
            </section>
          </>
        ) : (
          /* STEP 3 • SUBJECT CHAPTERS IN NCERT TABLE FORMAT */
          <section>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <button
                type="button"
                onClick={() => setSelectedSubjectId(null)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-bold cursor-pointer hover:border-[#10b981]/50 transition-colors"
                style={{
                  background: "var(--bg-card)",
                  borderColor: "var(--border-color)",
                  color: "var(--text-secondary)"
                }}
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Back to {selectedClass.badgeLabel} Subjects
              </button>

              <span className="px-2.5 py-1 rounded-full bg-[#10b981]/15 border border-[#10b981]/30 text-[#10b981] text-[11px] font-extrabold">
                {selectedSubject.chapters.filter((c) => c.available).length} Ready &bull;{" "}
                {selectedSubject.chapters.filter((c) => !c.available).length} Upcoming
              </span>
            </div>

            <div className="mb-5">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#3b82f6]">
                {selectedClass.badgeLabel} &bull; Chapter-Wise Worksheets
              </span>
              <h1 className="text-xl sm:text-2xl font-black tracking-tight mt-0.5" style={{ color: "var(--text-primary)" }}>
                {selectedSubject.name}
              </h1>
            </div>

            <div
              className="rounded-2xl border overflow-hidden shadow-sm"
              style={{
                background: "var(--bg-card)",
                borderColor: "var(--border-color)"
              }}
            >
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr
                      className="border-b text-[11px] font-extrabold uppercase tracking-wider"
                      style={{
                        background: isDark ? "rgba(255,255,255,0.03)" : "#f8fafc",
                        borderColor: "var(--border-color)",
                        color: "var(--text-muted)"
                      }}
                    >
                      <th className="py-3 px-4 w-24">Ch #</th>
                      <th className="py-3 px-4">Chapter Title</th>
                      <th className="py-3 px-4 hidden sm:table-cell">Status</th>
                      <th className="py-3 px-4 text-right">Worksheet</th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedSubject.chapters.map((ch, idx) => (
                      <tr
                        key={`${selectedSubject.id}-${idx}`}
                        className={`border-b last:border-b-0 transition-colors ${
                          ch.available
                            ? "hover:bg-[#10b981]/5"
                            : "opacity-45 grayscale cursor-not-allowed select-none"
                        }`}
                        style={{ borderColor: "var(--border-color)" }}
                      >
                        <td className="py-3.5 px-4 text-xs font-extrabold whitespace-nowrap" style={{ color: ch.available ? "#10b981" : "var(--text-muted)" }}>
                          {ch.num}
                        </td>
                        <td className="py-3.5 px-4">
                          <div className="text-sm font-bold" style={{ color: "var(--text-primary)" }}>
                            {ch.title}
                          </div>
                          <div className="text-[11px] mt-0.5" style={{ color: "var(--text-muted)" }}>
                            {ch.detail}
                          </div>
                        </td>
                        <td className="py-3.5 px-4 hidden sm:table-cell whitespace-nowrap">
                          {ch.available ? (
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#10b981]/15 text-[#10b981] text-[11px] font-bold">
                              <CheckCircle2 className="w-3 h-3" />
                              Ready
                            </span>
                          ) : (
                            <span
                              className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border text-[11px] font-bold"
                              style={{
                                borderColor: "var(--border-color)",
                                color: "var(--text-muted)"
                              }}
                            >
                              <Clock className="w-3 h-3" />
                              Coming Soon
                            </span>
                          )}
                        </td>
                        <td className="py-3.5 px-4 text-right whitespace-nowrap">
                          {ch.available && ch.url ? (
                            <a
                              href={ch.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#10b981]/15 hover:bg-[#10b981]/25 border border-[#10b981]/40 text-[#10b981] text-xs font-extrabold transition-colors"
                            >
                              Open
                              <ChevronRight className="w-3.5 h-3.5" />
                            </a>
                          ) : (
                            <span className="text-[11px] font-bold" style={{ color: "var(--text-muted)" }}>
                              &mdash;
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        )}
      </main>

      {/* 3. Minimal Footer */}
      <footer
        className="border-t py-6 px-4 text-center text-xs"
        style={{
          borderColor: "var(--border-color)",
          color: "var(--text-muted)"
        }}
      >
        worksheet.nextsem.online &bull; Full A4 (210&times;297mm) Printable Student Workbooks &amp; Teacher Keys via Google Drive (worksheet.nextsem@gmail.com)
      </footer>

      <WorksheetGeneratorModal isOpen={generatorOpen} onClose={() => setGeneratorOpen(false)} />
    </div>
  );
}
