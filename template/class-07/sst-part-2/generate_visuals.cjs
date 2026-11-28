const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const imgDir = path.join(__dirname, 'img');
if (!fs.existsSync(imgDir)) fs.mkdirSync(imgDir, { recursive: true });

// Visual SVGs for the 8 Themes across the 32 pages
const visuals = [
  {
    name: 'visual_ocean_map.html',
    png: 'visual_ocean_map.png',
    svg: `<svg width="400" height="240" viewBox="0 0 400 240" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#0284c7"/><stop offset="100%" stop-color="#0369a1"/></linearGradient>
      </defs>
      <rect width="400" height="240" rx="12" fill="url(#bg)"/>
      <circle cx="200" cy="120" r="85" fill="#38bdf8" opacity="0.3"/>
      <!-- Peninsula shape -->
      <polygon points="140,20 260,20 200,140" fill="#fef08a" stroke="#ca8a04" stroke-width="3"/>
      <text x="200" y="70" font-family="Arial, sans-serif" font-weight="bold" font-size="16" fill="#854d0e" text-anchor="middle">भारत (INDIA)</text>
      <!-- Arabian sea, bay of bengal, indian ocean -->
      <text x="80" y="110" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#ffffff" text-anchor="middle">अरब सागर</text>
      <text x="320" y="110" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#ffffff" text-anchor="middle">बंगाल की खाड़ी</text>
      <text x="200" y="190" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#facc15" text-anchor="middle">🌊 हिंद महासागर (Indian Ocean)</text>
      <text x="200" y="215" font-family="Arial, sans-serif" font-size="10" fill="#e0f2fe" text-anchor="middle">विश्व व्यापार व तेल पारगमन का 50%+ समुद्री मार्ग</text>
    </svg>`
  },
  {
    name: 'visual_silk_route.html',
    png: 'visual_silk_route.png',
    svg: `<svg width="400" height="240" viewBox="0 0 400 240" xmlns="http://www.w3.org/2000/svg">
      <rect width="400" height="240" rx="12" fill="#1e293b"/>
      <path d="M 50,160 Q 150,50 350,110" stroke="#f59e0b" stroke-width="4" stroke-dasharray="6,4" fill="none"/>
      <circle cx="70" cy="155" r="10" fill="#ef4444"/>
      <text x="70" y="185" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#f87171" text-anchor="middle">पाटलिपुत्र / नालंदा</text>
      <circle cx="200" cy="90" r="10" fill="#3b82f6"/>
      <text x="200" y="75" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#60a5fa" text-anchor="middle">तिब्बत / हिमालय दर्रे</text>
      <circle cx="330" cy="115" r="10" fill="#10b981"/>
      <text x="330" y="145" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#34d399" text-anchor="middle">चीन (सिल्क रूट)</text>
      <text x="200" y="215" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#fbbf24" text-anchor="middle">🐫 प्राचीन रेशम मार्ग व बौद्ध धर्म का प्रसार</text>
    </svg>`
  },
  {
    name: 'visual_indus_border.html',
    png: 'visual_indus_border.png',
    svg: `<svg width="400" height="240" viewBox="0 0 400 240" xmlns="http://www.w3.org/2000/svg">
      <rect width="400" height="240" rx="12" fill="#064e3b"/>
      <path d="M 100,20 Q 140,100 80,220" stroke="#67e8f9" stroke-width="5" fill="none"/>
      <text x="80" y="80" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#a5f3fc">सिंधु नदी (Indus)</text>
      <rect x="180" y="50" width="180" height="110" rx="8" fill="#047857" stroke="#34d399" stroke-width="2"/>
      <text x="270" y="80" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#fef08a" text-anchor="middle">सिंधु जल संधि (1960)</text>
      <text x="270" y="105" font-family="Arial, sans-serif" font-size="10.5" fill="#ffffff" text-anchor="middle">रावी, ब्यास, सतलुज (भारत)</text>
      <text x="270" y="125" font-family="Arial, sans-serif" font-size="10.5" fill="#d1fae5" text-anchor="middle">सिंधु, झेलम, चिनाब (पाकिस्तान)</text>
      <text x="200" y="215" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#fcd34d" text-anchor="middle">🌾 साझा नदी तंत्र एवं ऐतिहासिक हड़प्पा सभ्यता</text>
    </svg>`
  },
  {
    name: 'visual_rivers_bengal.html',
    png: 'visual_rivers_bengal.png',
    svg: `<svg width="400" height="240" viewBox="0 0 400 240" xmlns="http://www.w3.org/2000/svg">
      <rect width="400" height="240" rx="12" fill="#1e1b4b"/>
      <!-- River delta -->
      <path d="M 120,30 Q 180,90 200,160 Q 220,190 260,220" stroke="#38bdf8" stroke-width="4" fill="none"/>
      <path d="M 280,30 Q 230,90 200,160" stroke="#818cf8" stroke-width="4" fill="none"/>
      <text x="90" y="50" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#7dd3fc">गंगा (पद्मा)</text>
      <text x="310" y="50" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#a5b4fc">ब्रह्मपुत्र (जमुना)</text>
      <circle cx="200" cy="160" r="8" fill="#f43f5e"/>
      <text x="200" y="190" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#fecdd3" text-anchor="middle">सुंदरवन डेल्टा (विश्व का सबसे बड़ा)</text>
      <text x="200" y="222" font-family="Arial, sans-serif" font-size="12.5" font-weight="bold" fill="#facc15" text-anchor="middle">🇧🇩 भारत-बांग्लादेश 54 साझा नदियाँ व जल साझेदारी</text>
    </svg>`
  },
  {
    name: 'visual_bhutan_gnh.html',
    png: 'visual_bhutan_gnh.png',
    svg: `<svg width="400" height="240" viewBox="0 0 400 240" xmlns="http://www.w3.org/2000/svg">
      <rect width="400" height="240" rx="12" fill="#78350f"/>
      <polygon points="200,40 130,120 270,120" fill="#f59e0b" stroke="#fde68a" stroke-width="2"/>
      <rect x="150" y="120" width="100" height="50" fill="#b45309"/>
      <circle cx="200" cy="90" r="14" fill="#ffffff"/>
      <text x="200" y="95" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#78350f" text-anchor="middle">☸</text>
      <text x="200" y="195" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#fef08a" text-anchor="middle">🇧🇹 भूटान: सकल राष्ट्रीय प्रसन्नता (GNH)</text>
      <text x="200" y="220" font-family="Arial, sans-serif" font-size="11" fill="#fed7aa" text-anchor="middle">70%+ वन आच्छादित • कार्बन-नेगेटिव राष्ट्र • जलविद्युत साझेदारी</text>
    </svg>`
  },
  {
    name: 'visual_myanmar_afghan.html',
    png: 'visual_myanmar_afghan.png',
    svg: `<svg width="400" height="240" viewBox="0 0 400 240" xmlns="http://www.w3.org/2000/svg">
      <rect width="400" height="240" rx="12" fill="#312e81"/>
      <circle cx="120" cy="100" r="45" fill="#4338ca" stroke="#a5b4fc" stroke-width="2"/>
      <text x="120" y="95" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#ffffff" text-anchor="middle">अफगानिस्तान</text>
      <text x="120" y="115" font-family="Arial, sans-serif" font-size="10" fill="#c7d2fe" text-anchor="middle">बामियान व सलमा डैम</text>
      <circle cx="280" cy="100" r="45" fill="#4338ca" stroke="#a5b4fc" stroke-width="2"/>
      <text x="280" y="95" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#ffffff" text-anchor="middle">म्यांमार</text>
      <text x="280" y="115" font-family="Arial, sans-serif" font-size="10" fill="#c7d2fe" text-anchor="middle">कलादान मल्टीमॉडल</text>
      <path d="M 165,100 L 235,100" stroke="#f59e0b" stroke-width="3" stroke-dasharray="4,4"/>
      <text x="200" y="180" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#fde047" text-anchor="middle">दक्षिण एशिया से दक्षिण-पूर्व एशिया का सेतु</text>
      <text x="200" y="210" font-family="Arial, sans-serif" font-size="10.5" fill="#e0e7ff" text-anchor="middle">एक्ट ईस्ट पॉलिसी (Act East) व ऐतिहासिक चाबहार कॉरिडोर</text>
    </svg>`
  },
  {
    name: 'visual_maritime_island.html',
    png: 'visual_maritime_island.png',
    svg: `<svg width="400" height="240" viewBox="0 0 400 240" xmlns="http://www.w3.org/2000/svg">
      <rect width="400" height="240" rx="12" fill="#083344"/>
      <ellipse cx="200" cy="90" rx="40" ry="25" fill="#155e75" stroke="#22d3ee" stroke-width="2"/>
      <text x="200" y="85" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#ffffff" text-anchor="middle">🇱🇰 श्रीलंका</text>
      <text x="200" y="103" font-family="Arial, sans-serif" font-size="9" fill="#a5f3fc" text-anchor="middle">पाक जलडमरूमध्य (Palk Strait)</text>
      <circle cx="90" cy="150" r="18" fill="#0e7490" stroke="#67e8f9" stroke-width="1.5"/>
      <text x="90" y="154" font-family="Arial, sans-serif" font-size="9" font-weight="bold" fill="#ffffff" text-anchor="middle">🇲🇻 मालदीव</text>
      <text x="200" y="195" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#38bdf8" text-anchor="middle">प्रवाल द्वीप समूह (Atolls) व सागर (SAGAR) विजन</text>
      <text x="200" y="218" font-family="Arial, sans-serif" font-size="10.5" fill="#bae6fd" text-anchor="middle">Security and Growth for All in the Region</text>
    </svg>`
  },
  {
    name: 'visual_saarc_peace.html',
    png: 'visual_saarc_peace.png',
    svg: `<svg width="400" height="240" viewBox="0 0 400 240" xmlns="http://www.w3.org/2000/svg">
      <rect width="400" height="240" rx="12" fill="#1e293b"/>
      <circle cx="200" cy="100" r="60" fill="#0f172a" stroke="#f59e0b" stroke-width="3"/>
      <text x="200" y="95" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="#f59e0b" text-anchor="middle">SAARC</text>
      <text x="200" y="115" font-family="Arial, sans-serif" font-size="10" font-weight="bold" fill="#ffffff" text-anchor="middle">8 सदस्य देश</text>
      <text x="200" y="185" font-family="Arial, sans-serif" font-size="13.5" font-weight="bold" fill="#facc15" text-anchor="middle">🤝 'वसुधैव कुटुंबकम्' (The World Is One Family)</text>
      <text x="200" y="210" font-family="Arial, sans-serif" font-size="10.5" fill="#94a3b8" text-anchor="middle">आपदा प्रबंधन, हरित ऊर्जा, मुक्त व्यापार (SAFTA) व सांस्कृतिक सद्भाव</text>
    </svg>`
  }
];

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

visuals.forEach(v => {
  const htmlPath = path.join(imgDir, v.name);
  const pngPath = path.join(imgDir, v.png);
  const htmlContent = `<!DOCTYPE html><html><body style="margin:0;padding:0;background:transparent;">${v.svg}</body></html>`;
  fs.writeFileSync(htmlPath, htmlContent, 'utf8');
  const cmd = `"${chromePath}" --headless=new --disable-gpu --window-size=400,240 --screenshot="${pngPath}" "${htmlPath}"`;
  try {
    execSync(cmd);
    console.log(`Rendered: ${v.png}`);
  } catch (err) {
    console.error(`Failed ${v.png}:`, err);
  }
});
