// Replace emoji in the wireframe SVGs with inline Font Awesome icon paths.
const React = require("react");
const ReactDOMServer = require("react-dom/server");
const fa = require("react-icons/fa6");
const fs = require("fs");
const path = require("path");

const cache = {};
function data(name) {
  if (cache[name]) return cache[name];
  const Comp = fa[name];
  if (!Comp) throw new Error("Missing icon: " + name);
  const svg = ReactDOMServer.renderToStaticMarkup(React.createElement(Comp));
  const vb = svg.match(/viewBox="([\d.\s-]+)"/)[1].trim().split(/\s+/).map(Number);
  const paths = [...svg.matchAll(/<path[^>]*\bd="([^"]+)"/g)].map((m) => m[1]);
  return (cache[name] = { w: vb[2], h: vb[3], paths });
}
// icon group centered at (cx,cy), fitted into a size x size box, filled `color`
function I(name, cx, cy, size, color) {
  const d = data(name);
  const s = size / Math.max(d.w, d.h);
  const tx = (cx - (d.w * s) / 2).toFixed(2);
  const ty = (cy - (d.h * s) / 2).toFixed(2);
  const p = d.paths.map((dd) => `<path d="${dd}" fill="${color}"/>`).join("");
  return `<g transform="translate(${tx},${ty}) scale(${s.toFixed(4)})">${p}</g>`;
}

const W = "#FFFFFF";
const DIR = path.join(process.env.HOME, "Downloads/IEUK-EcoCart-Project/wireframes");

// Each entry: [findString, replacementString]
const files = {
  "1-receipt-scan.svg": [
    [`<text x="64" y="30" font-size="18" text-anchor="middle">🖼</text>`, I("FaImage", 64, 24, 20, W)],
    [`<text x="326" y="31" font-size="18" text-anchor="middle">⚡</text>`, I("FaBolt", 326, 25, 18, W)],
    [`<text x="195" y="808" fill="#BFE9D4" font-size="12.5" font-weight="600" text-anchor="middle">📧  Import digital receipt (email / PDF)</text>`,
      I("FaEnvelope", 96, 803, 12, "#BFE9D4") + `<text x="204" y="808" fill="#BFE9D4" font-size="11.5" font-weight="600" text-anchor="middle">Import digital receipt (email / PDF)</text>`],
  ],
  "2-inventory.svg": [
    [`<text x="356" y="79" font-size="15" text-anchor="middle">🔍</text>`, I("FaMagnifyingGlass", 356, 73, 15, "#1B4D3E")],
    [`<text x="250" y="130" fill="#FFD79A" font-size="12" font-weight="700">⚠ 3 expiring</text>`,
      I("FaTriangleExclamation", 256, 125.5, 12, "#FFD79A") + `<text x="268" y="130" fill="#FFD79A" font-size="12" font-weight="700">3 expiring</text>`],
    [`<text x="31" y="38" font-size="17" text-anchor="middle">🥬</text>`, I("FaLeaf", 31, 32, 17, "#2E7D5B")],
    [`<text x="31" y="38" font-size="17" text-anchor="middle">🍗</text>`, I("FaDrumstickBite", 31, 32, 17, "#C26B3E")],
    [`<text x="31" y="38" font-size="17" text-anchor="middle">🥛</text>`, I("FaBottleWater", 31, 32, 17, "#5E86A8")],
    [`<text x="31" y="38" font-size="17" text-anchor="middle">🍞</text>`, I("FaBreadSlice", 31, 32, 16, "#C0883C")],
    [`<text x="20" y="31" font-size="16">🥚 🧀 🥕 🍎 🫑 🧅</text>`,
      I("FaEgg", 26, 25, 16, "#C9A24B") + I("FaCheese", 57, 25, 16, "#E0A92E") + I("FaCarrot", 88, 25, 16, "#E07B39") +
      I("FaAppleWhole", 119, 25, 16, "#D64C4C") + I("FaPepperHot", 150, 25, 16, "#C0392B") + I("FaLeaf", 181, 25, 16, "#2E7D5B")],
    [`<text x="195" y="734" fill="#FFFFFF" font-size="15" font-weight="700" text-anchor="middle">🍳  Cook with my expiring items</text>`,
      I("FaUtensils", 86, 728.5, 15, W) + `<text x="203" y="734" fill="#FFFFFF" font-size="15" font-weight="700" text-anchor="middle">Cook with my expiring items</text>`],
    [`<text x="70" y="812" font-size="17" text-anchor="middle">🏠</text>`, I("FaHouse", 70, 806, 16, "#8A938C")],
    [`<text x="155" y="812" font-size="17" text-anchor="middle" fill="#2E7D5B">🧺</text>`, I("FaBasketShopping", 155, 806, 17, "#2E7D5B")],
    [`<text x="240" y="814" font-size="18" text-anchor="middle" fill="#FFFFFF">＋</text>`, I("FaPlus", 240, 808, 15, W)],
    [`<text x="325" y="812" font-size="17" text-anchor="middle">🍽</text>`, I("FaUtensils", 325, 806, 16, "#8A938C")],
  ],
  "3-recipes.svg": [
    [`<text x="58" y="154" font-size="16" text-anchor="middle">✨</text>`, I("FaWandMagicSparkles", 58, 148, 16, W)],
    [`<text x="338" y="216" fill="#3A463F" text-anchor="middle">＋</text>`, I("FaPlus", 338, 211, 12, "#3A463F")],
    [`<text x="167" y="68" font-size="40" text-anchor="middle">🍲</text>`, I("FaBowlFood", 167, 54, 40, "#2E7D5B")],
    [`<text x="291" y="32" fill="#2E7D5B" font-size="11.5" font-weight="700" text-anchor="middle">92% 🥬</text>`,
      `<text x="285" y="32" fill="#2E7D5B" font-size="11.5" font-weight="700" text-anchor="middle">92%</text>` + I("FaLeaf", 306, 28, 12, "#2E7D5B")],
    [`<text x="43" y="54" font-size="26" text-anchor="middle">🥗</text>`, I("FaBowlFood", 43, 45, 26, "#2E7D5B")],
    [`<text x="43" y="54" font-size="26" text-anchor="middle">🍜</text>`, I("FaBowlFood", 43, 45, 26, "#2E7D5B")],
    [`<text x="37" y="19" text-anchor="middle">⏱ 25 min</text>`,
      I("FaClock", 14, 14.5, 11, "#3A463F") + `<text x="43" y="19" text-anchor="middle">25 min</text>`],
    [`<text x="18" y="240" fill="#2E7D5B" font-size="11.5" font-weight="600">✓ 6 of 7 ingredients already in your kitchen · 1 to buy</text>`,
      I("FaCheck", 22, 236, 11, "#2E7D5B") + `<text x="34" y="240" fill="#2E7D5B" font-size="11.5" font-weight="600">6 of 7 ingredients already in your kitchen · 1 to buy</text>`],
    [`<text x="216" y="59" fill="#5C6B63" font-size="11" font-weight="600">⏱ 10 min · £0.90</text>`,
      I("FaClock", 220, 55, 10, "#5C6B63") + `<text x="230" y="59" fill="#5C6B63" font-size="11" font-weight="600">10 min · £0.90</text>`],
    [`<text x="216" y="59" fill="#5C6B63" font-size="11" font-weight="600">⏱ 15 min · £1.20</text>`,
      I("FaClock", 220, 55, 10, "#5C6B63") + `<text x="230" y="59" fill="#5C6B63" font-size="11" font-weight="600">15 min · £1.20</text>`],
    [`<text x="70" y="812" font-size="17" text-anchor="middle">🏠</text>`, I("FaHouse", 70, 806, 16, "#8A938C")],
    [`<text x="155" y="812" font-size="17" text-anchor="middle">🧺</text>`, I("FaBasketShopping", 155, 806, 17, "#8A938C")],
    [`<text x="240" y="814" font-size="18" text-anchor="middle" fill="#FFFFFF">＋</text>`, I("FaPlus", 240, 808, 15, W)],
    [`<text x="325" y="812" font-size="17" text-anchor="middle" fill="#2E7D5B">🍽</text>`, I("FaUtensils", 325, 806, 16, "#2E7D5B")],
  ],
  "4-recipe-detail.svg": [
    [`<text x="195" y="150" font-size="64" text-anchor="middle">🍲</text>`, I("FaBowlFood", 195, 128, 58, "#2E7D5B")],
    [`<text x="354" y="80" font-size="14" text-anchor="middle">♡</text>`, I("FaRegHeart", 354, 75, 15, "#11241C")],
    [`<text x="44" y="314" font-size="12" fill="#2E7D5B" font-weight="700">✨ Why this for you, Sarah</text>`,
      I("FaWandMagicSparkles", 48, 310, 12, "#2E7D5B") + `<text x="60" y="314" font-size="12" fill="#2E7D5B" font-weight="700">Why this for you, Sarah</text>`],
    [`<text x="38" y="22" fill="#11241C" text-anchor="middle">⏱ 25 min</text>`,
      I("FaClock", 14, 17, 11, "#11241C") + `<text x="44" y="22" fill="#11241C" text-anchor="middle">25 min</text>`],
    [`<text x="320" y="22" fill="#E5484D" font-size="11" font-weight="700" text-anchor="end">1 day left ✓</text>`,
      `<text x="309" y="22" fill="#E5484D" font-size="11" font-weight="700" text-anchor="end">1 day left</text>` + I("FaCheck", 317, 18, 10, "#E5484D")],
    [`<text x="320" y="62" fill="#E5484D" font-size="11" font-weight="700" text-anchor="end">Today ✓</text>`,
      `<text x="309" y="62" fill="#E5484D" font-size="11" font-weight="700" text-anchor="end">Today</text>` + I("FaCheck", 317, 58, 10, "#E5484D")],
    [`<text x="14" y="102" fill="#2E7D5B" font-weight="700">✓</text>`, I("FaCheck", 16, 98, 12, "#2E7D5B")],
    [`<text x="133" y="795" fill="#FFFFFF" font-size="15" font-weight="700" text-anchor="middle">▶  Start cooking</text>`,
      I("FaPlay", 86, 790, 13, W) + `<text x="140" y="795" fill="#FFFFFF" font-size="15" font-weight="700" text-anchor="middle">Start cooking</text>`],
    [`<text x="305" y="804" fill="#2E7D5B" font-size="12.5" font-weight="700" text-anchor="middle">cooked ✓</text>`,
      `<text x="300" y="804" fill="#2E7D5B" font-size="12.5" font-weight="700" text-anchor="middle">cooked</text>` + I("FaCheck", 330, 800, 10, "#2E7D5B")],
  ],
};

let total = 0, misses = 0;
for (const [file, reps] of Object.entries(files)) {
  const fp = path.join(DIR, file);
  let svg = fs.readFileSync(fp, "utf8");
  for (const [find, repl] of reps) {
    if (!svg.includes(find)) { console.warn("  MISS in " + file + ": " + find.slice(0, 60)); misses++; continue; }
    svg = svg.replace(find, repl); total++;
  }
  fs.writeFileSync(fp, svg);
  console.log("updated " + file);
}
console.log(`\nDone: ${total} replacements, ${misses} misses.`);
