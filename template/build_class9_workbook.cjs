const fs = require('fs');
const path = require('path');
const cp = require('child_process');
const QRCode = require('c:\\Users\\Manoj\\nextsemorg\\ncert.nextsem.online\\node_modules\\qrcode');

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const templateDir = path.join(__dirname, 'class-09', 'maths', 'linear-equations-in-two-variables');

const logoSvg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="20" height="20" style="vertical-align: middle; flex-shrink: 0;">
  <rect x="6" y="6" width="88" height="88" rx="20" fill="#0f172a" stroke="#04AA6D" stroke-width="4" />
  <path d="M 26 72 V 28 L 48 72 V 28" fill="none" stroke="#04AA6D" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M 76 38 C 76 27, 56 27, 56 39 C 56 50, 76 50, 76 62 C 76 73, 56 73, 56 64" fill="none" stroke="#FFFFFF" stroke-width="9" stroke-linecap="round" />
</svg>`;

const printSvg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="#0f172a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: middle; flex-shrink: 0;">
  <polyline points="6 9 6 2 18 2 18 9"/>
  <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/>
  <rect x="6" y="14" width="12" height="8"/>
</svg>`;
const CH13_UNITS = [
  {
    bookPage: '85 (PDF P.1)',
    section: '13.1 Linear Equations in Two Variables (Radha Fruit Cart)',
    exampleQ: 'Radha buys x kg mangoes (₹60/kg) and y kg bananas (₹50/kg) and pays ₹280. Express this as a linear equation.',
    exampleSteps: 'Step 1: Cost of x kg mangoes = ₹60x; cost of y kg bananas = ₹50y.<br/>Step 2: Total cost = ₹280 ⇒ <strong>60x + 50y = 280</strong>.',
    practice: [
      ['1. Aman buys x notebooks (₹40 each) and y pens (₹15 each) for ₹250. Write the linear equation.', '40x + 15y = 250.'],
      ['2. Tickets for x adults (₹120 each) and y children (₹60 each) cost ₹600. Express as an equation.', '120x + 60y = 600.'],
      ['3. A shopkeeper packs x kg rice (₹55/kg) and y kg wheat (₹35/kg) worth ₹450. Form the equation.', '55x + 35y = 450.'],
      ['4. Two batsmen scored x and y runs together totaling 184 runs. Write the linear equation.', 'x + y = 184.'],
      ['5. A rectangle has length x cm and breadth y cm with perimeter 36 cm. Write the linear equation.', '2x + 2y = 36 (or x + y = 18).'],
    ]
  },
  {
    bookPage: '86 (PDF P.2)',
    section: '13.1.1 Standard Form ax + by + c = 0 • Example 1',
    exampleQ: 'Example 1: Write in standard form ax + by + c = 0 and find a, b, c: (i) 5x + 2y = 2.7  (ii) x/2 – 4 = (3/2)y  (iii) 3y = 5',
    exampleSteps: '(i) 5x + 2y – 2.7 = 0 (a=5, b=2, c=–2.7)<br/>(ii) (1/2)x – (3/2)y – 4 = 0 (a=1/2, b=–3/2, c=–4)<br/>(iii) 0x + 3y – 5 = 0 (a=0, b=3, c=–5).',
    practice: [
      ['1. Express 4 = 1.5x – 1.3y in standard form ax + by + c = 0 and find a, b, c.', '1.5x – 1.3y – 4 = 0 ⇒ a=1.5, b=–1.3, c=–4.'],
      ['2. Express (1/4)x + (3/5)y = 1/2 in standard form with integer coefficients and find a, b, c.', 'Multiply by 20: 5x + 12y – 10 = 0 (a=5, b=12, c=–10).'],
      ['3. Express 7 + 4x = 0 in standard form ax + by + c = 0 and find a, b, c.', '4x + 0y + 7 = 0 ⇒ a=4, b=0, c=7.'],
      ['4. Express 3x = 5y – 8 in standard form and find a, b, c.', '3x – 5y + 8 = 0 ⇒ a=3, b=–5, c=8.'],
      ['5. Express 2y = 9 in standard form ax + by + c = 0 and find a, b, c.', '0x + 2y – 9 = 0 ⇒ a=0, b=2, c=–9.'],
    ]
  },
  {
    bookPage: '87 (PDF P.3)',
    snipPage: 3,
    section: 'Exercise Set 13.1 — Q1 (Writing Equations from Given a, b, c)',
    exampleQ: 'Ex 13.1 Q1: Write a linear equation in two variables in which a = 3, b = 0 and c = –1/5.',
    exampleSteps: 'Step 1: Recall standard form: ax + by + c = 0.<br/>Step 2: Substitute a = 3, b = 0, c = –1/5 ⇒ 3x + 0y – 1/5 = 0.<br/>Step 3: Multiply by 5 (optional integer form): <strong>15x + 0y – 1 = 0</strong> (or 3x – 1/5 = 0).',
    practice: [
      ['1. Write a linear equation in two variables where a = 5, b = –2, and c = 7.', '5x – 2y + 7 = 0.'],
      ['2. Write a linear equation in two variables where a = –4, b = 3, and c = 0.', '–4x + 3y = 0.'],
      ['3. Write a linear equation in two variables where a = 0, b = 6, and c = –12.', '0x + 6y – 12 = 0 (or y = 2).'],
      ['4. Write a linear equation in two variables where a = 1/2, b = –3/4, and c = 1.', '(1/2)x – (3/4)y + 1 = 0 (or 2x – 3y + 4 = 0).'],
      ['5. Write a linear equation in two variables where a = √3, b = 1, and c = –9.', '√3x + y – 9 = 0.'],
    ]
  },
  {
    bookPage: '87 (PDF P.3)',
    snipPage: 3,
    section: 'Exercise Set 13.1 — Q2 (Standard Form & Coefficients Table)',
    exampleQ: 'Ex 13.1 Q2 Sample: Express y – 15 = √2x in standard form ax + by + c = 0 and find coefficient of x, y and constant term.',
    exampleSteps: 'Step 1: Move all terms to one side: –√2x + y – 15 = 0 (or √2x – y + 15 = 0).<br/>Step 2: Coeff. of x = <strong>–√2</strong>, Coeff. of y = <strong>1</strong>, Constant = <strong>–15</strong>.',
    practice: [
      ['1. Express 3y – 2x = 0 in standard form & write coeff. of x, coeff. of y, constant term.', '–2x + 3y + 0 = 0 ⇒ a=–2, b=3, c=0.'],
      ['2. Express 5x = 3y in standard form & write coeff. of x, coeff. of y, constant term.', '5x – 3y + 0 = 0 ⇒ a=5, b=–3, c=0.'],
      ['3. Express x = 8 in standard form & write coeff. of x, coeff. of y, constant term.', '1x + 0y – 8 = 0 ⇒ a=1, b=0, c=–8.'],
      ['4. Express 3y = 1 in standard form & write coeff. of x, coeff. of y, constant term.', '0x + 3y – 1 = 0 ⇒ a=0, b=3, c=–1.'],
      ['5. Express 7x = 4y – 11 in standard form & write coeff. of x, coeff. of y, constant term.', '7x – 4y + 11 = 0 ⇒ a=7, b=–4, c=11.'],
    ]
  },
  {
    bookPage: '87 (PDF P.3)',
    snipPage: 3,
    section: 'Exercise Set 13.1 — Q3 (Word Problems & Representation Check)',
    exampleQ: 'Ex 13.1 Q3(i): Notebook (₹t) costs twice a pen (₹p). Charlie wrote t = 2p, Meera wrote p = 2t. Who is correct?',
    exampleSteps: 'Step 1: Cost of notebook = 2 × (Cost of pen).<br/>Step 2: Substitute symbols: t = 2 × p ⇒ <strong>t = 2p</strong>.<br/>Step 3: Therefore, <strong>Charlie is correct</strong>.',
    practice: [
      ['1. Two batsmen scored x and y runs totaling 176 runs (Ex 13.1 Q3 ii). Is x + y = 176 correct? Why?', 'Yes, total runs = sum of both batsmen’s runs = x + y = 176.'],
      ['2. A chair (₹c) costs 3 times a stool (₹s). Who is right: Ravi (c = 3s) or Neha (s = 3c)?', 'Ravi is correct: c = 3s.'],
      ['3. Age of father (F) is 4 times age of son (S). Write the correct equation & check if S = 4F is true.', 'F = 4S is correct; S = 4F is false.'],
      ['4. Two friends donated ₹x and ₹y totaling ₹500 to flood relief. Write the equation & find y if x = 320.', 'x + y = 500 ⇒ y = 180.'],
      ['5. A bus ticket (₹b) costs ₹15 more than a metro ticket (₹m). Write the linear equation.', 'b = m + 15 ⇒ b – m – 15 = 0.'],
    ]
  },
  {
    bookPage: '88 (PDF P.4)',
    section: '13.2 Solution of Linear Equation • Think and Reflect',
    exampleQ: 'Think & Reflect (P.88): Are (1, 9/2), (0, 6), (4, 1) and (1/2, 21/4) solutions of 3x + 2y = 12? How many solutions exist?',
    exampleSteps: '• (1, 9/2): 3(1)+2(9/2)=12 ✅ | (0, 6): 0+12=12 ✅ | (4, 1): 12+2=14≠12 ❌ | (1/2, 21/4): 3/2+21/2=12 ✅.<br/>• A linear equation in 2 variables has <strong>infinitely many solutions</strong>.',
    practice: [
      ['1. Check which of (0, 4), (2, 3), and (1, 5) are solutions of 3x + 2y = 12.', '(0, 4): 8≠12 (No); (2, 3): 12=12 (Yes); (1, 5): 13≠12 (No).'],
      ['2. Check if (3, 1), (0, 7), and (2, 2) are solutions of 2x + y = 7.', '(3, 1): Yes; (0, 7): Yes; (2, 2): 6≠7 (No).'],
      ['3. For 3x + 2y = 12, find y when x = –2 and when x = 6.', 'x=–2 ⇒ y=9 (–2, 9); x=6 ⇒ y=–3 (6, –3).'],
      ['4. Why does a linear equation ax + by + c = 0 have infinitely many solutions?', 'For every real value u chosen for x, we get a corresponding value v for y.'],
      ['5. Find 2 ordered-pair solutions (x, y) for 5x + 2y = 20.', '(0, 10) and (4, 0) (or (2, 5)).'],
    ]
  },
  {
    bookPage: '89 (PDF P.5)',
    snipPage: 5,
    section: '13.2.1 Graphing a Linear Equation • Example 2',
    exampleQ: 'Example 2 (P.89): Find any two solutions of 2x + y = 7. Draw its graph and use the graph to find 4 more solutions.',
    exampleSteps: 'Step 1: Put x = 0 ⇒ 2(0) + y = 7 ⇒ y = 7 ⇒ <strong>(0, 7)</strong>.<br/>Step 2: Put y = 0 ⇒ 2x + 0 = 7 ⇒ x = 7/2 = 3.5 ⇒ <strong>(3.5, 0)</strong>.<br/>Step 3: Join (0, 7) & (3.5, 0) to get a line; 4 more points on it: <strong>(1, 5), (2, 3), (3, 1), (4, –1)</strong>.',
    practice: [
      ['1. Find any two solutions of x + y = 5 and check if (2, 3) lies on its line.', 'Put x=0 ⇒ (0, 5); put y=0 ⇒ (5, 0). Since 2+3=5, (2, 3) lies on the line.'],
      ['2. Find 4 ordered-pair solutions for 3x + y = 10.', '(0, 10), (1, 7), (2, 4), (3, 1) (infinitely many possible).'],
      ['3. If x = 0 and y = 0 are substituted one by one in 2x + 3y = 12, find the two axis points.', 'x=0 ⇒ (0, 4) on Y-axis; y=0 ⇒ (6, 0) on X-axis.'],
      ['4. For 2x + y = 7, find the missing coordinates: (–1, __), (__, –3), (5, __).', 'x=–1 ⇒ y=9; y=–3 ⇒ x=5; x=5 ⇒ y=–3.'],
      ['5. How many points are sufficient to draw the unique line of a linear equation in 2 variables?', 'Any 2 distinct solutions (points) determine the unique straight line.'],
    ]
  },
  {
    bookPage: '90–91 (PDF P.6–7)',
    snipPage: 6,
    section: '13.2.1 Graphing Linear Equations • Example 3',
    exampleQ: 'Example 3 (P.90): Find any two solutions for each equation and draw their graphs: (i) 4x + 3y = 12  (ii) 2x + 5y = 0.',
    exampleSteps: '• (i) 4x + 3y = 12: Put x = 0 ⇒ <strong>(0, 4)</strong>; put y = 0 ⇒ <strong>(3, 0)</strong>.<br/>• (ii) 2x + 5y = 0: Put x = 0 ⇒ <strong>(0, 0)</strong> (origin); put x = 5 ⇒ 10 + 5y = 0 ⇒ <strong>(5, –2)</strong>.',
    practice: [
      ['1. Find two solutions for 3x + 4y = 12 (one on each axis).', 'x=0 ⇒ (0, 3); y=0 ⇒ (4, 0).'],
      ['2. Find two solutions for 3x + 2y = 0 (note: passes through origin).', 'x=0 ⇒ (0, 0); x=2 ⇒ 6+2y=0 ⇒ (2, –3).'],
      ['3. Find two solutions for 5x – 2y = 10.', 'x=0 ⇒ (0, –5); y=0 ⇒ (2, 0).'],
      ['4. Why can we NOT use x = 0 and y = 0 to get two distinct points for 2x + 5y = 0?', 'Both x=0 and y=0 give the same point (0, 0), so pick another x like x=5.'],
      ['5. Find two integer solutions for 4x – 3y = 0.', '(0, 0) and (3, 4) (or (–3, –4)).'],
    ]
  },
  {
    bookPage: '92 (PDF P.8)',
    snipPage: 8,
    section: '13.2.1 Finding Unknown Coefficients • Example 4',
    exampleQ: 'Example 4 (P.92): Equations 3ax + 4y = –2 and 2x + by = 14 have (–3, 4) as a common solution. Find a and b.',
    exampleSteps: 'Step 1: Put x = –3, y = 4 in 3ax + 4y = –2 ⇒ 3a(–3) + 4(4) = –2 ⇒ –9a + 16 = –2 ⇒ –9a = –18 ⇒ <strong>a = 2</strong>.<br/>Step 2: Put x = –3, y = 4 in 2x + by = 14 ⇒ 2(–3) + b(4) = 14 ⇒ –6 + 4b = 14 ⇒ 4b = 20 ⇒ <strong>b = 5</strong>.',
    practice: [
      ['1. If (2, 1) is a solution of 3x + ky = 11, find k.', '3(2) + k(1) = 11 ⇒ 6 + k = 11 ⇒ k = 5.'],
      ['2. If (–1, 3) is a solution of ax + 2y = 1 and 3x + by = 9, find a and b.', '–a + 6 = 1 ⇒ a = 5; –3 + 3b = 9 ⇒ 3b = 12 ⇒ b = 4.'],
      ['3. Find m if (4, –2) satisfies 2mx – 5y = 26.', '8m – 5(–2) = 26 ⇒ 8m + 10 = 26 ⇒ 8m = 16 ⇒ m = 2.'],
      ['4. If (0, –5) is a solution of 7x + py = 15, find p.', '0 – 5p = 15 ⇒ p = –3.'],
      ['5. If (2, 3) is a common solution of kx – y = 5 and x + my = 11, find k and m.', '2k – 3 = 5 ⇒ k = 4; 2 + 3m = 11 ⇒ 3m = 9 ⇒ m = 3.'],
    ]
  },
  {
    bookPage: '92 (PDF P.8)',
    snipPage: 8,
    section: '13.2.1 Lines Through Origin • Think and Reflect',
    exampleQ: 'Think & Reflect (P.92): "Whenever c = 0, the line ax + by + c = 0 will always pass through the origin, irrespective of a or b." Do you agree?',
    exampleSteps: 'Step 1: When c = 0, the equation becomes ax + by = 0.<br/>Step 2: Substitute origin (0, 0): a(0) + b(0) = 0 + 0 = 0 (always true for any a, b).<br/>Step 3: <strong>Yes, agreed!</strong> Even if a = 0 (y = 0) or b = 0 (x = 0), it still passes through (0, 0).',
    practice: [
      ['1. Check which of these lines pass through (0, 0): (a) 3x – 7y = 0  (b) 2x + y = 5.', '(a) 0–0=0 ⇒ Yes; (b) 0≠5 ⇒ No.'],
      ['2. Find c if the line 4x – 5y + c = 0 passes through the origin.', '4(0) – 5(0) + c = 0 ⇒ c = 0.'],
      ['3. Does the line x = 0 (Y-axis) pass through the origin? What are a, b, c here?', 'Yes, (0, 0) satisfies x = 0. Here a = 1, b = 0, c = 0.'],
      ['4. Write two different linear equations whose lines pass through the origin.', 'y = 2x (or 2x – y = 0) and x + 3y = 0.'],
      ['5. If a line ax + by + c = 0 does NOT pass through (0, 0), what can you say about c?', 'c ≠ 0 (because a(0) + b(0) + c = c ≠ 0).'],
    ]
  },
  {
    bookPage: '93 (PDF P.9)',
    snipPage: 9,
    section: 'Exercise Set 13.2 — Q1 (Verifying Ordered Pair Solution)',
    exampleQ: 'Ex 13.2 Q1 Sample: Verify if (2, 5) is a solution of 4x – y = 3. Explain your reasoning.',
    exampleSteps: 'Step 1: Substitute x = 2, y = 5 into LHS = 4x – y.<br/>Step 2: LHS = 4(2) – 5 = 8 – 5 = 3 = RHS.<br/>Step 3: Since LHS = RHS, <strong>(2, 5) is a solution</strong>.',
    practice: [
      ['1. [NCERT Q1] Verify if the ordered pair (4, 3) is a solution of 5x – 6y = 2. Explain.', 'LHS = 5(4) – 6(3) = 20 – 18 = 2 = RHS ⇒ Yes, (4, 3) is a solution.'],
      ['2. Verify if (3, –1) is a solution of 2x + 5y = 1.', 'LHS = 2(3) + 5(–1) = 6 – 5 = 1 = RHS ⇒ Yes.'],
      ['3. Check whether (–2, 4) is a solution of 3x + 2y = 5.', 'LHS = 3(–2) + 2(4) = –6 + 8 = 2 ≠ 5 ⇒ No, not a solution.'],
      ['4. Verify if (0, –7) is a solution of 5x – y = 7.', 'LHS = 5(0) – (–7) = 7 = RHS ⇒ Yes.'],
      ['5. Check whether (1/2, 3) is a solution of 4x + y = 5.', 'LHS = 4(1/2) + 3 = 2 + 3 = 5 = RHS ⇒ Yes.'],
    ]
  },
  {
    bookPage: '93 (PDF P.9)',
    snipPage: 9,
    section: 'Exercise Set 13.2 — Q2 (Finding Two Solutions)',
    exampleQ: 'Ex 13.2 Q2 Sample: Find any two solutions for 3x – 4y = 12.',
    exampleSteps: 'Step 1: Put x = 0 ⇒ –4y = 12 ⇒ y = –3 ⇒ <strong>(0, –3)</strong>.<br/>Step 2: Put y = 0 ⇒ 3x = 12 ⇒ x = 4 ⇒ <strong>(4, 0)</strong>.',
    practice: [
      ['1. [NCERT Q2(i)] Find any two solutions for 7x – 3y = 21.', 'x=0 ⇒ (0, –7); y=0 ⇒ (3, 0).'],
      ['2. [NCERT Q2(ii)] Find any two solutions for 2x + 3y = 5.', 'x=1 ⇒ (1, 1); x=4 ⇒ (4, –1) (or (0, 5/3), (5/2, 0)).'],
      ['3. Find any two solutions for 5x + 4y = 20.', 'x=0 ⇒ (0, 5); y=0 ⇒ (4, 0).'],
      ['4. Find any two integer solutions for 3x – 2y = 7.', 'x=3 ⇒ (3, 1); x=5 ⇒ (5, 4) (or x=1 ⇒ (1, –2)).'],
      ['5. Find any two solutions for 6x + 5y = 0.', '(0, 0) and (5, –6) (or (–5, 6)).'],
    ]
  },
  {
    bookPage: '93 (PDF P.9)',
    snipPage: 9,
    section: 'Exercise Set 13.2 — Q3 (Common Solution Unknowns)',
    exampleQ: 'Ex 13.2 Q3 Sample: If (1, –2) is a solution of both kx + 3y = –1 and 5x + py = 11, find k and p.',
    exampleSteps: 'Step 1: Put (1, –2) in kx + 3y = –1 ⇒ k(1) + 3(–2) = –1 ⇒ k – 6 = –1 ⇒ <strong>k = 5</strong>.<br/>Step 2: Put (1, –2) in 5x + py = 11 ⇒ 5(1) + p(–2) = 11 ⇒ 5 – 2p = 11 ⇒ –2p = 6 ⇒ <strong>p = –3</strong>.',
    practice: [
      ['1. [NCERT Q3] 2mx + 3y = 7 and 4x + ny = –10 have (2, –1) as common solution. Find m, n.', '4m – 3 = 7 ⇒ m = 5/2; 8 – n = –10 ⇒ n = 18.'],
      ['2. If (–2, 3) is a solution of ax + 2y = 0 and 3x + by = 9, find a and b.', '–2a + 6 = 0 ⇒ a = 3; –6 + 3b = 9 ⇒ b = 5.'],
      ['3. If (3, 2) satisfies px – 4y = 1 and 2x + qy = 12, find p and q.', '3p – 8 = 1 ⇒ p = 3; 6 + 2q = 12 ⇒ q = 3.'],
      ['4. If (–1, –4) satisfies 5mx – 2y = 13 and 3x + ny = 5, find m and n.', '–5m + 8 = 13 ⇒ m = –1; –3 – 4n = 5 ⇒ n = –2.'],
      ['5. Find a + b if (1, 1) is a solution of ax + by = 9.', 'a(1) + b(1) = 9 ⇒ a + b = 9.'],
    ]
  },
  {
    bookPage: '93 (PDF P.9)',
    snipPage: 9,
    section: 'Exercise Set 13.2 — Q4 (Solutions in Different Quadrants)',
    exampleQ: 'Ex 13.2 Q4 Sample: Find two solutions of x + y = 5 in different quadrants and identify their quadrants.',
    exampleSteps: 'Step 1: Pick x = 2 ⇒ y = 3 ⇒ <strong>(2, 3) in Quadrant I (+, +)</strong>.<br/>Step 2: Pick x = –1 ⇒ y = 6 ⇒ <strong>(–1, 6) in Quadrant II (–, +)</strong> (or (6, –1) in Q-IV).',
    practice: [
      ['1. [NCERT Q4(i)] Find two solutions of 5x + 3y = 7 in different quadrants & name them.', 'x=2 ⇒ (2, –1) in Q-IV; x=–1 ⇒ (–1, 4) in Q-II (or (1/5, 2) in Q-I).'],
      ['2. [NCERT Q4(ii)] Find two solutions of 5x – 3y = 7 in different quadrants & name them.', 'x=2 ⇒ (2, 1) in Q-I; x=–1 ⇒ (–1, –4) in Q-III (or (1, –2/3) in Q-IV).'],
      ['3. [NCERT Q4(iii)] Find two solutions of –5x + 3y = 7 in different quadrants & name them.', 'x=1 ⇒ (1, 4) in Q-I; x=–2 ⇒ (–2, –1) in Q-III (or (–1, 2/3) in Q-II).'],
      ['4. [NCERT Q4(iv)] Find two solutions of –5x – 3y = 7 in different quadrants & name them.', 'x=–2 ⇒ (–2, 1) in Q-II; x=1 ⇒ (1, –4) in Q-IV (or (–1, –2/3) in Q-III).'],
      ['5. Which quadrant does a point (x, y) lie in if x < 0 and y > 0?', 'Quadrant II (–, +).'],
    ]
  },
  {
    bookPage: '93 (PDF P.9)',
    snipPage: 9,
    section: 'Exercise Set 13.2 — Q5 (Points On vs Off the Graph)',
    exampleQ: 'Ex 13.2 Q5 Sample: For 2x – 5y = 10, does P(3, 1) lie on its line? Can a point NOT on the line satisfy the equation?',
    exampleSteps: 'Step 1: Put (3, 1): 2(3) – 5(1) = 6 – 5 = 1 ≠ 10 ⇒ <strong>No, P(3, 1) does not lie on the line</strong>.<br/>Step 2: <strong>No!</strong> Every solution corresponds to a point ON the line, and points off the line never satisfy it.',
    practice: [
      ['1. [NCERT Q5a] On the graph of 3x – 7y = 21, does point C(2, 3) lie on the line?', '3(2) – 7(3) = 6 – 21 = –15 ≠ 21 ⇒ No, C(2, 3) does not lie on the line.'],
      ['2. [NCERT Q5b] Does C(2, 3) satisfy 3x – 7y = 21? Can any point off the line satisfy it?', 'No (–15 ≠ 21). No point outside the line can ever satisfy the equation.'],
      ['3. Check if A(7, 0) and B(0, –3) lie on the graph of 3x – 7y = 21.', 'A: 21–0=21 (Yes); B: 0–7(–3)=21 (Yes).'],
      ['4. Find k so that point (k, –6) lies on the line 3x – 7y = 21.', '3k – 7(–6) = 21 ⇒ 3k + 42 = 21 ⇒ 3k = –21 ⇒ k = –7.'],
      ['5. State the fundamental link between solutions of ax + by + c = 0 and its graph.', 'Every solution (x, y) is a point on the line, and every point on the line is a solution.'],
    ]
  },
  {
    bookPage: '94 (PDF P.10)',
    snipPage: 10,
    section: 'Exercise Set 13.2 — Q6 (True / False & Justification)',
    exampleQ: 'Ex 13.2 Q6 Sample: State True/False & justify: "The graph of 2x + y = 5 passes through the origin."',
    exampleSteps: 'Step 1: Substitute origin (0, 0) into 2x + y = 5 ⇒ 2(0) + 0 = 0 ≠ 5.<br/>Step 2: Answer is <strong>False</strong> because (0, 0) does not satisfy 2x + y = 5 (c ≠ 0).',
    practice: [
      ['1. [NCERT Q6(i–ii)] True/False & justify: (i) A linear eq. in 2 variables has only 1 solution. (ii) Its graph always passes through origin.', '(i) False (infinitely many solutions). (ii) False (only when c = 0).'],
      ['2. [NCERT Q6(iii–iv)] True/False: (iii) It can never have rational solutions. (iv) x = 3 is a valid linear eq. in 2 variables.', '(iii) False (e.g., (1/2, 2) for 2x+y=3). (iv) False as written (in 2 variables it is 1x+0y=3).'],
      ['3. [NCERT Q6(v–vi)] True/False: (v) 2x + 3y = 7 has infinitely many solutions. (vi) Point (1, 2) is a solution of 2x + 3y = 7.', '(v) True. (vi) False (2(1) + 3(2) = 8 ≠ 7).'],
      ['4. True/False & justify: Every point on the X-axis satisfies the equation y = 0.', 'True, because the y-coordinate of every point on the X-axis is 0.'],
      ['5. True/False & justify: The equation x + 2y = 6 has only integer solutions.', 'False, it also has fractional/irrational solutions like (1, 5/2).'],
    ]
  },
  {
    bookPage: '94 (PDF P.10)',
    snipPage: 10,
    section: 'Exercise Set 13.2 — Q7 (Equivalent Equations & Same Solutions)',
    exampleQ: 'Ex 13.2 Q7 Sample: Show that x + 2y = 5 and 3x + 6y = 15 have the exact same set of solutions.',
    exampleSteps: 'Step 1: Multiply x + 2y = 5 by 3 on both sides ⇒ 3(x + 2y) = 3(5) ⇒ 3x + 6y = 15.<br/>Step 2: Divide 3x + 6y = 15 by 3 ⇒ x + 2y = 5. Hence <strong>every solution of one is a solution of the other</strong>.',
    practice: [
      ['1. [NCERT Q7(i)] Compare solutions of 3x + 4y = 7 and 6x + 8y = 14. Why are they identical?', '6x+8y=14 is 2×(3x+4y=7). Dividing by 2 gives 3x+4y=7, so both represent the exact same line.'],
      ['2. [NCERT Q7(ii)] Show that ax + by = c and kax + kby = kc (k ≠ 0) have the same solutions.', 'If (u, v) satisfies ax+by=c, then k(au+bv)=kc. Conversely, dividing kax+kby=kc by k≠0 gives ax+by=c.'],
      ['3. Write two other equations that have the exact same solution set as 2x – 5y = 9.', '4x – 10y = 18 (×2) and –2x + 5y = –9 (×–1).'],
      ['4. Do 2x + 3y = 6 and 4x + 6y = 10 have the same set of solutions? Justify.', 'No! 2(2x+3y) = 12 ≠ 10, so they are parallel lines with no common solution.'],
      ['5. Why is k ≠ 0 required in kax + kby = kc?', 'If k = 0, the equation collapses to 0 = 0, which every point (x, y) satisfies.'],
    ]
  },
  {
    bookPage: '95–96 (PDF P.11–12)',
    snipPage: 11,
    section: '13.3.1 Understanding Slope (Rise / Run)',
    exampleQ: 'Concept Sample (P.95–96): Find the slope of the line passing through A(2, 0) and B(4, 3) using Rise / Run.',
    exampleSteps: 'Step 1: Run = x₂ – x₁ = 4 – 2 = 2.<br/>Step 2: Rise = y₂ – y₁ = 3 – 0 = 3.<br/>Step 3: <strong>Slope = Rise / Run = 3/2</strong> (positive slope, goes upward left-to-right).',
    practice: [
      ['1. Find the slope of the line passing through P(1, 2) and Q(5, 10).', 'Slope = (10 – 2) / (5 – 1) = 8 / 4 = 2.'],
      ['2. Find the slope of the line passing through (0, 0) and (6, 4).', 'Slope = (4 – 0) / (6 – 0) = 4 / 6 = 2/3.'],
      ['3. A road rises 15 m over a horizontal run of 50 m. Find its slope.', 'Slope = 15 / 50 = 3/10 = 0.3.'],
      ['4. What does a positive slope vs a negative slope mean visually as we move left to right?', 'Positive slope goes upward; negative slope goes downward.'],
      ['5. If Rise = –6 and Run = 3, find the slope and state whether the line goes up or down.', 'Slope = –6 / 3 = –2 (goes downward from left to right).'],
    ]
  },
  {
    bookPage: '97 (PDF P.13)',
    snipPage: 13,
    section: '13.3.1 Slope Independence • Think and Reflect',
    exampleQ: 'Think & Reflect (P.97): On line AB through A(2, 0), B(4, 3), C(6, 6), D(8, 9), find the point with x = 8 and the point with y = 6.',
    exampleSteps: 'Step 1: From Fig. 13.8 (or slope 3/2): every +2 in x gives +3 in y.<br/>Step 2: At x = 8, y = 9 ⇒ <strong>(8, 9)</strong>. At y = 6, x = 6 ⇒ <strong>(6, 6)</strong>.',
    practice: [
      ['1. [NCERT T&R Q1] On line AB (slope 3/2 through A(2, 0)), what is y when x = 8? Write as ordered pair.', 'y = 9, ordered pair is (8, 9).'],
      ['2. [NCERT T&R Q2] On the same line AB, what is x when y = 6? Write as ordered pair.', 'x = 6, ordered pair is (6, 6).'],
      ['3. Using points B(4, 3) and D(8, 9) on line AB, verify that the slope is still 3/2.', '(9 – 3) / (8 – 4) = 6 / 4 = 3/2.'],
      ['4. On the same line AB, find the y-coordinate when x = 10.', 'From (8, 9), +2 in x gives +3 in y ⇒ y = 12, point (10, 12).'],
      ['5. Why is the slope of a straight line independent of which two points we choose on it?', 'The ratio Rise / Run remains constant along any straight line.'],
    ]
  },
  {
    bookPage: '97 (PDF P.13)',
    snipPage: 13,
    section: '13.3.1 Finding Slope from Points • Example 5',
    exampleQ: 'Example 5 (P.97): A straight line passes through A(–1, 0), B(1, 2), and C(4, 5). Find the slope of the line.',
    exampleSteps: 'Step 1: Choose B(1, 2) and C(4, 5).<br/>Step 2: Slope = (y₂ – y₁) / (x₂ – x₁) = (5 – 2) / (4 – 1) = 3 / 3 = <strong>1</strong>.<br/>Step 3: Check with A & B: (2 – 0) / (1 – (–1)) = 2 / 2 = 1.',
    practice: [
      ['1. Find the slope of the line passing through (2, 1) and (6, 9).', '(9 – 1) / (6 – 2) = 8 / 4 = 2.'],
      ['2. Verify that A(0, –2), B(2, 2), and C(5, 8) lie on the same line by checking slopes.', 'Slope AB = (2–(–2))/(2–0) = 2; Slope BC = (8–2)/(5–2) = 2 ⇒ Same slope!'],
      ['3. Find the slope of the line passing through (–3, –1) and (1, 7).', '(7 – (–1)) / (1 – (–3)) = 8 / 4 = 2.'],
      ['4. If the slope of a line through (1, 3) and (4, k) is 2, find k.', '(k – 3) / (4 – 1) = 2 ⇒ k – 3 = 6 ⇒ k = 9.'],
      ['5. Find the slope of the line passing through (–2, 1) and (4, 4).', '(4 – 1) / (4 – (–2)) = 3 / 6 = 1/2.'],
    ]
  },
  {
    bookPage: '98 (PDF P.14)',
    snipPage: 14,
    section: '13.3.1 Negative Slope & Point Order • Example 6',
    exampleQ: 'Example 6 (P.98): The line in Fig. 13.10 passes through A(–4, 5) and B(–1, 2). Find its slope in both point orders.',
    exampleSteps: 'Step 1: Taking A(–4, 5) as (x₁, y₁) and B(–1, 2) as (x₂, y₂): Slope = (2 – 5) / (–1 – (–4)) = –3 / 3 = <strong>–1</strong>.<br/>Step 2: Reversing order: (5 – 2) / (–4 – (–1)) = 3 / –3 = <strong>–1</strong> (same!).',
    practice: [
      ['1. Find the slope of the line passing through (–2, 7) and (1, 1).', '(1 – 7) / (1 – (–2)) = –6 / 3 = –2.'],
      ['2. Find the slope of the line through P(3, 5) and Q(7, –3) in both orders.', '(–3 – 5)/(7 – 3) = –8/4 = –2; (5 – (–3))/(3 – 7) = 8/–4 = –2.'],
      ['3. Find the slope of the line through (0, 6) and (3, 0).', '(0 – 6) / (3 – 0) = –6 / 3 = –2.'],
      ['4. If a line through (2, 8) and (5, y) has slope –3, find y.', '(y – 8) / (5 – 2) = –3 ⇒ y – 8 = –9 ⇒ y = –1.'],
      ['5. Why does swapping (x₁, y₁) and (x₂, y₂) never change the slope?', 'Both numerator and denominator change sign, so (–Rise)/(–Run) = Rise/Run.'],
    ]
  },
  {
    bookPage: '99 (PDF P.15)',
    snipPage: 15,
    section: '13.3.2 Slope-Intercept Form (y = mx + d) • Think and Reflect',
    exampleQ: 'Think & Reflect (P.99): Rewrite 5x + y = 3 as y = –5x + 3. Using A(0, 3), B(1, –2), C(–1, 8), verify that the slope is –5.',
    exampleSteps: 'Step 1: Slope AB = (–2 – 3) / (1 – 0) = –5 / 1 = <strong>–5</strong>.<br/>Step 2: Slope BC = (8 – (–2)) / (–1 – 1) = 10 / –2 = <strong>–5</strong>. Matches m = –a/b = –5/1 = –5!',
    practice: [
      ['1. [NCERT T&R] Using A(0, 3) and C(–1, 8) on 5x + y = 3, verify the slope is –5.', 'Slope AC = (8 – 3) / (–1 – 0) = 5 / –1 = –5.'],
      ['2. Rewrite 3x + y = 7 in slope-intercept form y = mx + d and find slope m and y-intercept d.', 'y = –3x + 7 ⇒ m = –3, d = 7.'],
      ['3. Rewrite 4x – 2y = 10 in y = mx + d form and find m and d.', '–2y = –4x + 10 ⇒ y = 2x – 5 ⇒ m = 2, d = –5.'],
      ['4. Find the slope and y-intercept of 6x + 3y – 12 = 0 using m = –a/b and d = –c/b.', 'm = –6/3 = –2; d = –(–12)/3 = 4.'],
      ['5. Write the equation of a line with slope m = 4 and y-intercept d = –3.', 'y = 4x – 3.'],
    ]
  },
  {
    bookPage: '100–101 (PDF P.16–17)',
    snipPage: 17,
    section: '13.3.2 Four Types of Slope (Positive, Negative, Zero, Undefined)',
    exampleQ: 'Concept Sample (P.100–101): Identify the slope type for: (a) y = 2x + 1  (b) y = –3x + 4  (c) y = 5  (d) x = 2.',
    exampleSteps: '• (a) y = 2x + 1 ⇒ m = 2 > 0 (<strong>Positive</strong>).<br/>• (b) y = –3x + 4 ⇒ m = –3 < 0 (<strong>Negative</strong>).<br/>• (c) y = 5 ⇒ horizontal line, m = <strong>0 (Zero)</strong>.<br/>• (d) x = 2 ⇒ vertical line, division by 0 ⇒ <strong>Undefined</strong>.',
    practice: [
      ['1. State whether the slope of each line is positive, negative, zero, or undefined: (i) y = –7  (ii) x = –4.', '(i) y = –7: Zero slope (horizontal); (ii) x = –4: Undefined slope (vertical).'],
      ['2. Find the slope of the line passing through (2, 5) and (6, 5).', '(5 – 5) / (6 – 2) = 0 / 4 = 0 (horizontal line y = 5).'],
      ['3. Find the slope of the line passing through (3, 1) and (3, 7).', '(7 – 1) / (3 – 3) = 6 / 0 ⇒ Undefined (vertical line x = 3).'],
      ['4. In y = 2x + 1, if x increases by 3 units, how much does y change?', 'y increases by 2 × 3 = 6 units.'],
      ['5. What is the slope of the X-axis and the Y-axis?', 'X-axis (y = 0): slope = 0; Y-axis (x = 0): slope = Undefined.'],
    ]
  },
  {
    bookPage: '102 (PDF P.18)',
    snipPage: 18,
    section: 'Exercise Set 13.3 — Q1 (Ranking Steepness of Ski Hills)',
    exampleQ: 'Ex 13.3 Q1 Sample: Hill P rises 30 m over 50 m run; Hill Q rises 40 m over 50 m run. Which is steeper?',
    exampleSteps: 'Step 1: Slope of P = 30/50 = 0.60.<br/>Step 2: Slope of Q = 40/50 = 0.80.<br/>Step 3: Since 0.60 < 0.80, <strong>Hill Q is steeper</strong>.',
    practice: [
      ['1. [NCERT Q1] Find the slopes of ski hills A (60m / 70m), B (60m / 110m), and C (80m / 100m).', 'A: 60/70 = 6/7 ≈ 0.86; B: 60/110 = 6/11 ≈ 0.55; C: 80/100 = 4/5 = 0.80.'],
      ['2. [NCERT Q1] Rank hills A, B, and C from LEAST steep to GREATEST steepness.', 'B (6/11) < C (4/5) < A (6/7), i.e., B, C, A.'],
      ['3. A staircase has step rise 15 cm and tread run 25 cm. Find its slope.', 'Slope = 15 / 25 = 3/5 = 0.6.'],
      ['4. Compare slopes 3/4 and 5/8: which represents a steeper roof?', '3/4 = 6/8 > 5/8, so 3/4 is steeper.'],
      ['5. Two hills have the same vertical height 60 m. Why is the hill with smaller run steeper?', 'Slope = Height / Run; smaller denominator (Run) gives a larger slope.'],
    ]
  },
  {
    bookPage: '102 (PDF P.18)',
    snipPage: 18,
    section: 'Exercise Set 13.3 — Q2 (Slope of a Loading Dock Ramp)',
    exampleQ: 'Ex 13.3 Q2 Sample: A wheelchair ramp rises 1.5 metres over a horizontal run of 6 metres. Find its slope.',
    exampleSteps: 'Step 1: Rise = 1.5 m, Run = 6 m.<br/>Step 2: Slope = Rise / Run = 1.5 / 6 = 15 / 60 = <strong>1/4 = 0.25</strong>.',
    practice: [
      ['1. [NCERT Q2] The ramp at a loading dock rises 2.5 m over a run of 4 m. Find its slope.', 'Slope = 2.5 / 4 = 25 / 40 = 5/8 = 0.625.'],
      ['2. A slide rises 3 m over a horizontal run of 5 m. Find the slope of the slide.', 'Slope = 3 / 5 = 0.6.'],
      ['3. If a ramp has slope 1/5 and horizontal run 10 m, find its vertical rise.', 'Rise / 10 = 1/5 ⇒ Rise = 2 m.'],
      ['4. If a ramp rises 1.2 m with slope 0.3, find its horizontal run.', '1.2 / Run = 0.3 ⇒ Run = 1.2 / 0.3 = 4 m.'],
      ['5. A ladder leans against a wall reaching 4.5 m high with base 1.5 m from the wall. Find its slope.', 'Slope = 4.5 / 1.5 = 3.'],
    ]
  },
  {
    bookPage: '102 (PDF P.18)',
    snipPage: 18,
    section: 'Exercise Set 13.3 — Q3 (Reading Slope from Graph)',
    exampleQ: 'Ex 13.3 Q3 Sample: A line passes through (0, 2) and (4, 2), and another passes through (–2, 2) and (2, –2). Find both slopes.',
    exampleSteps: 'Step 1: Line through (0, 2) & (4, 2) is horizontal ⇒ Rise = 0 ⇒ <strong>Slope = 0</strong>.<br/>Step 2: Line through (–2, 2) & (2, –2) ⇒ (–2 – 2)/(2 – (–2)) = –4/4 = <strong>–1</strong>.',
    practice: [
      ['1. [NCERT Q3(i)] In diagram (i), line l is horizontal and parallel to the X-axis. Find its slope.', 'Since Rise = 0 for any Run, Slope = 0.'],
      ['2. [NCERT Q3(ii)] In diagram (ii), line l passes through (–3, 3) and (3, –3). Find its slope.', 'Slope = (–3 – 3) / (3 – (–3)) = –6 / 6 = –1.'],
      ['3. Find the slope of a vertical line passing through (4, –1) and (4, 5).', 'Run = 4 – 4 = 0 ⇒ Slope is Undefined.'],
      ['4. Find the slope of a line passing through (0, 0) and (4, 4).', 'Slope = (4 – 0) / (4 – 0) = 1.'],
      ['5. Does the line in NCERT Q3(ii) go upward or downward from left to right? How does its slope confirm this?', 'Downward, which is confirmed by its negative slope (m = –1 < 0).'],
    ]
  },
  {
    bookPage: '103 (PDF P.19)',
    snipPage: 19,
    section: 'Exercise Set 13.3 — Q3(iii–iv) (Reading Slopes from Graphs)',
    exampleQ: 'Ex 13.3 Q3(iii–iv) Sample: Find slope of (a) line through (–2, –1) and (4, 2), and (b) vertical line x = –3.',
    exampleSteps: '• (a) Slope = (2 – (–1)) / (4 – (–2)) = 3 / 6 = <strong>1/2</strong>.<br/>• (b) Vertical line has Run = 0 ⇒ Slope is <strong>Undefined</strong>.',
    practice: [
      ['1. [NCERT Q3(iii)] Line l passes through (–4, –2) and (2, 1). Find its slope.', 'Slope = (1 – (–2)) / (2 – (–4)) = 3 / 6 = 1/2.'],
      ['2. [NCERT Q3(iv)] Line l is a vertical line at x = –1, parallel to the Y-axis. Find its slope.', 'Since Run = 0, the slope is Undefined.'],
      ['3. Find the slope of the line passing through (–6, –2) and (3, 1).', 'Slope = (1 – (–2)) / (3 – (–6)) = 3 / 9 = 1/3.'],
      ['4. Write the equation of the vertical line in NCERT Q3(iv).', 'x = –1 (or x + 1 = 0).'],
      ['5. Does the line in Q3(iii) have a positive or negative slope? Why?', 'Positive slope (m = 1/2 > 0) because it goes upward from left to right.'],
    ]
  },
  {
    bookPage: '103 (PDF P.19)',
    snipPage: 19,
    section: 'Exercise Set 13.3 — Q4 (Wheelchair Accessibility Ramp)',
    exampleQ: 'Ex 13.3 Q4 Sample: A ramp guideline is 1 cm rise per 10 cm horizontal length. Find horizontal length for 15 cm height.',
    exampleSteps: 'Step 1: Slope = 1 / 10.<br/>Step 2: 15 / Length = 1 / 10 ⇒ Length = 15 × 10 = <strong>150 cm (1.5 m)</strong>.',
    practice: [
      ['1. [NCERT Q4] Ramp guideline is 1 cm vertical rise to 12 cm horizontal length. Find horizontal length for 18 cm stair height.', '18 / L = 1 / 12 ⇒ L = 18 × 12 = 216 cm (or 2.16 m).'],
      ['2. Using the same 1 : 12 slope guideline, find the horizontal length needed for a 25 cm rise.', 'L = 25 × 12 = 300 cm = 3 m.'],
      ['3. If the horizontal length available is 180 cm with 1 : 12 slope, what maximum height can the ramp climb?', 'Height = 180 / 12 = 15 cm.'],
      ['4. A steeper ramp has 1 cm rise per 8 cm horizontal length. For 24 cm height, find its horizontal length.', 'L = 24 × 8 = 192 cm.'],
      ['5. Why is a smaller slope (1/12 vs 1/4) safer for wheelchair ramps?', 'Smaller slope means less steepness, requiring less effort to climb and safer descent.'],
    ]
  },
  {
    bookPage: '104 (PDF P.20)',
    snipPage: 20,
    section: '13.4 Pair of Linear Equations • Think and Reflect (Paratha & Dahi)',
    exampleQ: 'Think & Reflect (P.104): 1 paratha + 2 bowls of dahi = ₹90, and 2 parathas + 7 bowls of dahi = ₹260. Find cost of each.',
    exampleSteps: 'Step 1: Let paratha = ₹x, dahi = ₹y ⇒ x + 2y = 90 and 2x + 7y = 260.<br/>Step 2: Multiply first by 2: 2x + 4y = 180. Subtract from second: 3y = 80 ⇒ <strong>y = ₹80/3 (₹26.67)</strong>.<br/>Step 3: x = 90 – 2(80/3) = <strong>₹110/3 (₹36.67)</strong>.',
    practice: [
      ['1. [NCERT P.104] Rakesh puzzle: Sum of two numbers is 25 and their difference is 11. Frame equations & find numbers.', 'x + y = 25, x – y = 11 ⇒ 2x = 36 ⇒ x = 18, y = 7.'],
      ['2. [NCERT P.104] 2 adult + 3 child tickets = ₹600; 3 adult + 2 child = ₹700. Find each ticket cost.', '2x+3y=600, 3x+2y=700 ⇒ Adding: 5(x+y)=1300 ⇒ x+y=260; Subtracting: x–y=100 ⇒ x=₹180, y=₹80.'],
      ['3. Cost of 1 samosa + 2 kachori is ₹40; 2 samosa + 5 kachori is ₹90. Frame equations & solve.', 'x+2y=40, 2x+5y=90 ⇒ y = ₹10 (kachori), x = ₹20 (samosa).'],
      ['4. Sum of two numbers is 40 and their difference is 12. Find both numbers.', 'x+y=40, x–y=12 ⇒ x = 26, y = 14.'],
      ['5. What does a solution (a, b) of a pair of linear equations mean?', 'An ordered pair (a, b) that satisfies BOTH equations simultaneously.'],
    ]
  },
  {
    bookPage: '105 (PDF P.21)',
    snipPage: 21,
    section: 'Exercise Set 13.4 — Q1 (Movie Tickets & Snack Boxes)',
    exampleQ: 'Ex 13.4 Q1 Sample: Day 1: 3 notebooks + 2 pens = ₹110; Day 2: 5 notebooks + 1 pen = ₹160. Frame equations.',
    exampleSteps: 'Step 1: Let 1 notebook = ₹x, 1 pen = ₹y.<br/>Step 2: Equations: <strong>3x + 2y = 110</strong> and <strong>5x + y = 160</strong>.',
    practice: [
      ['1. [NCERT Q1] Movie ticket = ₹x, snack box = ₹y. Frame equations for: (i) 2 tickets + 3 snacks = ₹850, (ii) 4 tickets + 1 snack = ₹1100.', '(i) 2x + 3y = 850; (ii) 4x + y = 1100.'],
      ['2. Solve the NCERT Q1 equations to find the cost of 1 movie ticket (x) and 1 snack box (y).', 'y = 1100 – 4x ⇒ 2x + 3(1100 – 4x) = 850 ⇒ –10x = –2450 ⇒ x = ₹245, y = ₹120.'],
      ['3. 3 apples and 4 oranges cost ₹170; 2 apples and 5 oranges cost ₹160. Frame the pair of equations.', '3x + 4y = 170 and 2x + 5y = 160.'],
      ['4. 5 chairs and 2 tables cost ₹6500; 3 chairs and 4 tables cost ₹8500. Frame the equations.', '5x + 2y = 6500 and 3x + 4y = 8500.'],
      ['5. In general form a₁x + b₁y + c₁ = 0, write 2x + 3y = 850 and identify a₁, b₁, c₁.', '2x + 3y – 850 = 0 ⇒ a₁ = 2, b₁ = 3, c₁ = –850.'],
    ]
  },
  {
    bookPage: '105 (PDF P.21)',
    snipPage: 21,
    section: 'Exercise Set 13.4 — Q2 (Taxi Fixed Charge & Per-km Fare)',
    exampleQ: 'Ex 13.4 Q2 Sample: Fixed taxi charge = ₹x, per km = ₹y. Trip of 5 km costs ₹95 and 10 km costs ₹170. Frame equations.',
    exampleSteps: 'Step 1: 5 km fare = fixed + 5×(per km) ⇒ <strong>x + 5y = 95</strong>.<br/>Step 2: 10 km fare ⇒ <strong>x + 10y = 170</strong>.',
    practice: [
      ['1. [NCERT Q2] Fixed charge = ₹x, per km = ₹y. Sahil: 6 km for ₹122; Meena: 8 km for ₹160. Frame equations.', '(i) x + 6y = 122; (ii) x + 8y = 160.'],
      ['2. Solve NCERT Q2 to find the fixed charge (x) and charge per km (y).', 'Subtracting: 2y = 38 ⇒ y = ₹19/km; x = 122 – 6(19) = ₹8 fixed charge.'],
      ['3. Using NCERT Q2 rates (x = ₹8, y = ₹19), what will be the fare for a 15 km trip?', 'Fare = 8 + 15(19) = 8 + 285 = ₹293.'],
      ['4. A library has fixed charge ₹x for 3 days + ₹y/day extra. Saritha paid ₹27 for 7 days (4 extra); Susy paid ₹21 for 5 days (2 extra). Frame equations.', 'x + 4y = 27 and x + 2y = 21.'],
      ['5. Auto rickshaw fixed charge = ₹x, per km = ₹y. 10 km = ₹105 and 15 km = ₹155. Frame & find y.', 'x+10y=105, x+15y=155 ⇒ 5y=50 ⇒ y = ₹10/km.'],
    ]
  },
  {
    bookPage: '105 (PDF P.21)',
    snipPage: 21,
    section: 'Exercise Set 13.4 — Q3 (Sports Meet Tickets)',
    exampleQ: 'Ex 13.4 Q3 Sample: Zoo tickets: adult ₹80 (x), child ₹50 (y). Total 100 visitors paid ₹6500. Frame equations.',
    exampleSteps: 'Step 1: Total people: <strong>x + y = 100</strong>.<br/>Step 2: Total amount: <strong>80x + 50y = 6500</strong> (or 8x + 5y = 650).',
    practice: [
      ['1. [NCERT Q3] Adult ticket = ₹150 (x), child = ₹100 (y). Total 200 people, collection ₹25,000. Frame equations.', 'x + y = 200 and 150x + 100y = 25000 (or 3x + 2y = 500).'],
      ['2. Solve NCERT Q3 equations to find how many adult (x) and child (y) tickets were sold.', 'y = 200 – x ⇒ 3x + 2(200 – x) = 500 ⇒ x = 100 adults, y = 100 children.'],
      ['3. A purse has 50 coins of ₹5 (x) and ₹10 (y) totaling ₹350. Frame the pair of equations.', 'x + y = 50 and 5x + 10y = 350 (or x + 2y = 70).'],
      ['4. A test has 30 questions: +4 for right (x), –1 for wrong (y), total score 80 (all attempted). Frame equations.', 'x + y = 30 and 4x – y = 80.'],
      ['5. Total 60 legs and 20 heads of hens (x) and goats (y) in a farm. Frame equations.', 'x + y = 20 and 2x + 4y = 60.'],
    ]
  },
  {
    bookPage: '106–107 (PDF P.22–23)',
    snipPage: 22,
    section: '13.5.1 Shape Puzzle • Think and Reflect (P.106)',
    exampleQ: 'Think & Reflect (P.106): In the 4×4 shape grid: 2T+2R=28, 2C+T+R=22, 3C+R=20, 2H+2R=30. Find T, R, C, H and "?" (T+H+2C).',
    exampleSteps: 'Step 1: T + R = 14 ⇒ 2C + 14 = 22 ⇒ <strong>C = 4</strong>.<br/>Step 2: 3(4) + R = 20 ⇒ <strong>R = 8</strong> ⇒ T = 14 – 8 = <strong>6</strong>.<br/>Step 3: 2H + 16 = 30 ⇒ <strong>H = 7</strong> ⇒ "?" = 6 + 7 + 8 = <strong>21</strong>.',
    practice: [
      ['1. [NCERT P.106] Verify Row 3 (C + T + 2C = 18) and Col 3 (R + H + 2C = 23) using C=4, T=6, R=8, H=7.', 'Row 3: 4+6+8 = 18 ✅; Col 3: 8+7+8 = 23 ✅.'],
      ['2. If 2A + 2B = 20 and 3B + A = 22, find A and B.', 'A + B = 10 ⇒ A = 10 – B ⇒ 3B + 10 – B = 22 ⇒ 2B = 12 ⇒ B = 6, A = 4.'],
      ['3. If ★ + ★ + ● = 17 and ● + ● + ★ = 13, find ★ and ●.', 'Adding: 3(★ + ●) = 30 ⇒ ★ + ● = 10 ⇒ ★ = 7, ● = 3.'],
      ['4. If 2▲ + ■ = 19 and ▲ + 2■ = 20, find ▲ + ■.', 'Adding: 3(▲ + ■) = 39 ⇒ ▲ + ■ = 13.'],
      ['5. If 3□ + 2○ = 24 and ○ = 3, find □.', '3□ + 6 = 24 ⇒ 3□ = 18 ⇒ □ = 6.'],
    ]
  },
  {
    bookPage: '106–107 (PDF P.22–23)',
    snipPage: 22,
    section: '13.5.1 Substitution Method • Example 7',
    exampleQ: 'Example 7 (P.106–107): Solve by substitution method: 7x – 15y = 2 and x + 2y = 3.',
    exampleSteps: 'Step 1: From (2), express x = 3 – 2y.<br/>Step 2: Substitute in (1): 7(3 – 2y) – 15y = 2 ⇒ 21 – 29y = 2 ⇒ <strong>y = 19/29</strong>.<br/>Step 3: x = 3 – 2(19/29) = (87 – 38)/29 = <strong>49/29</strong>.',
    practice: [
      ['1. Solve by substitution: x + y = 14 and x – y = 4.', 'x = 4 + y ⇒ 4 + 2y = 14 ⇒ y = 5, x = 9.'],
      ['2. Solve by substitution: s – t = 3 and s/3 + t/2 = 6.', 's = t + 3 ⇒ (t+3)/3 + t/2 = 6 ⇒ 2t+6+3t = 36 ⇒ 5t = 30 ⇒ t = 6, s = 9.'],
      ['3. Solve by substitution: 3x – y = 3 and 9x – 3y = 9.', 'y = 3x – 3 ⇒ 9x – 3(3x – 3) = 9 ⇒ 9 = 9 (Infinitely many solutions).'],
      ['4. Solve by substitution: 2x + 3y = 11 and x – y = 3.', 'x = y + 3 ⇒ 2(y+3) + 3y = 11 ⇒ 5y = 5 ⇒ y = 1, x = 4.'],
      ['5. Verify that x = 49/29, y = 19/29 satisfies 7x – 15y = 2.', '7(49/29) – 15(19/29) = (343 – 285)/29 = 58/29 = 2 ✅.'],
    ]
  },
  {
    bookPage: '107 (PDF P.23)',
    snipPage: 23,
    section: '13.5.1 Substitution Choice • Think and Reflect (P.107)',
    exampleQ: 'Think & Reflect (P.107): In Example 7, if we express y = (1/2)(3 – x) instead of x = 3 – 2y, do we get the same answer?',
    exampleSteps: 'Step 1: Put y = (3 – x)/2 in 7x – 15y = 2 ⇒ 7x – 15(3 – x)/2 = 2.<br/>Step 2: Multiply by 2: 14x – 45 + 15x = 4 ⇒ 29x = 49 ⇒ <strong>x = 49/29, y = 19/29 (Exact same!)</strong>.',
    practice: [
      ['1. Solve 2x + y = 7 and 3x – 2y = 7 by substituting y = 7 – 2x.', '3x – 2(7 – 2x) = 7 ⇒ 7x = 21 ⇒ x = 3, y = 1.'],
      ['2. Solve the same system (2x + y = 7, 3x – 2y = 7) by substituting x = (7 + 2y)/3.', '2(7+2y)/3 + y = 7 ⇒ 14 + 7y = 21 ⇒ y = 1, x = 3 (same!).'],
      ['3. Which variable is easier to isolate in 5x + y = 12 and 3x + 4y = 14? Why?', 'y in 5x + y = 12 (y = 12 – 5x), because its coefficient is 1 (avoids fractions).'],
      ['4. Solve x + 3y = 6 and 2x – 3y = 12 by substitution.', 'x = 6 – 3y ⇒ 2(6 – 3y) – 3y = 12 ⇒ –9y = 0 ⇒ y = 0, x = 6.'],
      ['5. Solve 0.2x + 0.3y = 1.3 and 0.4x + 0.5y = 2.3 by substitution.', '2x + 3y = 13, 4x + 5y = 23 ⇒ x = 2, y = 3.'],
    ]
  },
  {
    bookPage: '107 (PDF P.23)',
    snipPage: 23,
    section: '13.5.1 Substitution Word Problem • Example 8',
    exampleQ: 'Example 8 (P.107): If two angles of a triangle are x° and y° with y = 4x, and the third angle is 50°, find x and y.',
    exampleSteps: 'Step 1: Angle sum of triangle: x° + y° + 50° = 180°.<br/>Step 2: Substitute y = 4x ⇒ x + 4x + 50 = 180 ⇒ 5x = 130 ⇒ <strong>x = 26°</strong>.<br/>Step 3: <strong>y = 4(26°) = 104°</strong>.',
    practice: [
      ['1. Two angles of a triangle are x° and y° with y = 2x, and the third angle is 60°. Find x and y.', 'x + 2x + 60 = 180 ⇒ 3x = 120 ⇒ x = 40°, y = 80°.'],
      ['2. Two supplementary angles differ by 18° (x + y = 180, x – y = 18). Find both angles.', 'x = 18 + y ⇒ 2y + 18 = 180 ⇒ y = 81°, x = 99°.'],
      ['3. Two complementary angles have y = 3x – 10 (x + y = 90). Find x and y.', 'x + 3x – 10 = 90 ⇒ 4x = 100 ⇒ x = 25°, y = 65°.'],
      ['4. In a triangle, angles are x°, y°, 40° and x – y = 30°. Find x and y.', 'x + y = 140, x – y = 30 ⇒ x = 85°, y = 55°.'],
      ['5. Larger of two supplementary angles exceeds the smaller by 36°. Find them.', 'x + y = 180, x – y = 36 ⇒ x = 108°, y = 72°.'],
    ]
  },
  {
    bookPage: '108 (PDF P.24)',
    snipPage: 24,
    section: '13.5.1 Elimination Method • Example 9 (Income & Expenditure)',
    exampleQ: 'Example 9 (P.108): Ratio of incomes = 9:7, ratio of expenditures = 4:3, each saves ₹2000/month. Find monthly incomes.',
    exampleSteps: 'Step 1: 9x – 4y = 2000 (1) and 7x – 3y = 2000 (2).<br/>Step 2: Multiply (1) by 3 & (2) by 4: 27x – 12y = 6000 and 28x – 12y = 8000.<br/>Step 3: Subtract: x = 2000 ⇒ Incomes = 9(2000) = <strong>₹18,000</strong> and 7(2000) = <strong>₹14,000</strong>.',
    practice: [
      ['1. Solve by elimination: 3x + 4y = 10 and 2x – 2y = 2.', 'Multiply 2nd by 2: 4x – 4y = 4. Add: 7x = 14 ⇒ x = 2, y = 1.'],
      ['2. Ratio of incomes of A and B is 5:4, expenditures is 3:2, each saves ₹4000. Find their incomes.', '5x–3y=4000, 4x–2y=4000 ⇒ x=2000, y=2000 ⇒ ₹10,000 and ₹8,000.'],
      ['3. Solve by elimination: 3x – 5y = 4 and 9x – 2y = 7.', 'Multiply 1st by 3: 9x–15y=12. Subtract: 13y = –5 ⇒ y = –5/13, x = 9/13.'],
      ['4. Solve by elimination: x/2 + 2y/3 = –1 and x – y/3 = 3.', '3x+4y=–6, 3x–y=9 ⇒ Subtract: 5y = –15 ⇒ y = –3, x = 2.'],
      ['5. Check if x = 2000, y = 4000 in Example 9 satisfies both saving equations.', '9(2000)–4(4000) = 18000–16000 = 2000 ✅; 7(2000)–3(4000) = 14000–12000 = 2000 ✅.'],
    ]
  },
  {
    bookPage: '109 (PDF P.25)',
    snipPage: 25,
    section: '13.5.1 Elimination & Digit Problem • Example 10 & Think and Reflect',
    exampleQ: 'Example 10 (P.109): Sum of a 2-digit number and its reverse is 66. Digits differ by 2. Find the number.',
    exampleSteps: 'Step 1: Number = 10x + y, reverse = 10y + x ⇒ 11(x + y) = 66 ⇒ <strong>x + y = 6</strong>.<br/>Step 2: Digits differ by 2 ⇒ <strong>x – y = 2</strong> (taking x > y).<br/>Step 3: Add: 2x = 8 ⇒ x = 4, y = 2 ⇒ Number is <strong>42</strong> (or 24 if y > x).',
    practice: [
      ['1. [NCERT T&R P.109] In Example 9 (9x–4y=2000, 7x–3y=2000), eliminate x instead of y to find y.', '×7 & ×9: 63x–28y=14000, 63x–27y=18000 ⇒ Subtract: y = 4000, x = 2000.'],
      ['2. Sum of digits of a 2-digit number is 9. Nine times this number is twice its reverse. Find the number.', 'x+y=9, 9(10x+y)=2(10y+x) ⇒ 88x=11y ⇒ y=8x ⇒ x=1, y=8 ⇒ 18.'],
      ['3. Sum of a 2-digit number and its reverse is 99. Digits differ by 3. Find the number (x > y).', 'x+y=9, x–y=3 ⇒ x=6, y=3 ⇒ 63 (or 36).'],
      ['4. [NCERT T&R P.109 bottom] What happens in elimination if BOTH variables x and y get eliminated?', 'Either 0 = 0 (infinitely many solutions) or 0 = k ≠ 0 (no solution).'],
      ['5. Write the expanded form of a 2-digit number with tens digit a and units digit b.', '10a + b (and its reverse is 10b + a).'],
    ]
  },
  {
    bookPage: '110 (PDF P.26)',
    snipPage: 26,
    section: '13.5.1 Infinitely Many Solutions (a₁/a₂ = b₁/b₂ = c₁/c₂) • Think & Reflect',
    exampleQ: 'Think & Reflect (P.110): How many solutions do 10x – 5y = 20 and 4x – 2y = 8 have? Give the general rule.',
    exampleSteps: 'Step 1: Check ratios: a₁/a₂ = 10/4 = 5/2; b₁/b₂ = –5/–2 = 5/2; c₁/c₂ = 20/8 = 5/2.<br/>Step 2: Since <strong>a₁/a₂ = b₁/b₂ = c₁/c₂</strong>, both equations represent the same line ⇒ <strong>Infinitely many solutions</strong>.',
    practice: [
      ['1. [NCERT T&R P.110] Give 2 pairs of equations that lead to 0 = 0 (infinitely many solutions).', 'e.g., (x+y=5, 2x+2y=10) and (3x–2y=4, 6x–4y=8).'],
      ['2. Check whether 2x + 3y = 9 and 4x + 6y = 18 have infinitely many solutions.', '2/4 = 3/6 = 9/18 = 1/2 ⇒ Yes, infinitely many solutions.'],
      ['3. Find k for which kx + 3y = k – 3 and 12x + ky = k have infinitely many solutions.', 'k/12 = 3/k ⇒ k² = 36 ⇒ k = ±6. Check c₁/c₂: (6–3)/6 = 1/2 = 6/12 ⇒ k = 6.'],
      ['4. [NCERT T&R P.110] What if one of a₂, b₂, c₂ is zero in a₁/a₂ = b₁/b₂ = c₁/c₂?', 'We cannot divide by zero; instead check if (a₁, b₁, c₁) = k(a₂, b₂, c₂) for some k ≠ 0.'],
      ['5. [NCERT T&R P.110] Does a pair of linear equations ALWAYS have a unique or infinite solutions?', 'No! Parallel lines (a₁/a₂ = b₁/b₂ ≠ c₁/c₂) have NO solution.'],
    ]
  },
  {
    bookPage: '111 (PDF P.27)',
    snipPage: 27,
    section: '13.5.1 No Solution (a₁/a₂ = b₁/b₂ ≠ c₁/c₂) • Think & Reflect',
    exampleQ: 'Think & Reflect (P.111): Show why x – y = 10 and 10x – 10y = 101 have no solution, and state the rule.',
    exampleSteps: 'Step 1: Multiply (1) by 10 ⇒ 10x – 10y = 100. Comparing with 10x – 10y = 101 gives 100 = 101 (impossible!).<br/>Step 2: Rule: Whenever <strong>a₁/a₂ = b₁/b₂ ≠ c₁/c₂</strong>, the pair has <strong>no solution</strong>.',
    practice: [
      ['1. [NCERT T&R P.111] Give 2 pairs of linear equations that have NO solution.', 'e.g., (x + 2y = 5, 2x + 4y = 9) and (3x – y = 4, 6x – 2y = 10).'],
      ['2. Check if 3x + 2y = 5 and 6x + 4y = 7 have unique, infinite, or no solution.', '3/6 = 2/4 ≠ 5/7 ⇒ No solution.'],
      ['3. Find k for which 3x + y = 1 and (2k – 1)x + (k – 1)y = 2k + 1 has NO solution.', '3/(2k–1) = 1/(k–1) ⇒ 3k – 3 = 2k – 1 ⇒ k = 2 (check: 1/1 ≠ 1/5 ✅).'],
      ['4. Identify the solution count using ratios for: 5x – 4y + 8 = 0 and 7x + 6y – 9 = 0.', 'a₁/a₂ = 5/7 ≠ b₁/b₂ = –4/6 ⇒ Unique solution.'],
      ['5. Summarise the 3 ratio conditions for a pair of linear equations.', 'a₁/a₂ ≠ b₁/b₂ (Unique); a₁/a₂ = b₁/b₂ = c₁/c₂ (Infinite); a₁/a₂ = b₁/b₂ ≠ c₁/c₂ (No solution).'],
    ]
  },
  {
    bookPage: '112 (PDF P.28)',
    snipPage: 28,
    section: '13.5.1 Converses & Alternative Methods • Think and Reflect (P.112)',
    exampleQ: 'Think & Reflect (P.112): Are the converses of the 3 ratio rules true? Are there methods other than elimination/substitution?',
    exampleSteps: 'Step 1: <strong>Yes, converses are true!</strong> Unique ⇒ a₁/a₂ ≠ b₁/b₂; Infinite ⇒ a₁/a₂ = b₁/b₂ = c₁/c₂; No solution ⇒ a₁/a₂ = b₁/b₂ ≠ c₁/c₂.<br/>Step 2: Other methods: <strong>Cross-Multiplication Method</strong> and <strong>Graphical Method</strong>.',
    practice: [
      ['1. If a pair of linear equations has a unique solution, what must be true about a₁/a₂ and b₁/b₂?', 'a₁/a₂ ≠ b₁/b₂ (the lines intersect at one point).'],
      ['2. If 2x + ky = 8 and 4x + 6y = 16 have infinitely many solutions, use the converse to find k.', '2/4 = k/6 = 8/16 ⇒ k/6 = 1/2 ⇒ k = 3.'],
      ['3. Name two ancient civilisations mentioned in "A Pinch of History" that used elimination.', 'Babylonia (c. 2000 BCE), China (fangcheng), and India (Āryabhaṭa, Brahmagupta).'],
      ['4. For 3x + 5y = 12 and 6x + 10y = k to have no solution, what values can k NOT take?', 'k ≠ 24 (since 3/6 = 5/10 ≠ 12/k).'],
      ['5. Why is the ratio test faster than solving before checking solution count?', 'It tells immediately whether 1, ∞, or 0 solutions exist without full algebra.'],
    ]
  },
  {
    bookPage: '113–114 (PDF P.29–30)',
    snipPage: 29,
    section: '13.6 Graphical Method • Think & Reflect + Example 11',
    exampleQ: 'Example 11 (P.113–114): Solve x + 3y = 6 and 2x – 3y = 12 graphically and comment on the nature of the solution.',
    exampleSteps: 'Step 1: Line 1 (x + 3y = 6): points (0, 2) and (6, 0).<br/>Step 2: Line 2 (2x – 3y = 12): points (0, –4) and (3, –2), also passes through (6, 0).<br/>Step 3: Lines intersect at <strong>B(6, 0)</strong> ⇒ <strong>Unique solution: x = 6, y = 0</strong>.',
    practice: [
      ['1. [NCERT P.113] Match line behaviour with solutions: (i) Intersecting, (ii) Parallel, (iii) Coincident.', '(i) Unique solution; (ii) No solution; (iii) Infinitely many solutions.'],
      ['2. Solve graphically (find intersection): 2x + y = 6 and x – y = 2.', 'Adding: 3x = 8 ⇒ x = 8/3, y = 2/3 (unique intersection at (8/3, 2/3)).'],
      ['3. Find 2 points each for x + y = 4 and 2x + 2y = 8; what do you observe?', 'Both pass through (0, 4) and (4, 0) ⇒ Coincident lines (infinite solutions).'],
      ['4. Verify Example 11 using ratio test: x + 3y = 6 and 2x – 3y = 12.', 'a₁/a₂ = 1/2 ≠ b₁/b₂ = 3/–3 = –1 ⇒ Intersecting lines (unique solution).'],
      ['5. Find the coordinates where x + 3y = 6 meets the X-axis and Y-axis.', 'X-axis: (6, 0); Y-axis: (0, 2).'],
    ]
  },
  {
    bookPage: '114–115 (PDF P.30–31)',
    snipPage: 31,
    section: '13.6 Parallel Lines • Example 12 & Think and Reflect',
    exampleQ: 'Example 12 (P.114–115): Determine if x + 2y – 4 = 0 and 2x + 4y – 12 = 0 intersect, coincide, or are parallel.',
    exampleSteps: 'Step 1: a₁/a₂ = 1/2, b₁/b₂ = 2/4 = 1/2, c₁/c₂ = –4/–12 = 1/3.<br/>Step 2: Since <strong>a₁/a₂ = b₁/b₂ ≠ c₁/c₂</strong>, the lines are <strong>parallel</strong> (no solution).',
    practice: [
      ['1. [NCERT T&R P.115] Prove that y = mx + d₁ and y = mx + d₂ (d₁ ≠ d₂) are parallel.', 'Setting mx + d₁ = mx + d₂ gives d₁ = d₂ (contradiction), so they never intersect (parallel).'],
      ['2. Find 2 axis points for x + 2y – 4 = 0 and 2x + 4y – 12 = 0.', 'Line 1: (0, 2) & (4, 0); Line 2: (0, 3) & (6, 0).'],
      ['3. Check if 3x – 2y = 6 and 6x – 4y = 10 are parallel, intersecting, or coincident.', '3/6 = –2/–4 = 1/2 ≠ 6/10 ⇒ Parallel (no solution).'],
      ['4. Write a line parallel to y = 3x + 2.', 'e.g., y = 3x + 5 (same slope m = 3, different y-intercept).'],
      ['5. Do the lines x – 2y = 4 and 2x – 4y = 6 ever meet? Why?', 'No, 1/2 = –2/–4 ≠ 4/6 ⇒ Parallel lines.'],
    ]
  },
  {
    bookPage: '115–116 (PDF P.31–32)',
    snipPage: 32,
    section: '13.6 Coincident Lines • Example 13 (Romila & Sonali)',
    exampleQ: 'Example 13 (P.115–116): Romila bought 2 erasers + 3 A4 sheets for ₹9; Sonali bought 4 erasers + 6 sheets for ₹18. Analyse graphically.',
    exampleSteps: 'Step 1: Equations: 2x + 3y – 9 = 0 and 4x + 6y – 18 = 0.<br/>Step 2: a₁/a₂ = 2/4 = 1/2, b₁/b₂ = 3/6 = 1/2, c₁/c₂ = –9/–18 = 1/2.<br/>Step 3: Both pass through (0, 3), (3, 1), (4.5, 0) ⇒ <strong>Coincident lines (infinitely many solutions)</strong>.',
    practice: [
      ['1. Verify that (0, 3), (3, 1), and (4.5, 0) lie on both 2x + 3y = 9 and 4x + 6y = 18.', '2(0)+3(3)=9, 2(3)+3(1)=9, 2(4.5)+0=9 ✅ (and ×2 gives 18 ✅).'],
      ['2. Check if 3x – 2y = 6 and 6x – 4y = 12 represent coincident lines.', '3/6 = –2/–4 = 6/12 = 1/2 ⇒ Yes, coincident lines.'],
      ['3. Frame & classify: 2 pens + 3 pencils = ₹16; 6 pens + 9 pencils = ₹48.', '2x+3y=16, 6x+9y=48 ⇒ 1/3 = 1/3 = 1/3 ⇒ Coincident (infinite solutions).'],
      ['4. Can we uniquely determine the price of 1 eraser and 1 A4 sheet in Example 13?', 'No, because both equations give the same information (infinite pairs work).'],
      ['5. Write an equation coincident with 5x – y = 7.', 'e.g., 10x – 2y = 14 (multiply by any k ≠ 0).'],
    ]
  },
  {
    bookPage: '116–117 (PDF P.32–33)',
    snipPage: 32,
    section: 'Exercise Set 13.5 — Q1(i–iv) (Word Problems)',
    exampleQ: 'Ex 13.5 Q1(i–iv) Sample: Sum of two integers is 12 and difference is –4. Find them.',
    exampleSteps: 'Step 1: x + y = 12 and x – y = –4.<br/>Step 2: Add: 2x = 8 ⇒ <strong>x = 4</strong>, then 4 + y = 12 ⇒ <strong>y = 8</strong>.',
    practice: [
      ['1. [NCERT Q1(i)] Sum of two integers is +5 and their difference is –21. Find both integers.', 'x+y=5, x–y=–21 ⇒ 2x=–16 ⇒ x = –8, y = 13 (or 13 and –8).'],
      ['2. [NCERT Q1(ii)] Difference between two numbers is 26 and one is 3 times the other. Find them.', 'x–y=26, x=3y ⇒ 2y=26 ⇒ y = 13, x = 39.'],
      ['3. [NCERT Q1(iii)] 7 bats + 6 balls = ₹8880; 3 bats + 5 balls = ₹4000. Find cost of each.', '7x+6y=8880, 3x+5y=4000 ⇒ ×5 & ×6: 17x=20400 ⇒ Bat = ₹1200, Ball = ₹80.'],
      ['4. [NCERT Q1(iv)] Taxi: 10 km = ₹155, 15 km = ₹220. Find fixed charge, per km rate & 25 km fare.', 'x+10y=155, x+15y=220 ⇒ 5y=65 ⇒ y = ₹13/km, x = ₹25; 25 km = 25+25(13) = ₹350.'],
      ['5. Verify Q1(iii): 7(1200) + 6(80) and 3(1200) + 5(80).', '8400 + 480 = 8880 ✅; 3600 + 400 = 4000 ✅.'],
    ]
  },
  {
    bookPage: '117 (PDF P.33)',
    snipPage: 33,
    section: 'Exercise Set 13.5 — Q1(v–vii) (Fractions & Ages)',
    exampleQ: 'Ex 13.5 Q1(v–vii) Sample: A fraction x/y becomes 1/2 if 1 is added to denominator, and 1 if 1 is added to numerator. Find x/y.',
    exampleSteps: 'Step 1: x/(y+1) = 1/2 ⇒ 2x – y = 1; (x+1)/y = 1 ⇒ x – y = –1.<br/>Step 2: Subtract: <strong>x = 2, y = 3</strong> ⇒ Fraction = <strong>2/3</strong>.',
    practice: [
      ['1. [NCERT Q1(v)] Fraction becomes 9/11 if 2 is added to both num. & den., and 5/6 if 3 is added to both.', '11x–9y=–4, 6x–5y=–3 ⇒ x = 7, y = 9 ⇒ Fraction = 7/9.'],
      ['2. [NCERT Q1(vi)] Add 1 to num. & subtract 1 from den. ⇒ 1; add 1 only to den. ⇒ 1/2. Find fraction.', 'x–y=–2, 2x–y=1 ⇒ Subtract: x = 3, y = 5 ⇒ Fraction = 3/5.'],
      ['3. [NCERT Q1(vii)] 5 years ago, Nuri was thrice Sonu; 10 years later, Nuri will be twice Sonu. Find ages.', 'n–5=3(s–5) ⇒ n–3s=–10; n+10=2(s+10) ⇒ n–2s=10 ⇒ Sonu = 20, Nuri = 50.'],
      ['4. Verify Q1(v) for 7/9: check (7+2)/(9+2) and (7+3)/(9+3).', '9/11 ✅ and 10/12 = 5/6 ✅.'],
      ['5. Five years ago A was twice B; 10 years later A will be 1.5 times B. Frame equations.', 'a–5 = 2(b–5) and a+10 = 1.5(b+10).'],
    ]
  },
  {
    bookPage: '117 (PDF P.33)',
    snipPage: 33,
    section: 'Exercise Set 13.5 — Q1(viii–x) (Digits, Notes & Library)',
    exampleQ: 'Ex 13.5 Q1(viii–x) Sample: A purse has 20 notes of ₹10 and ₹50 totaling ₹600. Find count of each.',
    exampleSteps: 'Step 1: x + y = 20 and 10x + 50y = 600 ⇒ x + 5y = 60.<br/>Step 2: Subtract: 4y = 40 ⇒ <strong>y = 10 (₹50 notes), x = 10 (₹10 notes)</strong>.',
    practice: [
      ['1. [NCERT Q1(viii)] Sum of digits of 2-digit number is 9; 9×number = 2×reverse. Find the number.', 'x+y=9, 9(10x+y)=2(10y+x) ⇒ y=8x ⇒ x=1, y=8 ⇒ 18.'],
      ['2. [NCERT Q1(ix)] Meena withdrew ₹2000 in ₹50 & ₹100 notes, getting 25 notes total. Find count of each.', 'x+y=25, 50x+100y=2000 ⇒ x+2y=40 ⇒ y = 15 (₹100), x = 10 (₹50).'],
      ['3. [NCERT Q1(x)] Library: fixed 3-day charge x + extra/day y. Saritha: 7 days = ₹27; Susy: 5 days = ₹21.', 'x+4y=27, x+2y=21 ⇒ 2y=6 ⇒ Extra = ₹3/day, Fixed = ₹15.'],
      ['4. Verify Q1(ix): 10 notes of ₹50 + 15 notes of ₹100.', '10×50 + 15×100 = 500 + 1500 = ₹2000 (25 notes) ✅.'],
      ['5. Verify Q1(x): what will a 10-day book rental cost (3 fixed + 7 extra)?', '15 + 7(3) = 15 + 21 = ₹36.'],
    ]
  },
  {
    bookPage: '117 (PDF P.33)',
    snipPage: 33,
    section: 'Exercise Set 13.5 — Q2 & Q3 (Quiz & Ratio Classification)',
    exampleQ: 'Ex 13.5 Q2 & Q3 Sample: 12 students took a quiz; girls = boys + 2. Find boys & girls.',
    exampleSteps: 'Step 1: x + y = 12 (boys x, girls y) and y = x + 2.<br/>Step 2: x + (x + 2) = 12 ⇒ 2x = 10 ⇒ <strong>boys = 5, girls = 7</strong>.',
    practice: [
      ['1. [NCERT Q2] 10 Grade 9 students took a quiz; girls is 4 more than boys. Solve & find counts.', 'x+y=10, y–x=4 ⇒ 2y=14 ⇒ Girls = 7, Boys = 3 (intersection (3, 7)).'],
      ['2. [NCERT Q3(i)] Use a₁/a₂, b₁/b₂, c₁/c₂ for: 5x – 4y + 8 = 0; 7x + 6y – 9 = 0.', '5/7 ≠ –4/6 ⇒ Intersecting at a point (unique solution).'],
      ['3. [NCERT Q3(ii)] Use ratios for: 9x + 3y + 12 = 0; 18x + 6y + 24 = 0.', '9/18 = 3/6 = 12/24 = 1/2 ⇒ Coincident lines (infinite solutions).'],
      ['4. [NCERT Q3(iii)] Use ratios for: 6x – 3y + 10 = 0; 2x – y + 9 = 0.', '6/2 = –3/–1 = 3 ≠ 10/9 ⇒ Parallel lines (no solution).'],
      ['5. Find 2 points on y = x + 4 and x + y = 10 to plot NCERT Q2 graphically.', 'y=x+4: (0,4),(3,7); x+y=10: (0,10),(3,7).'],
    ]
  },
  {
    bookPage: '118 (PDF P.34)',
    snipPage: 34,
    section: 'Exercise Set 13.5 — Q4 & Q5 (Consistency & Garden Perimeter)',
    exampleQ: 'Ex 13.5 Q4 & Q5 Sample: Half perimeter of a rectangle (length = width + 6) is 26 m. Find dimensions.',
    exampleSteps: 'Step 1: L + W = 26 and L – W = 6.<br/>Step 2: Add: 2L = 32 ⇒ <strong>L = 16 m, W = 10 m</strong>.',
    practice: [
      ['1. [NCERT Q4(i–ii)] Which have solutions? (i) x+y=5, 2x+2y=10  (ii) x–y=8, 3x–3y=16.', '(i) Coincident ⇒ Infinite solutions (e.g. (0,5),(5,0)); (ii) 1/3 = 1/3 ≠ 8/16 ⇒ Parallel (No solution).'],
      ['2. [NCERT Q4(iii)] Check & solve: 2x + y – 6 = 0, 4x – 2y – 4 = 0.', '2/4 ≠ 1/–2 ⇒ Unique solution: adding 2×(1)+(2) ⇒ 8x=16 ⇒ x = 2, y = 2.'],
      ['3. [NCERT Q4(iv)] Check: 2x – 2y – 2 = 0, 4x – 4y – 5 = 0.', '2/4 = –2/–4 ≠ –2/–5 ⇒ Parallel lines (No solution).'],
      ['4. [NCERT Q5] Half perimeter of garden (length = width + 4 m) is 36 m. Find dimensions.', 'L+W=36, L–W=4 ⇒ 2L=40 ⇒ Length = 20 m, Width = 16 m.'],
      ['5. Verify Q4(iii): check (2, 2) in both 2x + y – 6 = 0 and 4x – 2y – 4 = 0.', '2(2)+2–6 = 0 ✅; 4(2)–2(2)–4 = 0 ✅.'],
    ]
  },
  {
    bookPage: '118 (PDF P.34)',
    snipPage: 34,
    section: 'Exercise Set 13.5 — Q6 & Q7 (Line Design & Mahāvīrāchārya)',
    exampleQ: 'Ex 13.5 Q7 Sample: Solve symmetric pair 5x + 3y = 19 and 3x + 5y = 21 by adding & subtracting.',
    exampleSteps: 'Step 1: Add: 8(x+y) = 40 ⇒ x + y = 5.<br/>Step 2: Subtract: 2(x–y) = –2 ⇒ x – y = –1.<br/>Step 3: Solve simple pair ⇒ <strong>x = 2, y = 3</strong>.',
    practice: [
      ['1. [NCERT Q6] For 2x + 3y – 8 = 0, write a second equation giving: (i) intersecting, (ii) parallel, (iii) coincident lines.', '(i) 3x+2y–7=0; (ii) 4x+6y–10=0; (iii) 4x+6y–16=0.'],
      ['2. [NCERT Q7] Mahāvīrāchārya problem: 9x + 7y = 107 and 7x + 9y = 101. Add & subtract to find x, y.', 'Add: 16(x+y)=208 ⇒ x+y=13; Sub: 2(x–y)=6 ⇒ x–y=3 ⇒ Citron x = 8, Wood-apple y = 5.'],
      ['3. Solve by add/subtract trick: 15x + 17y = 21 and 17x + 15y = 11.', 'Add: 32(x+y)=32 ⇒ x+y=1; Sub: –2(x–y)=10 ⇒ x–y=–5 ⇒ x = –2, y = 3.'],
      ['4. Solve by add/subtract trick: 23x + 29y = 98 and 29x + 23y = 110.', 'Add: 52(x+y)=208 ⇒ x+y=4; Sub: –6(x–y)=–12 ⇒ x–y=2 ⇒ x = 3, y = 1.'],
      ['5. Why does the add-subtract method work so cleanly when coefficients are swapped?', 'Adding gives (a+b)(x+y) and subtracting gives (a–b)(x–y), immediately yielding x+y and x–y.'],
    ]
  },
  {
    bookPage: '118 (PDF P.34)',
    snipPage: 34,
    section: 'Exercise Set 13.5 — Q8 & Q9 (Pencils/Pens & Cat-Stool Puzzle)',
    exampleQ: 'Ex 13.5 Q9 Sample: Table + Vase = 100 cm; Table – Vase = 40 cm. Find height of table.',
    exampleSteps: 'Step 1: T + V = 100 and T – V = 40.<br/>Step 2: Add: 2T = 140 ⇒ <strong>Table = 70 cm</strong> (Vase = 30 cm).',
    practice: [
      ['1. [NCERT Q8] 5 pencils + 7 pens = ₹50; 7 pencils + 5 pens = ₹46. Find cost of each.', 'Add: 12(x+y)=96 ⇒ x+y=8; Sub: –2(x–y)=4 ⇒ x–y=–2 ⇒ Pencil = ₹3, Pen = ₹5.'],
      ['2. [NCERT Q9] Cat-Stool puzzle: Stool + Cat = 85 cm; Stool – Cat = 25 cm. Find height of stool.', 'Add: 2S = 110 ⇒ Stool = 55 cm (and Cat = 30 cm).'],
      ['3. 3 notebooks + 4 pens = ₹92; 4 notebooks + 3 pens = ₹90. Find cost of 1 notebook & 1 pen.', 'Add: 7(x+y)=182 ⇒ x+y=26; Sub: –x+y=2 ⇒ Notebook = ₹12, Pen = ₹14.'],
      ['4. Verify NCERT Q9: check 55 + 30 and 55 – 30.', '55 + 30 = 85 cm ✅; 55 – 30 = 25 cm ✅.'],
      ['5. Verify NCERT Q8: check 5(3) + 7(5) and 7(3) + 5(5).', '15 + 35 = ₹50 ✅; 21 + 25 = ₹46 ✅.'],
    ]
  },
  {
    bookPage: '119 (PDF P.35)',
    snipPage: 35,
    section: 'End-of-Chapter Exercises — Q1 (Graph of y = 3x & Water Tank)',
    exampleQ: 'End Ex Q1 Sample: For line y = 4x through (0, 0) and (2, 8), find slope, y-intercept, and y at x = 5.',
    exampleSteps: 'Step 1: Slope = (8 – 0)/(2 – 0) = <strong>4</strong>. y-intercept = <strong>0</strong> (passes through origin).<br/>Step 2: At x = 5, y = 4(5) = <strong>20</strong>.',
    practice: [
      ['1. [NCERT Q1(i–ii)] For y = 3x through (0, 0) & (2, 6), find slope and y-intercept.', 'Slope = (6–0)/(2–0) = 3; y-intercept = 0 (at x=0, water level = 0 cm initially).'],
      ['2. [NCERT Q1(iii)] Water level y (cm) after x min: (a) height after 5 min? (b) min to reach 21 cm?', '(a) y = 3(5) = 15 cm; (b) 21 = 3x ⇒ 7 minutes.'],
      ['3. [NCERT Q1(iv)] Without graphing, check if (4, 10) lies on y = 3x.', 'Put x = 4 ⇒ y = 3(4) = 12 ≠ 10 ⇒ No, (4, 10) does not lie on y = 3x.'],
      ['4. [NCERT Q1(v)] Find the intersection point of y = 3x and x = 3.', 'Put x = 3 into y = 3x ⇒ y = 9 ⇒ Point (3, 9).'],
      ['5. After how many minutes will the tank water level reach 36 cm?', '3x = 36 ⇒ 12 minutes.'],
    ]
  },
  {
    bookPage: '120 (PDF P.36)',
    snipPage: 36,
    section: 'End-of-Chapter Exercises — Q2 & Q3 (Celsius–Fahrenheit & Graph)',
    exampleQ: 'End Ex Q2 & Q3 Sample: Convert 20°C to Fahrenheit using F = (9/5)C + 32, and find C when F = 68°.',
    exampleSteps: '• At C = 20: F = (9/5)(20) + 32 = 36 + 32 = <strong>68°F</strong>.<br/>• At F = 68: 68 – 32 = (9/5)C ⇒ 36 × 5/9 = <strong>20°C</strong>.',
    practice: [
      ['1. [NCERT Q2(i–ii)] Using F = (9/5)C + 32, find 2 plot points and find F when C = 30°C.', 'Points: (0, 32) & (–40, –40). At C = 30°C, F = 54 + 32 = 86°F.'],
      ['2. [NCERT Q2(iii)] If temperature is 95°F, find the temperature in Celsius.', '95 – 32 = (9/5)C ⇒ 63 × 5/9 = C ⇒ 35°C.'],
      ['3. [NCERT Q2(iv)] Find F when C = 0°C, and find C when F = 0°F.', '0°C = 32°F; 0°F ⇒ –32 = (9/5)C ⇒ C = –160/9 ≈ –17.78°C.'],
      ['4. [NCERT Q2(v)] Find the temperature numerically equal in both °F and °C.', 'x = (9/5)x + 32 ⇒ –(4/5)x = 32 ⇒ x = –40° (–40°C = –40°F).'],
      ['5. [NCERT Q3] Solve graphically: 2x + y = 6 and 2x – y – 2 = 0.', 'Points: (0,6),(3,0) & (0,–2),(1,0). Intersect at (2, 2) ⇒ x = 2, y = 2.'],
    ]
  },
  {
    bookPage: '120 (PDF P.36)',
    snipPage: 36,
    section: 'End-of-Chapter Exercises — Q4, Q5, Q6 (Intercept & Mobile Plans)',
    exampleQ: 'End Ex Q5 & Q6 Sample: Find the x-intercept of y = 2x – 6.',
    exampleSteps: 'Step 1: On X-axis, y = 0 ⇒ 2x – 6 = 0 ⇒ x = 3.<br/>Step 2: In general for y = mx + c (m ≠ 0): <strong>x-intercept = –c/m</strong>.',
    practice: [
      ['1. [NCERT Q4] Cover page lines: y = 3x + 2 and y = –x + 6 intersect at what point?', '3x + 2 = –x + 6 ⇒ 4x = 4 ⇒ x = 1, y = 5 ⇒ (1, 5) (verify on cover graph!).'],
      ['2. [NCERT Q5] Give a formula to find the x-intercept of y = mx + c (m ≠ 0).', 'Put y = 0 ⇒ mx + c = 0 ⇒ x = –c/m (point (–c/m, 0)).'],
      ['3. [NCERT Q6] Plan A: ₹50 + ₹0.20/min; Plan B: ₹30 + ₹0.30/min. At how many minutes do they cost the same?', '50 + 0.2x = 30 + 0.3x ⇒ 20 = 0.1x ⇒ x = 200 minutes (both ₹90).'],
      ['4. [NCERT Q6] When is Plan A cheaper than Plan B, and when is Plan B cheaper?', 'Plan A cheaper for > 200 min; Plan B cheaper for < 200 min.'],
      ['5. Find the x-intercept of y = 4x + 12 using –c/m.', 'x = –12/4 = –3 ⇒ (–3, 0).'],
    ]
  },
  {
    bookPage: '120 (PDF P.36)',
    snipPage: 36,
    section: 'End-of-Chapter Exercises — Q7 & Q8 (Slope Lines & Unique Solution)',
    exampleQ: 'End Ex Q7 & Q8 Sample: For what values of k does 3x + ky = 7 and 6x + 4y = 5 have a unique solution?',
    exampleSteps: 'Step 1: Unique solution requires a₁/a₂ ≠ b₁/b₂.<br/>Step 2: 3/6 ≠ k/4 ⇒ 1/2 ≠ k/4 ⇒ <strong>k ≠ 2</strong> (all real values except 2).',
    practice: [
      ['1. [NCERT Q7(i)] How many lines exist that have a given slope (say m = 2)?', 'Infinitely many parallel lines (y = 2x + d for any d).'],
      ['2. [NCERT Q7(ii)] How many lines exist that have a given slope AND pass through a given point?', 'Exactly ONE unique line.'],
      ['3. [NCERT Q8] For what values of p does 4x + py + 8 = 0; 2x + 2y + 2 = 0 have a unique solution?', '4/2 ≠ p/2 ⇒ p ≠ 4 (all real numbers except p = 4).'],
      ['4. Find k for which kx + 2y = 5 and 3x + y = 1 have a unique solution.', 'k/3 ≠ 2/1 ⇒ k ≠ 6.'],
      ['5. What happens in NCERT Q8 if p = 4?', '4/2 = 4/2 = 2 ≠ 8/2 = 4 ⇒ Parallel lines (no solution).'],
    ]
  },
  {
    bookPage: '121 (PDF P.37)',
    snipPage: 37,
    section: 'End-of-Chapter Exercises — Q9 & Q10 (Infinite & Coincident Parameters)',
    exampleQ: 'End Ex Q10 Sample: Find k for coincident lines: x + 3y = 4 and (k – 1)x + (k + 2)y = 3k.',
    exampleSteps: 'Step 1: 1/(k–1) = 3/(k+2) ⇒ k + 2 = 3k – 3 ⇒ 2k = 5 ⇒ k = 2.5.<br/>Step 2: Check with c₁/c₂ = 4/(3k) to confirm consistency.',
    practice: [
      ['1. [NCERT Q9] Find a, b for infinite solutions: (a+b)x – 2by = 5a+2b+1; 3x – y = 14.', '(a+b)/3 = 2b/1 = (5a+2b+1)/14 ⇒ a+b=6b ⇒ a=5b; 2b = (27b+1)/14 ⇒ 28b=27b+1 ⇒ b = 1, a = 5.'],
      ['2. [NCERT Q10] Find k for coincident lines: x + 2y = 3; (k–1)x + (k+1)y = k+3.', '1/(k–1) = 2/(k+1) ⇒ k+1 = 2k–2 ⇒ k = 3? Check c: 3/(k+3) = 3/6 = 1/2 = 1/(3–1) ✅ ⇒ k = 3.'],
      ['3. Verify NCERT Q9 with a = 5, b = 1: substitute into (a+b)x – 2by = 5a+2b+1.', '6x – 2y = 28, which is 2×(3x – y = 14) ✅.'],
      ['4. Verify NCERT Q10 with k = 3: substitute into (k–1)x + (k+1)y = k+3.', '2x + 4y = 6, which is 2×(x + 2y = 3) ✅.'],
      ['5. Find p if 2x + 3y = 7 and (p+1)x + (2p–1)y = 4p+1 have infinitely many solutions.', '2/(p+1) = 3/(2p–1) ⇒ 4p–2 = 3p+3 ⇒ p = 5 (check: 7/21 = 1/3 = 2/6 ✅).'],
    ]
  },
  {
    bookPage: '121 (PDF P.37)',
    snipPage: 37,
    section: 'End-of-Chapter Exercises — Q11 (Robot Paths & Intersection)',
    exampleQ: 'End Ex Q11 Sample: Line 1 starts at (0, 0) with slope 2; Line 2 starts at (4, 0) with slope 1. Where do they intersect?',
    exampleSteps: 'Step 1: Line 1: y = 2x. Line 2: y = 1(x – 4) = x – 4.<br/>Step 2: 2x = x – 4 ⇒ x = –4, y = –8 ⇒ <strong>(–4, –8)</strong>.',
    practice: [
      ['1. [NCERT Q11(i)] Robot 1: from (0,0), +3 right, +4 up; Robot 2: from (10,0), +1 right, +2 up. Find intersection.', 'R1: y=(4/3)x; R2: y=2(x–10). Set (4/3)x = 2x–20 ⇒ (2/3)x = 20 ⇒ (30, 40).'],
      ['2. [NCERT Q11(ii)] Robot 1: from (3,0), +5 right, +5 up; Robot 2: from (7,0), +5 right, –3 down. Find intersection.', 'R1: y=x–3; R2: y=–(3/5)(x–7). Set x–3 = –0.6x+4.2 ⇒ 1.6x = 7.2 ⇒ (4.5, 1.5).'],
      ['3. What are the slopes of Robot 1 and Robot 2 in NCERT Q11(i)?', 'Robot 1: m = 4/3; Robot 2: m = 2/1 = 2.'],
      ['4. Why are the two robot paths in Q11(i) guaranteed to intersect?', 'Their slopes are unequal (4/3 ≠ 2), so the lines are not parallel.'],
      ['5. Verify (30, 40) lies on both paths in Q11(i).', 'R1: 4/3 × 30 = 40 ✅; R2: 2(30 – 10) = 40 ✅.'],
    ]
  },
  {
    bookPage: '121 (PDF P.37)',
    snipPage: 37,
    section: 'End-of-Chapter Exercises — Q12, Q13, Q14 (Challenge Problems)',
    exampleQ: 'End Ex Q13 Sample: Sum of digits of a 2-digit number is 11; interchanging digits exceeds original by 27. Find number.',
    exampleSteps: 'Step 1: x + y = 11; (10y + x) – (10x + y) = 27 ⇒ y – x = 3.<br/>Step 2: Add: 2y = 14 ⇒ y = 7, x = 4 ⇒ Number = <strong>47</strong>.',
    practice: [
      ['1. [NCERT Q12] Watch reads 2:00 + a min; 15 min later reads 3:00 + b min; a = 6b. Second watch time?', 'a+15 = 60+b ⇒ a–b = 45. With a=6b: 5b = 45 ⇒ b = 9 ⇒ 3:09 (3 hours 9 minutes).'],
      ['2. [NCERT Q13] Sum of digits of 2-digit number is 15; interchanging digits exceeds number by 9. Find it.', 'x+y=15, 9(y–x)=9 ⇒ y–x=1 ⇒ y=8, x=7 ⇒ 78.'],
      ['3. [NCERT Q14] Cyclic quad ABCD: ∠A=(x+7)°, ∠B=(y+8)°, ∠C=(3y+23)°, ∠D=(4x+12)°. Find all angles.', 'A+C=180 ⇒ x+3y=150; B+D=180 ⇒ 4x+y=160 ⇒ x=30, y=40 ⇒ ∠A=37°, ∠B=48°, ∠C=143°, ∠D=132°.'],
      ['4. Verify NCERT Q14: check ∠A + ∠C and ∠B + ∠D.', '37° + 143° = 180° ✅; 48° + 132° = 180° ✅.'],
      ['5. Verify NCERT Q12: 15 minutes after 2:54 (a = 54 = 6×9).', '2:54 + 15 min = 3:09 ✅.'],
    ]
  },
  {
    bookPage: '121 (PDF P.37)',
    snipPage: 37,
    section: 'End-of-Chapter Exercises — Q15 & Q16 (Train Speed & Father Age)',
    exampleQ: 'End Ex Q16 Sample: Mother age = sum of 3 children ages. After 10 years, sum of children = mother + 20. Wait: generalize!',
    exampleSteps: 'Step 1: Let Mother = M, sum of 3 children = S (M = S).<br/>Step 2: After 10 years, each of 3 children grows +10 ⇒ sum = S + 30; Mother = M + 10.',
    practice: [
      ['1. [NCERT Q15] Train: +6 km/h saves 6 h; –4 km/h adds 6 h. Find speed and distance.', '(s+6)(t–6)=st ⇒ t–s=6; (s–4)(t+6)=st ⇒ 6s–4t=24 ⇒ s = 24 km/h, t = 30 h, Distance = 720 km.'],
      ['2. [NCERT Q16] Father age = sum of 4 children. After 20 yrs, sum of children = 2×father age. Father age?', 'F = S; S + 4(20) = 2(F + 20) ⇒ F + 80 = 2F + 40 ⇒ Father = 40 years.'],
      ['3. Verify NCERT Q15: check 720 / (24+6) and 720 / (24–4) vs 30 h.', '720/30 = 24 h (6h less ✅); 720/20 = 36 h (6h more ✅).'],
      ['4. Verify NCERT Q16: after 20 years when Father = 40 (so F+20 = 60).', 'Children sum = 40 + 80 = 120 = 2 × 60 ✅.'],
      ['5. If a father age equals sum of 3 children, and after 15 years children sum is 1.5× father, find F.', 'F + 45 = 1.5(F + 15) ⇒ 0.5F = 22.5 ⇒ F = 45 years.'],
    ]
  },
  {
    bookPage: '122 (PDF P.38)',
    snipPage: 38,
    section: 'Chapter 13 Summary & Complete Revision Worksheet',
    exampleQ: 'Revision Sample (P.122): Classify & solve 2x – y = 3 and 4x + y = 9, and state slope & y-intercept of 2x – y = 3.',
    exampleSteps: 'Step 1: Add: 6x = 12 ⇒ <strong>x = 2, y = 1</strong> (unique since 2/4 ≠ –1/1).<br/>Step 2: Rewrite 2x – y = 3 as y = 2x – 3 ⇒ <strong>Slope m = 2, y-intercept d = –3</strong>.',
    practice: [
      ['1. Write 3x = 5y – 7 in standard form ax + by + c = 0 and state a, b, c.', '3x – 5y + 7 = 0 ⇒ a = 3, b = –5, c = 7.'],
      ['2. Find slope and y-intercept of 4x + 2y = 10.', 'y = –2x + 5 ⇒ Slope m = –2, y-intercept d = 5 (cuts Y-axis at (0, 5)).'],
      ['3. Solve by elimination: 3x + 2y = 11 and 2x + 3y = 4.', 'Add: 5(x+y)=15 ⇒ x+y=3; Sub: x–y=7 ⇒ x = 5, y = –2.'],
      ['4. State the 3 graphical cases for a₁x + b₁y + c₁ = 0 and a₂x + b₂y + c₂ = 0.', 'Intersecting (unique: a₁/a₂ ≠ b₁/b₂); Coincident (∞: all ratios equal); Parallel (0: a₁/a₂=b₁/b₂≠c₁/c₂).'],
      ['5. Find k so (2, –1) lies on 5x + ky = 8, and write another line parallel to it.', '5(2) + k(–1) = 8 ⇒ k = 2; parallel line: 5x + 2y = 12.'],
    ]
  }
];

const CSS = `
  @page { size: A4 portrait; margin: 0; }
  * { box-sizing: border-box; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
  body { margin: 0; padding: 0; background: #fff; font-family: 'Nunito', 'Noto Sans Devanagari', sans-serif; color: #0f172a; }
  .sheet-page {
    width: 210mm; height: 297mm; margin: 0 auto; padding: 6mm 9mm 5mm 15mm;
    background: #fff; page-break-after: always; page-break-inside: avoid; overflow: hidden;
    display: flex; flex-direction: column; justify-content: space-between;
  }
  .hdr { display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid #0f172a; padding-bottom: 3px; margin-bottom: 4px; }
  .hdr-title { font-size: 10.2pt; font-weight: 900; color: #0f172a; }
  .badge { border: 1.5px solid #0f172a; padding: 2px 8px; border-radius: 4px; font-size: 8pt; font-weight: 900; background: #f8fafc; }
  .badge.teacher { background: #0f172a; color: #fff; }
  .meta-row { display: flex; justify-content: space-between; font-size: 8pt; font-weight: 800; background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 4px; padding: 2.5px 8px; margin-bottom: 4px; }
  .sec-bar { background: #0f172a; color: #fff; padding: 3.5px 9px; border-radius: 4px; font-size: 9pt; font-weight: 800; margin-bottom: 5px; display: flex; justify-content: space-between; }
  .top-split { display: flex; gap: 8px; align-items: stretch; margin-bottom: 5px; }
  .snip-box { width: 34%; flex-shrink: 0; border: 1.5px solid #94a3b8; border-radius: 5px; padding: 2px; background: #fff; display: flex; flex-direction: column; align-items: center; justify-content: center; }
  .book-snip { width: 100%; max-height: 76mm; object-fit: contain; border-radius: 3px; display: block; image-rendering: -webkit-optimize-contrast; }
  .snip-cap { font-size: 6.8pt; font-weight: 800; color: #475569; margin-top: 1px; }
  .ex-card { flex: 1; border: 2px solid #04AA6D; background: #f0fdf4; border-radius: 6px; padding: 6px 9px; display: flex; flex-direction: column; justify-content: center; }
  .ex-tag { font-size: 8.2pt; font-weight: 900; color: #065f46; text-transform: uppercase; margin-bottom: 2px; }
  .ex-q { font-size: 9.3pt; font-weight: 800; color: #0f172a; margin-bottom: 3px; }
  .ex-steps { font-size: 8.6pt; font-weight: 700; color: #1e293b; line-height: 1.35; border-top: 1px dashed #86efac; padding-top: 3px; }
  .prac-wrap { flex: 1; display: flex; flex-direction: column; gap: 4px; min-height: 0; }
  .p-card { border: 1.5px solid #334155; border-radius: 5px; padding: 4px 8px; background: #fff; display: flex; flex-direction: column; }
  .p-q { font-size: 8.9pt; font-weight: 800; color: #0f172a; margin-bottom: 3px; }
  .work-box { width: 100%; flex: 1; min-height: 26px; border: 1px dashed #94a3b8; border-radius: 4px; background: #fafafa; }
  .t-sol { font-size: 8.4pt; font-weight: 800; color: #b91c1c; background: #fef2f2; border: 1px solid #fecaca; border-radius: 4px; padding: 3px 7px; }
  .ftr { display: flex; justify-content: space-between; align-items: center; border-top: 1.5px solid #0f172a; padding-top: 3px; margin-top: 4px; font-size: 7.6pt; font-weight: 800; color: #334155; }
  .ftr-left { display: flex; align-items: center; gap: 6px; }
`;

function renderHtml(isTeacher, qrSvg) {
  const total = CH13_UNITS.length;
  const pages = CH13_UNITS.map((u, idx) => {
    const sheetNo = idx + 1;
    const showName = idx % 3 === 0;
    const imgIndex = u.snipPage || (sheetNo <= 8 ? sheetNo : 8);
    const cleanPage = String(u.bookPage).replace(/\s*\(PDF[^)]*\)/gi, '').trim();
    return `
    <div class="sheet-page">
      <div>
        <div class="hdr">
          <div style="display:flex;align-items:center;gap:7px;">
            ${logoSvg}
            <div>
              <div style="font-size:10.5pt;font-weight:900;color:#0f172a;line-height:1.1;">NCERT WS by NextSem</div>
              <div style="font-size:8pt;font-weight:800;color:#475569;">Class 9 Mathematics • Ch 13: Two Variables, One Line (दो चर, एक रेखा)</div>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:7px;">
            <span class="badge ${isTeacher ? 'teacher' : ''}">${isTeacher ? 'KEY • ' : ''}WS ${sheetNo} of ${total}</span>
            <div style="width:48px;height:48px;border:1.5px solid #0f172a;padding:2px;background:#fff;border-radius:4px;flex-shrink:0;" title="Scan to open exact PDF">${qrSvg}</div>
          </div>
        </div>
        ${showName ? `<div class="meta-row"><span><strong>Student Name:</strong> _______________________</span><span><strong>Roll No:</strong> ______</span><span><strong>Date:</strong> ___/___/2026</span></div>` : ''}
        <div class="sec-bar"><span>${u.section}</span><span>NCERT Page ${cleanPage}</span></div>
        <div class="top-split">
          <div class="snip-box">
            <img class="book-snip" src="snips/iemh205_p${imgIndex}.png" alt="NCERT Page ${cleanPage}"/>
            <div class="snip-cap">NCERT Page ${cleanPage}</div>
          </div>
          <div class="ex-card">
            <div class="ex-tag">✓ Solved Example (Study Steps First)</div>
            <div class="ex-q">${u.exampleQ}</div>
            <div class="ex-steps">${u.exampleSteps}</div>
          </div>
        </div>
      </div>

      <div class="prac-wrap">
        ${u.practice.map(([pq, pa]) => {
          // Proportional working-space weight based on solution complexity
          const isMulti = /solutions|two|both|and represent|temperature|Fahrenheit|Celsius/i.test(pq);
          const isMedium = /Check if|Find k|Find a|Find m|Find p|standard form|intercepts|charges/i.test(pq);
          const weight = isMulti ? 1.45 : (isMedium ? 1.15 : 0.85);
          return `
          <div class="p-card" style="flex: ${isTeacher ? 'none' : weight};">
            <div class="p-q">${pq}</div>
            ${isTeacher ? `<div class="t-sol">✓ Ans: ${pa}</div>` : `<div class="work-box"></div>`}
          </div>`;
        }).join('')}
      </div>

      <div class="ftr">
        <div class="ftr-left">${logoSvg}<span><strong>NCERT WS by NextSem</strong></span>${printSvg}</div>
        <span>Sheet ${sheetNo}/${total} (NCERT P.${cleanPage}) | Score: ___/5 | Sign: ______</span>
      </div>
    </div>`;
  }).join('\n');

  return `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"/><title>Class 9 Maths Ch 13 (${isTeacher ? 'Teacher Key' : 'Student Worksheet'})</title><link href="https://fonts.googleapis.com/css2?family=Nunito:wght@700;800;900&family=Noto+Sans+Devanagari:wght@600;700;800&display=swap" rel="stylesheet"><style>${CSS}</style></head><body>${pages}</body></html>`;
}

async function run() {
  const studentUrl = 'https://drive.google.com/file/d/1ml8eXZwbURVHwDEFx3sNe6CEve6sdKiu/view';
  const teacherUrl = 'https://drive.google.com/file/d/109juImPHmwrT2g79uVc67zlVzr7QgJgm/view';
  const studentQr = await QRCode.toString(studentUrl, { type: 'svg', margin: 1, width: 42 });
  const teacherQr = await QRCode.toString(teacherUrl, { type: 'svg', margin: 1, width: 42 });

  const sHtml = path.join(templateDir, 'ch13_student_worksheet_38p.html');
  const tHtml = path.join(templateDir, 'ch13_teacher_solutions_38p.html');
  const sPdf = path.join(templateDir, 'class09_maths_ch13_student_a4.pdf');
  const tPdf = path.join(templateDir, 'class09_maths_ch13_teacher_key.pdf');

  fs.writeFileSync(sHtml, renderHtml(false, studentQr), 'utf8');
  fs.writeFileSync(tHtml, renderHtml(true, teacherQr), 'utf8');

  cp.execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--no-pdf-header-footer', '--print-to-pdf=' + sPdf, 'file:///' + sHtml.replace(/\\/g, '/')]);
  cp.execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--no-pdf-header-footer', '--print-to-pdf=' + tPdf, 'file:///' + tHtml.replace(/\\/g, '/')]);

  console.log('Student A4 PDF:', fs.statSync(sPdf).size, 'bytes');
  console.log('Teacher Key PDF:', fs.statSync(tPdf).size, 'bytes');
}

run();
