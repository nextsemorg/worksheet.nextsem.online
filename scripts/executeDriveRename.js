const { execSync } = require("child_process");
const fs = require("fs");

function cleanName(raw, className) {
  let name = raw.trim();

  // Specific exact overrides
  const specificMap = {
    // Class 02
    "Class_2_English-Mridang_NEW_NCERT": "English (Mridang)",
    
    // Class 03
    "3rd Santoor": "English (Santoor)",
    "Class-3": "Class 3 Books",

    // Class 04
    "English_Santoor": "English (Santoor)",
    "Math-Mela": "Maths (Math Mela)",

    // Class 05
    "EVS-Our Wondrous World-5th-NEW-NCERT": "EVS (Our Wondrous World)",
    "Math-Mala-5th-NEW-NCERT": "Maths (Math Mela)",

    // Class 06
    "6th Exploring Society India and Beyond": "Social Science (Exploring Society)",
    "6th Ganita Prakash": "Maths (Ganita Prakash)",
    "6th Jigyasa": "Science (Jigyasa - Hindi)",
    "6th Poorvi": "English (Poorvi)",
    "6th Samaj ka Aadhyan  Bharat or uske aage": "Social Science (Samaj ka Adhyayan)",
    "6th Science in Eng med": "Science (Curiosity)",
    "Malhar_Hindi_6th_NEW_NCERT": "Hindi (Malhar)",

    // Class 07
    "7th Curiosity": "Science (Curiosity)",
    "7th_Ganita Prakash Part I": "Maths - Ganita Prakash (Part 1)",
    "7th_Malhar_hindi_NEW_NCERT": "Hindi (Malhar)",
    "Ganit prakash 7th Part II": "Maths - Ganita Prakash (Part 2)",

    // Class 08
    "8th Curiosity": "Science (Curiosity)",
    "8th Exploring Society India and Beyond": "Social Science (Exploring Society)",
    "8th Ganita Prakash p1": "Maths - Ganita Prakash (Part 1)",
    "8th Jigyasa": "Science (Jigyasa - Hindi)",
    "8th Poorvi": "English (Poorvi)",

    // Class 09
    "9th science_NEW": "Science",
    "9th_Ganita_Manjari": "Maths (Ganita Manjari)",
    "old 9TH Bharat Aur Samkalin Vishwa-I": "History (Bharat Aur Samkalin Vishwa I)",
    "old 9th maths": "Mathematics",
    "old 9th science": "Science",
    "old 9th Vigyan": "Science (Vigyan - Hindi)",
    "old Loktantrik Rajniti 9th": "Civics (Loktantrik Rajniti)",

    // Class 10
    "10th Maths": "Mathematics",
    "Science 10th": "Science",
    "Vigyan 10th": "Science (Vigyan - Hindi)",

    // Class 11
    "11th Bharat ka Samvidhan Sidhant aur Vavhar": "Pol. Science (Samvidhan Sidhant)",
    "11th Bhutiq Bhugol ke Mul Sidhant": "Geography (Bhautik Bhugol Sidhant)",
    "11th Bio": "Biology",
    "11th Chem p1": "Chemistry (Part 1)",
    "11th Chem p2": "Chemistry (Part 2)",
    "11th geography fundamental of physical geo": "Geography (Physical Geography)",
    "11th History Themes in World History": "History (Themes in World History)",
    "11th Indian Constitution at Work": "Pol. Science (Indian Constitution at Work)",
    "11th Maths": "Mathematics",
    "11th phy p1": "Physics (Part 1)",
    "11th phy p2": "Physics (Part 2)",
    "11th Political Theory": "Political Theory",
    "11th Rajnitik Sidhant": "Pol. Science (Rajnitik Sidhant)",
    "11th Vishwa Itihas Ke Kuch Vishay": "History (Vishwa Itihas)",

    // Class 12
    "12th chemistry I": "Chemistry (Part 1)",
    "12th chemistry II": "Chemistry (Part 2)",
    "12th Contemporary World Politics": "Pol. Science (Contemporary World Politics)",
    "12th Human Ecology and Family Sciences Part I": "Home Science (Part 1)",
    "12th Human Ecology and Family Sciences Part II": "Home Science (Part 2)",
    "12th India People and Economy": "Geography (India People & Economy)",
    "12th Manav Bhugol Ke Mool Siddhant": "Geography (Manav Bhugol - Hindi)",
    "12th Math Part-I": "Mathematics (Part 1)",
    "12th Math Part-II": "Mathematics (Part 2)",
    "12th Physics Part-I": "Physics (Part 1)",
    "12th Physics Part-II": "Physics (Part 2)",
    "12th Politics in India since Independence": "Pol. Science (India Since Independence)",
    "12th Samkalin Vishwa Rajniti": "Pol. Science (Samkalin Vishwa - Hindi)",
    "12th Swatantra Bharat Mein Rajniti-II": "Pol. Science (Swatantra Bharat - Hindi)",
    "12th Themes in Indian History Part-I": "History (Themes in Indian History 1)",
    "12th Themes in Indian History Part-II": "History (Themes in Indian History 2)",
    "12th Themes in Indian History Part-III": "History (Themes in Indian History 3)",
    "12th Biology": "Biology",
    "12th Fundamentals of Human Geography": "Geography (Fundamentals Human Geo)"
  };

  if (specificMap[name]) return specificMap[name];

  // Pattern cleanups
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

const plan = JSON.parse(fs.readFileSync("scripts/rename_plan.json", "utf8"));
let renamedCount = 0;
let skippedCount = 0;

for (const item of plan) {
  const newName = cleanName(item.current, item.class);
  if (newName !== item.current) {
    try {
      console.log(`[${item.class}] Renaming: "${item.current}" -> "${newName}"`);
      // Escape double quotes in newName if any
      const escapedNewName = newName.replace(/"/g, '\\"');
      execSync(`gdrive mutate rename ${item.id} "${escapedNewName}"`, { stdio: "pipe" });
      renamedCount++;
    } catch (err) {
      console.error(`Failed to rename ${item.current}:`, err.message);
    }
  } else {
    skippedCount++;
  }
}

console.log(`\nCOMPLETED: ${renamedCount} folders renamed on Google Drive. ${skippedCount} already clean.`);
