# Tijarat AI — AI Automation Client Portal (UI/UX + Frontend MVP)

Candidate: **Sania Inayat**
Task: 2-Day UI/UX + Frontend MVP Evaluation Task — Tijarat AI

A responsive, production-quality frontend prototype for an AI-automation client portal: a marketing landing page, a client requirement intake form, an admin dashboard, a leads/CRM workspace, and an AI-generated proposal preview — built to match the supplied Figma UI design as closely as possible.

---

## 1. Live Preview / How to Run

No build step, no backend, and no paid APIs are required.

### Option A — Just open the file (fastest)
1. Unzip the project.
2. Double-click `index.html` (it redirects straight to `landing.html`), or open `landing.html` directly in any modern browser (Chrome, Edge, Firefox, Safari).
3. Click through the navbar / sidebar to visit every page.

> Because browsers block `fetch()` requests to local files under the `file://` protocol, each data-driven page (Dashboard, CRM, Proposal) automatically falls back to an in-memory copy of the same data (see `data/*-data.js`) when it detects the JSON fetch failed. You will see an informational console message about this — it is expected behavior, not a bug.

### Option B — Run with a local server (recommended, closer to production)
This enables the real `fetch()` calls to `data/*.json` instead of the fallback.

```bash
# from the project folder
python3 -m http.server 8080
# then open:
http://localhost:8080/landing.html
```

Or, in VS Code, install the "Live Server" extension and click **Go Live** with `landing.html` open.

---

## 2. Folder Structure

```
sania_tijarat_ai_uiux_mvp/
├── index.html                 # Redirects to landing.html
├── landing.html                # Page 1 — Marketing landing page
├── form.html                   # Page 2 — Client Requirement Form
├── dashboard.html               # Page 3 — Admin Dashboard
├── crm.html                     # Page 4 — Leads / CRM table
├── proposal.html                # Page 5 — Proposal Preview
│
├── css/
│   ├── variables.css            # Design tokens (color, type, spacing, radius, motion)
│   ├── base.css                 # Reset + typography + utility classes
│   ├── components.css           # Buttons, badges, cards, KPI cards, forms, tables, toast
│   ├── nav-footer.css           # Marketing navbar + footer (landing/form)
│   ├── app-shell.css            # Sidebar + topbar shell (dashboard/crm/proposal)
│   ├── landing.css               # Hero, services, process, CTA band
│   ├── dashboard.css             # Charts, workflows, activity feed, quick actions
│   ├── crm.css                   # Toolbar, stats, pagination, detail drawer
│   └── proposal.css              # Proposal document layout
│
├── js/
│   ├── data-loader.js            # fetch() with automatic offline fallback
│   ├── nav.js                    # Mobile nav / sidebar toggle, toast helper (shared)
│   ├── form.js                   # Client requirement form validation + dummy submit
│   ├── dashboard.js               # KPI rendering + canvas chart + activity feed
│   ├── crm.js                     # Search, filter, pagination, drawer, CSV export
│   └── proposal.js                # Renders proposal document from JSON data
│
├── data/
│   ├── sample_leads.json          # Required deliverable — 12 dummy leads
│   ├── sample_proposals.json      # Required deliverable — 2 dummy proposals
│   ├── sample_dashboard.json      # Dummy dashboard KPIs / chart / activity data
│   ├── leads-data.js              # In-memory fallback copy of sample_leads.json
│   ├── proposals-data.js          # In-memory fallback copy of sample_proposals.json
│   └── dashboard-data.js          # In-memory fallback copy of sample_dashboard.json
│
├── assets/                        # (reserved for any exported images/icons)
├── screenshots/                   # Desktop + mobile screenshots of every required page
├── README.md                      # This file
├── prompts_used.md                # AI prompts used while building this project
└── demo_video_link.txt            # Placeholder for the recorded demo video link
```

---

## 3. Pages & Features (mapped to the assignment brief)

| # | Page | Highlights |
|---|------|-----------|
| 1 | **Landing Page** (`landing.html`) | Hero with CTA, live-automation preview card, logo strip, 6 service cards, 4-step process rail, final CTA band, full footer. Responsive navbar with hamburger menu on mobile. |
| 2 | **Client Requirement Form** (`form.html`) | Full name, company, email, phone, business type, communication channels (checkboxes), challenge description, budget range slider, automation goal. Real-time + on-submit **client-side validation** with inline error messages, and a **success panel** with a submission summary after a valid (dummy, no-backend) submit. |
| 3 | **Admin Dashboard** (`dashboard.html`) | KPI cards (Total Leads, Qualified Leads, Active Proposals, Pending Tasks), a hand-rolled Canvas line chart for revenue/lead trends, automation workflow status list, real-time activity feed, quick actions, urgent follow-ups table with AI-confidence bars, and pipeline summary stats. |
| 4 | **Leads / CRM Table** (`crm.html`) | Searchable, filterable (status + priority) leads table with pagination, status/priority badges, a slide-in detail drawer per lead, and a genuine client-side **CSV export** button. |
| 5 | **Proposal Preview** (`proposal.html`) | Problem / proposed AI solution, recommended tools grid, 4-week roadmap, investment breakdown table with computed total, a proposal switcher (dropdown), and a working **Print / Save as PDF** button (uses the browser's native print-to-PDF). |

All five pages share one consistent **design system** (dark navy background with a warm gold/amber accent) defined once in `css/variables.css`, so colors, spacing, radii and type scale never drift between pages.

---

## 4. Design System Summary

- **Palette:** near-black navy background (`--bg-page`), layered dark surfaces for cards/panels, warm gold accent (`--gold`) for primary actions and highlights, azure blue as a secondary accent, plus semantic success/warning/danger colors for badges and KPI trends.
- **Type:** "Space Grotesk" for headings, "Inter" for body copy, "JetBrains Mono" for small tag/eyebrow labels — all loaded from Google Fonts with system-font fallbacks.
- **Components:** buttons (primary/outline/ghost), status + priority badges, KPI cards, service/process cards, form fields with validation states, data tables, a slide-in drawer, and a toast notification — all built once in `components.css` and reused across every page.

## 5. Responsiveness

- **Landing Page** and **Client Requirement Form** are fully responsive down to small mobile widths (~360px), including a collapsing hamburger navigation menu — meeting the assignment's minimum requirement.
- **Dashboard**, **CRM**, and **Proposal Preview** are also responsive: the sidebar collapses into a slide-in drawer triggered by a hamburger button below 1080px, KPI/stat grids reflow from 4 → 2 → 1 columns, and the leads table becomes horizontally scrollable inside its own card (rather than breaking the page layout) on narrow screens.
- All pages were verified with automated Playwright checks at both desktop (1440px) and mobile (375–390px) widths to confirm there is no unwanted page-level horizontal scroll.

## 6. Data

Three dummy datasets live in `/data` as the required standalone JSON files, generated once and mirrored into small `*-data.js` files that the pages use as an automatic offline fallback (see "How to Run" above for why). Editing the `.json` files and regenerating the matching `-data.js` file (or running the project through a local server) is all that's needed to change the demo data.

## 7. Known Limitations & Future Improvements

- Data is entirely static/dummy and resets on every page reload — there is no backend, database, or authentication, per the assignment's scope.
- The "Automation Hub" and "Settings" sidebar links are intentionally placeholders (show a toast) since they were outside the 5 required screens.
- The dashboard chart is a lightweight hand-written Canvas line chart (no charting library dependency) — a production build could swap in Chart.js/Recharts for richer interactions (tooltips, zoom).
- Given more time: add real authentication, wire the form submission to an actual API/CRM, add drag-and-drop lead status changes (kanban view), and add automated accessibility (axe-core) and visual-regression testing to CI.

---

*All names, companies, figures, and conversations in this prototype are fictional dummy data created for demonstration purposes only.*
