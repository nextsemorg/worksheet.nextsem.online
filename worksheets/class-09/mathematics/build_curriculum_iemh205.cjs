const fs = require('fs');

const pages = JSON.parse(fs.readFileSync('C:\\Users\\Manoj\\nextsemorg\\worksheet.nextsem.online\\template\\iemh205_page_by_page.json', 'utf8'));

// We will construct exact, rigorous practice questions mapped directly to:
// - The precise concepts taught on that page
// - The exact numbers and variants of Examples on that page
// - The exact Exercise questions appearing on that page

const pageByPageCurriculum = [
  {
    pdfPage: 1,
    bookPage: 85,
    section: "13.1 Linear Equations in Two Variables (Introduction)",
    coreConcept: "Need for two variables; Word problems to linear equations (e.g., cricket match scores, perimeter).",
    textbookContent: "Introduces scenarios with two unknowns (e.g. Rahul and Sachin scored 176 runs together -> x + y = 176). Definition of degree 1 equations with two variables.",
    practiceQuestions: [
      {
        qNo: "Q1 (Recall)",
        q: "The total cost of a notebook and 2 pens is ₹85. Express this situation as a linear equation in two variables x and y.",
        solution: "Let cost of a notebook = ₹x, cost of a pen = ₹y. Then: x + 2y = 85."
      },
      {
        qNo: "Q2 (Conceptual)",
        q: "Why is the equation 2x² + 3y = 7 NOT a linear equation in two variables?",
        solution: "Because the degree of variable x is 2. In a linear equation, the maximum power (degree) of each variable must be exactly 1."
      },
      {
        qNo: "Q3 (Application)",
        q: "In an ODI match, two batsmen together scored 214 runs. Frame the linear equation and state two possible integer solutions.",
        solution: "Equation: x + y = 214. Possible solutions: (x=100, y=114) and (x=150, y=64)."
      }
    ]
  },
  {
    pdfPage: 2,
    bookPage: 86,
    section: "13.1.1 Standard Form of Linear Equations in Two Variables",
    coreConcept: "Standard form ax + by + c = 0 where a, b, c are real numbers and a, b are not both zero (a² + b² ≠ 0).",
    textbookContent: "Example 1: Express equations in ax + by + c = 0 form and identify a, b, c.",
    practiceQuestions: [
      {
        qNo: "Q1 (Example 1 Parallel)",
        q: "Write the following equations in standard form ax + by + c = 0 and identify the coefficients a, b, and c:\n(i) 3x = 5y – 8\n(ii) x/4 – y/3 = 1\n(iii) √5 x – 7 = 2y\n(iv) 4y = 9",
        solution: "(i) 3x – 5y + 8 = 0 (a=3, b=–5, c=8)\n(ii) 3x – 4y – 12 = 0 (a=3, b=–4, c=–12)\n(iii) √5 x – 2y – 7 = 0 (a=√5, b=–2, c=–7)\n(iv) 0x + 4y – 9 = 0 (a=0, b=4, c=–9)"
      },
      {
        qNo: "Q2 (Condition Check)",
        q: "State the mathematical condition ensuring that ax + by + c = 0 remains an equation in two variables.",
        solution: "a and b cannot be simultaneously zero, i.e., a² + b² ≠ 0."
      }
    ]
  },
  {
    pdfPage: 3,
    bookPage: 87,
    section: "Exercise Set 13.1 (Formulation & Standard Form)",
    coreConcept: "Expressing 1-variable lines in 2-variable form; Converting verbal statements to standard equations.",
    textbookContent: "Exercise Set 13.1 Q1-Q5: Table completion of coefficients, expressing statements algebraically.",
    practiceQuestions: [
      {
        qNo: "Q1 (Exercise 13.1 Q1 Replica)",
        q: "Write a linear equation in two variables where a = –4, b = 7 and c = –12.",
        solution: "–4x + 7y – 12 = 0 or 4x – 7y + 12 = 0."
      },
      {
        qNo: "Q2 (Exercise 13.1 Q3 Replica)",
        q: "The cost of a table is ₹500 more than thrice the cost of a chair. Write a linear equation in two variables in standard form to represent this statement.",
        solution: "Let cost of table = ₹x, cost of chair = ₹y. Statement: x = 3y + 500. Standard Form: x – 3y – 500 = 0."
      },
      {
        qNo: "Q3 (Exercise 13.1 Q4 Replica)",
        q: "Express the one-variable equation 5x = 15 as a linear equation in two variables x and y in standard form.",
        solution: "5x + 0y – 15 = 0 or x + 0y – 3 = 0."
      }
    ]
  },
  {
    pdfPage: 4,
    bookPage: 88,
    section: "13.2 Solution of a Linear Equation in Two Variables",
    coreConcept: "An ordered pair (x, y) satisfying the equation; A linear equation in two variables has infinitely many solutions.",
    textbookContent: "Explains substitution of x to find corresponding y; why there are infinitely many points on a line.",
    practiceQuestions: [
      {
        qNo: "Q1 (Concept Check)",
        q: "How many solutions does the linear equation 3x + 4y = 24 have? Explain why.",
        solution: "Infinitely many solutions. Because for every real value chosen for x, there exists a unique corresponding real value for y = (24 – 3x)/4."
      },
      {
        qNo: "Q2 (Finding Solutions)",
        q: "Find four different solutions for the equation 2x + y = 10.",
        solution: "Put x=0 -> y=10 -> (0, 10)\nPut x=1 -> y=8 -> (1, 8)\nPut x=2 -> y=6 -> (2, 6)\nPut y=0 -> x=5 -> (5, 0)"
      }
    ]
  },
  {
    pdfPage: 5,
    bookPage: 89,
    section: "Graphical Representation of Solutions (Plotting on Cartesian Plane)",
    coreConcept: "Solutions form a straight line; Plotting points A, B, C and connecting them.",
    textbookContent: "Example 2: Plotting solutions of x + 2y = 6 on the coordinate plane. Showing collinearity.",
    practiceQuestions: [
      {
        qNo: "Q1 (Example 2 Replica)",
        q: "Find three solutions for x – 2y = 4, prepare a table of values, and check if all three points lie on a single straight line.",
        solution: "Table: (0, –2), (4, 0), (2, –1). All three satisfy the line and are collinear."
      },
      {
        qNo: "Q2 (Verification)",
        q: "Does the point (–2, –3) lie on the line 2x – y = –1? Justify by substitution.",
        solution: "LHS = 2(–2) – (–3) = –4 + 3 = –1 = RHS. Yes, (–2, –3) lies on the line."
      }
    ]
  },
  {
    pdfPage: 6,
    bookPage: 90,
    section: "Tabular & Geometric Connection (Linearity Property)",
    coreConcept: "Every point on the line is a solution, and every solution is a point on the line.",
    textbookContent: "Example 3: Finding points where the line crosses x-axis (y=0) and y-axis (x=0) — the Intercepts.",
    practiceQuestions: [
      {
        qNo: "Q1 (Intercept Form Drill)",
        q: "Find the coordinates of the points where the graph of the equation 3x + 2y = 12 intersects:\n(i) The x-axis\n(ii) The y-axis",
        solution: "(i) On x-axis, y = 0: 3x = 12 => x = 4. Point is (4, 0).\n(ii) On y-axis, x = 0: 2y = 12 => y = 6. Point is (0, 6)."
      },
      {
        qNo: "Q2 (Geometric Interpretation)",
        q: "Calculate the area of the triangle formed by the line 3x + 2y = 12 with the coordinate axes.",
        solution: "Base = 4 units, Height = 6 units. Area = 1/2 × base × height = 1/2 × 4 × 6 = 12 sq. units."
      }
    ]
  },
  {
    pdfPage: 7,
    bookPage: 91,
    section: "Straight Line Construction (2-Point Sufficiency)",
    coreConcept: "Euclid's postulate: Exactly one line passes through two distinct points. A third point serves as a check.",
    textbookContent: "Shows line passing through A(3, 0) and B(0, 4). How to draw a line with minimal effort.",
    practiceQuestions: [
      {
        qNo: "Q1 (Graphing Practice)",
        q: "To draw the graph of 4x – 3y = 12, what are the two easiest points to calculate and plot? Find them.",
        solution: "The axis intercepts: Put y=0 -> (3, 0). Put x=0 -> (0, –4)."
      },
      {
        qNo: "Q2 (Collinearity Check)",
        q: "A student plots (3, 0), (0, –4), and (6, 4) for 4x – 3y = 12. Check if (6, 4) is correct.",
        solution: "4(6) – 3(4) = 24 – 12 = 12. Correct, (6, 4) verifies collinearity."
      }
    ]
  },
  {
    pdfPage: 8,
    bookPage: 92,
    section: "Example 4: Determining Unknown Coefficients (Parameter k)",
    coreConcept: "Using a given solution (x₁, y₁) to find unknown parameter k or determine equation of lines through a point.",
    textbookContent: "Example 4: Finding k if (2, 1) is a solution of 2x + 3y = k. How many lines pass through a single point?",
    practiceQuestions: [
      {
        qNo: "Q1 (Example 4 Replica)",
        q: "If the point (3, –2) lies on the graph of the equation 5x + ky = 7, find the value of k.",
        solution: "Substitute x=3, y=–2: 5(3) + k(–2) = 7 => 15 – 2k = 7 => 2k = 8 => k = 4."
      },
      {
        qNo: "Q2 (Lines Through a Point)",
        q: "Give equations of two lines passing through the point (2, 14). How many more such lines are there, and why?",
        solution: "Lines: 7x – y = 0 and x + y = 16. There are infinitely many such lines because infinitely many straight lines can pass through a single given point."
      }
    ]
  },
  {
    pdfPage: 9,
    bookPage: 93,
    section: "Exercise Set 13.2 (Solutions & Graphing)",
    coreConcept: "Verifying ordered pairs, finding k, identifying quadrant points on a line.",
    textbookContent: "Exercise Set 13.2 Q1 to Q5: Verification of solutions, plotting lines, word problems.",
    practiceQuestions: [
      {
        qNo: "Q1 (Exercise 13.2 Q1 Replica)",
        q: "Verify whether (5, 2) and (1, –4) are solutions of the equation 3x – 2y = 11.",
        solution: "For (5, 2): 3(5) – 2(2) = 15 – 4 = 11 (Yes).\nFor (1, –4): 3(1) – 2(–4) = 3 + 8 = 11 (Yes, both are solutions)."
      },
      {
        qNo: "Q2 (Exercise 13.2 Q3 Replica)",
        q: "Find the value of 'a' if the point (2a – 1, a) lies on the line 3x – 4y + 5 = 0.",
        solution: "3(2a – 1) – 4(a) + 5 = 0 => 6a – 3 – 4a + 5 = 0 => 2a + 2 = 0 => a = –1."
      }
    ]
  },
  {
    pdfPage: 10,
    bookPage: 94,
    section: "Exercise Set 13.2 Continued (True/False & Real-world Word Problems)",
    coreConcept: "Taxi fare model (Fixed charge + variable charge); Total cost equations.",
    textbookContent: "Exercise Set 13.2 Q6 (True/False) & Q7 (Taxi fare problem: ₹15 for 1st km, ₹8 for subsequent).",
    practiceQuestions: [
      {
        qNo: "Q1 (Taxi Fare Word Problem Replica)",
        q: "In a city, an auto rickshaw charges ₹25 for the first kilometre and ₹12 per km for subsequent distance. If total distance travelled is x km and total fare is ₹y, write a linear equation and find the fare for 10 km.",
        solution: "y = 25 + 12(x – 1) => y = 12x + 13.\nFor x = 10 km: y = 12(10) + 13 = ₹133."
      },
      {
        qNo: "Q2 (Conceptual True/False)",
        q: "State True or False with justification:\n(a) The graph of x = 0 is the x-axis.\n(b) Every point on the line y = mx has its coordinates in equal proportion.",
        solution: "(a) False: x = 0 is the y-axis.\n(b) True: y/x = m (constant ratio)."
      }
    ]
  },
  {
    pdfPage: 11,
    bookPage: 95,
    section: "13.3 Slope of a Line (Concept & Intuition)",
    coreConcept: "Slope = Rise / Run; Positive slope (uphill) vs. Negative slope (downhill).",
    textbookContent: "Fig 13.5: Positive vs negative incline of ramps, roofs, and lines.",
    practiceQuestions: [
      {
        qNo: "Q1 (Slope Intuition)",
        q: "Define slope in terms of 'Rise' and 'Run'. If a staircase rises 6 meters over a horizontal distance of 8 meters, calculate its slope.",
        solution: "Slope = Rise / Run = 6 / 8 = 3/4 = 0.75."
      },
      {
        qNo: "Q2 (Sign of Slope)",
        q: "Explain why a line leaning towards the right (slanted upwards from left to right) has a positive slope.",
        solution: "Because as x increases (positive Run), y also increases (positive Rise), giving a positive quotient."
      }
    ]
  },
  {
    pdfPage: 12,
    bookPage: 96,
    section: "Slope Formula: m = (y₂ – y₁) / (x₂ – x₁)",
    coreConcept: "Calculating slope from any two coordinates (x₁, y₁) and (x₂, y₂). Slope is independent of the pair of points chosen.",
    textbookContent: "Derivation of slope formula using similar right-angled triangles along the line.",
    practiceQuestions: [
      {
        qNo: "Q1 (Slope Formula Drill)",
        q: "Find the slope of the line passing through points P(2, 5) and Q(6, 13).",
        solution: "m = (13 – 5) / (6 – 2) = 8 / 4 = 2."
      },
      {
        qNo: "Q2 (Negative Slope)",
        q: "Find the slope of the line passing through A(–3, 8) and B(5, –4).",
        solution: "m = (–4 – 8) / (5 – (–3)) = –12 / 8 = –3/2 = –1.5."
      }
    ]
  },
  {
    pdfPage: 13,
    bookPage: 97,
    section: "Example 5 & Example 6: Collinearity via Slope",
    coreConcept: "Three points A, B, C are collinear if and only if slope of AB = slope of BC.",
    textbookContent: "Example 5 & 6: Proving points are on the same line using slope consistency.",
    practiceQuestions: [
      {
        qNo: "Q1 (Example 5 Replica)",
        q: "Using slope method, determine whether points A(–2, –1), B(1, 1), and C(4, 3) are collinear.",
        solution: "Slope AB = (1 – (–1))/(1 – (–2)) = 2/3.\nSlope BC = (3 – 1)/(4 – 1) = 2/3.\nSince Slope AB = Slope BC and B is common, points A, B, C are collinear."
      },
      {
        qNo: "Q2 (Example 6 Replica)",
        q: "If points P(1, 2), Q(3, p), and R(5, 10) lie on the same straight line, find the value of p.",
        solution: "Slope PQ = (p – 2)/(3 – 1) = (p – 2)/2.\nSlope PR = (10 – 2)/(5 – 1) = 8/4 = 2.\nSet (p – 2)/2 = 2 => p – 2 = 4 => p = 6."
      }
    ]
  },
  {
    pdfPage: 14,
    bookPage: 98,
    section: "13.4 Slope-Intercept Form: y = mx + c",
    coreConcept: "m = slope, c = y-intercept (the point (0, c) where the line crosses the y-axis).",
    textbookContent: "Transformation of ax + by + c = 0 into y = (–a/b)x + (–c/b), where m = –a/b and intercept = –c/b.",
    practiceQuestions: [
      {
        qNo: "Q1 (Conversion Drill)",
        q: "Express the linear equation 4x – 2y + 7 = 0 in slope-intercept form y = mx + c. Identify its slope m and y-intercept c.",
        solution: "2y = 4x + 7 => y = 2x + 7/2. Slope m = 2, y-intercept c = 7/2 = 3.5."
      },
      {
        qNo: "Q2 (Instant Line Equation)",
        q: "Find the equation of a line with slope m = –3/4 and passing through the y-intercept (0, 5).",
        solution: "y = mx + c => y = –3/4 x + 5 => 4y = –3x + 20 => 3x + 4y – 20 = 0."
      }
    ]
  },
  {
    pdfPage: 15,
    bookPage: 99,
    section: "Understanding 'm' as the Rate of Change",
    coreConcept: "When x increases by 1, y changes by m units. Physical and practical meaning of slope.",
    textbookContent: "Detailed breakdown of rate of change: speed, cost per km, growth rates.",
    practiceQuestions: [
      {
        qNo: "Q1 (Rate of Change)",
        q: "In the equation C = 50 + 20t, representing total car rental cost C for t hours, identify the slope and explain its real-life meaning.",
        solution: "Slope m = 20. It represents the hourly rental rate of ₹20 per hour. The y-intercept 50 is the fixed base charge."
      },
      {
        qNo: "Q2 (Unit Change)",
        q: "For the line y = 3.5x – 2, if x increases by 4 units, what is the corresponding change in y?",
        solution: "Change in y = m × Δx = 3.5 × 4 = 14 units increase."
      }
    ]
  },
  {
    pdfPage: 16,
    bookPage: 100,
    section: "Lines Parallel to Axes (Horizontal & Vertical Lines)",
    coreConcept: "Lines parallel to x-axis: y = k (slope = 0). Lines parallel to y-axis: x = k (slope is undefined).",
    textbookContent: "Diagrams showing y = 5, y = –3 (horizontal) and x = 4, x = –2 (vertical).",
    practiceQuestions: [
      {
        qNo: "Q1 (Axes Parallel Equations)",
        q: "Write the equation of a line:\n(i) Parallel to x-axis and 4 units below it\n(ii) Parallel to y-axis and passing through (–7, 3)",
        solution: "(i) y = –4\n(ii) x = –7"
      },
      {
        qNo: "Q2 (Slope Evaluation)",
        q: "What is the slope of:\n(a) The x-axis?\n(b) The y-axis?\n(c) The line y = 8?",
        solution: "(a) 0 (Rise is 0)\n(b) Undefined (Run is 0, division by zero)\n(c) 0 (Horizontal line)"
      }
    ]
  },
  {
    pdfPage: 17,
    bookPage: 101,
    section: "Lines Passing Through the Origin: y = mx",
    coreConcept: "When c = 0, line passes through (0, 0). Directly proportional relationships.",
    textbookContent: "Fig 13.9: Lines y = x, y = 2x, y = –x passing through origin.",
    practiceQuestions: [
      {
        qNo: "Q1 (Origin Lines)",
        q: "Which of the following lines pass through the origin (0, 0)?\n(a) 2x + 3y = 0\n(b) 3x – y = 5\n(c) y = –4x",
        solution: "(a) and (c) pass through the origin because their constant term c is 0."
      },
      {
        qNo: "Q2 (Angle Bisector Line)",
        q: "Find the slope and equation of the line that bisects the first and third quadrants.",
        solution: "The line makes 45° with x-axis. Slope m = 1. Equation is y = x (or x – y = 0)."
      }
    ]
  },
  {
    pdfPage: 18,
    bookPage: 102,
    section: "Exercise Set 13.3 (Slope & Slope-Intercept Calculations)",
    coreConcept: "Finding slope from graphs, calculating ramps, identifying parallel lines.",
    textbookContent: "Exercise Set 13.3 Q1-Q3: Calculating slopes from coordinate grids.",
    practiceQuestions: [
      {
        qNo: "Q1 (Exercise 13.3 Q1 Replica)",
        q: "Find the slope of a line passing through (–1, 3) and (2, –6).",
        solution: "m = (–6 – 3) / (2 – (–1)) = –9 / 3 = –3."
      },
      {
        qNo: "Q2 (Exercise 13.3 Q2 Replica)",
        q: "Find the slope and y-intercept of the line 5x + 3y = 15.",
        solution: "3y = –5x + 15 => y = –5/3 x + 5. Slope = –5/3, y-intercept = 5."
      }
    ]
  },
  {
    pdfPage: 19,
    bookPage: 103,
    section: "Exercise Set 13.3 Continued (Real-world Wheelchair Ramp & Slope Engineering)",
    coreConcept: "Accessibility ramp slope standards (e.g. 1:12 slope for wheelchair safety).",
    textbookContent: "Exercise Set 13.3 Q4 (Accessibility ramp calculation) and Q5.",
    practiceQuestions: [
      {
        qNo: "Q1 (Accessibility Ramp Problem Replica)",
        q: "Building regulations specify that a wheelchair ramp must have a maximum slope of 1/12. If a platform is 0.75 m above the ground, what is the minimum horizontal run required for the ramp?",
        solution: "Slope = Rise / Run => 1/12 = 0.75 / Run => Run = 0.75 × 12 = 9 meters."
      },
      {
        qNo: "Q2 (Roof Pitch Problem)",
        q: "A house roof rises 2.4 m over a span run of 4.8 m. Calculate the pitch (slope) of the roof.",
        solution: "Slope = 2.4 / 4.8 = 1/2 = 0.5."
      }
    ]
  },
  {
    pdfPage: 20,
    bookPage: 104,
    section: "13.5 Pair of Linear Equations in Two Variables (Simultaneous Equations)",
    coreConcept: "System of two linear equations; Real-world context (cost of food items, ages).",
    textbookContent: "'Think and Reflect': 1 paratha and 2 bowls of curd cost ₹55, 2 parathas and 1 bowl cost ₹65.",
    practiceQuestions: [
      {
        qNo: "Q1 (Formulating Pair of Equations)",
        q: "5 notebooks and 7 pens together cost ₹175, while 7 notebooks and 5 pens cost ₹209. Formulate a pair of linear equations in two variables.",
        solution: "Let notebook = ₹x, pen = ₹y.\n5x + 7y = 175\n7x + 5y = 209"
      },
      {
        qNo: "Q2 (Definition of Simultaneous Solution)",
        q: "What is meant by the 'solution' of a pair of linear equations in two variables?",
        solution: "A common ordered pair (x, y) that satisfies both equations simultaneously."
      }
    ]
  },
  {
    pdfPage: 21,
    bookPage: 105,
    section: "General Form of Pair of Equations & Exercise Set 13.4",
    coreConcept: "a₁x + b₁y + c₁ = 0 and a₂x + b₂y + c₂ = 0. Translating word problems into pairs.",
    textbookContent: "Exercise Set 13.4: Formulating systems of equations from word problems.",
    practiceQuestions: [
      {
        qNo: "Q1 (Exercise 13.4 Q1 Replica)",
        q: "The difference between two numbers is 26 and one number is three times the other. Formulate the pair of linear equations.",
        solution: "Let larger number = x, smaller = y.\nx – y = 26\nx = 3y (or x – 3y = 0)"
      },
      {
        qNo: "Q2 (Exercise 13.4 Q2 Replica)",
        q: "The perimeter of a rectangular garden is 36 m. The length is 4 m more than its width. Formulate the system of equations.",
        solution: "2(x + y) = 36 => x + y = 18\nx = y + 4 => x – y = 4"
      }
    ]
  },
  {
    pdfPage: 22,
    bookPage: 106,
    section: "13.5.1 Algebraic Method 1: Method of Substitution",
    coreConcept: "Express one variable in terms of the other from one equation, substitute into the second.",
    textbookContent: "Example 7: Step-by-step substitution method solving 7x – 15y = 2 and x + 2y = 3.",
    practiceQuestions: [
      {
        qNo: "Q1 (Example 7 Replica)",
        q: "Solve the following pair of linear equations using the Substitution Method:\nx + 2y = 11\n3x + 4y = 25",
        solution: "From eq(1): x = 11 – 2y.\nSubstitute in (2): 3(11 – 2y) + 4y = 25 => 33 – 6y + 4y = 25 => –2y = –8 => y = 4.\nx = 11 – 2(4) = 3.\nSolution: (x = 3, y = 4)."
      },
      {
        qNo: "Q2 (Fractional Substitution)",
        q: "Solve by substitution:\n2x + y = 7\n4x – 3y = –1",
        solution: "y = 7 – 2x => 4x – 3(7 – 2x) = –1 => 10x – 21 = –1 => 10x = 20 => x = 2. y = 3. Solution: (2, 3)."
      }
    ]
  },
  {
    pdfPage: 23,
    bookPage: 107,
    section: "Substitution with Fractional Coefficients (Example 8)",
    coreConcept: "Handling equations with denominators and avoiding arithmetic errors.",
    textbookContent: "Example 8: Solving s – t = 3 and s/3 + t/2 = 6.",
    practiceQuestions: [
      {
        qNo: "Q1 (Example 8 Replica)",
        q: "Solve by substitution:\nx – y = 4\nx/2 + y/3 = 7",
        solution: "From (1): x = y + 4. Multiply (2) by 6: 3x + 2y = 42.\nSubstitute x: 3(y + 4) + 2y = 42 => 5y + 12 = 42 => 5y = 30 => y = 6. x = 10. Solution: (10, 6)."
      },
      {
        qNo: "Q2 (Decimal Substitution)",
        q: "Solve: 0.2x + 0.3y = 1.3 and 0.4x + 0.5y = 2.3.",
        solution: "Multiply by 10: 2x + 3y = 13 and 4x + 5y = 23. Solving gives x = 2, y = 3."
      }
    ]
  },
  {
    pdfPage: 24,
    bookPage: 108,
    section: "13.5.2 Algebraic Method 2: Elimination Method (Example 9)",
    coreConcept: "Multiplying equations by suitable constants to make coefficients equal, then adding or subtracting.",
    textbookContent: "Example 9: Ratio of incomes of two persons is 9:7 and expenditures 4:3. Each saves ₹2000.",
    practiceQuestions: [
      {
        qNo: "Q1 (Example 9 Word Problem Replica)",
        q: "The ratio of incomes of two persons A and B is 8:5, and the ratio of their expenditures is 5:3. If each manages to save ₹1,500 per month, find their monthly incomes.",
        solution: "Let incomes be 8x, 5x; expenditures 5y, 3y.\n8x – 5y = 1500 (×3) => 24x – 15y = 4500\n5x – 3y = 1500 (×5) => 25x – 15y = 7500\nSubtract: x = 3000.\nIncomes: A = 8(3000) = ₹24,000; B = 5(3000) = ₹15,000."
      },
      {
        qNo: "Q2 (Elimination Drill)",
        q: "Solve by elimination: 3x + 4y = 10 and 2x – 2y = 2.",
        solution: "Multiply 2nd eq by 2: 4x – 4y = 4.\nAdd to 1st: 7x = 14 => x = 2.\nSubstitute: 3(2) + 4y = 10 => 4y = 4 => y = 1. Solution: (2, 1)."
      }
    ]
  },
  {
    pdfPage: 25,
    bookPage: 109,
    section: "Elimination Method with Two-digit Numbers (Example 10)",
    coreConcept: "Reversing digits problem (10x + y and 10y + x). Symmetrical coefficients.",
    textbookContent: "Example 10: Sum of two-digit number and number obtained by reversing digits is 66. Difference of digits is 2.",
    practiceQuestions: [
      {
        qNo: "Q1 (Reversing Digits Problem Replica)",
        q: "The sum of a two-digit number and the number formed by reversing its digits is 110. If the tens digit exceeds the units digit by 4, find the original number.",
        solution: "Let tens digit = x, units digit = y. Original number = 10x + y.\nReversed = 10y + x.\n(10x + y) + (10y + x) = 110 => 11x + 11y = 110 => x + y = 10.\nx – y = 4.\nAdding: 2x = 14 => x = 7, y = 3. Original number = 73."
      },
      {
        qNo: "Q2 (Digit Sum Problem)",
        q: "The sum of the digits of a two-digit number is 9. Nine times this number is twice the number obtained by reversing the digits. Find the number.",
        solution: "x + y = 9. 9(10x + y) = 2(10y + x) => 90x + 9y = 20y + 2x => 88x = 11y => y = 8x.\nSubstitute: x + 8x = 9 => 9x = 9 => x = 1, y = 8. Number is 18."
      }
    ]
  },
  {
    pdfPage: 26,
    bookPage: 110,
    section: "13.6 Consistency & Nature of Solutions (Three Cases)",
    coreConcept: "Intersecting lines (Unique solution), Parallel lines (No solution), Coincident lines (Infinitely many).",
    textbookContent: "Explains when algebraic elimination leads to false statements (e.g. 0 = 5) or identities (0 = 0).",
    practiceQuestions: [
      {
        qNo: "Q1 (Identifying Contradiction)",
        q: "When solving a pair of linear equations, a student arrives at 0 = 12. What does this indicate about the system and its graph?",
        solution: "It indicates that the system is INCONSISTENT, has NO SOLUTION, and the lines are strictly PARALLEL."
      },
      {
        qNo: "Q2 (Identifying Identity)",
        q: "If an elimination step results in 0 = 0, what does this indicate geometrically?",
        solution: "It indicates that the two equations are dependent, have INFINITELY MANY SOLUTIONS, and the graphs are COINCIDENT (same line)."
      }
    ]
  },
  {
    pdfPage: 27,
    bookPage: 111,
    section: "Comparison of Ratios: a₁/a₂, b₁/b₂, c₁/c₂",
    coreConcept: "Condition table for Unique, No Solution, and Infinite Solutions.",
    textbookContent: "Table summarizing:\n1. a₁/a₂ ≠ b₁/b₂ -> Unique solution (Consistent)\n2. a₁/a₂ = b₁/b₂ ≠ c₁/c₂ -> No solution (Inconsistent)\n3. a₁/a₂ = b₁/b₂ = c₁/c₂ -> Infinitely many solutions (Consistent & Dependent).",
    practiceQuestions: [
      {
        qNo: "Q1 (Ratio Test)",
        q: "Without solving, determine the nature of solutions for:\n3x + 2y = 8\n6x + 4y = 16",
        solution: "a1/a2 = 3/6 = 1/2. b1/b2 = 2/4 = 1/2. c1/c2 = –8/–16 = 1/2.\nSince a1/a2 = b1/b2 = c1/c2, the system has Infinitely Many Solutions (Coincident lines)."
      },
      {
        qNo: "Q2 (Parallel Check)",
        q: "Test for consistency: 2x – 3y = 7 and 4x – 6y = 15.",
        solution: "a1/a2 = 2/4 = 1/2. b1/b2 = –3/–6 = 1/2. c1/c2 = 7/15.\na1/a2 = b1/b2 ≠ c1/c2 => Inconsistent, No solution (Parallel lines)."
      }
    ]
  },
  {
    pdfPage: 28,
    bookPage: 112,
    section: "Finding Unknowns for Infinite or No Solutions",
    coreConcept: "Solving for parameter k or (a, b) given consistency conditions.",
    textbookContent: "Algebraic derivation using ratio comparison.",
    practiceQuestions: [
      {
        qNo: "Q1 (Parameter for No Solution)",
        q: "For what value of k will the following system have no solution?\n3x + y = 1\n(2k – 1)x + (k – 1)y = 2k + 1",
        solution: "Condition: 3/(2k – 1) = 1/(k – 1) ≠ 1/(2k + 1).\n3(k – 1) = 2k – 1 => 3k – 3 = 2k – 1 => k = 2."
      },
      {
        qNo: "Q2 (Parameter for Infinite Solutions)",
        q: "Find k if kx + 3y = k – 3 and 12x + ky = k have infinitely many solutions.",
        solution: "k/12 = 3/k = (k – 3)/k.\nk² = 36 => k = ±6. For k = 6: 3/6 = (6–3)/6 = 1/2 (Matches). Thus, k = 6."
      }
    ]
  },
  {
    pdfPage: 29,
    bookPage: 113,
    section: "13.7 Graphical Method of Solving Pair of Equations (Example 11)",
    coreConcept: "Plotting both lines on the same graph sheet and identifying the intersection point (x, y).",
    textbookContent: "Example 11: Graphically solving x + 3y = 6 and 2x – 3y = 12.",
    practiceQuestions: [
      {
        qNo: "Q1 (Example 11 Replica)",
        q: "Solve graphically: x + y = 5 and 2x – y = 4. State the intersection coordinates.",
        solution: "Line 1: (0, 5), (5, 0). Line 2: (0, –4), (2, 0). Intersection point is (3, 2). Check: 3+2=5, 2(3)–2=4."
      },
      {
        qNo: "Q2 (Graph Analysis)",
        q: "Find the vertices of the triangle formed by the lines x + y = 5, 2x – y = 4, and the y-axis.",
        solution: "Vertices are (3, 2), (0, 5), and (0, –4)."
      }
    ]
  },
  {
    pdfPage: 30,
    bookPage: 114,
    section: "Graphical Method: Consistent System (Example 12)",
    coreConcept: "Finding intersection and measuring geometric properties of intersecting lines.",
    textbookContent: "Example 12: Graph of lines A(0, 2), B(6, 0) and P(0, –4), Q(2, 0). Intersection at (4, –1).",
    practiceQuestions: [
      {
        qNo: "Q1 (Example 12 Replica)",
        q: "Graph the equations 2x – y = 2 and 4x – y = 4. Determine coordinates of the point where they intersect.",
        solution: "Intersection point is (1, 0)."
      },
      {
        qNo: "Q2 (Area Calculation)",
        q: "Calculate the area of the shaded region bounded by 2x – y = 2, 4x – y = 4, and the y-axis.",
        solution: "Base on y-axis = distance between (0, –2) and (0, –4) = 2 units. Height = x-coordinate of intersection = 1 unit. Area = 1/2 × 2 × 1 = 1 sq unit."
      }
    ]
  },
  {
    pdfPage: 31,
    bookPage: 115,
    section: "Graphical Method: Coincident & Parallel Cases (Example 13)",
    coreConcept: "Visualizing coincident lines (all overlapping points) and parallel tracks (railway tracks).",
    textbookContent: "Example 13: 2x + 4y – 12 = 0 and x + 2y – 4 = 0 (Parallel railway tracks).",
    practiceQuestions: [
      {
        qNo: "Q1 (Example 13 Replica)",
        q: "Two rails are represented by the equations x + 2y – 4 = 0 and 2x + 4y – 12 = 0. Represent this situation graphically and explain whether the rails ever cross each other.",
        solution: "Slopes are both –1/2. Lines are parallel with different y-intercepts (2 and 3). The rails will never cross each other (No solution)."
      },
      {
        qNo: "Q2 (Overlapping Lines)",
        q: "Draw graphs of 2x + 3y = 9 and 4x + 6y = 18. What do you observe?",
        solution: "Both equations simplify to the exact same line. All points overlap, demonstrating infinitely many solutions."
      }
    ]
  },
  {
    pdfPage: 32,
    bookPage: 116,
    section: "Exercise Set 13.5 (Graphical & Algebraic Word Problems)",
    coreConcept: "Solving word problems on age, perimeter, and speed using systems of equations.",
    textbookContent: "Exercise Set 13.5 Q1-Q3: Graphical solutions and age word problems.",
    practiceQuestions: [
      {
        qNo: "Q1 (Age Word Problem Replica)",
        q: "Five years ago, Nuri was thrice as old as Sonu. Ten years later, Nuri will be twice as old as Sonu. How old are Nuri and Sonu now?",
        solution: "Let Nuri = x, Sonu = y.\n(x – 5) = 3(y – 5) => x – 3y = –10\n(x + 10) = 2(y + 10) => x – 2y = 10\nSubtracting: –y = –20 => y = 20 years (Sonu). x = 50 years (Nuri)."
      },
      {
        qNo: "Q2 (Fraction Problem Replica)",
        q: "A fraction becomes 1/3 when 1 is subtracted from the numerator, and it becomes 1/4 when 8 is added to its denominator. Find the fraction.",
        solution: "Let fraction = x/y.\n(x – 1)/y = 1/3 => 3x – y = 3\nx/(y + 8) = 1/4 => 4x – y = 8\nSubtracting: x = 5, y = 12. Fraction is 5/12."
      }
    ]
  },
  {
    pdfPage: 33,
    bookPage: 117,
    section: "Exercise Set 13.5 Continued (Fixed Charges & Upstream/Downstream)",
    coreConcept: "Fixed charge + per day food charge; Boat speed in still water and stream speed.",
    textbookContent: "Exercise Set 13.5 Q3 (Hostel charges) & Q4 (Boat upstream/downstream).",
    practiceQuestions: [
      {
        qNo: "Q1 (Hostel Charges Replica)",
        q: "A part of monthly hostel charges is fixed and the remaining depends on the number of days one has taken food in the mess. Student A takes food for 20 days and pays ₹3,000, while Student B takes food for 26 days and pays ₹3,600. Find the fixed charges and the cost of food per day.",
        solution: "x + 20y = 3000\nx + 26y = 3600\nSubtracting: 6y = 600 => y = ₹100/day. Fixed charge x = ₹1,000."
      },
      {
        qNo: "Q2 (Upstream/Downstream Boat Problem)",
        q: "A boat goes 30 km upstream and 44 km downstream in 10 hours. In 13 hours, it can go 40 km upstream and 55 km downstream. Determine the speed of the stream and that of the boat in still water.",
        solution: "Let speed in still water = x km/h, stream = y km/h.\nUpstream = x – y = u, Downstream = x + y = v.\n30u + 44v = 10, 40u + 55v = 13. Solving gives u = 1/5, v = 1/11.\nx – y = 5, x + y = 11 => Boat speed x = 8 km/h, Stream speed y = 3 km/h."
      }
    ]
  },
  {
    pdfPage: 34,
    bookPage: 118,
    section: "Exercise Set 13.5 Continued (Speed-Distance & Linear System Comparison)",
    coreConcept: "Places A and B 100 km apart on highway; Same direction vs opposite direction travel.",
    textbookContent: "Exercise Set 13.5 Q4 (Speed of cars) & Q5 (Area of rectangle dimensions).",
    practiceQuestions: [
      {
        qNo: "Q1 (Highway Cars Problem Replica)",
        q: "Points A and B are 90 km apart on a highway. One car starts from A and another from B at the same time. If they travel in the same direction at different speeds, they meet in 9 hours. If they travel towards each other, they meet in 9/7 hours. Find their speeds.",
        solution: "Let speeds be x and y (x > y).\nSame direction: 9(x – y) = 90 => x – y = 10.\nOpposite direction: (9/7)(x + y) = 90 => x + y = 70.\nAdding: 2x = 80 => x = 40 km/h, y = 30 km/h."
      },
      {
        qNo: "Q2 (Rectangle Area Variation)",
        q: "The area of a rectangle gets reduced by 9 sq units if length is reduced by 5 units and breadth increased by 3 units. If we increase length by 3 units and breadth by 2 units, area increases by 67 sq units. Find dimensions.",
        solution: "(x – 5)(y + 3) = xy – 9 => 3x – 5y = 6.\n(x + 3)(y + 2) = xy + 67 => 2x + 3y = 61.\nSolving: x = 17 units (length), y = 9 units (breadth)."
      }
    ]
  },
  {
    pdfPage: 35,
    bookPage: 119,
    section: "End-of-Chapter Exercises (Objective & High-Yield MCQs)",
    coreConcept: "Conceptual checks: Intercepts, quadrant positions, parallel lines condition.",
    textbookContent: "End-of-Chapter Exercises Q1-Q4: Multiple choice questions and short answers.",
    practiceQuestions: [
      {
        qNo: "Q1 (MCQ 1)",
        q: "The graph of the linear equation 2x + 3y = 6 cuts the y-axis at the point:\n(A) (2, 0)\n(B) (0, 3)\n(C) (3, 0)\n(D) (0, 2)",
        solution: "On y-axis, x = 0 => 3y = 6 => y = 2. Point is (0, 2). Correct option is (D)."
      },
      {
        qNo: "Q2 (MCQ 2)",
        q: "If a pair of linear equations is consistent and dependent, then the lines will be:\n(A) Parallel\n(B) Always coincident\n(C) Intersecting\n(D) Perpendicular",
        solution: "Consistent and dependent means infinitely many solutions, so the lines are always coincident. Option (B)."
      }
    ]
  },
  {
    pdfPage: 36,
    bookPage: 120,
    section: "End-of-Chapter Exercises: Real-World Temperature Model (Fahrenheit-Celsius)",
    coreConcept: "Linear function F = (9/5)C + 32. Slope 9/5, y-intercept 32. Numerical equality point F = C.",
    textbookContent: "End-of-Chapter Exercises Q2: Complete study of F = (9/5)C + 32.",
    practiceQuestions: [
      {
        qNo: "Q1 (Temperature Model Analysis)",
        q: "In the linear equation F = (9/5)C + 32 connecting Fahrenheit (F) and Celsius (C):\n(i) If temperature is 30°C, what is the temperature in Fahrenheit?\n(ii) If temperature is 95°F, what is the temperature in Celsius?\n(iii) Is there a temperature which is numerically the same in both scales? If yes, find it.",
        solution: "(i) F = (9/5)(30) + 32 = 54 + 32 = 86°F.\n(ii) 95 = (9/5)C + 32 => 63 = (9/5)C => C = 35°C.\n(iii) Let F = C = x: x = (9/5)x + 32 => –4/5 x = 32 => x = –40. Yes, at –40° (–40°C = –40°F)."
      },
      {
        qNo: "Q2 (Slope Interpretation)",
        q: "What is the slope of the Fahrenheit-Celsius linear relation, and what does it signify?",
        solution: "Slope m = 9/5 = 1.8. It signifies that for every 1°C increase in temperature, the Fahrenheit reading increases by 1.8°F."
      }
    ]
  },
  {
    pdfPage: 37,
    bookPage: 121,
    section: "End-of-Chapter Exercises: Advanced System Analysis",
    coreConcept: "Solving for a and b for infinite solutions; Work and time problems.",
    textbookContent: "End-of-Chapter Exercises Q9-Q12: Advanced algebraic problems.",
    practiceQuestions: [
      {
        qNo: "Q1 (Advanced System Replica)",
        q: "Find the values of a and b for which the following pair of linear equations has an infinite number of solutions:\n2x + 3y = 7\n(a – b)x + (a + b)y = 3a + b – 2",
        solution: "2/(a – b) = 3/(a + b) = 7/(3a + b – 2).\nFrom 1st & 2nd: 2(a + b) = 3(a – b) => 2a + 2b = 3a – 3b => a = 5b.\nFrom 2nd & 3rd: 3(3a + b – 2) = 7(a + b) => 9a + 3b – 6 = 7a + 7b => 2a – 4b = 6.\nSubstitute a = 5b: 2(5b) – 4b = 6 => 6b = 6 => b = 1, a = 5."
      },
      {
        qNo: "Q2 (Work & Time Problem Replica)",
        q: "2 women and 5 men can together finish an embroidery work in 4 days, while 3 women and 6 men can finish it in 3 days. Find the time taken by 1 woman alone, and that taken by 1 man alone.",
        solution: "Let 1 woman take x days, 1 man take y days. In 1 day: woman does 1/x, man does 1/y.\n2/x + 5/y = 1/4\n3/x + 6/y = 1/3\nLet 1/x = u, 1/y = v => 2u + 5v = 1/4, 3u + 6v = 1/3.\nSolving gives u = 1/18, v = 1/36 => 1 woman alone takes 18 days, 1 man alone takes 36 days."
      }
    ]
  },
  {
    pdfPage: 38,
    bookPage: 122,
    section: "Chapter Summary & Core Competency Checklist",
    coreConcept: "Mastery synthesis: Standard form, Slope, Systems of equations, Consistency conditions.",
    textbookContent: "Chapter Summary bullet points summarizing the entire 38 pages of Chapter 13.",
    practiceQuestions: [
      {
        qNo: "Q1 (Mastery Synthesis Table)",
        q: "Complete the master classification table for a pair of linear equations a₁x + b₁y + c₁ = 0 and a₂x + b₂y + c₂ = 0:\n(a) Ratio condition for unique solution?\n(b) Ratio condition for no solution?\n(c) Ratio condition for infinitely many solutions?",
        solution: "(a) a1/a2 ≠ b1/b2\n(b) a1/a2 = b1/b2 ≠ c1/c2\n(c) a1/a2 = b1/b2 = c1/c2"
      },
      {
        qNo: "Q2 (Comprehensive Problem)",
        q: "Given the equation 3x – 4y = 12:\n(i) Express in slope-intercept form\n(ii) State the slope and both intercepts\n(iii) Write an equation of a line parallel to it passing through (0, 0)\n(iv) State one integer point in the fourth quadrant lying on it.",
        solution: "(i) y = 3/4 x – 3\n(ii) Slope = 3/4, x-intercept = (4, 0), y-intercept = (0, –3)\n(iii) y = 3/4 x (or 3x – 4y = 0)\n(iv) Point (4, 0) is on boundary; point (8, 3) is Q1; point (0, –3) is on y-axis; point (2, –1.5) is Q4."
      }
    ]
  }
];

fs.writeFileSync('C:\\Users\\Manoj\\nextsemorg\\worksheet.nextsem.online\\template\\iemh205_38pages_complete_curriculum.json', JSON.stringify(pageByPageCurriculum, null, 2), 'utf8');
console.log(`Saved 38-page comprehensive curriculum JSON! Total pages mapped: ${pageByPageCurriculum.length}`);
