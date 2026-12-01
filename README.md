# Abdus Sami Bijapure - Developer Portfolio

Personal portfolio and digital resume for software development internship applications. Built with React, Vite and plain CSS; no backend or environment variables are required.

## Features

- Responsive sections for projects, technical skills, education, credentials and participation
- Project category filters, dark/light theme and expandable credentials
- Keyboard focus indicators, skip navigation and reduced-motion support
- GitHub, LinkedIn and email contact links
- Downloadable one-page PDF resume
- Explicit access notices for repositories reported as private

## Technology

React 19, React DOM 19 and Vite 7. Exact installed versions are recorded in package-lock.json. Node.js 22.12+ or a compatible newer LTS release is recommended; this checkout was built using Node.js 24.20.0.

## Local setup

```bash
npm install
npm run dev
```

On Windows PowerShell, use `npm.cmd` if script execution policy blocks `npm.ps1`.

## Commands

| Command | Purpose |
| --- | --- |
| npm run dev | Start Vite development server |
| npm run build | Build production files into dist/ |
| npm run preview | Serve the production build locally |

There are currently no test or lint scripts. A successful build does not substitute for browser testing.

## Project structure

- src/App.jsx: portfolio content, links and interactive components
- src/styles.css: theme, layout and responsive styles
- src/main.jsx: React entry point
- public/: favicon and downloadable resume, copied into dist/
- scripts/build_resume.py: public resume generator; requires ReportLab and DejaVu Sans (Linux) or Arial (Windows)

## Independent deployment on Vercel

Live portfolio: https://abdus-sami-portfolio-one.vercel.app

Deployed through the owner's Vercel account and connected to the GitHub repository below.

Repository: https://github.com/abdussami090/abdus-sami-portfolio

The main branch is connected as the production branch. Deployment settings:

| Setting | Value |
| --- | --- |
| Root directory | Repository root (.) |
| Framework | Vite |
| Build command | npm run build |
| Output directory | dist |
| Environment variables | None |

The site uses same-page anchors and has no client-side route paths requiring rewrite rules. vercel.json records the Vite build settings. .vercelignore excludes temporary tools, environment files, source Git metadata and the resume generator from CLI uploads.

## Content and links

PlacementPilot remains labeled in development. Smart Complaint Tracker is a Java desktop team project, with a GitHub link rather than a hosted demo. Participation is not presented as winning.

On December 1, 2026, unauthenticated GitHub API requests returned 200 for PlacementPilot and Emotion-Based Quote Recommendation System, and 404 for Study Notes Generator and Smart Complaint Tracker. The latter two are reported as private in the supplied project; visitors without access may see a not-found page. A 404 alone cannot establish repository visibility or existence.

The public Render URL for Study Notes Generator has not been supplied. No Live Demo link is included. Certificate links lead to the LinkedIn certifications section, not individual credential verification pages. LinkedIn blocked the automated HTTP check with status 999; manual verification remains necessary. Email links use mailto; delivery has not been tested.

Academic results and credentials are existing applicant-provided content, not independently verified. The unverified test-count claim has been removed from the website, public PDF and generator.

## Publication privacy review

The webpage exposes the applicant's full name, email, city/country, college, expected graduation, academic results, skills, project descriptions, certifications, participation, GitHub and LinkedIn profiles.

The downloadable resume additionally includes city/state and school name. The public PDF and generator contain no phone number or telephone link. No home address or date of birth is included.

The owner approved this public content. A private application resume is not included in this repository.

node_modules/, dist/, temporary inspection files, .vercel/, .env files and logs are ignored. Keep credentials out of source and commit history.

## Verification status

- npm install: passed; audit reported zero vulnerabilities
- npm run build: passed after fixing the missing React import in App.jsx
- Installed direct dependencies: react 19.3.1, react-dom 19.3.1, vite 7.3.8
- Browser: homepage rendered; Python filter displayed two matching projects; console clear after reload
- Production HTTP: homepage, favicon and PDF returned 200; PDF returned application/pdf
- Resume: one page rendered and inspected; 11 link annotations inspected; built PDF matches source
- Browser resume download: verified; downloaded PDF SHA-256 matches public and built copies
- Desktop, tablet (768px) and mobile (390-400px) layouts visually checked in Edge; no visible horizontal overflow; exhaustive cross-browser testing not performed
- GitHub browser identity and existing Git Credential Manager account verified as abdussami090; repository-only private no-reply identity configured
- Initial commit pushed to GitHub; remote main verified to match local HEAD
- Vercel production deployment: Ready; remote npm run build passed
- Live unauthenticated HTTP: homepage, favicon and PDF return 200; PDF SHA-256 matches the reviewed source
- Live JS and CSS match the locally browser-tested production build; anchor refresh URLs load
- Live project link checks: PlacementPilot and Quote Recommender return 200; the two access-restricted repositories return 404 through the unauthenticated GitHub API
- Post-deployment visual browser retest could not be completed because native browser controls reported unavailable geometry and user-input conflicts. Responsive and interactive browser checks above were performed locally.
