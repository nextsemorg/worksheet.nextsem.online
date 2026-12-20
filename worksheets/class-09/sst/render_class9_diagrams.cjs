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
    title: "Resistance & Resilience (1000–1700 CE)",
    color: "#0369a1",
    items: [
      ["Resistance", "Active challenge to territorial & cultural threats"],
      ["Resilience", "Capacity to adapt, survive & preserve traditions"],
      ["1000–1200 CE", "Ghaznavid & Ghurid raids; Rajput defence"],
      ["1206–1526 CE", "Delhi Sultanate & Iqta administrative system"],
      ["1526–1707 CE", "Mughal Empire, Mansabdari & regional powers"],
    ],
  },
  {
    file: "fig2_depression_1929.png",
    title: "Sultanate Iqta & Mughal Mansabdari",
    color: "#b45309",
    items: [
      ["Iqta System", "Land revenue assignments managed by Muqtis"],
      ["Mansabdari", "Rank-based military/civil system (Zat & Sawar)"],
      ["Zat Rank", "Determined personal status & salary"],
      ["Sawar Rank", "Number of cavalrymen maintained"],
      ["Sulh-i-Kul", "Akbar's policy of peace & harmony with all"],
    ],
  },
  {
    file: "fig3_hitler_1933.png",
    title: "Regional Resistance Across India",
    color: "#be123c",
    items: [
      ["Ahoms (Assam)", "Defeated Mughal armies (Lachit Borphukan)"],
      ["Vijayanagara", "South Indian bastion under Krishnadevaraya"],
      ["Marathas", "Guerrilla warfare & Swarājya under Shivaji"],
      ["Sikhs", "Khalsa & resistance to religious persecution"],
      ["Jats & Rajputs", "Peasant & confederacy resistance in North"],
    ],
  },
  {
    file: "fig4_racial_worldview.png",
    title: "Bhakti & Sufi Traditions (Integration)",
    color: "#7c2d12",
    items: [
      ["Bhakti Core", "Direct devotion, equality & regional languages"],
      ["Saints", "Kabir, Guru Nanak, Mirabai, Tulsidas, Tukaram"],
      ["Sufi Orders", "Chishti & Suhrawardi; Khanqahs & Langar"],
      ["Social Impact", "Challenged caste barriers & fostered unity"],
      ["Heritage", "Vernacular poetry, music & shared ethos"],
    ],
  },
  {
    file: "fig5_youth_women.png",
    title: "Temples as Social Anchors & Resilience",
    color: "#047857",
    items: [
      ["Multi-Role", "Centres of worship, learning, banking & art"],
      ["Challenges", "Destruction during invasions & political conflicts"],
      ["Restoration", "Rebuilt by communities & rulers (resilience)"],
      ["Examples", "Jagat Shiromani, Jagdish, Kashi Vishwanath"],
      ["Continuity", "Local crafts, festivals & sacred geography preserved"],
    ],
  },
  {
    file: "fig6_propaganda.png",
    title: "Economy, Irrigation & Trade (1000–1700)",
    color: "#4338ca",
    items: [
      ["Agriculture", "Persian wheel (rahat) & canal irrigation"],
      ["Hundis", "Credit bills of exchange across cities"],
      ["Merchants", "Sarrafs (bankers) & Gumashthas (agents)"],
      ["Maritime", "Indian Ocean spice, textile & horse trade"],
      ["Ports", "Calicut, Surat, Masulipatnam & Vijayanagara"],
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
    .k{color:#fff;font-weight:800;font-size:11px;padding:3px 7px;border-radius:6px;min-width:92px;text-align:center;shrink:0;}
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
