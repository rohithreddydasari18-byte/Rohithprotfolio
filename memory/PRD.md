# PRD — Dasari Rohith Reddy Portfolio

## Original Problem Statement
Single-page professional portfolio for an AI & Data Analytics professional (Dasari Rohith Reddy, Hounslow, London). Clean, credible, slightly technical. Dark navy/slate base, single accent color, dark default with light toggle. Sections: Hero, About, Experience timeline, Skills (grouped pills), Education, Projects, Contact (working Formspree form), Footer. Mobile-first responsive, subtle scroll reveals, sticky nav with smooth scroll.

## User Personas
- Recruiters/hiring managers evaluating Rohith for AI ops, ML evaluation, data analytics roles
- Potential clients/collaborators wanting to contact him

## Architecture
- Frontend-only React SPA (CRA + Tailwind + framer-motion + lenis). Contact form posts directly to Formspree (https://formspree.io/f/xyegadyw) via fetch with Accept: application/json.
- Backend: template FastAPI left in place (not used by the site).
- Content centralized in /app/frontend/src/data.js.

## Implemented (2026-08-23)
- Kinetic hero: masked line-by-line name/headline reveal, parallax headshot in clipped 4:5 frame with spotlight glow, grid background, "Contact Me" + "View LinkedIn" CTAs
- Sticky nav with backdrop blur, smooth lenis scroll-to-section, dark/light toggle (persisted to localStorage), mobile hamburger menu
- Slow editorial marquee strip
- Numbered chapter markers (01–07) across sections
- About with stats row; Experience vertical timeline (4 roles, most recent first); Skills bento cards with grouped pills; Education cards; Projects card with abstract data texture backdrop
- Contact form: real Formspree submission, inline success ("Message sent, thanks!") and error states, disabled/loading submit state; email/phone/social icon links
- Footer with name, copyright, socials
- Full data-testid coverage on interactive elements

## Verified
- Formspree form submitted live — success state confirmed (test message sent to rohithreddydasari18@gmail.com)
- Dark and light themes render correctly; desktop + mobile (390px) layouts verified via screenshots
- Backend /api/ health check returns 200

## Backlog
- P0: Resume PDF download button (awaiting PDF from user)
- P1: SEO meta/Open Graph image, favicon
- P1: Active-section highlighting in nav
- P2: Additional real projects with links/case studies
- P2: Blog/writing section
