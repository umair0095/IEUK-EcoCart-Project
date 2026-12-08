// Generates wireframes/2-receipt-review.svg — the post-scan "review & confirm extracted items" screen.
const React = require("react");
const RD = require("react-dom/server");
const fa = require("react-icons/fa6");
const fs = require("fs");
const path = require("path");

const cache = {};
function dat(n){ if(cache[n]) return cache[n]; const C=fa[n]; if(!C) throw new Error("miss "+n);
  const s=RD.renderToStaticMarkup(React.createElement(C));
  const vb=s.match(/viewBox="([\d.\s-]+)"/)[1].trim().split(/\s+/).map(Number);
  const p=[...s.matchAll(/<path[^>]*\bd="([^"]+)"/g)].map(m=>m[1]);
  return cache[n]={w:vb[2],h:vb[3],paths:p};
}
function I(n,cx,cy,size,color){ const d=dat(n); const s=size/Math.max(d.w,d.h);
  const tx=(cx-d.w*s/2).toFixed(2), ty=(cy-d.h*s/2).toFixed(2);
  return `<g transform="translate(${tx},${ty}) scale(${s.toFixed(4)})">`+
    d.paths.map(dd=>`<path d="${dd}" fill="${color}"/>`).join("")+`</g>`;
}

const GREEN="#2E7D5B", INK="#11241C", META="#8A938C", STROKE="#EAE8E1", AMBER="#B97D14";

// editable item row (white card)
function row(y,name,meta,price,icon,chipFill,iconColor){
  return `
    <rect x="0" y="${y}" width="334" height="54" rx="12" fill="#FFFFFF" stroke="${STROKE}"/>
    <rect x="12" y="${y+10}" width="34" height="34" rx="9" fill="${chipFill}"/>
    ${I(icon,29,y+27,18,iconColor)}
    <text x="56" y="${y+24}" fill="${INK}" font-size="14" font-weight="600">${name}</text>
    <text x="56" y="${y+42}" fill="${META}" font-size="11">${meta}</text>
    <text x="300" y="${y+33}" fill="${INK}" font-size="13" font-weight="700" text-anchor="end">${price}</text>
    ${I("FaPenToSquare",320,y+27,14,"#B6BEB8")}`;
}

const svg = `<svg width="390" height="844" viewBox="0 0 390 844" xmlns="http://www.w3.org/2000/svg" font-family="Helvetica, Arial, sans-serif">
  <!-- Phone frame -->
  <rect x="0" y="0" width="390" height="844" rx="40" fill="#11241C"/>
  <rect x="6" y="6" width="378" height="832" rx="34" fill="#F7F6F1"/>

  <!-- Status bar -->
  <text x="28" y="38" fill="#1B4D3E" font-size="13" font-weight="700">9:41</text>
  <rect x="332" y="27" width="22" height="11" rx="2" fill="none" stroke="#1B4D3E" stroke-width="1.2"/>
  <rect x="334" y="29" width="15" height="7" rx="1" fill="#1B4D3E"/>
  <circle cx="312" cy="33" r="2.4" fill="#1B4D3E"/><circle cx="304" cy="33" r="2.4" fill="#1B4D3E"/><circle cx="296" cy="33" r="2.4" fill="#1B4D3E"/>

  <!-- Header -->
  <circle cx="36" cy="74" r="16" fill="#FFFFFF" stroke="#E2E0D8"/>
  ${I("FaChevronLeft",36,74,12,"#11241C")}
  <text x="64" y="81" fill="#11241C" font-size="22" font-weight="700">Review items</text>

  <!-- Progress (step 2 of 3) -->
  <rect x="28" y="98" width="80" height="6" rx="3" fill="#2E7D5B"/>
  <rect x="114" y="98" width="80" height="6" rx="3" fill="#2E7D5B"/>
  <rect x="200" y="98" width="80" height="6" rx="3" fill="#E2E0D8"/>
  <text x="28" y="126" fill="#2E7D5B" font-size="12" font-weight="700">STEP 2 OF 3 · REVIEW</text>

  <!-- Receipt summary -->
  <rect x="28" y="138" width="334" height="56" rx="14" fill="#EAF6F0" stroke="#CDE8DB"/>
  <circle cx="58" cy="166" r="17" fill="#2E7D5B"/>
  ${I("FaReceipt",58,166,17,"#FFFFFF")}
  <text x="86" y="161" fill="#11241C" font-size="13.5" font-weight="700">Fresh Mart · 16 Jun 2026</text>
  <text x="86" y="180" fill="#5C6B63" font-size="11.5">Read straight from your receipt</text>
  <text x="346" y="161" fill="#1B4D3E" font-size="13" font-weight="700" text-anchor="end">8 items</text>
  <text x="346" y="180" fill="#5C6B63" font-size="11.5" text-anchor="end">£24.60</text>

  <!-- Helper -->
  <text x="28" y="222" fill="#8A938C" font-size="11.5">Tap any item to fix the name, quantity or category before saving.</text>

  <g transform="translate(28,232)">
    ${row(0,"Spinach (bag)","Fresh produce · 1","£1.20","FaLeaf","#E7F2EC","#2E7D5B")}
    ${row(64,"Chicken thighs","Chilled meat · 500g","£3.50","FaDrumstickBite","#F6E7DF","#C26B3E")}
    ${row(128,"Whole milk","Dairy · 2L","£1.45","FaBottleWater","#E6EEF5","#5E86A8")}
    ${row(192,"Wholemeal bread","Bakery · 1","£1.10","FaBreadSlice","#FBF1DC","#C0883C")}

    <!-- low-confidence row with AI suggestion -->
    <rect x="0" y="256" width="334" height="76" rx="12" fill="#FCF6E8" stroke="#E9D8A8"/>
    <rect x="12" y="266" width="34" height="34" rx="9" fill="#FBEFD0"/>
    ${I("FaTriangleExclamation",29,283,17,"#B97D14")}
    <text x="56" y="282" fill="#11241C" font-size="14" font-weight="600">Tomatos</text>
    <rect x="128" y="270" width="92" height="18" rx="9" fill="#F3E2B5"/>
    <text x="174" y="283" fill="#8A6A12" font-size="10" font-weight="700" text-anchor="middle">Low confidence</text>
    <text x="300" y="284" fill="#11241C" font-size="13" font-weight="700" text-anchor="end">£0.90</text>
    <!-- suggestion chip -->
    <rect x="56" y="298" width="196" height="22" rx="11" fill="#FFFFFF" stroke="#E9D8A8"/>
    ${I("FaWandMagicSparkles",69,309,11,"#2E7D5B")}
    <text x="82" y="313" fill="#3A463F" font-size="11">Did you mean <tspan font-weight="700">Tomatoes</tspan>?</text>
    <rect x="258" y="298" width="64" height="22" rx="11" fill="#2E7D5B"/>
    ${I("FaCheck",270,309,10,"#FFFFFF")}
    <text x="283" y="313" fill="#FFFFFF" font-size="11" font-weight="700">Fix</text>

    <!-- non-food line auto-excluded -->
    <rect x="0" y="342" width="334" height="48" rx="12" fill="#F2F1EC" stroke="#E6E4DD"/>
    <rect x="12" y="349" width="34" height="34" rx="9" fill="#E7E5DD"/>
    ${I("FaBagShopping",29,366,16,"#9AA39C")}
    <text x="56" y="362" fill="#6B736C" font-size="14" font-weight="600">Carrier bag</text>
    <text x="56" y="379" fill="#9AA39C" font-size="11">Non-food — automatically skipped</text>
    ${I("FaXmark",312,366,13,"#9AA39C")}
  </g>

  <!-- Footer note -->
  <text x="195" y="650" fill="#8A938C" font-size="11" text-anchor="middle">Estimated expiry dates are added automatically when you save.</text>

  <!-- Sticky CTA -->
  <rect x="6" y="676" width="378" height="162" fill="#F7F6F1"/>
  <line x1="28" y1="676" x2="362" y2="676" stroke="#ECEAE2"/>
  <rect x="28" y="700" width="334" height="54" rx="27" fill="#2E7D5B"/>
  ${I("FaCheck",98,727,15,"#FFFFFF")}
  <text x="214" y="732" fill="#FFFFFF" font-size="15" font-weight="700" text-anchor="middle">Add 8 items to My Kitchen</text>
  ${I("FaPlus",126,780,11,"#2E7D5B")}
  <text x="214" y="784" fill="#2E7D5B" font-size="12.5" font-weight="700" text-anchor="middle">Add an item manually</text>
</svg>
`;

const out = path.join(process.env.HOME, "Downloads/IEUK-EcoCart-Project/wireframes/2-receipt-review.svg");
fs.writeFileSync(out, svg);
console.log("wrote " + out);
