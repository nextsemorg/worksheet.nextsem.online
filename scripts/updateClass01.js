const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "src/data/driveFull12ClassesBooks.json");
const data = JSON.parse(fs.readFileSync(filePath, "utf8"));
const c1 = data["Class 01"];

if (c1) {
  const newC1 = {};
  for (const [k, v] of Object.entries(c1)) {
    let newKey = k;
    if (k.includes("Mridang")) newKey = "English (Mridang)";
    else if (k.includes("Sarangi")) newKey = "Hindi (Sarangi)";
    else if (k.includes("Joyful") && k.includes("English")) newKey = "Maths - Joyful (English)";
    else if (k.includes("Joyful") && k.includes("Hindi")) newKey = "Maths - Joyful (Hindi)";
    else if (k.includes("Exam_Papers")) newKey = "Exam Sample Papers";
    newC1[newKey] = v;
  }
  data["Class 01"] = newC1;
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf8");
  console.log("Successfully updated driveFull12ClassesBooks.json Class 01 keys:", Object.keys(newC1));
}
