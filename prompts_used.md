# AI Prompts Used — Tijarat AI Client Portal MVP

This project was built with an AI coding assistant (Claude) acting in the same role the assignment describes for ChatGPT/Codex/GitHub Copilot: interpreting the Figma design, planning the UX/content, and pair-programming the HTML/CSS/JS implementation. Below is an honest log of the prompts and the purpose each one served, grouped by development phase.

---

## Phase 1 — Understanding the brief & design

1. **"Read the attached assignment PDF completely and list every required page, component, and evaluation criterion before writing any code."**
   Used to extract the 5 required screens, the folder structure, the rubric weighting, and the "dummy data only" constraint before starting.

2. **"The attached video is a screen recording of the Figma file — extract frames from it and describe the layout, color palette, typography and components on every screen (landing, form, dashboard, CRM, proposal)."**
   Used to convert the video into individual frames (via `ffmpeg`) and visually inspect the hero section, KPI cards, sidebar navigation, leads table, and proposal document layout so the build could match the supplied design as closely as possible.

3. **"Summarize the user journey implied by the design: visitor → submits requirement → team reviews lead → proposal preview — and map it to the 4-step process section on the landing page."**
   Used to write the "From first message to signed proposal" section copy.

## Phase 2 — Design system

4. **"Define a single set of CSS custom properties (colors, type scale, spacing, radius, shadows, motion) that every page will reuse, based on the dark navy + gold accent look from the Figma file, so nothing drifts between pages."**
   Produced `css/variables.css`.

5. **"Build reusable component styles — buttons (primary/outline/ghost), status and priority badges, KPI cards, service cards, form fields with error states, data tables, a slide-in drawer, and a toast — as one shared stylesheet."**
   Produced `css/components.css`.

## Phase 3 — Page-by-page build

6. **"Build the landing page: sticky navbar with mobile hamburger menu, hero with a live-automation preview card, a logo strip, 6 service cards, a 4-step process rail, a final CTA band, and a full footer. Keep copy specific to an AI-automation startup called Tijarat AI."**

7. **"Build the client requirement form with full name, company, email, phone, business type (select), communication channels (checkbox group), a challenge textarea, a budget range slider, and a goal textarea. Add real client-side validation with inline error messages and a success panel after a valid dummy submission — no backend."**

8. **"Build the admin dashboard: 4 KPI cards, a canvas-based line chart for revenue/lead trends (no external chart library), an automation workflow status list, a real-time activity feed, quick actions, and an urgent follow-ups table with AI-confidence bars."**

9. **"Build the Leads/CRM page: a searchable, filterable (status + priority) table with pagination, colored status/priority badges, a slide-in detail drawer per lead, and a working CSV export button generated from the loaded dummy data."**

10. **"Build the proposal preview page: problem/solution panels, a recommended tools grid, a 4-week roadmap, an investment breakdown table with a computed total, and a working Print/Save-as-PDF button."**

## Phase 4 — Data & offline reliability

11. **"Create data/sample_leads.json and data/sample_proposals.json with realistic dummy records, plus a sample_dashboard.json for KPI/chart data. Then generate a small JS fallback module for each so the prototype still works if someone opens the HTML file directly (file://) where fetch() to local JSON is blocked by the browser — try fetch first, then fall back automatically."**
   Produced the `data/*.json` deliverables and matching `data/*-data.js` fallbacks plus `js/data-loader.js`.

## Phase 5 — Testing & QA

12. **"Spin up a headless browser and click through every page: submit the form empty (confirm validation errors appear), submit it validly (confirm the success panel appears), search and filter the CRM table, open the lead drawer, and confirm the dashboard KPIs render from the JSON data — report anything broken."**
    Used Playwright automated checks to confirm zero console/page errors and correct element counts on all 5 pages.

13. **"Re-run the same checks at a 375–390px mobile viewport and flag any element that causes horizontal page scroll."**
    This caught two real bugs — the dashboard's chart panel and the CRM topbar overflowing on narrow screens — which were then fixed by adding `min-width: 0` to grid/flex children and shrinking the topbar button on small screens.

14. **"Review the whole project one more time against the assignment's rubric (UI/UX quality, frontend implementation, responsiveness, CRM/dashboard design, form validation, documentation) and write the final README and this prompts file."**

---

*Note: prompts above are paraphrased/summarized for readability; they reflect the actual sequence of requests used to design, build, and QA this MVP.*
