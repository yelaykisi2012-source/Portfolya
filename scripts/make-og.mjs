// Builds the 1200 × 630 link preview image.
// Run: node scripts/make-og.mjs
import sharp from "sharp";

const width = 1200;
const height = 630;

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <defs>
    <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
      <path d="M60 0H0V60" fill="none" stroke="#ffffff" stroke-opacity="0.045" />
    </pattern>
    <radialGradient id="glow" cx="82%" cy="30%" r="60%">
      <stop offset="0%" stop-color="#a8e02c" stop-opacity="0.30" />
      <stop offset="55%" stop-color="#6f9a1e" stop-opacity="0.07" />
      <stop offset="100%" stop-color="#050506" stop-opacity="0" />
    </radialGradient>
    <linearGradient id="fade" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#050506" stop-opacity="0" />
      <stop offset="100%" stop-color="#050506" stop-opacity="0.9" />
    </linearGradient>
  </defs>

  <rect width="${width}" height="${height}" fill="#050506" />
  <rect width="${width}" height="${height}" fill="url(#grid)" />
  <rect width="${width}" height="${height}" fill="url(#glow)" />
  <rect y="${height - 180}" width="${width}" height="180" fill="url(#fade)" />

  <circle cx="975" cy="205" r="150" fill="none" stroke="#d6ff3f" stroke-opacity="0.16" />
  <circle cx="975" cy="205" r="196" fill="none" stroke="#ffffff" stroke-opacity="0.07" stroke-dasharray="3 8" />
  <circle cx="975" cy="205" r="98" fill="none" stroke="#d6ff3f" stroke-opacity="0.30" />

  <rect x="80" y="72" width="46" height="46" rx="12" fill="#d6ff3f" />
  <text x="103" y="102" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="17" font-weight="700" fill="#050506">AK</text>
  <text x="142" y="102" font-family="Segoe UI, Arial, sans-serif" font-size="19" font-weight="600" fill="#eceee6">Asadbek Karimov</text>

  <text x="1124" y="98" text-anchor="end" font-family="Segoe UI, Arial, sans-serif" font-size="13" letter-spacing="4" fill="#83857c">PORTFOLIO / 2026</text>

  <rect x="80" y="238" width="56" height="3" fill="#d6ff3f" />
  <text x="80" y="330" font-family="Segoe UI, Arial, sans-serif" font-size="76" font-weight="700" letter-spacing="-2" fill="#eceee6">Full-stack developer.</text>
  <text x="80" y="414" font-family="Georgia, serif" font-style="italic" font-size="58" fill="#d6ff3f">Building what matters.</text>
  <text x="80" y="492" font-family="Segoe UI, Arial, sans-serif" font-size="22" fill="#a2a49c">React · Next.js · TypeScript · Node.js · Python</text>

  <text x="80" y="566" font-family="Segoe UI, Arial, sans-serif" font-size="16" letter-spacing="2" fill="#83857c">SIRDARYO, UZBEKISTAN · OPEN TO WORK</text>
  <text x="1120" y="566" text-anchor="end" font-family="Segoe UI, Arial, sans-serif" font-size="16" letter-spacing="2" fill="#83857c">REACT · NEXT.JS · TYPESCRIPT</text>
</svg>`;

await sharp(Buffer.from(svg)).jpeg({ quality: 90, mozjpeg: true }).toFile("public/images/og.jpg");
console.log("wrote public/images/og.jpg");
