const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");

const OUT_DIR = "c:/Users/Manoj/nextsemorg/worksheet.nextsem.online/public/images/sst/class9-ch3";
fs.mkdirSync(OUT_DIR, { recursive: true });

const edgePath = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
const edgeAlt = "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe";
const browser = fs.existsSync(edgePath) ? edgePath : edgeAlt;

const DIAGRAMS = [
  {
    file: "fig1_weimar_versailles.png",
    title: "Weimar Republic & Treaty of Versailles (1918–1919)",
    color: "#0369a1",
    items: [
      ["Nov 1918", "Germany defeated in WWI; Kaiser abdicates"],
      ["1919", "Weimar Republic formed (Democratic Constitution)"],
      ["June 1919", "Treaty of Versailles: Harsh peace"],
      ["War Guilt", "13% territory, 75% iron, £6B reparations"],
      ["Article 48", "President's emergency decree power"],
    ],
  },
  {
    file: "fig2_depression_1929.png",
    title: "Economic Crises: 1923 Hyperinflation & 1929 Depression",
    color: "#b45309",
    items: [
      ["1923", "Ruhr occupied; excessive paper money printed"],
      ["Hyperinflation", "German Mark collapsed; loaf of bread = billions"],
      ["1924–28", "Dawes Plan (US loans) gave short stability"],
      ["Oct 1929", "Wall Street Crash → Great Depression"],
      ["1932", "6 million unemployed; Nazi vote jumped to 37%"],
    ],
  },
  {
    file: "fig3_hitler_1933.png",
    title: "Destruction of Democracy (1933)",
    color: "#be123c",
    items: [
      ["30 Jan 1933", "Hitler appointed Chancellor by Hindenburg"],
      ["28 Feb 1933", "Fire Decree suspended speech, press & assembly"],
      ["3 Mar 1933", "Enabling Act: Dictatorship by decree"],
      ["Police State", "Gestapo, SS, SD & concentration camps"],
      ["1939–45", "WWII expansion & Allied defeat (May 1945)"],
    ],
  },
  {
    file: "fig4_racial_worldview.png",
    title: "Nazi Racial Hierarchy & The Holocaust",
    color: "#7c2d12",
    items: [
      ["Top Tier", "Nordic German Aryans (deemed 'superior')"],
      ["Targeted", "Jews, Gypsies, Blacks, Poles, Russians"],
      ["1935", "Nuremberg Laws stripped Jews of citizenship"],
      ["1933–38", "Exclusion → 1939–41 Ghettoisation"],
      ["1941–45", "Final Solution: Gas chambers (Auschwitz)"],
    ],
  },
  {
    file: "fig5_youth_women.png",
    title: "Youth & Cult of Motherhood in Nazi Germany",
    color: "#047857",
    items: [
      ["Ages 10–14", "Jungvolk (boys indoctrinated in Nazi ideology)"],
      ["Ages 14–18", "Hitler Youth (war worship, boxing, hatred)"],
      ["Ages 18+", "Labour Service & Armed Forces"],
      ["Women", "Taught to be 'pure-blooded Aryan mothers'"],
      ["Honour Cross", "Bronze (4), Silver (6), Gold (8+ children)"],
    ],
  },
  {
    file: "fig6_propaganda.png",
    title: "Nazi Propaganda & Media Control",
    color: "#4338ca",
    items: [
      ["Code Words", "'Special treatment', 'Final solution', 'Evacuation'"],
      ["Media", "Posters, films (The Eternal Jew), radio, rallies"],
      ["Education", "Textbooks rewritten; Jewish teachers dismissed"],
      ["Ordinary Folk", "Fear, apathy (Pastor Niemöller's warning)"],
      ["1945–46", "Nuremberg Trials: Crimes against Humanity"],
    ],
  },
];

for (const d of DIAGRAMS) {
  const rows = d.items
    .map(
      ([k, v]) => `
      <div class="row">
        <span class="k" style="background:${d.color}">${k}</span>
        <span class="v">${v}</span>
      </div>`
    )
    .join("");

  const html = `<!DOCTYPE html><html><head><meta charset="UTF-8"/><style>
    body{margin:0;padding:14px;font-family:"Segoe UI",Arial,sans-serif;background:#f8fafc;width:360px;height:420px;box-sizing:border-box;display:flex;flex-direction:column;justify-content:center;}
    .card{background:#fff;border:2px solid ${d.color};border-radius:12px;padding:14px;box-shadow:0 4px 12px rgba(0,0,0,0.06);}
    h3{margin:0 0 12px;font-size:15px;color:${d.color};border-bottom:2px solid #e2e8f0;padding-bottom:6px;text-align:center;}
    .row{display:flex;align-items:center;gap:8px;margin-bottom:9px;font-size:12.5px;line-height:1.3;}
    .row:last-child{margin-bottom:0;}
    .k{color:#fff;font-weight:800;font-size:11px;padding:3px 7px;border-radius:6px;min-width:86px;text-align:center;shrink:0;}
    .v{color:#0f172a;font-weight:600;}
  </style></head><body><div class="card"><h3>${d.title}</h3>${rows}</div></body></html>`;

  const tmpHtml = path.join(OUT_DIR, "_tmp.html");
  fs.writeFileSync(tmpHtml, html, "utf8");
  const outPng = path.join(OUT_DIR, d.file);
  execSync(
    `"${browser}" --headless --disable-gpu --window-size=380,440 --screenshot="${outPng}" "file:///${tmpHtml.replace(/\\/g, "/")}"`,
    { stdio: "ignore" }
  );
  fs.unlinkSync(tmpHtml);
  console.log("Rendered diagram:", d.file);
}
