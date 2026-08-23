# OJAS Foundation PRD

## Original problem statement
Build the foundation for a premium, futuristic multi-page website for OJAS, a Physical AI, autonomous systems, technology and R&D company. Prioritize the React project structure, multi-page routing, global OJAS design system, responsive navbar, reusable page/layout components, and placeholder routes for all planned pages. Stop after the foundation is complete; do not build detailed page content, Supabase, Resend, the contact form, or extensive animations yet.

## Architecture decisions
- React with React Router and a shared Layout containing Navbar, page content, and Footer.
- Route families are generated from small route arrays so the foundation is easy to extend.
- The existing CRA/Craco frontend and protected environment variables remain unchanged.
- Visual system uses the supplied OJAS logo asset, deep navy/black surfaces, electric blue/cyan/mint accents, Space Grotesk headings, and DM Sans body copy.
- No backend feature work was needed; the existing FastAPI health endpoint remains available.

## User personas
- Industrial and operations leaders evaluating physical AI systems.
- Technical decision-makers exploring autonomous platforms and applied R&D.
- Prospective OJAS partners looking for a clear path to contact the team.

## Core requirements (static)
- Responsive OJAS navigation with direct links and three dropdown groups.
- Routes for Home, Platforms, Solutions, R&D / Innovation, About, and Contact plus all listed detail paths.
- Reusable shell and placeholder page layout.
- Premium, organized, restrained futuristic visual language.

## What's been implemented

### 2026-02-14
- Replaced the starter screen with the OJAS foundation shell.
- Added all 26 planned route entries and a shared placeholder page.
- Added desktop dropdown navigation, mobile navigation drawer, CTA, footer, and real supplied logo asset.
- Added responsive design tokens, typography, subtle grid/signal visual language, hover states, and data-testid coverage.
- Verified via lint, browser screenshots, route checks, mobile overflow checks, and backend API health check.

## Prioritized backlog
- **P0:** Replace placeholder pages with approved OJAS content and imagery.
- **P1:** Build the full homepage sections from the supplied visual reference.
- **P1:** Add the real contact form and delivery workflow when requirements are approved.
- **P2:** Add detailed platform, solution, and R&D case-study content.

## Next tasks
1. Approve homepage messaging and section order.
2. Define content for each platform, solution, and research route.
3. Select or create approved imagery for the homepage and detail pages.
4. Add contact workflow only after its fields and delivery service are specified.

### 2026-08-23 — Industry & Technology detail systems
- Added a reusable, data-driven `IndustrySubsectionPage` (Hero → Focus Areas → Capabilities → Applications → CTA) powered by `constants/industrySubsections.js`. All 9 Discrete Manufacturing industries (Electronics & Semiconductors, Automotive, Aerospace & Defense, Industrial Equipment, Consumer Durables, Medical Devices, Fabricated Metal, Shipbuilding & Rail, Clean Energy Hardware) render from one template; `TaxonomyLeaf` renders the rich page when data exists, else falls back to `PlaceholderPage`. 3 navbar/Explore slugs shortened to match routes.
- Added a SEPARATE, distinct `TechnologyDetail` template (Hero → Technology Overview + AI→…→Physical Action pipeline → OJAS Example → What OJAS Provides progression → CTA) powered by `data/technologies.js`. First page: `/technologies/embodied-ai` (3.1 Embodied AI / Physical AI). Routes auto-generate from data keys (static routes rank above the dynamic group route in RR v6). Reused the existing "Talk to OJAS" ContactDialog.
- Industries data/template untouched by the Technologies work; no routes removed.