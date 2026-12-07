/**
 * Pending Worksheets Tracker (Class 1 to Class 12 + IGNOU BCA)
 * Reads live CLASS_OPTIONS from src/app/HomeTabsClient.tsx and records
 * every Subject & Chapter whose worksheet still needs to be created.
 *
 * Usage: node pending_worksheets.mjs
 */

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const homeClientPath = path.join(__dirname, "src", "app", "HomeTabsClient.tsx");
const outJsonPath = path.join(__dirname, "pending_worksheets.json");

const src = fs.readFileSync(homeClientPath, "utf8");

// Parse classes, subjects, and chapters cleanly
const classBlockStart = src.indexOf("const CLASS_OPTIONS: ClassOption[] = [");
const classBlockEnd = src.indexOf("export default function HomeTabsClient()", classBlockStart);
const block = src.slice(classBlockStart, classBlockEnd);

const classes = [];
const classRegex = /\{\s*id:\s*"([^"]+)",\s*topLabel:\s*"([^"]+)",\s*mainLabel:\s*"([^"]+)",\s*badgeLabel:\s*"([^"]+)",\s*subjects:\s*\[/g;
const cMatches = [...block.matchAll(classRegex)];

for (let i = 0; i < cMatches.length; i++) {
  const cId = cMatches[i][1];
  const badge = cMatches[i][4];
  const start = cMatches[i].index;
  const end = i + 1 < cMatches.length ? cMatches[i + 1].index : block.length;
  const cChunk = block.slice(start, end);

  const subjRegex = /\{\s*id:\s*"([^"]+)",\s*name:\s*"([^"]+)",[\s\S]*?available:\s*(true|false),\s*chapters:\s*\[([\s\S]*?)\]\s*\}/g;
  const pendingSubjects = [];
  const partialSubjects = [];
  let readySubjCount = 0;

  for (const sm of cChunk.matchAll(subjRegex)) {
    const sId = sm[1];
    const sName = sm[2];
    const sAvail = sm[3] === "true";
    const chChunk = sm[4];

    if (!sAvail) {
      pendingSubjects.push({ id: sId, name: sName, status: "Full Subject Pending" });
    } else {
      readySubjCount++;
      const chRegex = /num:\s*"([^"]+)",\s*title:\s*"([^"]+)",[\s\S]*?available:\s*(true|false)/g;
      const pendingChapters = [];
      for (const cm of chChunk.matchAll(chRegex)) {
        if (cm[3] === "false") {
          pendingChapters.push({ num: cm[1], title: cm[2] });
        }
      }
      if (pendingChapters.length > 0) {
        partialSubjects.push({ id: sId, name: sName, pendingChapters });
      }
    }
  }

  classes.push({
    id: cId,
    classLabel: badge,
    readySubjects: readySubjCount,
    pendingSubjectsCount: pendingSubjects.length,
    pendingSubjects,
    partialSubjects
  });
}

const report = {
  generatedAt: new Date().toISOString(),
  note: "Worksheets are saved at worksheet.nextsem@gmail.com Google Drive and served via worksheet.nextsem.online",
  totalPendingSubjects: classes.reduce((acc, c) => acc + c.pendingSubjectsCount, 0),
  classes
};

fs.writeFileSync(outJsonPath, JSON.stringify(report, null, 2), "utf8");

console.log("=== PENDING WORKSHEETS QUEUE (Class 1 to Class 12) ===");
for (const c of classes) {
  console.log(`\n[${c.classLabel}] Ready Subjects: ${c.readySubjects} | Pending Subjects: ${c.pendingSubjectsCount}`);
  if (c.pendingSubjects.length > 0) {
    console.log("  Pending Subjects:", c.pendingSubjects.map((s) => s.name).join(" | "));
  }
  for (const ps of c.partialSubjects) {
    console.log(`  Partial (${ps.name}) Pending Chapters:`, ps.pendingChapters.map((ch) => `${ch.num}: ${ch.title}`).join(", "));
  }
}
console.log(`\nTotal Pending Subjects: ${report.totalPendingSubjects}`);
console.log(`Saved full JSON tracker -> ${outJsonPath}`);
