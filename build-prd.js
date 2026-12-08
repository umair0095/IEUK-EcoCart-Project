const fs = require("fs");
const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  AlignmentType, LevelFormat, HeadingLevel, BorderStyle, WidthType,
  ShadingType, Header, Footer, PageNumber, TabStopType, TabStopPosition,
} = require("docx");

const GREEN = "1B4D3E";
const GREEN2 = "2E7D5B";
const LIGHT = "EAF6F0";
const GREY = "5C6B63";
const border = { style: BorderStyle.SINGLE, size: 1, color: "CCD6CF" };
const borders = { top: border, bottom: border, left: border, right: border };
const CW = 9360; // content width, US Letter, 1" margins

// ---------- helpers ----------
const h1 = (t) => new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun(t)] });
const h2 = (t) => new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun(t)] });
const body = (t, opts = {}) =>
  new Paragraph({ spacing: { after: 120 }, children: [new TextRun({ text: t, ...opts })] });
const bullet = (t, bold = null) =>
  new Paragraph({
    numbering: { reference: "bullets", level: 0 },
    spacing: { after: 60 },
    children: bold
      ? [new TextRun({ text: bold, bold: true }), new TextRun(t)]
      : [new TextRun(t)],
  });

function cell(text, { w, head = false, bold = false, fill = null, items = null } = {}) {
  let children;
  if (items) {
    children = items.map(
      (it, i) =>
        new Paragraph({
          spacing: { after: i === items.length - 1 ? 0 : 40 },
          children: [new TextRun({ text: "• ", color: GREEN2, bold: true }), new TextRun({ text: it, size: 19 })],
        })
    );
  } else {
    children = [
      new Paragraph({
        spacing: { after: 0 },
        children: [new TextRun({ text, bold: head || bold, color: head ? "FFFFFF" : "222222", size: head ? 20 : 19 })],
      }),
    ];
  }
  return new TableCell({
    borders,
    width: { size: w, type: WidthType.DXA },
    shading: { fill: head ? GREEN : fill || "FFFFFF", type: ShadingType.CLEAR },
    margins: { top: 80, bottom: 80, left: 120, right: 120 },
    children,
  });
}

// ---------- User story block ----------
function story(n, title, role, action, benefit, persona, criteria) {
  const tag = new Table({
    width: { size: CW, type: WidthType.DXA },
    columnWidths: [CW],
    rows: [
      new TableRow({
        children: [
          new TableCell({
            borders: { left: { style: BorderStyle.SINGLE, size: 18, color: GREEN2 }, top: border, bottom: border, right: border },
            width: { size: CW, type: WidthType.DXA },
            shading: { fill: LIGHT, type: ShadingType.CLEAR },
            margins: { top: 120, bottom: 120, left: 160, right: 160 },
            children: [
              new Paragraph({
                spacing: { after: 60 },
                children: [
                  new TextRun({ text: `US-${n}  `, bold: true, color: GREEN, size: 22 }),
                  new TextRun({ text: title, bold: true, color: GREEN, size: 22 }),
                ],
              }),
              new Paragraph({
                spacing: { after: 0 },
                children: [
                  new TextRun({ text: "As a ", italics: true }),
                  new TextRun({ text: role, bold: true }),
                  new TextRun({ text: ", I want to ", italics: true }),
                  new TextRun({ text: action, bold: true }),
                  new TextRun({ text: " so that ", italics: true }),
                  new TextRun({ text: benefit, bold: true }),
                  new TextRun({ text: "." }),
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  });

  const out = [tag];
  out.push(new Paragraph({ spacing: { before: 80, after: 40 }, children: [new TextRun({ text: "Primary persona: ", bold: true, size: 19, color: GREY }), new TextRun({ text: persona, size: 19, color: GREY })] }));
  out.push(new Paragraph({ spacing: { after: 40 }, children: [new TextRun({ text: "Acceptance criteria", bold: true, size: 19 })] }));
  criteria.forEach((c) =>
    out.push(
      new Paragraph({
        numbering: { reference: "ac", level: 0 },
        spacing: { after: 50 },
        children: [
          new TextRun({ text: "Given ", bold: true, size: 19 }),
          new TextRun({ text: c.given + " ", size: 19 }),
          new TextRun({ text: "when ", bold: true, size: 19 }),
          new TextRun({ text: c.when + " ", size: 19 }),
          new TextRun({ text: "then ", bold: true, size: 19 }),
          new TextRun({ text: c.then, size: 19 }),
        ],
      })
    )
  );
  out.push(new Paragraph({ spacing: { after: 160 }, children: [] }));
  return out;
}

const doc = new Document({
  creator: "EcoCart Product Team",
  title: "EcoCart Pantry Pilot — PRD Excerpt",
  styles: {
    default: { document: { run: { font: "Arial", size: 21 }, paragraph: { spacing: { line: 276 } } } },
    paragraphStyles: [
      { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 30, bold: true, font: "Arial", color: GREEN },
        paragraph: { spacing: { before: 280, after: 140 }, outlineLevel: 0,
          border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: "BcD9CC", space: 4 } } } },
      { id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 24, bold: true, font: "Arial", color: GREEN2 },
        paragraph: { spacing: { before: 200, after: 100 }, outlineLevel: 1 } },
    ],
  },
  numbering: {
    config: [
      { reference: "bullets", levels: [{ level: 0, format: LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 460, hanging: 260 } } } }] },
      { reference: "ac", levels: [{ level: 0, format: LevelFormat.DECIMAL, text: "AC%1.", alignment: AlignmentType.LEFT, style: { run: { color: GREEN2, bold: true }, paragraph: { indent: { left: 620, hanging: 460 } } } }] },
    ],
  },
  sections: [{
    properties: { page: { size: { width: 12240, height: 15840 }, margin: { top: 1300, right: 1440, bottom: 1300, left: 1440 } } },
    headers: { default: new Header({ children: [new Paragraph({ tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }], border: { bottom: { style: BorderStyle.SINGLE, size: 4, color: "DDDDDD", space: 6 } }, children: [new TextRun({ text: "EcoCart · Pantry Pilot", bold: true, color: GREEN, size: 17 }), new TextRun({ text: "\tProduct Requirements Document (Excerpt)", color: GREY, size: 17 })] })] }) },
    footers: { default: new Footer({ children: [new Paragraph({ tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }], children: [new TextRun({ text: "Confidential — Internal draft", color: "999999", size: 16 }), new TextRun({ text: "\tPage ", color: "999999", size: 16 }), new TextRun({ children: [PageNumber.CURRENT], color: "999999", size: 16 })] })] }) },
    children: [
      // ---------- Title block ----------
      new Paragraph({ spacing: { after: 40 }, children: [new TextRun({ text: "Product Requirements Document — Excerpt", color: GREY, size: 20, bold: true })] }),
      new Paragraph({ spacing: { after: 80 }, children: [new TextRun({ text: "Pantry Pilot", bold: true, size: 52, color: GREEN })] }),
      new Paragraph({ spacing: { after: 200 }, children: [new TextRun({ text: "Scan-to-Recipe: turning grocery receipts into a zero-waste kitchen", italics: true, size: 24, color: GREEN2 })] }),

      new Table({
        width: { size: CW, type: WidthType.DXA }, columnWidths: [1700, 2980, 1700, 2980],
        rows: [
          new TableRow({ children: [ cell("Product area", { w: 1700, head: true }), cell("EcoCart mobile — AI features", { w: 2980 }), cell("Status", { w: 1700, head: true }), cell("Draft v1.0 · for review", { w: 2980 }) ] }),
          new TableRow({ children: [ cell("Author", { w: 1700, head: true }), cell("Umair Saleem · Product Analyst", { w: 2980 }), cell("Date", { w: 1700, head: true }), cell("17 June 2026", { w: 2980 }) ] }),
          new TableRow({ children: [ cell("Stakeholders", { w: 1700, head: true }), cell("Founders · Engineering · Design", { w: 2980 }), cell("Reviewers", { w: 1700, head: true }), cell("Eng Lead · UX Lead · Data/Privacy", { w: 2980 }) ] }),
        ],
      }),
      new Paragraph({ spacing: { after: 120 }, children: [] }),

      // ---------- Objective ----------
      h1("1. Objective & Problem"),
      body("EcoCart users already capture what they buy, but the value chain breaks after the shop: people forget what is in their fridge, food expires unseen, and money is thrown in the bin. With the cost-of-living squeeze and rising environmental concern, reducing this waste is now the clearest way for EcoCart to deepen engagement and prove tangible value."),
      new Paragraph({ spacing: { after: 80 }, children: [new TextRun({ text: "Goal: ", bold: true, color: GREEN }), new TextRun("Launch a Generative-AI feature, "), new TextRun({ text: "Pantry Pilot", bold: true }), new TextRun(", that lets users scan a paper or digital grocery receipt, automatically estimates expiration dates to build a live kitchen inventory, and suggests personalised, budget-friendly recipes that prioritise what needs eating first — closing the loop from "), new TextRun({ text: "purchase → inventory → plate.", italics: true })] }),

      h2("In scope (MVP)"),
      bullet("Receipt capture (camera + digital import) and automated item extraction."),
      bullet("Estimated expiry dates and a colour-coded “My Kitchen” inventory."),
      bullet("AI recipe suggestions ranked by soonest-to-expire ingredients, with time/budget/dietary filters."),
      bullet("“Mark as cooked / binned” feedback loop that powers the food-waste metric."),
      h2("Out of scope (this release)"),
      bullet("Direct supermarket loyalty-account integration (fast-follow)."),
      bullet("Automated grocery re-ordering and in-app payments."),
      bullet("Barcode-per-item manual scanning for inventory (receipt is the primary capture path)."),

      // ---------- Personas ----------
      h1("2. Target Users"),
      new Table({
        width: { size: CW, type: WidthType.DXA }, columnWidths: [4680, 4680],
        rows: [
          new TableRow({ children: [
            cell("Persona A — Sarah, 32 · Working parent", { w: 4680, head: true }),
            cell("Persona B — Liam, 20 · University student", { w: 4680, head: true }),
          ] }),
          new TableRow({ children: [
            cell("", { w: 4680, fill: "F4F8F5", items: ["Time-poor and budget-conscious", "Wants to stretch the weekly grocery budget", "Needs quick (≤30 min) recipes her kids will eat", "Win: less money wasted, faster decisions"] }),
            cell("", { w: 4680, fill: "F4F8F5", items: ["Highly eco-conscious; hates food-waste impact", "Beginner cook, low culinary intuition", "Struggles to invent meals from random leftovers", "Win: guided, low-waste cooking with confidence"] }),
          ] }),
        ],
      }),
      new Paragraph({ spacing: { before: 100, after: 120 }, children: [new TextRun({ text: "Validated by EcoCart’s UX research snapshot — users asked, verbatim, for waste alerts (“my biggest issue is wasting food”), use-what-I-have recipes, and reassurance on data (“worried… does EcoCart sell purchasing habits?”). The stories below answer those directly.", italics: true, size: 18, color: GREY })] }),

      // ---------- User stories ----------
      h1("3. User Stories & Acceptance Criteria"),
      body("Stories follow the standard agile format and are written to be independently testable. Acceptance criteria use Given / When / Then.", { color: GREY, size: 19, italics: true }),

      ...story(1, "One-tap receipt capture", "time-poor parent (Sarah)", "scan a paper or digital grocery receipt in one step",
        "my kitchen inventory is built automatically without manual typing", "Sarah — removes the friction of logging food",
        [
          { given: "a photo of a standard supermarket receipt,", when: "the user taps Scan,", then: "the system extracts ≥90% of purchasable line items (name, quantity, price) and returns an editable list within 5 seconds." },
          { given: "an extracted list,", when: "an item is mis-read or is a non-food line (e.g. a carrier bag),", then: "the user can edit, merge or delete it before saving, and corrections persist to improve future scans." },
          { given: "a digital receipt in the user’s email or files,", when: "the user chooses “Import digital receipt”,", then: "the same extraction flow runs on the PDF/image without needing the camera." },
        ]),

      ...story(2, "Expiry tracking that warns me in time", "eco-conscious user (Liam)", "have each item assigned an estimated expiry date and be warned before food goes off",
        "I can use ingredients before they are wasted", "Liam — directly targets the food-waste problem",
        [
          { given: "a saved inventory item,", when: "it is added,", then: "the app assigns an estimated expiry from its food category (e.g. FoodKeeper-style data), shown as a colour-coded badge the user can adjust." },
          { given: "one or more items entering the 48-hour window,", when: "the daily check runs,", then: "they appear in an “Eat soon” section and the user receives a single opt-in push notification (batched, not one per item)." },
        ]),

      ...story(3, "Recipes that use what’s about to expire", "beginner cook (Liam) and busy parent (Sarah)", "get personalised recipe suggestions that prioritise ingredients I already own and need to use first",
        "I can cook a good meal without culinary guesswork or extra spend", "Both personas — the core AI value",
        [
          { given: "an inventory with items nearing expiry,", when: "the user opens “Cook & Save”,", then: "the AI returns ≥3 recipes ranked by soonest-to-expire ingredients, each showing how many expiring items it uses and the % of ingredients already owned." },
          { given: "active filters (e.g. ≤30 min, budget, kid-friendly, dietary),", when: "the user applies them,", then: "suggestions update to honour every active filter, and any constraint with no match is clearly surfaced rather than silently ignored." },
        ]),

      ...story(4, "Trust over my purchasing data", "privacy-conscious user", "see what data is used and be able to delete my purchase history at any time",
        "I trust EcoCart with sensitive information about what I buy", "Both personas — de-risks adoption (see KPI 3 & Privacy Strategy)",
        [
          { given: "the first receipt scan,", when: "the user is onboarded,", then: "a plain-language notice explains what is captured, that raw receipt images are deleted after extraction, and that data is never sold, with an explicit opt-in for AI personalisation." },
          { given: "the account settings,", when: "the user selects “Delete my data”,", then: "inventory and purchase history are permanently removed within the stated window and a confirmation is shown." },
        ]),

      // ---------- KPIs ----------
      h1("4. Success Metrics (KPIs)"),
      body("Three KPIs prove the feature both reduces food waste (the mission) and drives engagement (the business). Each pairs a target with the behaviour that moves it.", { color: GREY, size: 19, italics: true }),

      new Table({
        width: { size: CW, type: WidthType.DXA }, columnWidths: [2300, 3760, 1600, 1700],
        rows: [
          new TableRow({ children: [
            cell("KPI", { w: 2300, head: true }), cell("Definition & how it’s measured", { w: 3760, head: true }),
            cell("Launch target", { w: 1600, head: true }), cell("Why it matters", { w: 1700, head: true }),
          ] }),
          new TableRow({ children: [
            cell("1. Food-Waste Reduction Rate (North Star)", { w: 2300, bold: true, fill: "F4F8F5" }),
            cell("% of inventoried items marked “cooked / eaten” vs “expired / binned” via the swipe feedback loop, per user per month.", { w: 3760 }),
            cell("≥70% eaten", { w: 1600, fill: "EAF6F0", bold: true }),
            cell("Direct proof the feature reduces waste and saves users money.", { w: 1700 }),
          ] }),
          new TableRow({ children: [
            cell("2. Recipe Activation Rate", { w: 2300, bold: true, fill: "F4F8F5" }),
            cell("% of users shown an “Eat soon” recipe who tap “Start cooking” or “Mark as cooked” within 7 days.", { w: 3760 }),
            cell("≥25%", { w: 1600, fill: "EAF6F0", bold: true }),
            cell("Shows the AI suggestions are relevant and actually used, not just viewed.", { w: 1700 }),
          ] }),
          new TableRow({ children: [
            cell("3. 4-Week Scan Retention", { w: 2300, bold: true, fill: "F4F8F5" }),
            cell("% of users who scan their first receipt and return to scan ≥1 more within 4 weeks (habit formation).", { w: 3760 }),
            cell("≥40%", { w: 1600, fill: "EAF6F0", bold: true }),
            cell("Receipt-scanning must become a routine habit for the loop to compound.", { w: 1700 }),
          ] }),
        ],
      }),
      new Paragraph({ spacing: { before: 120, after: 40 }, children: [new TextRun({ text: "Guardrail metrics: ", bold: true, color: GREEN }), new TextRun({ text: "receipt-extraction accuracy (≥90% line items), AI-recipe “thumbs-down” rate (<10%), and notification opt-out rate (<15%) are monitored so growth never comes at the cost of trust or quality.", size: 20 })] }),
      new Paragraph({ spacing: { before: 40, after: 40 }, children: [new TextRun({ text: "Commercial signal: ", bold: true, color: GREEN }), new TextRun({ text: "free→Premium conversion (target ≥5% of active users within 6 months) confirms the engagement loop monetises — without gating the core waste-reduction value behind a paywall.", size: 20 })] }),
    ],
  }],
});

Packer.toBuffer(doc).then((buf) => {
  fs.writeFileSync(process.argv[2] || "PRD.docx", buf);
  console.log("PRD written");
});
