const fs = require('fs');
const path = require('path');

const targetDir = 'c:/Users/Manoj/nextsemorg/worksheet.nextsem.online/worksheets/basics/mathematics';

function wrapHTML(dayNum, title, subTitle, sections, colorTheme = '#2563eb') {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>NextSem Early Learners - Math Day ${dayNum}: ${title}</title>
  <style>
    @page { size: A4 portrait; margin: 12mm 15mm; }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: 'Comic Sans MS', 'Bubblegum Sans', 'Segoe UI', system-ui, sans-serif;
      color: #1e293b; background: #ffffff; line-height: 1.4; padding: 10px;
    }
    .page-container {
      border: 3px dashed ${colorTheme}; border-radius: 16px; padding: 18px; min-height: 270mm; position: relative;
    }
    .header {
      display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid #e2e8f0;
      padding-bottom: 12px; margin-bottom: 14px;
    }
    .brand-title { font-size: 20px; font-weight: 900; color: ${colorTheme}; }
    .brand-sub { font-size: 11px; color: #64748b; font-weight: bold; }
    .student-info { display: flex; gap: 15px; font-size: 13px; font-weight: bold; }
    .info-field { border-bottom: 1.5px dotted #94a3b8; padding: 0 4px; min-width: 100px; display: inline-block; }
    .section-title {
      font-size: 14px; font-weight: 800; color: #0f172a; background: #f8fafc;
      border-left: 4px solid ${colorTheme}; padding: 6px 10px; border-radius: 4px; margin: 12px 0 10px 0;
    }
    .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 12px; }
    .grid-3 { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 10px; margin-bottom: 12px; }
    .grid-4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; margin-bottom: 12px; }
    .grid-5 { display: grid; grid-template-columns: repeat(5, 1fr); gap: 8px; margin-bottom: 12px; }
    .card {
      border: 1.5px solid #cbd5e1; border-radius: 12px; padding: 10px; text-align: center; background: #ffffff;
    }
    .star-rating {
      display: flex; justify-content: space-between; align-items: center; margin-top: 14px; padding-top: 8px;
      border-top: 1px dashed #cbd5e1; font-size: 12px; color: #64748b; font-weight: bold;
    }
    .stars { color: #f59e0b; font-size: 16px; }
  </style>
</head>
<body>
  <div class="page-container">
    <div class="header">
      <div>
        <div class="brand-title">NextSem Early Learners</div>
        <div class="brand-sub">Foundation Mathematics &bull; Day ${dayNum}: ${subTitle}</div>
      </div>
      <div class="student-info">
        <div>Name: <span class="info-field"></span></div>
        <div>Date: <span class="info-field"></span></div>
      </div>
    </div>
    ${sections}
    <div class="star-rating">
      <span>Teacher Remark: Outstanding &bull; Great Effort &bull; Keep Practicing</span>
      <div>Stars: <span class="stars">★★★★★</span></div>
    </div>
  </div>
</body>
</html>`;
}

// Day 3: Pre-Number Concepts
const day3 = wrapHTML(3, 'Pre-Number Concepts', 'Big vs Small, Tall vs Short, More vs Less', `
  <div class="section-title">1. Big and Small: Circle the BIG object and Tick the SMALL object</div>
  <div class="grid-3">
    <div class="card">
      <div style="font-size: 40px;">🐘</div>
      <div style="font-size: 20px;">🐭</div>
      <div style="font-size: 11px; font-weight: bold; color: #64748b; margin-top: 4px;">Elephant vs Mouse</div>
    </div>
    <div class="card">
      <div style="font-size: 40px;">🍉</div>
      <div style="font-size: 20px;">🍓</div>
      <div style="font-size: 11px; font-weight: bold; color: #64748b; margin-top: 4px;">Watermelon vs Berry</div>
    </div>
    <div class="card">
      <div style="font-size: 40px;">🚌</div>
      <div style="font-size: 20px;">🚲</div>
      <div style="font-size: 11px; font-weight: bold; color: #64748b; margin-top: 4px;">Bus vs Bicycle</div>
    </div>
  </div>

  <div class="section-title">2. Tall and Short: Color the TALL object</div>
  <div class="grid-2">
    <div class="card" style="display: flex; align-items: flex-end; justify-content: space-around; height: 110px;">
      <div><span style="font-size: 55px;">🦒</span><br><b style="font-size: 11px;">Giraffe (Tall)</b></div>
      <div><span style="font-size: 25px;">🐰</span><br><b style="font-size: 11px;">Rabbit (Short)</b></div>
    </div>
    <div class="card" style="display: flex; align-items: flex-end; justify-content: space-around; height: 110px;">
      <div><span style="font-size: 55px;">🌴</span><br><b style="font-size: 11px;">Palm Tree</b></div>
      <div><span style="font-size: 25px;">🌱</span><br><b style="font-size: 11px;">Plant</b></div>
    </div>
  </div>

  <div class="section-title">3. More vs Less: Count and tick the group with MORE items</div>
  <div class="grid-2">
    <div class="card" style="display: flex; justify-content: space-around; align-items: center;">
      <div><span style="font-size: 22px;">🍎 🍎 🍎 🍎</span><br><span style="font-size: 11px; font-weight: bold;">Group A (4)</span></div>
      <div style="font-weight: bold; color: #cbd5e1;">OR</div>
      <div><span style="font-size: 22px;">🍎 🍎</span><br><span style="font-size: 11px; font-weight: bold;">Group B (2)</span></div>
    </div>
    <div class="card" style="display: flex; justify-content: space-around; align-items: center;">
      <div><span style="font-size: 22px;">⭐ ⭐ ⭐</span><br><span style="font-size: 11px; font-weight: bold;">Group A (3)</span></div>
      <div style="font-weight: bold; color: #cbd5e1;">OR</div>
      <div><span style="font-size: 22px;">⭐ ⭐ ⭐ ⭐ ⭐</span><br><span style="font-size: 11px; font-weight: bold;">Group B (5)</span></div>
    </div>
  </div>
`, '#d97706');
fs.writeFileSync(path.join(targetDir, 'day3_pre_number_concepts_worksheet.html'), day3, 'utf8');

// Day 4: 2D Shapes and Patterns
const day4 = wrapHTML(4, '2D Shapes and Patterns', 'Circle, Square, Triangle, Rectangle and Sequences', `
  <div class="section-title">1. Trace the 4 Fundamental 2D Shapes and Learn Properties</div>
  <div class="grid-4">
    <div class="card">
      <div style="font-size: 48px; color: #ef4444;">⭕</div>
      <b style="font-size: 13px; color: #0f172a;">Circle</b>
      <div style="font-size: 11px; color: #94a3b8;">Round shape</div>
    </div>
    <div class="card">
      <div style="font-size: 48px; color: #3b82f6;">⬛</div>
      <b style="font-size: 13px; color: #0f172a;">Square</b>
      <div style="font-size: 11px; color: #94a3b8;">4 Equal sides</div>
    </div>
    <div class="card">
      <div style="font-size: 48px; color: #10b981;">🔺</div>
      <b style="font-size: 13px; color: #0f172a;">Triangle</b>
      <div style="font-size: 11px; color: #94a3b8;">3 Corners</div>
    </div>
    <div class="card">
      <div style="font-size: 48px; color: #f59e0b;">▬</div>
      <b style="font-size: 13px; color: #0f172a;">Rectangle</b>
      <div style="font-size: 11px; color: #94a3b8;">Opposite equal</div>
    </div>
  </div>

  <div class="section-title">2. Shape Real-Life Association</div>
  <div class="grid-4">
    <div class="card">🍕 Pizza Slice = <b>Triangle</b></div>
    <div class="card">⚽ Football = <b>Circle</b></div>
    <div class="card">🎲 Game Dice = <b>Square</b></div>
    <div class="card">🚪 House Door = <b>Rectangle</b></div>
  </div>

  <div class="section-title">3. Complete the Pattern: Draw what comes next</div>
  <div class="card" style="display: flex; flex-direction: column; gap: 10px; text-align: left; padding: 12px;">
    <div style="font-size: 20px;">🔴 &nbsp; 🔷 &nbsp; 🔴 &nbsp; 🔷 &nbsp; 🔴 &nbsp; [ &nbsp; ? &nbsp; ]</div>
    <div style="font-size: 20px;">⭐ &nbsp; 🌙 &nbsp; ⭐ &nbsp; 🌙 &nbsp; ⭐ &nbsp; [ &nbsp; ? &nbsp; ]</div>
    <div style="font-size: 20px;">🔺 &nbsp; ⬛ &nbsp; 🔺 &nbsp; ⬛ &nbsp; 🔺 &nbsp; [ &nbsp; ? &nbsp; ]</div>
  </div>
`, '#8b5cf6');
fs.writeFileSync(path.join(targetDir, 'day4_shapes_and_patterns_worksheet.html'), day4, 'utf8');

// Day 5: Zero (0) and Backward Counting
const day5 = wrapHTML(5, 'Concept of Zero (0) and Backward Counting', 'Zero means None / Empty and Counting Down (10 to 1)', `
  <div class="section-title">1. Understanding ZERO (0) = Empty / None Left</div>
  <div class="grid-3">
    <div class="card">
      <div style="font-size: 34px;">🧺 🍎 🍎 🍎</div>
      <div style="font-size: 12px; font-weight: bold; margin-top: 4px;">3 Apples in Basket</div>
    </div>
    <div class="card">
      <div style="font-size: 34px;">🧺 🍎</div>
      <div style="font-size: 12px; font-weight: bold; margin-top: 4px;">1 Apple in Basket</div>
    </div>
    <div class="card" style="border-color: #ef4444; background: #fef2f2;">
      <div style="font-size: 34px;">🧺</div>
      <div style="font-size: 14px; font-weight: 900; color: #dc2626; margin-top: 4px;">0 (ZERO) Apples!</div>
    </div>
  </div>

  <div class="section-title">2. Trace the Number Zero (0)</div>
  <div class="card" style="display: flex; justify-content: space-around; align-items: center; padding: 12px;">
    <span style="font-size: 48px; font-weight: 900; color: #dc2626;">0</span>
    <span style="font-size: 36px; color: #fca5a5; letter-spacing: 24px; font-family: monospace;">0 0 0 0 0 0</span>
  </div>

  <div class="section-title">3. Rocket Launch! Backward Counting (10 down to 1)</div>
  <div class="grid-5" style="margin-top: 6px;">
    <div class="card" style="font-size: 24px; font-weight: 900; background: #eff6ff;">10</div>
    <div class="card" style="font-size: 24px; font-weight: 900; background: #eff6ff;">9</div>
    <div class="card" style="font-size: 24px; font-weight: 900; background: #eff6ff;">8</div>
    <div class="card" style="font-size: 24px; font-weight: 900; background: #eff6ff;">7</div>
    <div class="card" style="font-size: 24px; font-weight: 900; background: #eff6ff;">6</div>
  </div>
  <div class="grid-5">
    <div class="card" style="font-size: 24px; font-weight: 900; background: #fef3c7;">5</div>
    <div class="card" style="font-size: 24px; font-weight: 900; background: #fef3c7;">4</div>
    <div class="card" style="font-size: 24px; font-weight: 900; background: #fef3c7;">3</div>
    <div class="card" style="font-size: 24px; font-weight: 900; background: #fef3c7;">2</div>
    <div class="card" style="font-size: 24px; font-weight: 900; background: #fef3c7;">1 🚀</div>
  </div>
`, '#dc2626');
fs.writeFileSync(path.join(targetDir, 'day5_zero_and_backward_counting_worksheet.html'), day5, 'utf8');

// Day 6: Before, After & In-Between
const day6 = wrapHTML(6, 'Before, After and In-Between', 'Number Sequencing (1 to 10)', `
  <div class="section-title">1. What Comes AFTER? (Write the Next Number)</div>
  <div class="grid-4">
    <div class="card"><span style="font-size: 20px;">3 &rarr; [ <b>&nbsp; ? &nbsp;</b> ]</span></div>
    <div class="card"><span style="font-size: 20px;">6 &rarr; [ <b>&nbsp; ? &nbsp;</b> ]</span></div>
    <div class="card"><span style="font-size: 20px;">8 &rarr; [ <b>&nbsp; ? &nbsp;</b> ]</span></div>
    <div class="card"><span style="font-size: 20px;">1 &rarr; [ <b>&nbsp; ? &nbsp;</b> ]</span></div>
  </div>

  <div class="section-title">2. What Comes BEFORE? (Write the Previous Number)</div>
  <div class="grid-4">
    <div class="card"><span style="font-size: 20px;">[ <b>&nbsp; ? &nbsp;</b> ] &larr; 5</span></div>
    <div class="card"><span style="font-size: 20px;">[ <b>&nbsp; ? &nbsp;</b> ] &larr; 9</span></div>
    <div class="card"><span style="font-size: 20px;">[ <b>&nbsp; ? &nbsp;</b> ] &larr; 2</span></div>
    <div class="card"><span style="font-size: 20px;">[ <b>&nbsp; ? &nbsp;</b> ] &larr; 10</span></div>
  </div>

  <div class="section-title">3. What Comes IN-BETWEEN?</div>
  <div class="grid-3">
    <div class="card"><span style="font-size: 20px;">4 &bull; [ <b>?</b> ] &bull; 6</span></div>
    <div class="card"><span style="font-size: 20px;">7 &bull; [ <b>?</b> ] &bull; 9</span></div>
    <div class="card"><span style="font-size: 20px;">2 &bull; [ <b>?</b> ] &bull; 4</span></div>
  </div>
`, '#0284c7');
fs.writeFileSync(path.join(targetDir, 'day6_before_after_between_worksheet.html'), day6, 'utf8');

// Day 7: Numbers 11 to 15
const day7 = wrapHTML(7, 'Numbers 11 to 15', 'Ten + Extras (11, 12, 13, 14, 15)', `
  <div class="section-title">1. Ten + Extra Units = Teen Numbers (11 to 15)</div>
  <div class="grid-5">
    <div class="card">
      <div style="font-size: 32px; font-weight: 900; color: #0284c7;">11</div>
      <div style="font-size: 11px;">10 + 1</div>
      <div style="font-size: 20px; color: #93c5fd;">11 11</div>
    </div>
    <div class="card">
      <div style="font-size: 32px; font-weight: 900; color: #0284c7;">12</div>
      <div style="font-size: 11px;">10 + 2</div>
      <div style="font-size: 20px; color: #93c5fd;">12 12</div>
    </div>
    <div class="card">
      <div style="font-size: 32px; font-weight: 900; color: #0284c7;">13</div>
      <div style="font-size: 11px;">10 + 3</div>
      <div style="font-size: 20px; color: #93c5fd;">13 13</div>
    </div>
    <div class="card">
      <div style="font-size: 32px; font-weight: 900; color: #0284c7;">14</div>
      <div style="font-size: 11px;">10 + 4</div>
      <div style="font-size: 20px; color: #93c5fd;">14 14</div>
    </div>
    <div class="card">
      <div style="font-size: 32px; font-weight: 900; color: #0284c7;">15</div>
      <div style="font-size: 11px;">10 + 5</div>
      <div style="font-size: 20px; color: #93c5fd;">15 15</div>
    </div>
  </div>

  <div class="section-title">2. Count the 10-Bundle + Loose Units</div>
  <div class="card" style="display: flex; justify-content: space-around; padding: 12px; margin-bottom: 10px;">
    <div>[Bundle of 10 pencils] + 2 pencils = <b>12</b></div>
    <div>[Bundle of 10 pencils] + 4 pencils = <b>14</b></div>
  </div>
`, '#0369a1');
fs.writeFileSync(path.join(targetDir, 'day7_numbers_11_to_15_worksheet.html'), day7, 'utf8');

// Day 8: Numbers 16 to 20
const day8 = wrapHTML(8, 'Numbers 16 to 20', 'Counting up to 20 (16, 17, 18, 19, 20)', `
  <div class="section-title">1. Numbers 16 to 20 Tracing</div>
  <div class="grid-5">
    <div class="card"><b style="font-size: 28px;">16</b><br><span style="color:#94a3b8;">16 16</span></div>
    <div class="card"><b style="font-size: 28px;">17</b><br><span style="color:#94a3b8;">17 17</span></div>
    <div class="card"><b style="font-size: 28px;">18</b><br><span style="color:#94a3b8;">18 18</span></div>
    <div class="card"><b style="font-size: 28px;">19</b><br><span style="color:#94a3b8;">19 19</span></div>
    <div class="card"><b style="font-size: 28px; color:#16a34a;">20</b><br><span style="color:#94a3b8;">20 20</span></div>
  </div>

  <div class="section-title">2. Connect 1 to 20 Dot-to-Dot Sequence</div>
  <div class="card" style="padding: 16px; font-weight: bold; font-size: 16px; letter-spacing: 6px; color: #2563eb;">
    1 &bull; 2 &bull; 3 &bull; 4 &bull; 5 &bull; 6 &bull; 7 &bull; 8 &bull; 9 &bull; 10 &bull; 11 &bull; 12 &bull; 13 &bull; 14 &bull; 15 &bull; 16 &bull; 17 &bull; 18 &bull; 19 &bull; 20 ⭐
  </div>
`, '#16a34a');
fs.writeFileSync(path.join(targetDir, 'day8_numbers_16_to_20_worksheet.html'), day8, 'utf8');

// Day 9: Picture Addition up to 5
const day9 = wrapHTML(9, 'Picture Addition (Up to 5)', 'Putting Together with Objects (+ Sign)', `
  <div class="section-title">1. Look, Count and Add (+ means Put Together)</div>
  <div style="display: flex; flex-direction: column; gap: 10px;">
    <div class="card" style="display: flex; justify-content: space-around; align-items: center; font-size: 22px;">
      <span>🍎 🍎</span> <span>+</span> <span>🍎</span> <span>=</span> <b style="color:#16a34a;">3</b>
    </div>
    <div class="card" style="display: flex; justify-content: space-around; align-items: center; font-size: 22px;">
      <span>⭐</span> <span>+</span> <span>⭐ ⭐</span> <span>=</span> <span style="border:2px dashed #16a34a; padding: 2px 14px; border-radius: 8px;">?</span>
    </div>
    <div class="card" style="display: flex; justify-content: space-around; align-items: center; font-size: 22px;">
      <span>🐱 🐱</span> <span>+</span> <span>🐱 🐱</span> <span>=</span> <span style="border:2px dashed #16a34a; padding: 2px 14px; border-radius: 8px;">?</span>
    </div>
    <div class="card" style="display: flex; justify-content: space-around; align-items: center; font-size: 22px;">
      <span>🚗 🚗 🚗 🚗</span> <span>+</span> <span>🚗</span> <span>=</span> <span style="border:2px dashed #16a34a; padding: 2px 14px; border-radius: 8px;">?</span>
    </div>
  </div>
`, '#15803d');
fs.writeFileSync(path.join(targetDir, 'day9_picture_addition_up_to_5_worksheet.html'), day9, 'utf8');

// Day 10: Picture Addition up to 10
const day10 = wrapHTML(10, 'Picture Addition (Sums up to 10)', 'Single-Digit Additions with Objects', `
  <div class="section-title">1. Addition Practice (Sums up to 10)</div>
  <div style="display: flex; flex-direction: column; gap: 10px;">
    <div class="card" style="display: flex; justify-content: space-around; align-items: center; font-size: 20px;">
      <span>🌸 🌸 🌸 🌸 🌸</span> <span>+</span> <span>🌸 🌸</span> <span>=</span> <span style="border:2px dashed #16a34a; padding: 2px 14px; border-radius: 8px;">?</span>
      <span style="font-size: 13px; color: #64748b;">(5 + 2 = 7)</span>
    </div>
    <div class="card" style="display: flex; justify-content: space-around; align-items: center; font-size: 20px;">
      <span>⚽ ⚽ ⚽</span> <span>+</span> <span>⚽ ⚽ ⚽</span> <span>=</span> <span style="border:2px dashed #16a34a; padding: 2px 14px; border-radius: 8px;">?</span>
      <span style="font-size: 13px; color: #64748b;">(3 + 3 = 6)</span>
    </div>
    <div class="card" style="display: flex; justify-content: space-around; align-items: center; font-size: 20px;">
      <span>🎈 🎈 🎈 🎈</span> <span>+</span> <span>🎈 🎈 🎈 🎈</span> <span>=</span> <span style="border:2px dashed #16a34a; padding: 2px 14px; border-radius: 8px;">?</span>
      <span style="font-size: 13px; color: #64748b;">(4 + 4 = 8)</span>
    </div>
    <div class="card" style="display: flex; justify-content: space-around; align-items: center; font-size: 20px;">
      <span>🍦 🍦 🍦 🍦 🍦 🍦</span> <span>+</span> <span>🍦 🍦 🍦 🍦</span> <span>=</span> <span style="border:2px dashed #16a34a; padding: 2px 14px; border-radius: 8px;">?</span>
      <span style="font-size: 13px; color: #64748b;">(6 + 4 = 10)</span>
    </div>
  </div>
`, '#047857');
fs.writeFileSync(path.join(targetDir, 'day10_picture_addition_up_to_10_worksheet.html'), day10, 'utf8');

// Day 11: Picture Subtraction
const day11 = wrapHTML(11, 'Picture Subtraction', 'Take Away by Crossing Out (- Sign)', `
  <div class="section-title">1. Subtraction means Taking Away (Count what is left)</div>
  <div style="display: flex; flex-direction: column; gap: 10px;">
    <div class="card" style="display: flex; justify-content: space-between; align-items: center; padding: 10px 20px;">
      <div><span style="font-size: 24px;">🍎 🍎 🍎 [crossed 🍎]</span></div>
      <div style="font-size: 18px; font-weight: bold;">4 - 1 = <b style="color:#dc2626;">3</b></div>
    </div>
    <div class="card" style="display: flex; justify-content: space-between; align-items: center; padding: 10px 20px;">
      <div><span style="font-size: 24px;">🎈 🎈 🎈 🎈 🎈 [crossed 🎈 🎈]</span></div>
      <div style="font-size: 18px; font-weight: bold;">7 - 2 = <span style="border:2px dashed #dc2626; padding: 2px 10px; border-radius: 6px;">?</span></div>
    </div>
    <div class="card" style="display: flex; justify-content: space-between; align-items: center; padding: 10px 20px;">
      <div><span style="font-size: 24px;">⭐ ⭐ ⭐ [crossed ⭐ ⭐ ⭐]</span></div>
      <div style="font-size: 18px; font-weight: bold;">6 - 3 = <span style="border:2px dashed #dc2626; padding: 2px 10px; border-radius: 6px;">?</span></div>
    </div>
    <div class="card" style="display: flex; justify-content: space-between; align-items: center; padding: 10px 20px;">
      <div><span style="font-size: 24px;">🍪 🍪 🍪 🍪 🍪 [crossed 🍪 🍪 🍪 🍪 🍪]</span></div>
      <div style="font-size: 18px; font-weight: bold;">10 - 5 = <span style="border:2px dashed #dc2626; padding: 2px 10px; border-radius: 6px;">?</span></div>
    </div>
  </div>
`, '#b91c1c');
fs.writeFileSync(path.join(targetDir, 'day11_picture_subtraction_worksheet.html'), day11, 'utf8');

// Day 12: Graduation Assessment
const day12 = wrapHTML(12, 'Class 1 Readiness Assessment', 'Graduation Review and Certificate Worksheet', `
  <div style="text-align: center; margin-bottom: 12px; padding: 10px; background: #fefce8; border: 2px solid #fde047; border-radius: 12px;">
    <h2 style="font-size: 18px; color: #a16207; font-weight: 900;">🎓 Class 1 Entry Readiness Exam 🎓</h2>
    <p style="font-size: 11px; color: #713f12;">Solve all 4 challenges to graduate to Class 1 Mathematics!</p>
  </div>

  <div class="section-title">Challenge 1: Write Numbers 1 to 20</div>
  <div class="card" style="font-size: 14px; font-weight: bold; letter-spacing: 4px; padding: 10px;">
    1, 2, [?], 4, 5, [?], 7, 8, [?], 10, 11, [?], 13, 14, [?], 16, 17, [?], 19, 20
  </div>

  <div class="section-title">Challenge 2: Name the 4 Shapes</div>
  <div class="grid-4">
    <div class="card">⭕ = [ Circle ]</div>
    <div class="card">⬛ = [ Square ]</div>
    <div class="card">🔺 = [ Triangle ]</div>
    <div class="card">▬ = [ Rectangle ]</div>
  </div>

  <div class="section-title">Challenge 3: Rapid Addition and Subtraction</div>
  <div class="grid-4">
    <div class="card"><b>3 + 2 = ?</b></div>
    <div class="card"><b>5 + 4 = ?</b></div>
    <div class="card"><b>6 - 2 = ?</b></div>
    <div class="card"><b>8 - 3 = ?</b></div>
  </div>

  <div class="section-title">Challenge 4: Before and After</div>
  <div class="grid-2">
    <div class="card">Before 15 is: [ <b>?</b> ]</div>
    <div class="card">After 18 is: [ <b>?</b> ]</div>
  </div>
`, '#ea580c');
fs.writeFileSync(path.join(targetDir, 'day12_class1_readiness_assessment_worksheet.html'), day12, 'utf8');

console.log('Successfully created all 12 Days of Mathematics worksheets in basics/mathematics!');
