const fs = require("fs");
const path = require("path");
const cp = require("child_process");
const QRCode = require("c:\\Users\\Manoj\\nextsemorg\\ncert.nextsem.online\\node_modules\\qrcode");

const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const SNIP_DIR = "C:/Users/Manoj/.gemini/antigravity/brain/3ae888fe-e94b-4467-b784-ad5deda772d5/scratch/iemh206_pngs";
const OUT_DIR = "C:\\Users\\Manoj\\.gemini\\antigravity\\brain\\3ae888fe-e94b-4467-b784-ad5deda772d5\\scratch";
const DRIVE_FOLDER_URL = "https://drive.google.com/drive/folders/14fDDkABpVU-q62DPIfBT0h8B3pf3_d_Q";

const logoSvg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="22" height="22" style="vertical-align: middle; flex-shrink: 0;">
  <rect x="6" y="6" width="88" height="88" rx="20" fill="#0f172a" stroke="#04AA6D" stroke-width="4" />
  <path d="M 26 72 V 28 L 48 72 V 28" fill="none" stroke="#04AA6D" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M 76 38 C 76 27, 56 27, 56 39 C 56 50, 76 50, 76 62 C 76 73, 56 73, 56 64" fill="none" stroke="#FFFFFF" stroke-width="9" stroke-linecap="round" />
</svg>`;

const UNITS = [
  {
    bookPage: "123", snipPage: 1,
    section: "14.1 Cuboids and Cubes — Nets, TSA & Volume",
    exampleQ: "Book Concept: Find the TSA and Volume of a brick (cuboid) of dimensions l = 20 cm, w = 10 cm, h = 7.5 cm.",
    exampleSteps: "1. TSA = 2(wl + hl + hw) = 2(10×20 + 7.5×20 + 7.5×10) = 2(200 + 150 + 75) = 2(425) = 850 cm².<br>2. Volume = l × w × h = 20 × 10 × 7.5 = 1500 cm³.",
    practice: [
      ["Q1. Find the TSA and volume of a cuboid of length 12 cm, width 8 cm, and height 5 cm.", "TSA = 2(96+60+40) = 392 cm²; Volume = 480 cm³."],
      ["Q2. A cube has edge a = 7 cm. Find its lateral surface area (4a²), total surface area (6a²), and volume (a³).", "LSA = 196 cm², TSA = 294 cm², V = 343 cm³."],
      ["Q3. A rectangular cardboard box (open at the top) has l = 1.5 m, w = 1.25 m, h = 0.65 m. Find the sheet area required.", "Area = lw + 2h(l+w) = 1.875 + 1.3(2.75) = 5.45 m²."],
      ["Q4. If the edge of a cube is doubled, how many times do its TSA and volume increase?", "TSA becomes 4 times (2²); Volume becomes 8 times (2³)."],
      ["Q5. Find the length of a cuboid whose volume is 540 cm³, width is 9 cm, and height is 6 cm.", "l = 540 / (9 × 6) = 10 cm."]
    ]
  },
  {
    bookPage: "125", snipPage: 3,
    section: "Example 1 — Same Volume, Different Surface Area",
    exampleQ: "Example 1: Cube A has side 6 cm and Cuboid B is 9 cm × 6 cm × 4 cm. Compare volumes & surface areas.",
    exampleSteps: "Cube A: V = 6³ = 216 cm³, TSA = 6(6²) = 216 cm². Cuboid B: V = 9×6×4 = 216 cm³, TSA = 2(54+24+36) = 228 cm². Same volume, but Cuboid B has greater surface area (more wrapping/heat transfer).",
    practice: [
      ["Q1. Compare Cube A (side 4 cm) and Cuboid B (8 cm × 4 cm × 2 cm): which has smaller TSA for the same volume?", "Both V = 64 cm³; Cube TSA = 96 cm² < Cuboid TSA = 112 cm²."],
      ["Q2. Find the TSA of a cuboid of dimensions 12 cm × 6 cm × 3 cm and compare with a cube of side 6 cm.", "Both V = 216 cm³; Cuboid TSA = 252 cm² > Cube TSA = 216 cm²."],
      ["Q3. Why are ice blocks or storage cartons often made close to a cube shape?", "For a fixed volume, a cube minimizes surface area, reducing material cost and heat loss."],
      ["Q4. A cuboid is 10 cm × 5 cm × 4 cm. Find the side of a cube with the same TSA (approx) or same volume (200 cm³).", "Same volume cube side = ∛200 ≈ 5.85 cm."],
      ["Q5. Two solids have equal volume 1000 cm³: Cube (side 10 cm) vs Cuboid (25 cm × 10 cm × 4 cm). Find difference in TSA.", "Cuboid TSA = 780 cm²; Cube TSA = 600 cm²; Difference = 180 cm²."]
    ]
  },
  {
    bookPage: "125", snipPage: 3,
    section: "Exercise Set 14.1 (Q1–Q4) — Cubes & Cuboids",
    exampleQ: "Ex 14.1 Q1 & Q4 Sample: If volume of a cube is 64 cm³, find TSA. Also if two 125 cm³ cubes join end-to-end, find TSA.",
    exampleSteps: "Q1: a³ = 64 ⇒ a = 4 cm ⇒ TSA = 6(4²) = 96 cm². Q4: a³ = 125 ⇒ a = 5 cm. Joined cuboid has l = 10, w = 5, h = 5 ⇒ TSA = 2(50+25+50) = 250 cm².",
    practice: [
      ["Q1 (Ex 14.1 Q2). How many small cubes with side 20 cm can be packed tight in a cubical box with side 2 m?", "2 m = 200 cm; Count = (200/20)³ = 10³ = 1000 cubes."],
      ["Q2 (Ex 14.1 Q3). Godown is 40 m × 25 m × 10 m. How many cuboidal boxes of 2 m × 1.25 m × 1 m can fill it?", "Count = (40×25×10) / (2×1.25×1) = 10000 / 2.5 = 4000 boxes."],
      ["Q3. Three cubes each of edge 4 cm are joined end-to-end in a row. Find the TSA of the resulting cuboid.", "l=12, w=4, h=4 ⇒ TSA = 2(48+16+48) = 224 cm²."],
      ["Q4. The volume of a cube is 343 cm³. Find its total surface area.", "a = 7 cm ⇒ TSA = 6(49) = 294 cm²."],
      ["Q5. A tank is 6 m × 5 m × 4.5 m. How many litres of water can it hold? (1 m³ = 1000 L)", "V = 135 m³ = 1,35,000 litres."]
    ]
  },
  {
    bookPage: "126", snipPage: 4,
    section: "Exercise Set 14.1 (Q5–Q8) — Cut Cubes & Face Areas",
    exampleQ: "Ex 14.1 Q6 Sample: Three faces meeting at a corner of a cuboid have areas 6 cm², 15 cm², 10 cm². Find its volume.",
    exampleSteps: "Let faces be lw = 6, wh = 15, lh = 10. Multiply all three: (lwh)² = 6 × 15 × 10 = 900 ⇒ V = lwh = √900 = 30 cm³.",
    practice: [
      ["Q1 (Ex 14.1 Q5). A 4 cm cube is cut into 1 cm cubes. Find the ratio of SA of original cube to all 64 cut cubes.", "Orig SA = 6(16)=96; 64 cubes SA = 64×6(1)=384; Ratio = 96:384 = 1:4."],
      ["Q2 (Ex 14.1 Q7). A 5 cm painted cube is sliced into 1 cm³ cubes. How many have (i) 3, (ii) 2, (iii) 1, (iv) 0 faces painted?", "(i) 8 corners, (ii) 12×3=36 edges, (iii) 6×9=54 faces, (iv) 3³=27 inner."],
      ["Q3 (Ex 14.1 *Q8). Find ALL cuboids with integer edges (cm) whose TSA = 100 cm² (so lw + wh + lh = 50).", "(1,1,24)? No: 1+24+24=49; Try (1,2,16): 2+32+16=50! Also (2,5,6)? 10+30+12=52. Check systematically: (1,2,16) & (2,4,7): 8+28+14=50!"],
      ["Q4. Three adjacent face areas of a cuboid are 12 cm², 20 cm², and 15 cm². Find its volume.", "V = √(12 × 20 × 15) = √3600 = 60 cm³."],
      ["Q5. A 3 cm painted cube is cut into 1 cm³ cubes. How many cubes have NO face painted?", "(3 − 2)³ = 1³ = 1 cube."]
    ]
  },
  {
    bookPage: "126", snipPage: 4,
    section: "Think and Reflect — School Swimming Pool Choice",
    exampleQ: "Think & Reflect: Pool A = 8 ft (depth) × 50 ft × 20 ft; Pool B = 6 ft (depth) × 100 ft × 15 ft. Which is better for a school?",
    exampleSteps: "1. Volume: V_A = 8×50×20 = 8000 ft³ (≈ 2,26,400 L); V_B = 6×100×15 = 9000 ft³ (≈ 2,54,700 L).<br>2. Safety & Lanes: Option B is shallower (6 ft vs 8 ft — safer for school students) and 100 ft long (better for lap racing).",
    practice: [
      ["Q1. Find the water capacity in litres of Pool A (8000 ft³) and Pool B (9000 ft³) using 1 ft³ ≈ 28.3 L.", "Pool A ≈ 2,26,400 L; Pool B ≈ 2,54,700 L."],
      ["Q2. Compare the tiled inner surface area (floor + 4 walls) of Pool A and Pool B.", "A: 1000+2(400+160)=2120 ft²; B: 1500+2(600+90)=2880 ft²."],
      ["Q3. A school tank is 10 ft × 8 ft × 5 ft. How many litres of water does it hold (1 ft³ = 28.3 L)?", "V = 400 ft³ = 11,320 litres."],
      ["Q4. Why is a 6 ft depth generally preferred over 8 ft for a secondary school swimming pool?", "Reduces drowning risk for teenagers while still allowing diving/competitive turns."],
      ["Q5. If tiling costs ₹80 per sq ft, find the cost difference between Pool B (2880 ft²) and Pool A (2120 ft²).", "760 × ₹80 = ₹60,800 extra for Pool B."]
    ]
  },
  {
    bookPage: "129", snipPage: 7,
    section: "14.2 Right Circular Cylinder — Example 2 & Ex 14.2 (Q1–Q2)",
    exampleQ: "Example 2: Savitri makes a cylindrical kaleidoscope of length h = 25 cm and radius r = 3.5 cm. Find chart paper area (π = 22/7).",
    exampleSteps: "Area of chart paper = Curved Surface Area = 2πrh = 2 × (22/7) × 3.5 × 25 = 2 × 11 × 25 = 550 cm².",
    practice: [
      ["Q1 (Ex 14.2 Q1). Radius of cylinder B is 2r and height is h/2 (vs A with r, h). Find ratio CSA_A : CSA_B and V_A : V_B.", "CSA_A/CSA_B = 2πrh / 2π(2r)(h/2) = 1:1; V_A/V_B = πr²h / π(4r²)(h/2) = 1:2."],
      ["Q2 (Ex 14.2 Q2). Radii of two cylinders are in ratio 2:3 and heights in ratio 3:2. Find ratios of (a) Volumes and (b) CSAs.", "(a) V₁:V₂ = (2²×3):(3²×2) = 12:18 = 2:3; (b) CSA₁:CSA₂ = (2×3):(3×2) = 1:1."],
      ["Q3. Find the curved surface area and total surface area of a cylinder with r = 7 cm and h = 10 cm (π = 22/7).", "CSA = 440 cm²; TSA = 2πr(r+h) = 44×17 = 748 cm²."],
      ["Q4. A cylindrical pillar has diameter 50 cm and height 3.5 m. Find the cost of painting its CSA at ₹12.50 per m².", "r = 0.25 m ⇒ CSA = 2×(22/7)×0.25×3.5 = 5.5 m²; Cost = ₹68.75."],
      ["Q5. Find the volume of a cylinder whose base circumference is 44 cm and height is 15 cm.", "2πr = 44 ⇒ r = 7 cm ⇒ V = (22/7)×49×15 = 2310 cm³."]
    ]
  },
  {
    bookPage: "129", snipPage: 7,
    section: "Exercise Set 14.2 (Q3–Q5) — Cylinder Applications",
    exampleQ: "Ex 14.2 Q5 Sample: A solid metallic cube of side 12 cm is melted into rods of r = 2 cm, h = 12 cm. Find (i) V_cube, (ii) V_rod, (iii) rods.",
    exampleSteps: "(i) V_cube = 12³ = 1728 cm³. (ii) V_rod = (22/7)×2²×12 = 1056/7 ≈ 150.86 cm³. (iii) Complete rods = ⌊1728 / 150.86⌋ = 11 rods.",
    practice: [
      ["Q1 (Ex 14.2 Q3). The edge of a cube measures r cm. Find the volume of the largest right circular cylinder cut out of it.", "Diameter = r (radius = r/2), height = r ⇒ V = π(r/2)²r = πr³/4 cm³."],
      ["Q2 (Ex 14.2 *Q4). Cylinder radius increases by 10% and height decreases by x% so volume stays unchanged. Find x.", "(1.1)²(1 − x/100) = 1 ⇒ 1 − x/100 = 1/1.21 ⇒ x = 21/1.21 ≈ 17.36%."],
      ["Q3. A cube of side 14 cm has the largest cylinder cut from it. Find the cylinder's volume (π = 22/7).", "V = (22/7) × 7² × 14 = 2156 cm³."],
      ["Q4. How many coins of diameter 1.75 cm and thickness 2 mm must be melted to form a cuboid 5.5 cm × 10 cm × 3.5 cm?", "V_cuboid = 192.5 cm³; V_coin = (22/7)(0.875)²(0.2) = 0.48125; Count = 400 coins."],
      ["Q5. Water flows through a pipe of radius 1 cm at 50 cm/s. How many litres flow in 1 minute?", "V = π(1)²(50×60) = 3000π ≈ 9420 cm³ = 9.42 litres."]
    ]
  },
  {
    bookPage: "133", snipPage: 11,
    section: "14.3 Cones — Example 3 & Ex 14.3 (Q1–Q3)",
    exampleQ: "Example 3: A right triangle with sides 5 cm, 12 cm, 13 cm is rotated 360° about the 12 cm side. Find the cone's volume.",
    exampleSteps: "Rotating about side 12 cm gives height h = 12 cm and base radius r = 5 cm. Volume = (1/3)πr²h = (1/3)π(5²)(12) = 100π cm³.",
    practice: [
      ["Q1 (Ex 14.3 Q1). Find the total surface area of a cone if slant height l = 21 m and base diameter = 24 m (r = 12 m).", "TSA = πr(l+r) = (22/7)×12×(21+12) = 8712/7 ≈ 1244.57 m²."],
      ["Q2 (Ex 14.3 Q2). Find the curved surface area of a cone with slant height 10 cm and base radius 7 cm (π = 22/7).", "CSA = πrl = (22/7)×7×10 = 220 cm²."],
      ["Q3 (Ex 14.3 Q3). Height of a cone is 16 cm and base radius is 12 cm. Find CSA and TSA (π = 3.14).", "l = √(16²+12²) = 20 cm; CSA = 3.14×12×20 = 753.6 cm²; TSA = 3.14×12×32 = 1205.76 cm²."],
      ["Q4. If the 5-12-13 right triangle is rotated about the 5 cm side instead, find the volume of the resulting cone.", "h = 5, r = 12 ⇒ V = (1/3)π(144)(5) = 240π cm³."],
      ["Q5. Find the slant height of a cone of height 24 cm and base radius 7 cm.", "l = √(24² + 7²) = √625 = 25 cm."]
    ]
  },
  {
    bookPage: "134", snipPage: 12,
    section: "Exercise Set 14.3 (Q4–Q9) — Cones & Applications",
    exampleQ: "Ex 14.3 Q4 & Q5 Sample: Cone height = 15 cm, V = 1570 cm³ (π = 3.14). Find base radius r.",
    exampleSteps: "(1/3)(3.14)r²(15) = 1570 ⇒ 15.7 r² = 1570 ⇒ r² = 100 ⇒ r = 10 cm.",
    practice: [
      ["Q1 (Ex 14.3 Q5). CSA of a cone is 308 cm² and slant height is 14 cm. Find (i) radius r and (ii) TSA (π = 22/7).", "(i) (22/7)×r×14 = 308 ⇒ r = 7 cm; (ii) TSA = 308 + 154 = 462 cm²."],
      ["Q2 (Ex 14.3 Q6). A joker's cap is a cone with r = 7 cm, h = 24 cm. Find sheet area required for 10 such caps.", "l = 25 cm; 1 cap CSA = 550 cm²; 10 caps = 5500 cm²."],
      ["Q3 (Ex 14.3 *Q7). Find length of 3 m wide tarpaulin for a conical tent (h = 8 m, r = 6 m) + 20 cm extra stitching (π = 3.14).", "l = 10 m; CSA = 188.4 m²; Length = 188.4/3 + 0.2 = 63 m."],
      ["Q4 (Ex 14.3 Q8). Right triangle (6, 8, 10 cm) rotated about 8 cm side. Find volume and CSA.", "r=6, h=8, l=10 ⇒ V = 96π cm³; CSA = 60π cm²."],
      ["Q5 (Ex 14.3 *Q9). A conical cup is filled with water to half its depth. What fraction of cup's volume is filled?", "(1/2)³ = 1/8 of the total volume."]
    ]
  },
  {
    bookPage: "140", snipPage: 18,
    section: "14.5 Sphere & Hemisphere — Example 4 & Ex 14.4 (Q1–Q4)",
    exampleQ: "Example 4: A hemispherical bowl has radius r = 3.5 cm. Find the volume of water it can contain (π = 22/7).",
    exampleSteps: "Volume of hemisphere = (2/3)πr³ = (2/3) × (22/7) × 3.5 × 3.5 × 3.5 = (2/3) × 11 × 12.25 = 89.83 cm³.",
    practice: [
      ["Q1 (Ex 14.4 Q1). A ball bearing has radius 0.7 cm. Find its surface area (π = 22/7).", "SA = 4 × (22/7) × 0.7 × 0.7 = 6.16 cm²."],
      ["Q2 (Ex 14.4 *Q2). Two solid spheres of same metal weigh 5920 g and 740 g. Smaller diameter is 5 cm. Find larger radius.", "V_ratio = 5920/740 = 8 = (R/r)³ ⇒ R = 2r = 2(2.5) = 5 cm."],
      ["Q3 (Ex 14.4 Q3). Diameter of Moon ≈ (1/4) diameter of Earth. Find the ratio of their surface areas.", "r_m : r_e = 1:4 ⇒ SA_m : SA_e = 1² : 4² = 1 : 16."],
      ["Q4 (Ex 14.4 Q4). Find (i) CSA and (ii) TSA of a hemisphere of radius 21 cm (π = 22/7).", "(i) CSA = 2(22/7)(21²) = 2772 cm²; (ii) TSA = 3(22/7)(21²) = 4158 cm²."],
      ["Q5. Find the volume of a sphere whose surface area is 154 cm² (π = 22/7).", "4πr² = 154 ⇒ r = 3.5 cm ⇒ V = (4/3)π(3.5)³ = 179.67 cm³."]
    ]
  },
  {
    bookPage: "140", snipPage: 19,
    section: "Exercise Set 14.4 (Q5–Q8) — Spheres & Hemispherical Dome",
    exampleQ: "Ex 14.4 Q8 Sample: Circumference of base of a hemispherical dome is 35.2 m. Find painting cost at ₹10 per 100 cm².",
    exampleSteps: "2πr = 35.2 ⇒ r = 5.6 m. Dome CSA = 2×(22/7)×5.6² = 197.12 m² = 19,71,200 cm². Cost = (19,71,200/100)×10 = ₹1,97,120.",
    practice: [
      ["Q1 (Ex 14.4 Q5). 16 metal spheres of radius 2 cm are packed in a 16×8×8 cm box. Find liquid volume to fill it (nearest int).", "V_box = 1024; 16 spheres = 16×(4/3)π(8) ≈ 536 cm³; Liquid ≈ 488 cm³."],
      ["Q2 (Ex 14.4 Q6). Radius of a sphere increases by 10%. Show that volume increases by 33.1%.", "(1.1)³ − 1 = 1.331 − 1 = 0.331 = 33.1%."],
      ["Q3 (Ex 14.4 *Q7). Radius of a sphere increases by x%, so volume increases by 72.8%. Find x.", "(1 + x/100)³ = 1.728 = (1.2)³ ⇒ x = 20%."],
      ["Q4. A hemispherical bowl made of 0.25 cm thick steel has inner radius 5 cm. Find outer CSA (π = 22/7).", "R = 5.25 cm ⇒ CSA = 2×(22/7)×(5.25)² = 173.25 cm²."],
      ["Q5. How many lead shots of radius 0.5 cm can be made from a solid sphere of radius 4 cm?", "Count = (4 / 0.5)³ = 8³ = 512 shots."]
    ]
  },
  {
    bookPage: "144", snipPage: 22,
    section: "End-of-Chapter Exercises (Q1–Q7) — Reasoning & Applications",
    exampleQ: "End-of-Ch Q7 Sample: Surface area of a sphere (r = 5 cm) is 5 times CSA of a cone (r = 4 cm). Find cone height & volume.",
    exampleSteps: "4π(5²) = 5 × π(4)l ⇒ 100π = 20πl ⇒ l = 5 cm. So h = √(5² − 4²) = 3 cm. Volume = (1/3)π(4²)(3) = 16π ≈ 50.29 cm³.",
    practice: [
      ["Q1 (End Q2). A cube of integer side a is made of unit cubes. Write expression for unit cubes added to make side (a+1).", "(a+1)³ − a³ = 3a² + 3a + 1."],
      ["Q2 (End Q4). Which gives more chocolate: (A) one 50 mm cube, or (B) 100 cubes of side 10 mm?", "A: 50³ = 1,25,000 mm³; B: 100×10³ = 1,00,000 mm³ ⇒ Option A!"],
      ["Q3 (End Q6). School gives milk in cylindrical glasses (d = 7 cm, h = 12 cm) to 1600 students. Total litres needed?", "1 glass = (22/7)(3.5²)(12) = 462 cm³; Total = 1600×462/1000 = 739.2 L."],
      ["Q4 (End Q1 Guesstimate). Estimate how many ice cream scoops (r ≈ 2.5 cm) fit in a 10×15×20 cm tub.", "V_tub = 3000 cm³; V_scoop ≈ (4/3)π(2.5)³ ≈ 65.4 cm³ ⇒ ~45 scoops."],
      ["Q5. If 27 solid iron spheres of radius r melt into 1 sphere of radius R, express R in terms of r.", "R³ = 27r³ ⇒ R = 3r."]
    ]
  },
  {
    bookPage: "145", snipPage: 23,
    section: "End-of-Chapter Exercises (Q8–Q14) — Proofs & Formulas",
    exampleQ: "End-of-Ch Q9 Sample: Show that volume of a sphere is 2/3 the volume of the smallest cylinder enclosing it.",
    exampleSteps: "Enclosing cylinder has radius r and height h = 2r. V_cyl = πr²(2r) = 2πr³. V_sphere = (4/3)πr³ = (2/3)(2πr³) = (2/3)V_cyl.",
    practice: [
      ["Q1 (End Q8). Radii: Earth = 6370 km, Jupiter = 69,900 km, Sun = 6,95,700 km. Find V_Jup/V_Earth and V_Sun/V_Earth.", "(69900/6370)³ ≈ 1321; (695700/6370)³ ≈ 1.30 × 10⁶."],
      ["Q2 (End *Q10). A rope 1 m longer than Earth's equator is lifted uniformly. How high above ground is it?", "2π(R+h) − 2πR = 1 ⇒ h = 1/(2π) ≈ 0.159 m ≈ 15.9 cm (independent of R!)."],
      ["Q3 (End *Q11). A square pyramid fits inside a cylinder (r, h) with corners on base circle. Find V_pyr / V_cyl.", "Diagonal = 2r ⇒ base area = 2r²; V_pyr = (1/3)(2r²)h; Ratio = 2/(3π)."],
      ["Q4 (End Q12). Volume change when: (i) cuboid length +1, (ii) cylinder radius +1?", "(i) (l+1)wh − lwh = wh; (ii) π(r+1)²h − πr²h = 2πrh + πh."],
      ["Q5 (End *Q13 & *Q14). Express cube TSA S in terms of V, and volume V in terms of S.", "S = 6V^(2/3);  V = (S/6)^(3/2)."]
    ]
  },
  {
    bookPage: "146", snipPage: 24,
    section: "End-of-Chapter Exercises (Q15–Q21) — Crow, Water & Modelling",
    exampleQ: "End-of-Ch Q15 Sample: Cylindrical glass (r = 4 cm, water h = 16 cm) needs water at 20 cm. How many 1 cm radius marbles?",
    exampleSteps: "Water rise volume = π(4²)(20 − 16) = 64π cm³. One marble = (4/3)π(1³) = (4/3)π cm³. Marbles = 64π / (4π/3) = 48 marbles.",
    practice: [
      ["Q1 (End Q17i). A dough ball of radius 6 cm makes chapatis (each r ≈ 10 cm, thickness ≈ 0.2 cm). Estimate count.", "V_ball = (4/3)π(216) = 288π; V_chapati ≈ π(100)(0.2) = 20π ⇒ ~14 chapatis."],
      ["Q2 (End Q18ii). Textbook ≈ 28×21×1.5 cm = 882 cm³. How many fit in a 15×20×30 ft storeroom (1 ft³ ≈ 28317 cm³)?", "V_room = 9000 ft³ ≈ 2.55×10⁸ cm³ ⇒ ~2.89 lakh books."],
      ["Q3 (End *Q19). ~8 billion humans (each ~0.07 m³) pack into one giant cube. Estimate cube side.", "V ≈ 5.6 × 10⁸ m³ ⇒ side = ∛(5.6×10⁸) ≈ 824 m."],
      ["Q4 (End *Q20). 1.38 × 10⁹ km³ water covers Earth (R = 6371 km). Write thickness t expression & simplify.", "t ≈ V / (4πR²) = 1.38×10⁹ / (4π×6371²) ≈ 2.71 km."],
      ["Q5 (End *Q21). Find cuboid dimensions whose volume is halved when its surface area is doubled.", "Scale edges by k? No: e.g. compare (2, 2, 2) [V=8, S=24] vs thin slab (1, 2, 2) [V=4, S=16] or (0.5, 4, 2) [V=4, S=22]. Need (l',w',h') with l'w'h'=lwh/2 & 2(l'w'+w'h'+l'h')=2S; e.g., (2,2,2) → (0.172, 4.828, 4.828) gives V=4, S=48!"]
    ]
  },
  {
    bookPage: "147", snipPage: 25,
    section: "Chapter Summary — Master 3D Formulas & Revision Check",
    exampleQ: "Summary Revision: Find TSA and Volume of a cone of r = 3 cm, h = 4 cm, and a sphere of r = 3 cm.",
    exampleSteps: "Cone: l = 5 cm, TSA = π(3)(5+3) = 24π cm², V = (1/3)π(9)(4) = 12π cm³. Sphere: SA = 4π(9) = 36π cm², V = (4/3)π(27) = 36π cm³.",
    practice: [
      ["Q1. Write all 3 formulas for Right Circular Cylinder (r, h): CSA, TSA (both ends closed), and Volume.", "CSA = 2πrh, TSA = 2πr(h+r), V = πr²h."],
      ["Q2. Write CSA, TSA, and Volume of a Hemisphere of radius r.", "CSA = 2πr², TSA = 3πr², V = (2/3)πr³."],
      ["Q3. Find the volume of a cone having base radius 6 cm and height 7 cm (π = 22/7).", "V = (1/3)×(22/7)×36×7 = 264 cm³."],
      ["Q4. A solid cube of side 10 cm has TSA = ? and Volume = ?", "TSA = 600 cm², Volume = 1000 cm³."],
      ["Q5. Match: (a) Cube TSA [ ], (b) Cone Volume [ ], (c) Sphere SA [ ] → (i) 4πr², (ii) 6a², (iii) (1/3)πr²h.", "(a)-(ii), (b)-(iii), (c)-(i)."]
    ]
  }
];

const CSS = `
  @page { size: A4 portrait; margin: 0; }
  * { box-sizing: border-box; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
  body { margin: 0; padding: 0; background: #fff; font-family: 'Plus Jakarta Sans', 'Segoe UI', Arial, sans-serif; color: #0f172a; }
  .sheet-page {
    width: 210mm; height: 297mm; margin: 0 auto; padding: 6mm 9mm 5mm 16mm;
    background: #fff; page-break-after: always; page-break-inside: avoid; overflow: hidden;
    display: flex; flex-direction: column; justify-content: space-between;
    position: relative;
  }
  .punch { position: absolute; left: 5mm; top: 8mm; bottom: 8mm; width: 6mm; border-right: 1.5px dashed #94a3b8; }
  .cov-top { display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid #0f172a; padding-bottom: 8px; }
  .cov-hero { border: 2px solid #0f172a; border-left: 5px solid #04AA6D; border-radius: 8px; padding: 14px 16px; margin: 12px 0; background: #f8fafc; display: flex; justify-content: space-between; align-items: center; gap: 14px; }
  .cov-idx { border: 1.5px solid #0f172a; border-radius: 6px; padding: 10px 14px; flex: 1; }
  .cov-idx h3 { margin: 0 0 6px 0; font-size: 11pt; font-weight: 900; text-transform: uppercase; }
  .cov-idx-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 4px 14px; font-size: 8.6pt; font-weight: 700; }
  .cov-own { border: 1.5px solid #0f172a; border-radius: 6px; padding: 10px 14px; display: grid; grid-template-columns: 1fr 1fr; gap: 8px 18px; font-size: 9.5pt; font-weight: 800; margin-top: 10px; }
  .ln { border-bottom: 1px solid #0f172a; height: 18px; }

  .hdr { display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid #0f172a; padding-bottom: 3px; margin-bottom: 4px; }
  .badge { border: 1.5px solid #0f172a; padding: 2px 8px; border-radius: 4px; font-size: 8pt; font-weight: 900; background: #f8fafc; }
  .badge.teacher { background: #0f172a; color: #fff; }
  .meta-row { display: flex; justify-content: space-between; font-size: 8pt; font-weight: 800; background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 4px; padding: 2.5px 8px; margin-bottom: 4px; }
  .sec-bar { background: #0f172a; color: #fff; padding: 3.5px 9px; border-radius: 4px; font-size: 8.8pt; font-weight: 800; margin-bottom: 5px; display: flex; justify-content: space-between; }
  .top-split { display: flex; gap: 8px; align-items: stretch; margin-bottom: 5px; }
  .snip-box { width: 34%; flex-shrink: 0; border: 1.5px solid #94a3b8; border-radius: 5px; padding: 2px; background: #fff; display: flex; flex-direction: column; align-items: center; justify-content: center; }
  .book-snip { width: 100%; max-height: 76mm; object-fit: contain; border-radius: 3px; display: block; }
  .snip-cap { font-size: 6.8pt; font-weight: 800; color: #475569; margin-top: 1px; }
  .ex-card { flex: 1; border: 2px solid #04AA6D; background: #f0fdf4; border-radius: 6px; padding: 6px 9px; display: flex; flex-direction: column; justify-content: center; }
  .ex-tag { font-size: 8pt; font-weight: 900; color: #065f46; text-transform: uppercase; margin-bottom: 2px; }
  .ex-q { font-size: 9pt; font-weight: 800; color: #0f172a; margin-bottom: 3px; }
  .ex-steps { font-size: 8.3pt; font-weight: 700; color: #1e293b; line-height: 1.35; border-top: 1px dashed #86efac; padding-top: 3px; }
  .prac-wrap { flex: 1; display: flex; flex-direction: column; gap: 4px; min-height: 0; }
  .p-card { border: 1.5px solid #334155; border-radius: 5px; padding: 4px 8px; background: #fff; display: flex; flex-direction: column; flex: 1; }
  .p-q { font-size: 8.7pt; font-weight: 800; color: #0f172a; margin-bottom: 3px; }
  .work-box { width: 100%; flex: 1; min-height: 22px; border: 1px dashed #94a3b8; border-radius: 4px; background: #fafafa; }
  .t-sol { font-size: 8.2pt; font-weight: 800; color: #b91c1c; background: #fef2f2; border: 1px solid #fecaca; border-radius: 4px; padding: 3px 7px; }
  .ftr { display: flex; justify-content: space-between; align-items: center; border-top: 1.5px solid #0f172a; padding-top: 3px; margin-top: 4px; font-size: 7.6pt; font-weight: 800; color: #334155; }
`;

function renderCover(isTeacher, qrSvg) {
  const totalPages = UNITS.length + 1;
  const rows = UNITS.map((u, i) => `<div>• <strong>WS ${i + 1} (p.${u.bookPage}):</strong> ${u.section}</div>`).join("");
  return `
  <div class="sheet-page">
    <div class="punch"></div>
    <div>
      <div class="cov-top">
        <div style="display:flex;align-items:center;gap:8px;">
          ${logoSvg}
          <div>
            <div style="font-size:13pt;font-weight:900;">NCERT WS by NextSem</div>
            <div style="font-size:8.5pt;font-weight:800;color:#475569;">Class 9 Mathematics (Ganita Manjari • Part II) • Spiral A4 Workbook</div>
          </div>
        </div>
        <span class="badge ${isTeacher ? "teacher" : ""}">${isTeacher ? "TEACHER SOLUTION KEY" : "STUDENT A4 WORKBOOK"}</span>
      </div>

      <div class="cov-hero">
        <div>
          <div style="font-size:9pt;font-weight:900;color:#065f46;letter-spacing:0.05em;">CHAPTER 14 • iemh206 • FULL A4 (NO 2-UP)</div>
          <h1 style="margin:4px 0 6px 0;font-size:20pt;font-weight:900;line-height:1.15;">Math of Space: Surface Area and Volume</h1>
          <div style="font-size:9.5pt;font-weight:700;color:#334155;">Includes Textbook Snips, Solved Examples, Think &amp; Reflect, Exercises 14.1–14.4, End-of-Chapter &amp; Summary (${UNITS.length} Practice Sheets • ${UNITS.length * 5} Practice Qs)</div>
        </div>
        <div style="width:76px;height:76px;border:1.5px solid #0f172a;padding:3px;background:#fff;border-radius:6px;flex-shrink:0;">${qrSvg}</div>
      </div>

      <div class="cov-idx">
        <h3>Workbook Index (${UNITS.length} Full A4 Sheets)</h3>
        <div class="cov-idx-grid">${rows}</div>
      </div>
    </div>

    <div>
      <div class="cov-own">
        <div>Student Name: <div class="ln"></div></div>
        <div>Roll No / Batch: <div class="ln"></div></div>
        <div>Class: 9th Mathematics (Part II)</div>
        <div>Author: Er. Manoj Kumar • NextSem Academy</div>
      </div>
      <div class="ftr" style="margin-top:8px;">
        <span>NCERT WS by NextSem • Spiral Margin: 16mm • Full A4 (210×297mm)</span>
        <span>Page 1 of ${totalPages}</span>
      </div>
    </div>
  </div>`;
}

function renderSheets(isTeacher, qrSvg) {
  const totalPages = UNITS.length + 1;
  return UNITS.map((u, idx) => {
    const sheetNo = idx + 1;
    const pageNo = idx + 2;
    const showName = idx % 3 === 0;
    const imgUri = `file:///${SNIP_DIR}/iemh206_p${u.snipPage}.png`;
    return `
    <div class="sheet-page">
      <div class="punch"></div>
      <div>
        <div class="hdr">
          <div style="display:flex;align-items:center;gap:7px;">
            ${logoSvg}
            <div>
              <div style="font-size:10.5pt;font-weight:900;line-height:1.1;">NCERT WS by NextSem</div>
              <div style="font-size:8pt;font-weight:800;color:#475569;">Class 9 Maths (Part II) • Ch 14: Surface Area &amp; Volume</div>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:7px;">
            <span class="badge ${isTeacher ? "teacher" : ""}">${isTeacher ? "KEY • " : ""}WS ${sheetNo} of ${UNITS.length}</span>
            <div style="width:44px;height:44px;border:1.5px solid #0f172a;padding:2px;background:#fff;border-radius:4px;flex-shrink:0;">${qrSvg}</div>
          </div>
        </div>
        ${showName ? `<div class="meta-row"><span><strong>Student Name:</strong> _______________________</span><span><strong>Roll No:</strong> ______</span><span><strong>Date:</strong> ___/___/2026</span></div>` : ""}
        <div class="sec-bar"><span>${u.section}</span><span>NCERT Page ${u.bookPage}</span></div>
        <div class="top-split">
          <div class="snip-box">
            <img class="book-snip" src="${imgUri}" alt="NCERT p.${u.bookPage}" />
            <div class="snip-cap">NCERT Ganita Manjari II • p.${u.bookPage}</div>
          </div>
          <div class="ex-card">
            <div class="ex-tag">Solved Sample / Book Example</div>
            <div class="ex-q">${u.exampleQ}</div>
            <div class="ex-steps">${u.exampleSteps}</div>
          </div>
        </div>
      </div>
      <div class="prac-wrap">
        ${u.practice.map(([pq, pa]) => `
          <div class="p-card">
            <div class="p-q">${pq}</div>
            ${isTeacher ? `<div class="t-sol">✓ ${pa}</div>` : `<div class="work-box"></div>`}
          </div>`).join("")}
      </div>
      <div class="ftr">
        <span>NCERT WS by NextSem • Spiral Margin: 16mm • Sheet ${sheetNo}/${UNITS.length}</span>
        <span>Page ${pageNo} of ${totalPages}</span>
      </div>
    </div>`;
  }).join("");
}

(async () => {
  const qrSvg = await QRCode.toString(DRIVE_FOLDER_URL, { type: "svg", margin: 0 });
  const buildPdf = (isTeacher, outName) => {
    const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${CSS}</style></head><body>${renderCover(isTeacher, qrSvg)}${renderSheets(isTeacher, qrSvg)}</body></html>`;
    const htmlPath = path.join(OUT_DIR, outName.replace(".pdf", ".html"));
    const pdfPath = path.join(OUT_DIR, outName);
    fs.writeFileSync(htmlPath, html, "utf8");
    const prof = path.join(process.env.TEMP, "chrome_c9ch14_" + Date.now() + "_" + (isTeacher ? "t" : "s"));
    cp.execFileSync(CHROME, ["--headless=new", "--disable-gpu", `--user-data-dir=${prof}`, "--no-pdf-header-footer", `--print-to-pdf=${pdfPath}`, "file:///" + htmlPath.replace(/\\/g, "/")], { stdio: "inherit" });
    fs.rmSync(prof, { recursive: true, force: true });
    console.log("Built:", pdfPath, fs.statSync(pdfPath).size, "bytes");
  };

  buildPdf(false, "class09_maths_ch14_student_a4.pdf");
  buildPdf(true, "class09_maths_ch14_teacher_key.pdf");
})();
