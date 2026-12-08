# EcoCart — Product Strategy Portfolio (IEUK 2026, Technology track)

**Feature: “Pantry Pilot” — Scan-to-Recipe.** Scan a grocery receipt → auto-build a kitchen
inventory with estimated expiry dates → get AI recipes that use what needs eating first.

Role: Product Analyst at EcoCart. Personas served: **Sarah** (32, working parent) and
**Liam** (20, university student).

## Deliverables (in `exports/`)

| # | Artifact | Files |
|---|----------|-------|
| 1 | **PRD Excerpt** — 4 user stories + acceptance criteria, 3 KPIs | `EcoCart-PRD-Excerpt.docx` (+ `.pdf`) |
| 2 | **UX Wireframes** — 5 mobile screens | `EcoCart-Wireframes.pdf` + `1–5-*.png` |
| 3 | **Strategic Pitch Deck** — 10 slides | `EcoCart-Pitch-Deck.pptx` (+ `.pdf`) |

### Wireframe screens (user journey order)
1. Receipt scanning interface
2. Review & confirm extracted items (AI correction, auto-skip non-food)
3. Digitised “My Kitchen” inventory with colour-coded expiry warnings
4. AI recipe suggestions (use-it-first)
5. Recipe detail with “mark as cooked” inventory feedback loop

### Pitch deck slides
1. Title · 2. Executive Summary · 3. The Problem · 4. The Solution · 5. Personas ·
6. Competitor Analysis · 7. Technical Ecosystem Map · 8. Data & Privacy Strategy ·
9. Go-To-Market / Rollout · 10. KPIs, Roadmap & The Ask

## Rebuilding
Sources are kept alongside the exports:
- `build-prd.js` → PRD (`node build-prd.js out.docx`)
- `build-deck.js` → deck (`node build-deck.js out.pptx`)
- `wireframes/*.svg` → wireframes (rendered to PNG via headless Chrome)

Dependencies: `npm install` (docx, pptxgenjs, react-icons, sharp). PDF export via LibreOffice.

## Submission
Upload the three files in `exports/` to a shareable link (Google Drive / WeTransfer / Dropbox).
