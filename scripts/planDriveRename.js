const { execSync } = require("child_process");
const fs = require("fs");
const path = require("path");

const classFolders = [
  { class: "Class 02", id: "1fYciN3d-yaVFwQTQQM75x7bFrkUrtjoB" },
  { class: "Class 03", id: "1BDnigIAVWoOLFwC7b_1lzMZ3baipJSAx" },
  { class: "Class 04", id: "1MG6w6MnW0DQThRxkOQmxqOczR4HwOLDh" },
  { class: "Class 05", id: "1MUSwtdFHuh1hNaSkVFCSe1K5M81Q-BS1" },
  { class: "Class 06", id: "1tBtbXa82OMrXpYIrfXiOodmDlcRAJWTA" },
  { class: "Class 07", id: "1dwStdhvHCLWRxvqh9eyLYVti8KkCleww" },
  { class: "Class 08", id: "1VUog2W5n0DooxSeXy9Fpw8AiOI-AeIiD" },
  { class: "Class 09", id: "1YG0L-gkzijWxtUyIBCuqAAI7nduvisC4" },
  { class: "Class 10", id: "1wK9eNY-v7HCz8jwK4d9yfmVaQjPJw2E2" },
  { class: "Class 11", id: "1vW0d0K-0j1b3O6pqMmWleUqbXKQXrPXv" },
  { class: "Class 12", id: "1R4D5N8a-EKDXLD6c0IjOLMj7tSYMIRml" }
];

function cleanName(raw) {
  let name = raw.trim();

  // Known clean mappings
  if (/mridang/i.test(name)) return "English (Mridang)";
  if (/sarangi/i.test(name)) return "Hindi (Sarangi)";
  if (/joyful.*english/i.test(name)) return "Maths - Joyful (English)";
  if (/joyful.*hindi/i.test(name)) return "Maths - Joyful (Hindi)";
  if (/exam.*paper/i.test(name)) return "Exam Sample Papers";
  if (/curiosity/i.test(name)) return "Science (Curiosity)";
  if (/ganit.*prakash.*(part\s*i\b|part-1|p1|pt1)/i.test(name)) return "Maths - Ganita Prakash (Part 1)";
  if (/ganit.*prakash.*(part\s*ii\b|part-2|p2|pt2)/i.test(name)) return "Maths - Ganita Prakash (Part 2)";
  if (/ganit.*prakash/i.test(name)) return "Maths (Ganita Prakash)";
  if (/malhar/i.test(name)) return "Hindi (Malhar)";
  if (/marigold/i.test(name)) return "English (Marigold)";
  if (/rimjhim/i.test(name)) return "Hindi (Rimjhim)";
  if (/honeycomb/i.test(name)) return "English (Honeycomb)";
  if (/an\s*alien\s*hand/i.test(name)) return "English (An Alien Hand)";
  if (/vasant/i.test(name)) return "Hindi (Vasant)";
  if (/durva/i.test(name)) return "Hindi (Durva)";
  if (/our\s*pasts/i.test(name)) return "History (Our Pasts)";
  if (/social\s*and\s*political/i.test(name)) return "Civics (Social & Political Life)";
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
  if (/bio.*(part\s*i\b|part-1|p1|pt1)/i.test(name)) return "Biology (Part 1)";
  if (/bio.*(part\s*ii\b|part-2|p2|pt2)/i.test(name)) return "Biology (Part 2)";

  // General clean
  let cleaned = name
    .replace(/^Class_\d+_/i, "")
    .replace(/^old_\d+th_/i, "")
    .replace(/^old\s*\d+th\s*/i, "")
    .replace(/_NEW_NCERT$/i, "")
    .replace(/NEW_NCERT/i, "")
    .replace(/^\d+(st|nd|rd|th)[_\s]*/i, "")
    .replace(/_/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  return cleaned || raw;
}

const allFolders = [];

for (const cf of classFolders) {
  try {
    const out = execSync(`gdrive readonly ls ${cf.id} --json`, { encoding: "utf8" });
    const items = JSON.parse(out);
    for (const item of items) {
      if (item.mimeType === "application/vnd.google-apps.folder") {
        const target = cleanName(item.name);
        allFolders.push({
          class: cf.class,
          id: item.id,
          current: item.name,
          target: target,
          needsRename: item.name !== target
        });
      }
    }
  } catch (e) {
    console.error(`Error listing ${cf.class}:`, e.message);
  }
}

fs.writeFileSync("scripts/rename_plan.json", JSON.stringify(allFolders, null, 2), "utf8");
console.log(`Found ${allFolders.length} total folders across Class 02-12.`);
const toRename = allFolders.filter(f => f.needsRename);
console.log(`${toRename.length} folders need renaming.`);
