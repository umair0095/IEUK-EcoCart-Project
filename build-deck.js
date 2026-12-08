const pptxgen = require("pptxgenjs");
const React = require("react");
const ReactDOMServer = require("react-dom/server");
const sharp = require("sharp");
const fa = require("react-icons/fa");

// ---------- palette ----------
const INK="11241C", FOREST="1B4D3E", GREEN="2E7D5B", MOSS="7FD1A8",
      MOSSLT="BFE9D4", CREAM="F7F6F1", WHITE="FFFFFF", AMBER="E8A317",
      RED="E5484D", GREY="5C6B63", CARD="EAF6F0", LINEC="CFE3D8", DARKCARD="17362B";
const HF="Cambria", BF="Calibri";

// ---------- icon cache ----------
const iconCache = {};
async function ico(Comp, color, size=256){
  const key = Comp.name+color;
  if(iconCache[key]) return iconCache[key];
  const svg = ReactDOMServer.renderToStaticMarkup(React.createElement(Comp,{color,size:String(size)}));
  const png = await sharp(Buffer.from(svg)).png().toBuffer();
  return iconCache[key] = "image/png;base64,"+png.toString("base64");
}
const hx = c => "#"+c;

const pres = new pptxgen();
pres.defineLayout({ name:"W", width:13.333, height:7.5 });
pres.layout = "W";
pres.author = "EcoCart Product";
pres.title = "Pantry Pilot — Strategic Pitch";
const W=13.333, H=7.5;

const mkShadow = (o={}) => ({type:"outer",color:"0B1813",blur:o.blur||9,offset:o.offset||3,angle:o.angle||90,opacity:o.opacity||0.16});

// helpers
function pageNum(s,n){ s.addText(`${n} / 10`,{x:W-1.3,y:H-0.45,w:1.0,h:0.3,fontSize:9,color:GREY,align:"right",fontFace:BF}); }
function kicker(s,t,color){ s.addText(t.toUpperCase(),{x:0.7,y:0.5,w:11,h:0.35,fontSize:12,bold:true,color:color||GREEN,charSpacing:3,fontFace:BF}); }
function title(s,t,color){ s.addText(t,{x:0.7,y:0.82,w:12,h:0.8,fontSize:32,bold:true,color:color||INK,fontFace:HF}); }
function card(s,x,y,w,h,fill){ s.addShape(pres.shapes.ROUNDED_RECTANGLE,{x,y,w,h,rectRadius:0.09,fill:{color:fill||WHITE},line:{color:LINEC,width:1},shadow:mkShadow()}); }

async function build(){

// ================= SLIDE 1 — TITLE =================
let s = pres.addSlide(); s.background={color:INK};
// soft accent blobs
s.addShape(pres.shapes.OVAL,{x:9.6,y:-2.0,w:6.5,h:6.5,fill:{color:FOREST}});
s.addShape(pres.shapes.OVAL,{x:11.2,y:3.6,w:4.6,h:4.6,fill:{color:"153A2E"}});
s.addShape(pres.shapes.OVAL,{x:-1.6,y:5.0,w:4.2,h:4.2,fill:{color:"153A2E"}});
// brand
s.addImage({data:await ico(fa.FaLeaf,hx(MOSS)),x:0.85,y:0.7,w:0.42,h:0.42});
s.addText("EcoCart",{x:1.38,y:0.66,w:4,h:0.5,fontSize:20,bold:true,color:WHITE,fontFace:HF});
s.addText("STRATEGIC PITCH · TO THE FOUNDERS",{x:0.9,y:2.35,w:10,h:0.4,fontSize:13,bold:true,color:MOSS,charSpacing:3,fontFace:BF});
s.addText("Pantry Pilot",{x:0.82,y:2.7,w:11.5,h:1.5,fontSize:74,bold:true,color:WHITE,fontFace:HF});
s.addText("Scan the receipt. Skip the waste. Cook what you already have.",
  {x:0.9,y:4.25,w:11,h:0.6,fontSize:22,italic:true,color:MOSSLT,fontFace:HF});
s.addText([
  {text:"A Generative-AI feature that turns grocery receipts into a live kitchen ",options:{}},
  {text:"inventory and budget-friendly, use-it-first recipes.",options:{}}
],{x:0.9,y:5.1,w:10.8,h:0.7,fontSize:15,color:"AFC9BC",fontFace:BF});
s.addText([
  {text:"Umair Saleem  ·  Product Analyst  ·  ",options:{color:MOSS,bold:true}},
  {text:"Product Strategy Portfolio  ·  17 June 2026",options:{color:"8FB5A4"}}
],{x:0.9,y:6.55,w:11,h:0.4,fontSize:13,fontFace:BF});

// ================= SLIDE 2 — EXECUTIVE SUMMARY =================
s = pres.addSlide(); s.background={color:CREAM};
kicker(s,"Executive Summary"); title(s,"The loop that breaks after checkout");
pageNum(s,2);
s.addText([
  {text:"EcoCart already helps people capture what they buy — but value collapses after the shop. ",options:{}},
  {text:"Users forget what's in the fridge, food expires unseen, and money is thrown away. ",options:{bold:true,color:FOREST}},
  {text:"Pantry Pilot closes the loop from purchase to plate.",options:{bold:true,color:GREEN}},
],{x:0.7,y:1.75,w:12,h:0.9,fontSize:15.5,color:"2B3A33",fontFace:BF,lineSpacingMultiple:1.15});

const exec = [
  {ic:fa.FaExclamationTriangle,c:RED,t:"The problem",d:"A cost-of-living + food-waste squeeze. People buy, forget, and bin good food — wasting money and the planet's resources."},
  {ic:fa.FaMagic,c:GREEN,t:"The solution",d:"Scan any receipt → auto-build an inventory with estimated expiry → AI recipes that prioritise what must be eaten first."},
  {ic:fa.FaUsers,c:FOREST,t:"Who it serves",d:"Sarah, a time-poor parent who needs quick, cheap, kid-friendly meals — and Liam, an eco-conscious student learning to cook."},
];
for(let i=0;i<3;i++){ const x=0.7+i*4.1; card(s,x,3.0,3.75,3.5);
  s.addShape(pres.shapes.OVAL,{x:x+0.32,y:3.32,w:0.78,h:0.78,fill:{color:exec[i].c}});
  s.addImage({data:await ico(exec[i].ic,hx(WHITE)),x:x+0.5,y:3.5,w:0.42,h:0.42});
  s.addText(exec[i].t,{x:x+0.32,y:4.25,w:3.1,h:0.4,fontSize:18,bold:true,color:INK,fontFace:HF});
  s.addText(exec[i].d,{x:x+0.32,y:4.7,w:3.15,h:1.6,fontSize:13,color:"3A463F",fontFace:BF,valign:"top",lineSpacingMultiple:1.08});
}

// ================= SLIDE 3 — THE PROBLEM (Voice of the User) =================
s = pres.addSlide(); s.background={color:CREAM};
kicker(s,"The Problem",RED); title(s,"We didn't guess — users told us");
s.addText("Verbatim from EcoCart's latest UX research snapshot",{x:0.7,y:1.52,w:10,h:0.32,fontSize:13,italic:true,color:GREY,fontFace:BF});
pageNum(s,3);
const quotes=[
  {q:"I love tracking my spending, but my biggest issue is wasting food. I buy spinach, push it to the back of the fridge and find it ruined a week later. Help!",
   hl:"my biggest issue is wasting food", tag:"Expiry tracking & “eat soon” alerts", ic:fa.FaClock},
  {q:"Can you add a feature that tells me what to cook? Groceries are so expensive right now — I just want to use what I already have.",
   hl:"use what I already have", tag:"AI use-it-first recipes", ic:fa.FaUtensils},
  {q:"I'd love to scan my receipts, but I'm worried about my data. Does EcoCart sell purchasing habits to advertisers?",
   hl:"worried about my data", tag:"Privacy by design", ic:fa.FaShieldAlt},
];
for(let i=0;i<3;i++){ const x=0.7+i*4.1; card(s,x,2.0,3.75,2.98);
  s.addText("★ ★ ★ ★",{x:x+0.3,y:2.22,w:2.5,h:0.3,fontSize:13,color:AMBER,fontFace:BF,charSpacing:1});
  const q=quotes[i].q, hl=quotes[i].hl, idx=q.indexOf(hl);
  s.addText([
    {text:"“"+q.slice(0,idx),options:{color:"2B3A33"}},
    {text:hl,options:{color:"1B2D24",bold:true,highlight:"FCEF9B"}},
    {text:q.slice(idx+hl.length)+"”",options:{color:"2B3A33"}},
  ],{x:x+0.3,y:2.58,w:3.15,h:1.72,fontSize:12,fontFace:BF,valign:"top",lineSpacingMultiple:1.12});
  s.addImage({data:await ico(quotes[i].ic,hx(GREEN)),x:x+0.3,y:4.46,w:0.28,h:0.28});
  s.addText("→ "+quotes[i].tag,{x:x+0.66,y:4.43,w:2.85,h:0.42,fontSize:11.5,bold:true,color:GREEN,fontFace:BF,valign:"middle"});
}
// insight band
s.addShape(pres.shapes.ROUNDED_RECTANGLE,{x:0.7,y:5.22,w:11.93,h:1.55,rectRadius:0.1,fill:{color:FOREST},shadow:mkShadow()});
s.addImage({data:await ico(fa.FaLightbulb,hx(MOSS)),x:1.1,y:5.58,w:0.5,h:0.5});
s.addText("The real problem isn't shopping — it's the gap between buying and cooking.",
  {x:1.8,y:5.42,w:10.7,h:0.5,fontSize:18,bold:true,color:WHITE,fontFace:HF});
s.addText([
  {text:"All three point to one loop:  ",options:{color:MOSSLT}},
  {text:"see what you own  →  know what to cook  →  trust the app with the data.",options:{bold:true,color:WHITE}},
],{x:1.8,y:5.98,w:10.7,h:0.7,fontSize:13.5,fontFace:BF});

// ================= SLIDE 4 — THE SOLUTION =================
s = pres.addSlide(); s.background={color:CREAM};
kicker(s,"The Solution"); title(s,"Three taps: Scan → Track → Cook");
pageNum(s,4);
const steps=[
  {ic:fa.FaReceipt,t:"1 · Scan",d:"Snap a paper receipt or import a digital one. AI extracts every item — no manual typing.",img:"exports/1-receipt-scan.png"},
  {ic:fa.FaClock,t:"2 · Track",d:"A live “My Kitchen” with estimated expiry dates and colour-coded “eat soon” warnings.",img:"exports/3-inventory.png"},
  {ic:fa.FaUtensils,t:"3 · Cook",d:"Personalised, budget-friendly recipes that use what's expiring first — filtered by time & taste.",img:"exports/4-recipes.png"},
];
for(let i=0;i<3;i++){ const x=0.7+i*4.1; card(s,x,1.85,3.75,4.95);
  // phone thumbnail
  s.addImage({path:steps[i].img,x:x+1.21,y:2.05,h:2.45,w:2.45*0.462});
  s.addShape(pres.shapes.OVAL,{x:x+0.32,y:4.6,w:0.6,h:0.6,fill:{color:GREEN}});
  s.addImage({data:await ico(steps[i].ic,hx(WHITE)),x:x+0.45,y:4.73,w:0.34,h:0.34});
  s.addText(steps[i].t,{x:x+1.0,y:4.6,w:2.6,h:0.55,fontSize:20,bold:true,color:INK,fontFace:HF,valign:"middle"});
  s.addText(steps[i].d,{x:x+0.33,y:5.35,w:3.15,h:1.3,fontSize:13,color:"3A463F",fontFace:BF,valign:"top",lineSpacingMultiple:1.1});
  if(i<2) s.addText("→",{x:x+3.78,y:3.6,w:0.34,h:0.6,fontSize:26,bold:true,color:MOSS,align:"center"});
}

// ================= SLIDE 5 — PERSONAS =================
s = pres.addSlide(); s.background={color:CREAM};
kicker(s,"Who We Serve"); title(s,"One feature, two very different wins");
pageNum(s,5);
const ppl=[
  {ic:fa.FaUserClock,name:"Sarah, 32",role:"Working parent",accent:GREEN,
   pains:["Time-poor & budget-conscious","Wants ≤30-min meals her kids will eat"],
   wins:["One-tap scanning fits a hectic week","Budget + kid-friendly recipe filters","Sees money saved from less waste"]},
  {ic:fa.FaLeaf,name:"Liam, 20",role:"University student",accent:FOREST,
   pains:["Hates the impact of food waste","Beginner cook, low meal intuition"],
   wins:["“Eat soon” nudges prevent waste","AI invents meals from leftovers","Step-by-step, confidence-building recipes"]},
];
for(let i=0;i<2;i++){ const x=0.7+i*6.15; const p=ppl[i]; card(s,x,1.85,5.78,4.95);
  s.addShape(pres.shapes.OVAL,{x:x+0.4,y:2.2,w:0.95,h:0.95,fill:{color:p.accent}});
  s.addImage({data:await ico(p.ic,hx(WHITE)),x:x+0.62,y:2.42,w:0.51,h:0.51});
  s.addText(p.name,{x:x+1.55,y:2.24,w:4,h:0.5,fontSize:24,bold:true,color:INK,fontFace:HF});
  s.addText(p.role,{x:x+1.57,y:2.74,w:4,h:0.35,fontSize:14,color:p.accent,bold:true,fontFace:BF});
  s.addText("NEEDS & FRUSTRATIONS",{x:x+0.42,y:3.35,w:5,h:0.3,fontSize:11,bold:true,color:GREY,charSpacing:2,fontFace:BF});
  s.addText(p.pains.map((t,j)=>({text:t,options:{bullet:{code:"2022",indent:14},color:"3A463F",breakLine:true,paraSpaceAfter:4}})),
    {x:x+0.42,y:3.65,w:5.1,h:0.95,fontSize:13.5,fontFace:BF});
  s.addText("HOW PANTRY PILOT HELPS",{x:x+0.42,y:4.72,w:5,h:0.3,fontSize:11,bold:true,color:p.accent,charSpacing:2,fontFace:BF});
  for(let j=0;j<p.wins.length;j++){
    s.addImage({data:await ico(fa.FaCheckCircle,hx(GREEN)),x:x+0.45,y:5.06+j*0.5,w:0.26,h:0.26});
    s.addText(p.wins[j],{x:x+0.82,y:5.0+j*0.5,w:4.8,h:0.42,fontSize:13.5,color:"2B3A33",fontFace:BF,valign:"middle"});
  }
}

// ================= SLIDE 6 — COMPETITOR ANALYSIS =================
s = pres.addSlide(); s.background={color:CREAM};
kicker(s,"Competitor Analysis"); title(s,"Others do pieces. We close the loop.");
pageNum(s,6);
const cols=["Receipt\nauto-capture","AI expiry\ntracking","Use-it-first\nAI recipes","Budget\nfocus","Beginner\nguidance"];
const rows=[
  {n:"Pantry Pilot (EcoCart)",v:[1,1,1,1,1],hl:true},
  {n:"Samsung Food (Whisk)",v:[0,0,0.5,0.5,0.5]},
  {n:"Mealime",v:[0,0,0,1,0.5]},
  {n:"Kitche / NoWaste",v:[0.5,1,0,0,0]},
  {n:"Too Good To Go",v:[0,0,0,1,0]},
];
const tx=0.7, ty=1.95, nameW=3.5, cW=(12.63-nameW)/5, rH=0.74;
// header
s.addText("",{x:tx,y:ty,w:nameW,h:rH});
for(let c=0;c<5;c++) s.addText(cols[c],{x:tx+nameW+c*cW,y:ty,w:cW,h:rH,fontSize:11.5,bold:true,color:FOREST,align:"center",valign:"middle",fontFace:BF});
for(let r=0;r<rows.length;r++){ const y=ty+rH+r*rH; const hl=rows[r].hl;
  s.addShape(pres.shapes.ROUNDED_RECTANGLE,{x:tx,y:y+0.05,w:12.63,h:rH-0.1,rectRadius:0.05,fill:{color:hl?FOREST:WHITE},line:{color:hl?FOREST:LINEC,width:1},shadow:hl?mkShadow():undefined});
  s.addText(rows[r].n,{x:tx+0.25,y:y,w:nameW-0.3,h:rH,fontSize:14,bold:hl,color:hl?WHITE:INK,valign:"middle",fontFace:hl?HF:BF});
  for(let c=0;c<5;c++){ const v=rows[r].v[c]; const cx=tx+nameW+c*cW;
    let mark=v===1?"●":v===0.5?"◐":"—"; let col=v===1?(hl?MOSS:GREEN):v===0.5?AMBER:(hl?"5E8472":"C2CCC6");
    s.addText(mark,{x:cx,y:y,w:cW,h:rH,fontSize:v===0?14:18,bold:true,color:col,align:"center",valign:"middle"});
  }
}
s.addText([
  {text:"Our wedge:  ",options:{bold:true,color:GREEN}},
  {text:"receipt-first capture means zero manual logging — then we're the only one that turns it into ",options:{color:"3A463F"}},
  {text:"generative, use-it-first recipes.",options:{bold:true,color:FOREST}},
],{x:0.7,y:ty+rH*6+0.18,w:12.6,h:0.5,fontSize:13.5,fontFace:BF});
s.addText("● full   ◐ partial   — none",{x:0.7,y:7.02,w:6,h:0.3,fontSize:10,color:GREY,fontFace:BF});

// ================= SLIDE 7 — TECH ECOSYSTEM MAP =================
s = pres.addSlide(); s.background={color:INK};
kicker(s,"Technical Ecosystem Map",MOSS);
s.addText("A lean, cloud-native stack a startup can ship",{x:0.7,y:0.82,w:12,h:0.8,fontSize:30,bold:true,color:WHITE,fontFace:HF});
pageNum(s,7);
// pipeline blocks
const pipe=[
  {ic:fa.FaMobileAlt,t:"Mobile App",d:"iOS / Android\n(React Native)"},
  {ic:fa.FaCamera,t:"Receipt Capture",d:"Camera + digital\nimport"},
  {ic:fa.FaFileAlt,t:"OCR + Parsing",d:"Cloud Vision /\nAWS Textract"},
  {ic:fa.FaMagic,t:"Recipe AI",d:"Claude LLM + RAG\nover recipe DB"},
];
const py=2.15, bw=2.72, bh=1.6, gap=0.45; let bx=0.7;
for(let i=0;i<pipe.length;i++){ const x=0.7+i*(bw+gap);
  s.addShape(pres.shapes.ROUNDED_RECTANGLE,{x,y:py,w:bw,h:bh,rectRadius:0.08,fill:{color:DARKCARD},line:{color:"2E6B53",width:1}});
  s.addShape(pres.shapes.OVAL,{x:x+0.22,y:py+0.24,w:0.6,h:0.6,fill:{color:GREEN}});
  s.addImage({data:await ico(pipe[i].ic,hx(WHITE)),x:x+0.36,y:py+0.38,w:0.32,h:0.32});
  s.addText(pipe[i].t,{x:x+0.95,y:py+0.22,w:bw-1,h:0.55,fontSize:14.5,bold:true,color:WHITE,fontFace:HF,valign:"middle"});
  s.addText(pipe[i].d,{x:x+0.24,y:py+0.92,w:bw-0.45,h:0.6,fontSize:11.5,color:MOSSLT,fontFace:BF,valign:"top"});
  if(i<pipe.length-1) s.addText("→",{x:x+bw,y:py+0.45,w:gap,h:0.7,fontSize:24,bold:true,color:MOSS,align:"center"});
}
// data layer
const dy=4.25;
const dl=[
  {ic:fa.FaClock,t:"Expiry Engine",d:"FoodKeeper-style category data + rules"},
  {ic:fa.FaDatabase,t:"Inventory DB",d:"Postgres — structured items per user"},
  {ic:fa.FaStream,t:"Vector / Recipe Store",d:"Embeddings for relevant recipe retrieval"},
];
for(let i=0;i<3;i++){ const x=0.7+i*4.16;
  s.addShape(pres.shapes.ROUNDED_RECTANGLE,{x,y:dy,w:3.9,h:1.25,rectRadius:0.08,fill:{color:DARKCARD},line:{color:"2E6B53",width:1}});
  s.addImage({data:await ico(dl[i].ic,hx(MOSS)),x:x+0.25,y:dy+0.27,w:0.4,h:0.4});
  s.addText(dl[i].t,{x:x+0.8,y:dy+0.18,w:3,h:0.5,fontSize:14,bold:true,color:WHITE,fontFace:HF,valign:"middle"});
  s.addText(dl[i].d,{x:x+0.8,y:dy+0.66,w:2.95,h:0.5,fontSize:11,color:MOSSLT,fontFace:BF});
}
// cross-cutting
s.addShape(pres.shapes.ROUNDED_RECTANGLE,{x:0.7,y:5.85,w:11.93,h:1.05,rectRadius:0.08,fill:{color:FOREST}});
s.addText("CROSS-CUTTING",{x:0.95,y:6.05,w:2,h:0.3,fontSize:10.5,bold:true,color:MOSS,charSpacing:2,fontFace:BF});
const cc=[[fa.FaLock,"Encryption & privacy layer"],[fa.FaBell,"Push notifications"],[fa.FaChartLine,"Product analytics"],[fa.FaCloud,"Serverless cloud (AWS / GCP)"]];
for(let i=0;i<4;i++){ const x=0.95+i*2.92;
  s.addImage({data:await ico(cc[i][0],hx(MOSSLT)),x,y:6.4,w:0.3,h:0.3});
  s.addText(cc[i][1],{x:x+0.38,y:6.36,w:2.6,h:0.4,fontSize:11.5,color:WHITE,fontFace:BF,valign:"middle"});
}

// ================= SLIDE 8 — DATA & PRIVACY =================
s = pres.addSlide(); s.background={color:CREAM};
kicker(s,"Data & Privacy Strategy",FOREST); title(s,"Purchase data is sensitive — so trust is the product");
pageNum(s,8);
const pri=[
  {ic:fa.FaCompressArrowsAlt,t:"Collect less",d:"Raw receipt images are deleted right after extraction. We store structured items, not photos."},
  {ic:fa.FaLock,t:"Protect by default",d:"Encryption in transit & at rest; personal identifiers tokenised and access-controlled."},
  {ic:fa.FaUserShield,t:"User in control",d:"Explicit opt-in for AI personalisation, granular toggles, and one-tap “delete my data” (GDPR erasure)."},
  {ic:fa.FaRobot,t:"Responsible AI",d:"Personal details are stripped before any data reaches the AI. We use an enterprise LLM with zero retention — purchases never train shared models, and are never sold."},
];
for(let i=0;i<4;i++){ const x=0.7+(i%2)*6.15, y=1.85+Math.floor(i/2)*2.45; card(s,x,y,5.78,2.2);
  s.addShape(pres.shapes.OVAL,{x:x+0.35,y:y+0.42,w:0.85,h:0.85,fill:{color:FOREST}});
  s.addImage({data:await ico(pri[i].ic,hx(WHITE)),x:x+0.56,y:y+0.63,w:0.43,h:0.43});
  s.addText(pri[i].t,{x:x+1.45,y:y+0.42,w:4.1,h:0.5,fontSize:18,bold:true,color:INK,fontFace:HF,valign:"middle"});
  s.addText(pri[i].d,{x:x+1.45,y:y+0.92,w:4.15,h:1.1,fontSize:13,color:"3A463F",fontFace:BF,valign:"top",lineSpacingMultiple:1.08});
}

// ================= SLIDE 9 — GO TO MARKET =================
s = pres.addSlide(); s.background={color:CREAM};
kicker(s,"Go-To-Market & Rollout"); title(s,"Land with the believers, then scale the habit");
pageNum(s,9);
const phases=[
  {p:"PHASE 1 · 0–3 mo",t:"Closed beta",c:GREEN,d:["Recruit from eco & parenting communities (Reddit, Facebook groups)","Tight feedback loop on scan accuracy & recipe quality","Goal: prove the food-waste KPI"]},
  {p:"PHASE 2 · 3–6 mo",t:"Public freemium launch",c:FOREST,d:["App Store optimisation + TikTok/IG food-waste & budget content","Referral: “rescue food together” invites","PR hook: “£X saved from the bin”"]},
  {p:"PHASE 3 · 6 mo+",t:"Scale & partner",c:INK,d:["Supermarket loyalty integrations for auto-receipts","Influencer & sustainability brand partnerships","Premium tier: meal planning & multi-store"]},
];
for(let i=0;i<3;i++){ const x=0.7+i*4.1; card(s,x,1.85,3.75,3.4);
  s.addText(phases[i].p,{x:x+0.3,y:2.1,w:3.2,h:0.3,fontSize:11,bold:true,color:phases[i].c,charSpacing:1.5,fontFace:BF});
  s.addText(phases[i].t,{x:x+0.3,y:2.42,w:3.2,h:0.5,fontSize:19,bold:true,color:INK,fontFace:HF});
  s.addText(phases[i].d.map(t=>({text:t,options:{bullet:{code:"2022",indent:14},color:"3A463F",breakLine:true,paraSpaceAfter:7}})),
    {x:x+0.3,y:3.05,w:3.2,h:2.05,fontSize:12.5,fontFace:BF,valign:"top"});
}
// monetisation band
s.addShape(pres.shapes.ROUNDED_RECTANGLE,{x:0.7,y:5.5,w:11.93,h:1.35,rectRadius:0.09,fill:{color:FOREST},shadow:mkShadow()});
s.addImage({data:await ico(fa.FaBullhorn,hx(MOSS)),x:1.05,y:5.85,w:0.5,h:0.5});
s.addText("Model: free core drives the habit; Premium (unlimited AI recipes, meal planning, multi-store) converts power users.",
  {x:1.75,y:5.6,w:10.8,h:0.6,fontSize:14.5,bold:true,color:WHITE,fontFace:HF,valign:"middle"});
s.addText("Adoption hook differs by persona — Sarah hears “stop binning money”; Liam hears “build a zero-waste kitchen.”",
  {x:1.75,y:6.18,w:10.8,h:0.5,fontSize:12.5,italic:true,color:MOSSLT,fontFace:BF,valign:"middle"});

// ================= SLIDE 10 — KPIs, ROADMAP & ASK =================
s = pres.addSlide(); s.background={color:INK};
s.addShape(pres.shapes.OVAL,{x:10.6,y:-2.2,w:6,h:6,fill:{color:FOREST}});
kicker(s,"Measure · Roadmap · The Ask",MOSS);
s.addText("Greenlight the MVP",{x:0.7,y:0.82,w:12,h:0.8,fontSize:32,bold:true,color:WHITE,fontFace:HF});
pageNum(s,10);
// KPIs
s.addText("SUCCESS METRICS",{x:0.7,y:1.85,w:6,h:0.3,fontSize:12,bold:true,color:MOSS,charSpacing:2,fontFace:BF});
const kpi=[["≥70%","items eaten, not binned  (North Star)"],["≥25%","recipe activation rate"],["≥40%","scan again within 4 weeks"]];
for(let i=0;i<3;i++){ const y=2.25+i*1.0;
  s.addShape(pres.shapes.ROUNDED_RECTANGLE,{x:0.7,y,w:5.85,h:0.85,rectRadius:0.08,fill:{color:DARKCARD},line:{color:"2E6B53",width:1}});
  s.addText(kpi[i][0],{x:0.9,y,w:1.7,h:0.85,fontSize:24,bold:true,color:MOSS,align:"center",valign:"middle",fontFace:HF});
  s.addText(kpi[i][1],{x:2.7,y,w:3.7,h:0.85,fontSize:13.5,color:WHITE,valign:"middle",fontFace:BF});
}
// roadmap
s.addText("ROADMAP",{x:6.95,y:1.85,w:6,h:0.3,fontSize:12,bold:true,color:MOSS,charSpacing:2,fontFace:BF});
const rm=[["NOW","Scan → inventory → AI recipes (MVP)"],["NEXT","Loyalty auto-receipts · meal planning"],["LATER","Auto shopping lists · sustainability score"]];
for(let i=0;i<3;i++){ const y=2.25+i*1.0;
  s.addShape(pres.shapes.OVAL,{x:6.95,y:y+0.12,w:0.6,h:0.6,fill:{color:GREEN}});
  s.addText(`${i+1}`,{x:6.95,y:y+0.12,w:0.6,h:0.6,fontSize:18,bold:true,color:WHITE,align:"center",valign:"middle",fontFace:HF});
  s.addText(rm[i][0],{x:7.75,y:y+0.02,w:4.8,h:0.35,fontSize:13,bold:true,color:MOSS,fontFace:BF});
  s.addText(rm[i][1],{x:7.75,y:y+0.36,w:5.0,h:0.5,fontSize:13,color:WHITE,fontFace:BF,valign:"top"});
}
// the ask
s.addShape(pres.shapes.ROUNDED_RECTANGLE,{x:0.7,y:5.55,w:11.93,h:1.4,rectRadius:0.1,fill:{color:GREEN},shadow:mkShadow()});
s.addImage({data:await ico(fa.FaRocket,hx(WHITE)),x:1.1,y:5.95,w:0.55,h:0.55});
s.addText([
  {text:"The ask:  ",options:{bold:true,color:WHITE}},
  {text:"approve a focused MVP — a small squad for one quarter and a beta cohort — to validate the food-waste loop before we scale.",options:{color:"EAF6F0"}},
],{x:1.85,y:5.7,w:10.7,h:1.1,fontSize:16,fontFace:HF,valign:"middle"});

await pres.writeFile({fileName: process.argv[2] || "EcoCart-Deck.pptx"});
console.log("deck written");
}
build().catch(e=>{console.error(e);process.exit(1);});
