# Tijarat AI — AI Automation Client Portal

A polished, frontend-only client portal for Tijarat AI that presents a professional AI automation experience across landing, intake, dashboard, CRM and proposal flows.

## Overview

This project is a production-ready MVP for an AI automation company. It combines a refined marketing experience with an internal-style admin workspace so prospective clients can submit requirements and internal teams can review leads, track progress and generate proposals without a backend.

## Features

- Responsive marketing landing page with Tijarat AI messaging and clear calls to action
- Client requirement form with inline validation, accessibility support and success feedback
- Frontend-only lead submission flow that stores submissions in localStorage
- CRM workspace with search, status/priority filters, sorting and CSV export
- Dynamic dashboard KPIs that update from submitted leads
- Proposal preview with polished layout, pricing, timeline and mobile-friendly presentation

## Folder Structure

```text
AI---Automation--main/
├── index.html
├── landing.html
├── form.html
├── dashboard.html
├── crm.html
├── proposal.html
├── css/
├── js/
├── data/
├── assets/
├── screenshots/
├── README.md
├── prompts_used.md
└── demo_video_link.txt
```

## Technologies

- HTML5
- CSS3 with custom design tokens
- Vanilla JavaScript
- localStorage for frontend persistence
- SVG icons and Canvas chart rendering

## Installation

No installation or build step is required.

1. Open the project folder.
2. Launch [index.html](index.html) or [landing.html](landing.html) in a modern browser.
3. For the most realistic experience, run a simple local server from the project root.

## Running the Project

Using Python:

```bash
python -m http.server 8080
```

Then open:

```text
http://localhost:8080/landing.html
```

## Responsive Design

The experience is optimized for desktop, tablet and mobile breakpoints. Navigation, sidebar layout, cards, tables, forms and proposal content all adapt smoothly across screen sizes.

## Local Storage Persistence

Submitted client requirements are stored in localStorage in the browser. This keeps the demo fully frontend-only while allowing new leads to appear in the CRM and update KPI values on the dashboard.

## Demo Video Link

The final demo video should be hosted and linked here:

https://your-demo-hosting-link.com/tijarat-ai-demo

For the final submission, copy the hosted walkthrough URL into `demo_video_link.txt`.

## Dummy Data Explanation

The portal uses sample data for the dashboard, CRM and proposal pages. These entries are intentionally fictional and help demonstrate the UI and workflow without requiring a backend.

## localStorage Explanation

Submitted client requirements are stored in localStorage so they appear in the CRM and update the dashboard KPI cards on the same browser. This keeps the flow fully frontend-only and easy to demo.

## AI Tools Used

- AI-assisted UI/UX refinement and content direction
- Frontend implementation and interaction logic
- Accessibility and responsive behavior improvements

## Future Improvements

- Connect the form and CRM to a real backend or CRM API
- Add authentication and role-based access
- Expand proposal generation with richer templates and export options

## Functional Status

Fully functional:
- Landing page navigation and marketing sections
- Requirement form validation and submission flow
- localStorage-backed lead persistence
- CRM search, filtering, sorting and export
- Dashboard KPI updates from submitted leads
- Proposal preview interactions and print flow

Uses dummy data:
- Dashboard metrics and activity details
- CRM sample leads and proposal templates

## What Was Improved

- Strengthened Tijarat AI branding across landing, form and admin pages
- Clarified the frontend-only data flow and localStorage persistence
- Improved mobile responsiveness for navigation, forms and dashboards
- Polished form UX, success feedback, and CRM lead preview
- Added a final demo link placeholder and README guidance for submission

---

All sample content and company information are fictional and intended for demonstration purposes only.
