const fs = require('fs');
const path = require('path');

const targetDir = 'c:\\Users\\Manoj\\nextsemorg\\worksheet.nextsem.online\\worksheets\\basics\\mathematics';

// 12 Days content structured specifically for 2-Up A4 printing (Top Half: CW / Concept, Bottom Half: HW / Practice)
// Plus a complete unified master workbook file that has all 12 days on 6 A4 sheets (2 per sheet, Page 1 of 6 ... Page 6 of 6)

const daysData = [
  {
    day: "Day 01",
    dayNum: "01",
    title: "Numbers 1 to 5 (संख्या 1 से 5)",
    subtitle: "Counting & Tracing Fundamentals • NCERT Foundational Stage",
    cw: {
      tag: "CLASSWORK • PART A",
      instr: "Trace the numbers and count the friendly objects:",
      items: [
        { num: "1", word: "One", icon: "☀️", count: 1, trace: "1  1  1  1  1" },
        { num: "2", word: "Two", icon: "⭐ ⭐", count: 2, trace: "2  2  2  2  2" },
        { num: "3", word: "Three", icon: "🍎 🍎 🍎", count: 3, trace: "3  3  3  3  3" },
        { num: "4", word: "Four", icon: "🎈 🎈 🎈 🎈", count: 4, trace: "4  4  4  4  4" },
        { num: "5", word: "Five", icon: "🌸 🌸 🌸 🌸 🌸", count: 5, trace: "5  5  5  5  5" }
      ]
    },
    hw: {
      tag: "HOMEWORK / PRACTICE • PART B",
      instr: "Count and write the correct number in the box [  ]:",
      tasks: [
        { prompt: "Count the smiling stars: ⭐ ⭐ ⭐", boxLabel: "Total Stars = [ &nbsp;&nbsp;&nbsp; ]" },
        { prompt: "Count the sweet apples: 🍎 🍎 🍎 🍎", boxLabel: "Total Apples = [ &nbsp;&nbsp;&nbsp; ]" },
        { prompt: "Count the flying birds: 🕊️ 🕊️", boxLabel: "Total Birds = [ &nbsp;&nbsp;&nbsp; ]" },
        { prompt: "Write missing numbers: 1, ___, 3, ___, 5", boxLabel: "Fill blanks: 2 & 4" }
      ]
    }
  },
  {
    day: "Day 02",
    dayNum: "02",
    title: "Numbers 6 to 10 (संख्या 6 से 10)",
    subtitle: "Counting, Tracing & Number Train • Ten-Frame Basics",
    cw: {
      tag: "CLASSWORK • PART A",
      instr: "Trace numbers 6 to 10 and speak aloud:",
      items: [
        { num: "6", word: "Six", icon: "🍬 🍬 🍬 🍬 🍬 🍬", count: 6, trace: "6  6  6  6  6" },
        { num: "7", word: "Seven", icon: "🎨 🎨 🎨 🎨 🎨 🎨 🎨", count: 7, trace: "7  7  7  7  7" },
        { num: "8", word: "Eight", icon: "🚗 🚗 🚗 🚗 🚗 🚗 🚗 🚗", count: 8, trace: "8  8  8  8  8" },
        { num: "9", word: "Nine", icon: "🧁 🧁 🧁 🧁 🧁 🧁 🧁 🧁 🧁", count: 9, trace: "9  9  9  9  9" },
        { num: "10", word: "Ten", icon: "🔟 (Full Ten-Frame)", count: 10, trace: "10 10 10 10 10" }
      ]
    },
    hw: {
      tag: "HOMEWORK / PRACTICE • PART B",
      instr: "Complete the Number Train & Match the counts:",
      tasks: [
        { prompt: "Match 7: [ ⚽ ⚽ ⚽ ⚽ ⚽ ⚽ ⚽ ] ➔ ➔", boxLabel: "Draw line to: ( 7 )" },
        { prompt: "Match 9: [ 🍓 🍓 🍓 🍓 🍓 🍓 🍓 🍓 🍓 ] ➔ ➔", boxLabel: "Draw line to: ( 9 )" },
        { prompt: "Fill the Number Train: [ 6 ] ➔ [ ___ ] ➔ [ 8 ] ➔ [ ___ ] ➔ [ 10 ]", boxLabel: "Write: 7 & 9" },
        { prompt: "Which is bigger? Circle the greater number: ( 6 ) or ( 9 )", boxLabel: "Circle: ( 9 )" }
      ]
    }
  },
  {
    day: "Day 03",
    dayNum: "03",
    title: "Pre-Number Concepts (पूर्व-संख्या संकल्पना)",
    subtitle: "Big/Small • Tall/Short • More/Less Visual Comparison",
    cw: {
      tag: "CLASSWORK • PART A",
      instr: "Tick (✓) the correct answer according to the rule:",
      items: [
        { num: "Q1", word: "Big vs Small", icon: "🐘 (Big Elephant) vs 🐁 (Small Mouse)", count: "", trace: "Tick (✓) the BIG animal: [   ]" },
        { num: "Q2", word: "Tall vs Short", icon: "🦒 (Tall Giraffe) vs 🐇 (Short Rabbit)", count: "", trace: "Tick (✓) the TALL animal: [   ]" },
        { num: "Q3", word: "Heavy vs Light", icon: "🍉 (Heavy Watermelon) vs 🍃 (Light Leaf)", count: "", trace: "Tick (✓) the HEAVY one: [   ]" }
      ]
    },
    hw: {
      tag: "HOMEWORK / PRACTICE • PART B",
      instr: "Visual comparison and quantity assessment:",
      tasks: [
        { prompt: "Box A: [ 🐟 🐟 🐟 🐟 🐟 ] &nbsp;&nbsp;|&nbsp;&nbsp; Box B: [ 🐟 🐟 ]", boxLabel: "Tick (✓) box with MORE fish: [ A / B ]" },
        { prompt: "Jar 1: [ 🍬 🍬 ] &nbsp;&nbsp;|&nbsp;&nbsp; Jar 2: [ 🍬 🍬 🍬 🍬 🍬 🍬 ]", boxLabel: "Tick (✓) jar with LESS toffees: [ 1 / 2 ]" },
        { prompt: "Draw a ball BIGGER than this: ⚽ ➔ ➔", boxLabel: "[ Draw large circle here ]" },
        { prompt: "Draw a tree TALLER than this: 🌲 ➔ ➔", boxLabel: "[ Draw tall tree here ]" }
      ]
    }
  },
  {
    day: "Day 04",
    dayNum: "04",
    title: "2D Shapes & Patterns (आकृतियाँ और पैटर्न)",
    subtitle: "Circle, Square, Triangle, Rectangle & Pattern Sequencing",
    cw: {
      tag: "CLASSWORK • PART A",
      instr: "Recognize shapes, count corners, and trace them:",
      items: [
        { num: "⚪", word: "Circle", icon: "Round like a Sun • 0 corners", count: "0 corners", trace: "Trace: ◯  ◯  ◯  ◯" },
        { num: "⬜", word: "Square", icon: "4 equal sides • 4 corners", count: "4 corners", trace: "Trace: ▢  ▢  ▢  ▢" },
        { num: "▲", word: "Triangle", icon: "3 sides • 3 corners", count: "3 corners", trace: "Trace: △  △  △  △" },
        { num: "▬", word: "Rectangle", icon: "Opposite sides equal • 4 corners", count: "4 corners", trace: "Trace: ▭  ▭  ▭  ▭" }
      ]
    },
    hw: {
      tag: "HOMEWORK / PRACTICE • PART B",
      instr: "Complete the repeating pattern sequence (पैटर्न पूरा करें):",
      tasks: [
        { prompt: "Sequence 1: 🔴 ➔ 🔷 ➔ 🔴 ➔ 🔷 ➔ [ &nbsp;&nbsp;&nbsp; ]", boxLabel: "Draw next shape: [ 🔴 ]" },
        { prompt: "Sequence 2: ▲ ➔ ▲ ➔ 🟢 ➔ ▲ ➔ ▲ ➔ [ &nbsp;&nbsp;&nbsp; ]", boxLabel: "Draw next shape: [ 🟢 ]" },
        { prompt: "Sequence 3: ☀️ ➔ 🌙 ➔ ☀️ ➔ 🌙 ➔ [ &nbsp;&nbsp;&nbsp; ]", boxLabel: "Draw next shape: [ ☀️ ]" },
        { prompt: "Count corners in a triangle (▲):", boxLabel: "Corners = [ &nbsp;3&nbsp; ]" }
      ]
    }
  },
  {
    day: "Day 05",
    dayNum: "05",
    title: "Concept of Zero & Backward Counting (शून्य और उल्टी गिनती)",
    subtitle: "Zero = Empty / Nothing • Countdown Rocket (10 to 1)",
    cw: {
      tag: "CLASSWORK • PART A",
      instr: "Understand Zero (0) - Nothing in the basket:",
      items: [
        { num: "Basket A", word: "3 Apples", icon: "🧺 [ 🍎 🍎 🍎 ]", count: "3", trace: "Count: 3 apples" },
        { num: "Basket B", word: "All Eaten!", icon: "🧺 [ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ] (EMPTY)", count: "0", trace: "Count: 0 = ZERO (शून्य)" },
        { num: "Rule", word: "Golden Rule", icon: "0 means ZERO = Empty / No items!", count: "0", trace: "Trace 0: 0  0  0  0  0" }
      ]
    },
    hw: {
      tag: "HOMEWORK / PRACTICE • PART B",
      instr: "Countdown Rocket! Write backward from 10 down to 1:",
      tasks: [
        { prompt: "Top steps: 10 ➔ 9 ➔ [ ___ ] ➔ 7 ➔ [ ___ ]", boxLabel: "Fill: 8 and 6" },
        { prompt: "Middle steps: 5 ➔ [ ___ ] ➔ 3 ➔ [ ___ ] ➔ 1", boxLabel: "Fill: 4 and 2" },
        { prompt: "Plate with 0 cookies: Draw an empty plate 🍽️", boxLabel: "[ Draw clean plate = 0 ]" },
        { prompt: "Blast-off countdown: 3, 2, 1, 🚀 BLAST OFF!", boxLabel: "Shout & Clap!" }
      ]
    }
  },
  {
    day: "Day 06",
    dayNum: "06",
    title: "Before, After & Between Numbers (आगे, पीछे और बीच की संख्या)",
    subtitle: "Number Line Navigation (1 to 10)",
    cw: {
      tag: "CLASSWORK • PART A",
      instr: "Write the number that comes AFTER (बाद में) and BEFORE (पहले):",
      items: [
        { num: "After", word: "4 ➔ [ &nbsp;&nbsp; ]", icon: "What comes after 4?", count: "", trace: "Answer: 5" },
        { num: "After", word: "7 ➔ [ &nbsp;&nbsp; ]", icon: "What comes after 7?", count: "", trace: "Answer: 8" },
        { num: "Before", word: "[ &nbsp;&nbsp; ] ➔ 3", icon: "What comes before 3?", count: "", trace: "Answer: 2" },
        { num: "Before", word: "[ &nbsp;&nbsp; ] ➔ 9", icon: "What comes before 9?", count: "", trace: "Answer: 8" }
      ]
    },
    hw: {
      tag: "HOMEWORK / PRACTICE • PART B",
      instr: "Write the number that comes IN-BETWEEN (बीच में):",
      tasks: [
        { prompt: "2 &nbsp; [ &nbsp;&nbsp;&nbsp; ] &nbsp; 4", boxLabel: "In-between = [ &nbsp;3&nbsp; ]" },
        { prompt: "5 &nbsp; [ &nbsp;&nbsp;&nbsp; ] &nbsp; 7", boxLabel: "In-between = [ &nbsp;6&nbsp; ]" },
        { prompt: "8 &nbsp; [ &nbsp;&nbsp;&nbsp; ] &nbsp; 10", boxLabel: "In-between = [ &nbsp;9&nbsp; ]" },
        { prompt: "What comes just before 10? [ &nbsp;&nbsp;&nbsp; ]", boxLabel: "Answer = [ &nbsp;9&nbsp; ]" }
      ]
    }
  },
  {
    day: "Day 07",
    dayNum: "07",
    title: "Numbers 11 to 15 (Teen Numbers • संख्या 11 से 15)",
    subtitle: "Understanding 10 + Extra Ones (Ten-Frames)",
    cw: {
      tag: "CLASSWORK • PART A",
      instr: "10 and more: See how 10 + 1 makes 11:",
      items: [
        { num: "11", word: "10 + 1", icon: "📦(10) + 🍎(1) = 11 (Eleven)", count: "11", trace: "11  11  11  11" },
        { num: "12", word: "10 + 2", icon: "📦(10) + 🍎🍎(2) = 12 (Twelve)", count: "12", trace: "12  12  12  12" },
        { num: "13", word: "10 + 3", icon: "📦(10) + 🍎🍎🍎(3) = 13 (Thirteen)", count: "13", trace: "13  13  13  13" },
        { num: "14", word: "10 + 4", icon: "📦(10) + 🍎🍎🍎🍎(4) = 14 (Fourteen)", count: "14", trace: "14  14  14  14" },
        { num: "15", word: "10 + 5", icon: "📦(10) + 🍎🍎🍎🍎🍎(5) = 15 (Fifteen)", count: "15", trace: "15  15  15  15" }
      ]
    },
    hw: {
      tag: "HOMEWORK / PRACTICE • PART B",
      instr: "Break into 10 and Ones (दहाई और इकाई):",
      tasks: [
        { prompt: "12 = 10 + [ &nbsp;&nbsp;&nbsp; ]", boxLabel: "Write: [ &nbsp;2&nbsp; ]" },
        { prompt: "14 = 10 + [ &nbsp;&nbsp;&nbsp; ]", boxLabel: "Write: [ &nbsp;4&nbsp; ]" },
        { prompt: "10 + 5 = [ &nbsp;&nbsp;&nbsp; ]", boxLabel: "Write: [ 15 ]" },
        { prompt: "Count: ⭐⭐⭐⭐⭐ ⭐⭐⭐⭐⭐ ⭐⭐ = [ ___ ]", boxLabel: "Total = [ 12 ]" }
      ]
    }
  },
  {
    day: "Day 08",
    dayNum: "08",
    title: "Numbers 16 to 20 (संख्या 16 से 20)",
    subtitle: "Completing 1 to 20 Counting & Full Ten-Frames",
    cw: {
      tag: "CLASSWORK • PART A",
      instr: "Trace numbers 16 to 20 and learn their names:",
      items: [
        { num: "16", word: "Sixteen", icon: "10 + 6 = 16", count: "16", trace: "16  16  16  16" },
        { num: "17", word: "Seventeen", icon: "10 + 7 = 17", count: "17", trace: "17  17  17  17" },
        { num: "18", word: "Eighteen", icon: "10 + 8 = 18", count: "18", trace: "18  18  18  18" },
        { num: "19", word: "Nineteen", icon: "10 + 9 = 19", count: "19", trace: "19  19  19  19" },
        { num: "20", word: "Twenty", icon: "10 + 10 = 20 (Two full tens!)", count: "20", trace: "20  20  20  20" }
      ]
    },
    hw: {
      tag: "HOMEWORK / PRACTICE • PART B",
      instr: "Connect the dots / Missing number caterpillar (1 to 20):",
      tasks: [
        { prompt: "11, 12, [ ___ ], 14, 15", boxLabel: "Write: [ 13 ]" },
        { prompt: "16, [ ___ ], 18, [ ___ ], 20", boxLabel: "Write: [ 17 ] and [ 19 ]" },
        { prompt: "How many tens in 20? [ &nbsp;&nbsp;&nbsp; ] tens", boxLabel: "Write: [ &nbsp;2&nbsp; ] tens" },
        { prompt: "Which is greater? ( 15 ) or ( 19 )", boxLabel: "Circle: ( 19 )" }
      ]
    }
  },
  {
    day: "Day 09",
    dayNum: "09",
    title: "Picture Addition Up to 5 (चित्र जोड़ - 5 तक)",
    subtitle: "Putting Together with '+' Sign",
    cw: {
      tag: "CLASSWORK • PART A",
      instr: "Count objects and find total (गिनें और जोड़ें):",
      items: [
        { num: "1 + 1", word: "Apples", icon: "🍎 + 🍎 = 🍎🍎", count: "2", trace: "1 + 1 = 2" },
        { num: "2 + 1", word: "Fish", icon: "🐟🐟 + 🐟 = 🐟🐟🐟", count: "3", trace: "2 + 1 = 3" },
        { num: "3 + 1", word: "Stars", icon: "⭐⭐⭐ + ⭐ = ⭐⭐⭐⭐", count: "4", trace: "3 + 1 = 4" },
        { num: "3 + 2", word: "Balloons", icon: "🎈🎈🎈 + 🎈🎈 = 🎈🎈🎈🎈🎈", count: "5", trace: "3 + 2 = 5" }
      ]
    },
    hw: {
      tag: "HOMEWORK / PRACTICE • PART B",
      instr: "Solve the picture additions:",
      tasks: [
        { prompt: "🍦🍦 + 🍦🍦 = [ &nbsp;&nbsp;&nbsp; ]", boxLabel: "2 + 2 = [ &nbsp;4&nbsp; ]" },
        { prompt: "🦆 + 🦆🦆🦆🦆 = [ &nbsp;&nbsp;&nbsp; ]", boxLabel: "1 + 4 = [ &nbsp;5&nbsp; ]" },
        { prompt: "🌸🌸🌸 + 0 = [ &nbsp;&nbsp;&nbsp; ] (Adding 0 leaves same!)", boxLabel: "3 + 0 = [ &nbsp;3&nbsp; ]" },
        { prompt: "Draw 1 circle + Draw 2 circles = Total?", boxLabel: "Total = [ &nbsp;3&nbsp; ]" }
      ]
    }
  },
  {
    day: "Day 10",
    dayNum: "10",
    title: "Picture Addition Up to 10 (चित्र जोड़ - 10 तक)",
    subtitle: "Combining Groups within 10 • Concrete to Semi-Abstract",
    cw: {
      tag: "CLASSWORK • PART A",
      instr: "Add two groups to find the grand total:",
      items: [
        { num: "4 + 3", word: "Butterflies", icon: "🦋🦋🦋🦋 + 🦋🦋🦋 = 7", count: "7", trace: "4 + 3 = 7" },
        { num: "5 + 3", word: "Candies", icon: "🍬🍬🍬🍬🍬 + 🍬🍬🍬 = 8", count: "8", trace: "5 + 3 = 8" },
        { num: "6 + 3", word: "Flowers", icon: "🌸🌸🌸🌸🌸🌸 + 🌸🌸🌸 = 9", count: "9", trace: "6 + 3 = 9" },
        { num: "5 + 5", word: "Smilies", icon: "⭐⭐⭐⭐⭐ + ⭐⭐⭐⭐⭐ = 10", count: "10", trace: "5 + 5 = 10" }
      ]
    },
    hw: {
      tag: "HOMEWORK / PRACTICE • PART B",
      instr: "Write the answers in the boxes:",
      tasks: [
        { prompt: "6 + 2 = [ &nbsp;&nbsp;&nbsp; ]", boxLabel: "Answer = [ &nbsp;8&nbsp; ]" },
        { prompt: "7 + 3 = [ &nbsp;&nbsp;&nbsp; ]", boxLabel: "Answer = [ 10 ]" },
        { prompt: "4 + 4 = [ &nbsp;&nbsp;&nbsp; ]", boxLabel: "Answer = [ &nbsp;8&nbsp; ]" },
        { prompt: "Raju had 5 pencils. Papa gave 2 more. Total pencils?", boxLabel: "5 + 2 = [ &nbsp;7&nbsp; ]" }
      ]
    }
  },
  {
    day: "Day 11",
    dayNum: "11",
    title: "Picture Subtraction (चित्र घटाव • Take Away)",
    subtitle: "Taking Away by Crossing Out (X) with '-' Sign",
    cw: {
      tag: "CLASSWORK • PART A",
      instr: "Cross out (X) and count how many are left:",
      items: [
        { num: "3 - 1", word: "Birds", icon: "🕊️ 🕊️ <s>🕊️</s> (1 flew away)", count: "2", trace: "3 - 1 = 2 left" },
        { num: "4 - 2", word: "Apples", icon: "🍎 🍎 <s>🍎 🍎</s> (2 eaten)", count: "2", trace: "4 - 2 = 2 left" },
        { num: "5 - 3", word: "Balloons", icon: "🎈 🎈 <s>🎈 🎈 🎈</s> (3 burst)", count: "2", trace: "5 - 3 = 2 left" },
        { num: "6 - 1", word: "Cars", icon: "🚗 🚗 🚗 🚗 🚗 <s>🚗</s> (1 drove away)", count: "5", trace: "6 - 1 = 5 left" }
      ]
    },
    hw: {
      tag: "HOMEWORK / PRACTICE • PART B",
      instr: "Solve the take-away problems:",
      tasks: [
        { prompt: "5 - 2 = [ &nbsp;&nbsp;&nbsp; ] (Cross out 2 stars: ⭐⭐⭐⭐⭐)", boxLabel: "Left = [ &nbsp;3&nbsp; ]" },
        { prompt: "7 - 3 = [ &nbsp;&nbsp;&nbsp; ] (Cross out 3 dots)", boxLabel: "Left = [ &nbsp;4&nbsp; ]" },
        { prompt: "4 - 0 = [ &nbsp;&nbsp;&nbsp; ] (Nothing taken away!)", boxLabel: "Left = [ &nbsp;4&nbsp; ]" },
        { prompt: "Mita had 6 chocolates. She ate 2. How many left?", boxLabel: "6 - 2 = [ &nbsp;4&nbsp; ]" }
      ]
    }
  },
  {
    day: "Day 12",
    dayNum: "12",
    title: "Class 1 Readiness Assessment (कक्षा 1 प्रवेश तैयारी परीक्षा)",
    subtitle: "Graduation Assessment & Star Challenge • Foundational Milestone",
    cw: {
      tag: "CLASSWORK • PART A (DIAGNOSTIC TEST)",
      instr: "Final test before jumping into Class 1! Attempt all questions:",
      items: [
        { num: "Q1", word: "Counting", icon: "Write numbers from 11 to 20:", count: "11-20", trace: "11, __, 13, __, 15, __, 17, __, 19, 20" },
        { num: "Q2", word: "Add", icon: "4 + 5 = [ &nbsp;&nbsp;&nbsp; ]", count: "9", trace: "Answer: 9" },
        { num: "Q3", word: "Subtract", icon: "8 - 3 = [ &nbsp;&nbsp;&nbsp; ]", count: "5", trace: "Answer: 5" },
        { num: "Q4", word: "Between", icon: "14 [ ___ ] 16", count: "15", trace: "Answer: 15" }
      ]
    },
    hw: {
      tag: "HOMEWORK / PART B (GRADUATION CERTIFICATE)",
      instr: "Teacher / Parent Sign-off for Class 1 Promotion:",
      tasks: [
        { prompt: "Student Name: _________________________________", boxLabel: "Grade: [ ★ ★ ★ ★ ★ ]" },
        { prompt: "Foundational Math Skills Mastered: 1 to 20, Shapes, Add, Sub", boxLabel: "Status: READY FOR CLASS 1" },
        { prompt: "Teacher / Parent Signature: ______________________", boxLabel: "Date: ____________" },
        { prompt: "Next Goal: Class 1 Mathematics (Numbers 21-99 & 2-Digit Addition)", boxLabel: "CONGRATULATIONS!" }
      ]
    }
  }
];

function generateHtml2Up(data, pageNum, totalPages) {
  return `<!DOCTYPE html>
<html lang="hi">
<head>
<meta charset="UTF-8">
<title>${data.day} - ${data.title} (2-Up A4 Laser Print)</title>
<link href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@500;600;700;800&family=Nunito:wght@600;700;800;900&display=swap" rel="stylesheet">
<style>
  @page {
    size: A4 portrait;
    margin: 0;
  }
  * {
    box-sizing: border-box;
    -webkit-print-color-adjust: exact !important;
    print-color-adjust: exact !important;
  }
  body {
    margin: 0;
    padding: 0;
    background: #e2e8f0;
    font-family: 'Nunito', 'Baloo 2', -apple-system, sans-serif;
    color: #0f172a;
    line-height: 1.3;
  }

  /* Exactly 1 A4 Sheet in portrait holding 2 distinct worksheets */
  .sheet-a4 {
    width: 210mm;
    height: 297mm;
    margin: 0 auto;
    background: #ffffff;
    box-shadow: 0 10px 30px rgba(0,0,0,0.18);
    position: relative;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    page-break-after: always;
  }

  /* Half Worksheet: EXACT 145.5mm */
  .half-worksheet {
    width: 210mm;
    height: 145.5mm;
    padding: 6mm 10mm 4mm 10mm;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    box-sizing: border-box;
    background: #ffffff;
  }

  /* CENTER CUTTING DIVIDER */
  .cut-divider {
    height: 6mm;
    width: 210mm;
    display: flex;
    align-items: center;
    justify-content: center;
    border-top: 1.5px dashed #64748b;
    border-bottom: 1.5px dashed #64748b;
    background: #f8fafc;
    color: #475569;
    font-size: 8pt;
    font-weight: 800;
    letter-spacing: 1px;
    user-select: none;
  }
  .cut-divider .scissors {
    font-size: 11pt;
    margin: 0 10px;
  }

  /* HEADER */
  .header-band {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 3px 8px;
    border-radius: 6px;
    border: 1.5px solid #cbd5e1;
    margin-bottom: 4px;
  }
  .cw-band {
    background: #eff6ff;
    border-color: #3b82f6;
  }
  .hw-band {
    background: #f0fdf4;
    border-color: #10b981;
  }

  .badge-day {
    background: #1e3a8a;
    color: #ffffff;
    font-weight: 900;
    font-size: 10pt;
    padding: 2px 7px;
    border-radius: 4px;
    white-space: nowrap;
  }
  .hw-day {
    background: #065f46;
  }

  .title-cluster {
    flex: 1;
    text-align: center;
    padding: 0 6px;
  }
  .main-title {
    font-family: 'Baloo 2', sans-serif;
    font-size: 10.5pt;
    font-weight: 800;
    color: #0f172a;
    line-height: 1.1;
  }
  .sub-title {
    font-size: 7.5pt;
    font-weight: 600;
    color: #475569;
  }

  .brand-tag {
    font-size: 8pt;
    font-weight: 800;
    color: #1e293b;
    text-align: right;
  }

  /* META INFO ROW */
  .meta-row {
    display: flex;
    justify-content: space-between;
    background: #f1f5f9;
    padding: 2px 8px;
    border-radius: 4px;
    font-size: 8pt;
    font-weight: 700;
    color: #334155;
    margin-bottom: 5px;
    border: 1px solid #e2e8f0;
  }

  /* SECTION TAG */
  .section-tag {
    font-size: 8pt;
    font-weight: 800;
    color: #1e40af;
    background: #dbeafe;
    padding: 2px 6px;
    border-radius: 3px;
    display: inline-block;
    margin-bottom: 4px;
  }
  .section-tag.hw-tag {
    color: #065f46;
    background: #d1fae5;
  }

  /* CONTENT GRID */
  .content-box {
    flex: 1;
    border: 1.5px solid #0f172a;
    border-radius: 6px;
    padding: 5px 8px;
    background: #ffffff;
    display: flex;
    flex-direction: column;
    justify-content: space-around;
  }

  .row-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 3px 6px;
    border-bottom: 1px dashed #cbd5e1;
    font-size: 9pt;
  }
  .row-item:last-child {
    border-bottom: none;
  }

  .item-left {
    display: flex;
    align-items: center;
    gap: 8px;
    font-weight: 800;
  }
  .num-badge {
    background: #0f172a;
    color: #ffffff;
    padding: 2px 6px;
    border-radius: 4px;
    font-size: 9pt;
    font-weight: 900;
    min-width: 28px;
    text-align: center;
  }
  .item-icons {
    font-size: 10pt;
    letter-spacing: 1px;
  }

  .item-right {
    font-family: monospace;
    font-size: 9.5pt;
    font-weight: 700;
    background: #f8fafc;
    border: 1px dashed #94a3b8;
    padding: 2px 8px;
    border-radius: 4px;
  }

  .ans-box {
    border: 1.5px solid #0f172a;
    background: #f8fafc;
    border-radius: 4px;
    padding: 2px 8px;
    font-weight: 800;
    font-size: 8.5pt;
    color: #1e3a8a;
  }

  /* FOOTER */
  .footer-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 7.5pt;
    font-weight: 700;
    color: #64748b;
    padding-top: 3px;
    border-top: 1px solid #e2e8f0;
  }
  .page-indicator {
    font-weight: 900;
    color: #0f172a;
    background: #e2e8f0;
    padding: 1px 6px;
    border-radius: 3px;
  }
</style>
</head>
<body>

<div class="sheet-a4">
  <!-- TOP HALF: CLASSWORK / CONCEPT (WORKSHEET A) -->
  <div class="half-worksheet">
    <div>
      <div class="header-band cw-band">
        <span class="badge-day">${data.day} (PART A)</span>
        <div class="title-cluster">
          <div class="main-title">${data.title}</div>
          <div class="sub-title">${data.subtitle}</div>
        </div>
        <div class="brand-tag">NEXTSEM • BASICS<br><small style="color:#2563eb;">CLASSWORK</small></div>
      </div>
      <div class="meta-row">
        <span><strong>Student Name:</strong> _______________________</span>
        <span><strong>Roll No:</strong> ______</span>
        <span><strong>Date:</strong> ____________</span>
      </div>
      <div class="section-tag">${data.cw.tag} • ${data.cw.instr}</div>
    </div>

    <div class="content-box">
      ${data.cw.items.map(it => `
        <div class="row-item">
          <div class="item-left">
            <span class="num-badge">${it.num}</span>
            <span>${it.word}</span>
            <span class="item-icons">${it.icon}</span>
          </div>
          <div class="item-right">${it.trace}</div>
        </div>
      `).join('')}
    </div>

    <div class="footer-row">
      <span>Teacher Rating: ★ ★ ★ ★ ★ &nbsp;&nbsp;|&nbsp;&nbsp; Remarks: Excellent / Good / Needs Practice</span>
      <span class="page-indicator">Page ${pageNum} of ${totalPages} (Top Half • WS-A)</span>
    </div>
  </div>

  <!-- SCISSOR CUT DIVIDER -->
  <div class="cut-divider">
    <span>✂ - - - - - - - - - - - - - - - CUT HERE FOR 2 SEPARATE WORKSHEETS (यहाँ से काटें) - - - - - - - - - - - - - - - ✂</span>
  </div>

  <!-- BOTTOM HALF: HOMEWORK / PRACTICE (WORKSHEET B) -->
  <div class="half-worksheet">
    <div>
      <div class="header-band hw-band">
        <span class="badge-day hw-day">${data.day} (PART B)</span>
        <div class="title-cluster">
          <div class="main-title">${data.title}</div>
          <div class="sub-title">${data.subtitle}</div>
        </div>
        <div class="brand-tag">NEXTSEM • BASICS<br><small style="color:#059669;">HOMEWORK</small></div>
      </div>
      <div class="meta-row">
        <span><strong>Student Name:</strong> _______________________</span>
        <span><strong>Roll No:</strong> ______</span>
        <span><strong>Date:</strong> ____________</span>
      </div>
      <div class="section-tag hw-tag">${data.hw.tag} • ${data.hw.instr}</div>
    </div>

    <div class="content-box">
      ${data.hw.tasks.map((task, idx) => `
        <div class="row-item">
          <div class="item-left">
            <span class="num-badge" style="background:#065f46;">Q${idx + 1}</span>
            <span>${task.prompt}</span>
          </div>
          <div class="ans-box">${task.boxLabel}</div>
        </div>
      `).join('')}
    </div>

    <div class="footer-row">
      <span>Parent / Tutor Sign: _____________________ &nbsp;&nbsp;|&nbsp;&nbsp; Self-Score: [ &nbsp;&nbsp; / 10 ]</span>
      <span class="page-indicator">Page ${pageNum} of ${totalPages} (Bottom Half • WS-B)</span>
    </div>
  </div>
</div>

</body>
</html>`;
}

// 1. Generate individual 2-Up day files: day01 to day12
daysData.forEach((dayData, idx) => {
  const pageNum = idx + 1;
  const totalPages = daysData.length;
  const fileName = `day${dayData.dayNum}_2up_a4_worksheet.html`;
  const filePath = path.join(targetDir, fileName);
  fs.writeFileSync(filePath, generateHtml2Up(dayData, pageNum, totalPages), 'utf8');
  console.log(`Generated: ${fileName}`);
});

// 2. Generate Master Unified 12-Day 2-Up Workbook (6 Sheets = 12 Days = 24 Worksheets, 2 per A4)
// Day 1 & Day 2 on Sheet 1, Day 3 & Day 4 on Sheet 2, etc.
let masterWorkbookHtml = `<!DOCTYPE html>
<html lang="hi">
<head>
<meta charset="UTF-8">
<title>NextSem Basics Mathematics 12-Day Master Workbook (2-Up A4 Printable)</title>
<link href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@500;600;700;800&family=Nunito:wght@600;700;800;900&display=swap" rel="stylesheet">
<style>
  @page {
    size: A4 portrait;
    margin: 0;
  }
  * {
    box-sizing: border-box;
    -webkit-print-color-adjust: exact !important;
    print-color-adjust: exact !important;
  }
  body {
    margin: 0;
    padding: 0;
    background: #cbd5e1;
    font-family: 'Nunito', 'Baloo 2', -apple-system, sans-serif;
    color: #0f172a;
    line-height: 1.3;
  }
  .sheet-a4 {
    width: 210mm;
    height: 297mm;
    margin: 0 auto 10mm auto;
    background: #ffffff;
    box-shadow: 0 10px 30px rgba(0,0,0,0.18);
    position: relative;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    page-break-after: always;
  }
  @media print {
    body { background: #ffffff; }
    .sheet-a4 { margin: 0; box-shadow: none; }
  }
  .half-worksheet {
    width: 210mm;
    height: 145.5mm;
    padding: 6mm 10mm 4mm 10mm;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    box-sizing: border-box;
    background: #ffffff;
  }
  .cut-divider {
    height: 6mm;
    width: 210mm;
    display: flex;
    align-items: center;
    justify-content: center;
    border-top: 1.5px dashed #64748b;
    border-bottom: 1.5px dashed #64748b;
    background: #f8fafc;
    color: #475569;
    font-size: 8pt;
    font-weight: 800;
    letter-spacing: 1px;
    user-select: none;
  }
  .header-band {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 3px 8px;
    border-radius: 6px;
    border: 1.5px solid #cbd5e1;
    margin-bottom: 4px;
  }
  .cw-band { background: #eff6ff; border-color: #3b82f6; }
  .hw-band { background: #f0fdf4; border-color: #10b981; }
  .badge-day {
    background: #1e3a8a;
    color: #ffffff;
    font-weight: 900;
    font-size: 10pt;
    padding: 2px 7px;
    border-radius: 4px;
    white-space: nowrap;
  }
  .hw-day { background: #065f46; }
  .title-cluster { flex: 1; text-align: center; padding: 0 6px; }
  .main-title {
    font-family: 'Baloo 2', sans-serif;
    font-size: 10.5pt;
    font-weight: 800;
    color: #0f172a;
    line-height: 1.1;
  }
  .sub-title { font-size: 7.5pt; font-weight: 600; color: #475569; }
  .brand-tag { font-size: 8pt; font-weight: 800; color: #1e293b; text-align: right; }
  .meta-row {
    display: flex;
    justify-content: space-between;
    background: #f1f5f9;
    padding: 2px 8px;
    border-radius: 4px;
    font-size: 8pt;
    font-weight: 700;
    color: #334155;
    margin-bottom: 5px;
    border: 1px solid #e2e8f0;
  }
  .section-tag {
    font-size: 8pt;
    font-weight: 800;
    color: #1e40af;
    background: #dbeafe;
    padding: 2px 6px;
    border-radius: 3px;
    display: inline-block;
    margin-bottom: 4px;
  }
  .section-tag.hw-tag { color: #065f46; background: #d1fae5; }
  .content-box {
    flex: 1;
    border: 1.5px solid #0f172a;
    border-radius: 6px;
    padding: 5px 8px;
    background: #ffffff;
    display: flex;
    flex-direction: column;
    justify-content: space-around;
  }
  .row-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 3px 6px;
    border-bottom: 1px dashed #cbd5e1;
    font-size: 9pt;
  }
  .row-item:last-child { border-bottom: none; }
  .item-left { display: flex; align-items: center; gap: 8px; font-weight: 800; }
  .num-badge {
    background: #0f172a;
    color: #ffffff;
    padding: 2px 6px;
    border-radius: 4px;
    font-size: 9pt;
    font-weight: 900;
    min-width: 28px;
    text-align: center;
  }
  .item-icons { font-size: 10pt; letter-spacing: 1px; }
  .item-right {
    font-family: monospace;
    font-size: 9.5pt;
    font-weight: 700;
    background: #f8fafc;
    border: 1px dashed #94a3b8;
    padding: 2px 8px;
    border-radius: 4px;
  }
  .ans-box {
    border: 1.5px solid #0f172a;
    background: #f8fafc;
    border-radius: 4px;
    padding: 2px 8px;
    font-weight: 800;
    font-size: 8.5pt;
    color: #1e3a8a;
  }
  .footer-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 7.5pt;
    font-weight: 700;
    color: #64748b;
    padding-top: 3px;
    border-top: 1px solid #e2e8f0;
  }
  .page-indicator {
    font-weight: 900;
    color: #0f172a;
    background: #e2e8f0;
    padding: 1px 6px;
    border-radius: 3px;
  }
</style>
</head>
<body>
`;

// Pair 2 consecutive days per A4 sheet (Day 1 & Day 2 on Sheet 1, Day 3 & Day 4 on Sheet 2, etc. Total = 6 Sheets)
const totalSheets = Math.ceil(daysData.length / 2);

for (let i = 0; i < daysData.length; i += 2) {
  const dTop = daysData[i];
  const dBottom = daysData[i + 1];
  const sheetNum = (i / 2) + 1;

  masterWorkbookHtml += `
  <div class="sheet-a4">
    <!-- TOP HALF: ${dTop.day} -->
    <div class="half-worksheet">
      <div>
        <div class="header-band cw-band">
          <span class="badge-day">${dTop.day}</span>
          <div class="title-cluster">
            <div class="main-title">${dTop.title}</div>
            <div class="sub-title">${dTop.subtitle}</div>
          </div>
          <div class="brand-tag">NEXTSEM • BASICS<br><small style="color:#2563eb;">FOUNDATION STAGE</small></div>
        </div>
        <div class="meta-row">
          <span><strong>Student:</strong> _______________________</span>
          <span><strong>Roll No:</strong> ______</span>
          <span><strong>Date:</strong> ____________</span>
        </div>
        <div class="section-tag">${dTop.cw.tag} • ${dTop.cw.instr}</div>
      </div>

      <div class="content-box">
        ${dTop.cw.items.map(it => `
          <div class="row-item">
            <div class="item-left">
              <span class="num-badge">${it.num}</span>
              <span>${it.word}</span>
              <span class="item-icons">${it.icon}</span>
            </div>
            <div class="item-right">${it.trace}</div>
          </div>
        `).join('')}
      </div>

      <div class="footer-row">
        <span>Teacher Rating: ★ ★ ★ ★ ★ &nbsp;&nbsp;|&nbsp;&nbsp; Remarks: Excellent / Good / Needs Practice</span>
        <span class="page-indicator">Sheet ${sheetNum} of ${totalSheets} • Top Half (${dTop.day})</span>
      </div>
    </div>

    <!-- SCISSOR CUT DIVIDER -->
    <div class="cut-divider">
      <span>✂ - - - - - - - - - - - - - - - CUT HERE FOR 2 SEPARATE WORKSHEETS (यहाँ से काटें) - - - - - - - - - - - - - - - ✂</span>
    </div>

    <!-- BOTTOM HALF: ${dBottom ? dBottom.day : 'PRACTICE'} -->
    <div class="half-worksheet">
      ${dBottom ? `
        <div>
          <div class="header-band hw-band">
            <span class="badge-day hw-day">${dBottom.day}</span>
            <div class="title-cluster">
              <div class="main-title">${dBottom.title}</div>
              <div class="sub-title">${dBottom.subtitle}</div>
            </div>
            <div class="brand-tag">NEXTSEM • BASICS<br><small style="color:#059669;">FOUNDATION STAGE</small></div>
          </div>
          <div class="meta-row">
            <span><strong>Student:</strong> _______________________</span>
            <span><strong>Roll No:</strong> ______</span>
            <span><strong>Date:</strong> ____________</span>
          </div>
          <div class="section-tag hw-tag">${dBottom.cw.tag} • ${dBottom.cw.instr}</div>
        </div>

        <div class="content-box">
          ${dBottom.cw.items.map(it => `
            <div class="row-item">
              <div class="item-left">
                <span class="num-badge" style="background:#065f46;">${it.num}</span>
                <span>${it.word}</span>
                <span class="item-icons">${it.icon}</span>
              </div>
              <div class="item-right">${it.trace}</div>
            </div>
          `).join('')}
        </div>

        <div class="footer-row">
          <span>Teacher / Parent Sign: _____________________ &nbsp;&nbsp;|&nbsp;&nbsp; Self-Score: [ &nbsp;&nbsp; / 10 ]</span>
          <span class="page-indicator">Sheet ${sheetNum} of ${totalSheets} • Bottom Half (${dBottom.day})</span>
        </div>
      ` : `<div>Empty</div>`}
    </div>
  </div>
  `;
}

masterWorkbookHtml += `</body></html>`;

const masterWorkbookPath = path.join(targetDir, 'master_basics_mathematics_12days_2up_a4_workbook.html');
fs.writeFileSync(masterWorkbookPath, masterWorkbookHtml, 'utf8');
console.log(`Generated Master Workbook: master_basics_mathematics_12days_2up_a4_workbook.html (Total Sheets: ${totalSheets})`);
