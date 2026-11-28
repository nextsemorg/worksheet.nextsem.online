export interface SubjectStatus {
  subject: string;
  interleavedSuites: number;
  studentWorksheets: number;
  teacherKeys: number;
  featuredTopic: string;
  totalPdfFiles: number;
  status: "Completed & Ready" | "In Progress" | "Cataloged";
  statusColor: string;
}

export interface ClassStatusReport {
  classLevel: string;
  totalWorksheets: number;
  subjects: SubjectStatus[];
}

export const WORKSHEET_STATUS_DATA: ClassStatusReport[] = [
  {
    classLevel: "Class 12",
    totalWorksheets: 24,
    subjects: [
      {
        subject: "Chemistry",
        interleavedSuites: 1, // 68-page
        studentWorksheets: 34,
        teacherKeys: 34,
        featuredTopic: "Unit 7: Alcohols, Phenols & Ethers (All 34 Pages with Explicit Hints)",
        totalPdfFiles: 6,
        status: "Completed & Ready",
        statusColor: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
      },
      {
        subject: "History (Hindi)",
        interleavedSuites: 1, // 62-page
        studentWorksheets: 31,
        teacherKeys: 31,
        featuredTopic: "थीम 10: उपनिवेशवाद और देहात (100% Crisp HarfBuzz Hindi)",
        totalPdfFiles: 12,
        status: "Completed & Ready",
        statusColor: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
      },
      {
        subject: "Physics",
        interleavedSuites: 0,
        studentWorksheets: 6,
        teacherKeys: 3,
        featuredTopic: "Alternating Current Complete Pack & Test Series",
        totalPdfFiles: 9,
        status: "Completed & Ready",
        statusColor: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
      }
    ]
  },
  {
    classLevel: "Class 11",
    totalWorksheets: 25,
    subjects: [
      {
        subject: "Accountancy",
        interleavedSuites: 1, // 34-page
        studentWorksheets: 17,
        teacherKeys: 17,
        featuredTopic: "Chapter 17: Rectification of Errors (TS Grewal Official Alignment)",
        totalPdfFiles: 14,
        status: "Completed & Ready",
        statusColor: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
      },
      {
        subject: "History (Hindi)",
        interleavedSuites: 1, // 4-page
        studentWorksheets: 4,
        teacherKeys: 2,
        featuredTopic: "थीम 7: आधुनिकीकरण के रास्ते + थीम 4: तीन वर्ग 70Q Packs",
        totalPdfFiles: 13,
        status: "Completed & Ready",
        statusColor: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
      }
    ]
  },
  {
    classLevel: "Class 09",
    totalWorksheets: 12,
    subjects: [
      {
        subject: "Mathematics",
        interleavedSuites: 1,
        studentWorksheets: 14,
        teacherKeys: 14,
        featuredTopic: "Chapter 13: Surface Areas & Volumes (3D Mensuration Vectors)",
        totalPdfFiles: 6,
        status: "Completed & Ready",
        statusColor: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
      },
      {
        subject: "Science",
        interleavedSuites: 0,
        studentWorksheets: 4,
        teacherKeys: 2,
        featuredTopic: "Laws of Chemical Combination (Conservation of Mass & Constant Proportions)",
        totalPdfFiles: 4,
        status: "Completed & Ready",
        statusColor: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
      }
    ]
  },
  {
    classLevel: "Class 07",
    totalWorksheets: 16,
    subjects: [
      {
        subject: "Science",
        interleavedSuites: 1,
        studentWorksheets: 9,
        teacherKeys: 9,
        featuredTopic: "Chapter 10: Respiration in Organisms",
        totalPdfFiles: 6,
        status: "Completed & Ready",
        statusColor: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
      },
      {
        subject: "Social Science",
        interleavedSuites: 0,
        studentWorksheets: 4,
        teacherKeys: 2,
        featuredTopic: "SST Part 2 Ch 2: New Kings and Kingdoms (Laser Edition Hindi & Eng)",
        totalPdfFiles: 4,
        status: "Completed & Ready",
        statusColor: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
      },
      {
        subject: "Mathematics",
        interleavedSuites: 0,
        studentWorksheets: 2,
        teacherKeys: 1,
        featuredTopic: "Chapter 1: Integers OneNote Worksheet",
        totalPdfFiles: 2,
        status: "Completed & Ready",
        statusColor: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
      }
    ]
  },
  {
    classLevel: "Class 05",
    totalWorksheets: 8,
    subjects: [
      {
        subject: "English Grammar",
        interleavedSuites: 0,
        studentWorksheets: 4,
        teacherKeys: 2,
        featuredTopic: "English Tenses Master Practice",
        totalPdfFiles: 4,
        status: "Completed & Ready",
        statusColor: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
      },
      {
        subject: "Mathematics",
        interleavedSuites: 0,
        studentWorksheets: 3,
        teacherKeys: 1,
        featuredTopic: "Multiplication & Arithmetic Practice Packs",
        totalPdfFiles: 3,
        status: "Completed & Ready",
        statusColor: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
      }
    ]
  },
  {
    classLevel: "Class 03",
    totalWorksheets: 4,
    subjects: [
      {
        subject: "Mathematics",
        interleavedSuites: 0,
        studentWorksheets: 2,
        teacherKeys: 2,
        featuredTopic: "Class 3 Mathematics Diagnostic & Teacher Answer Key",
        totalPdfFiles: 3,
        status: "Completed & Ready",
        statusColor: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
      }
    ]
  },
  {
    classLevel: "Class 02",
    totalWorksheets: 10,
    subjects: [
      {
        subject: "English",
        interleavedSuites: 1,
        studentWorksheets: 40,
        teacherKeys: 0,
        featuredTopic: "CCE English Std-2 Comprehensive Workbook",
        totalPdfFiles: 4,
        status: "Completed & Ready",
        statusColor: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
      },
      {
        subject: "Mathematics & EVS",
        interleavedSuites: 0,
        studentWorksheets: 20,
        teacherKeys: 0,
        featuredTopic: "Grade 2 Math & EVS Worksheets 2021-22 & Joyful Maths Ch 11",
        totalPdfFiles: 4,
        status: "Completed & Ready",
        statusColor: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
      }
    ]
  },
  {
    classLevel: "Class 01",
    totalWorksheets: 6,
    subjects: [
      {
        subject: "English (Mridang) & Hindi",
        interleavedSuites: 0,
        studentWorksheets: 4,
        teacherKeys: 2,
        featuredTopic: "Mridang Unit 1 & Unit 2 Exercises + Sarangi Readiness",
        totalPdfFiles: 6,
        status: "Completed & Ready",
        statusColor: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
      }
    ]
  },
  {
    classLevel: "Pre-Primary / Bridge",
    totalWorksheets: 52,
    subjects: [
      {
        subject: "Foundational Triad",
        interleavedSuites: 1, // 50-page
        studentWorksheets: 50,
        teacherKeys: 12,
        featuredTopic: "50-Page Master Bridge Workbook + 12-Day Daily 2-Up A4 Readiness Sheets",
        totalPdfFiles: 8,
        status: "Completed & Ready",
        statusColor: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
      }
    ]
  },
  {
    classLevel: "Universal Grammar (Grades 5-10)",
    totalWorksheets: 44,
    subjects: [
      {
        subject: "English Grammar",
        interleavedSuites: 1,
        studentWorksheets: 40,
        teacherKeys: 40,
        featuredTopic: "4-Topics Workbook (Homophones, Punctuation, Verbs, Application) + t001-t040 Series",
        totalPdfFiles: 42,
        status: "Completed & Ready",
        statusColor: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
      }
    ]
  }
];
