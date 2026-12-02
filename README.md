# Abdus Sami Bijapure - Developer Portfolio

A personal portfolio for software development internship applications, built with React, Vite and CSS. It presents selected projects, education, skills, credentials and a downloadable resume in a single static website.

**[Live portfolio](https://abdus-sami-portfolio-one.vercel.app)** | **[Source repository](https://github.com/abdussami090/abdus-sami-portfolio)**

The live homepage, JavaScript, stylesheet, favicon and PDF responded with HTTP 200 on December 2, 2026. The PDF was served as `application/pdf`.

## Screenshots

Actual captures of the locally launched production build in Microsoft Edge on December 2, 2026, at a 1536 x 960 desktop viewport. These are screenshots, not mockups; a small desktop assistant overlay is visible at the left edge.

| Dark theme | Light theme |
| --- | --- |
| ![Portfolio homepage in dark theme](docs/screenshots/homepage-dark.jpg) | ![Portfolio homepage in light theme](docs/screenshots/homepage-light.jpg) |

## Features

- Four project cards with technology tags, progress labels and source links.
- Project filters for All, Python, Full Stack and Java.
- Dark/light theme toggle and expandable credential list.
- About, education, technical participation and contact sections.
- GitHub, LinkedIn and email contact links; downloadable PDF resume.
- Responsive CSS layouts, skip navigation, keyboard focus styles and reduced-motion support.

The projects described on the page are separate applications. Their Flask, FastAPI, Java and database stacks are **not dependencies of this portfolio**. PlacementPilot is labeled in development; Smart Complaint Tracker is labeled a team project. Applicant-provided project and credential claims are not independently certified by this repository.

## Technology stack and architecture

| Layer | Implementation |
| --- | --- |
| UI | React 19 and React DOM 19; JSX |
| Styling | Plain CSS, responsive media queries, theme classes |
| Build/development | Vite 7, npm lockfile |
| Hosting | Static Vite output on Vercel |
| Optional resume tooling | Python, ReportLab, DejaVu Sans or Windows Arial |

`index.html` loads `src/main.jsx`, which mounts `App` in React Strict Mode. `src/App.jsx` holds portfolio data and renders the page; React `useState` controls filtering, credential expansion and theme. `ExternalLink` centralizes links that open in a new tab with `noopener noreferrer`.

There is no backend, database, authentication, API key or required environment variable. Navigation uses same-page anchors rather than a routing library. Google Fonts is the existing external font dependency. Vite bundles the UI and copies `public/` into `dist/`.

```text
src/
  main.jsx             React entry point
  App.jsx              Content, links and interactive state
  styles.css           Layout, themes and accessibility styles
public/
  favicon.svg
  Abdus_Sami_Bijapure_Resume.pdf
scripts/build_resume.py Optional public resume generator
docs/screenshots/      Genuine application captures
vercel.json            Production build configuration
PUBLICATION_REVIEW.md  Existing publication/privacy review
```

## Local setup

Use Node.js 22.12+ or a compatible newer LTS release and npm. Verification used Node.js 24.20.0. Exact dependency versions are recorded in `package-lock.json`.

```bash
git clone https://github.com/abdussami090/abdus-sami-portfolio.git
cd abdus-sami-portfolio
npm ci
npm run dev
```

Open the URL printed by Vite, usually `http://localhost:5173`. In Windows PowerShell, use `npm.cmd` in place of `npm` if execution policy blocks `npm.ps1`; changing system execution policy is unnecessary.

| Command | Purpose |
| --- | --- |
| `npm ci` | Install locked dependencies |
| `npm run dev` | Start development server |
| `npm run build` | Generate static production files in `dist/` |
| `npm run preview` | Serve the generated build locally |

To check production output locally:

```bash
npm run build
npm run preview
```

Edit content and links in `src/App.jsx`, styles in `src/styles.css`, and metadata in `index.html`. To regenerate the public resume, install ReportLab (`python -m pip install reportlab`) and run `python scripts/build_resume.py`. The generator searches for DejaVu Sans in its listed Linux location or Arial in `C:/Windows/Fonts/`; other platforms need a matching font path in `FONT_PAIRS`. Review the PDF before publishing. Python is not needed to build the website with the committed PDF.

## Deployment

The existing deployment is [abdus-sami-portfolio-one.vercel.app](https://abdus-sami-portfolio-one.vercel.app). Existing deployment documentation identifies `main` as the connected Vercel production branch.

| Setting | Value |
| --- | --- |
| Framework | Vite |
| Root directory | Repository root (`.`) |
| Build command | `npm run build` |
| Output directory | `dist` |
| Environment variables | None required |

`vercel.json` records the build settings. `.vercelignore` excludes local tooling, documentation and source Git metadata from CLI uploads. Same-page navigation needs no route rewrites. Root-relative asset and resume URLs assume hosting at the domain root; hosting under a GitHub Pages repository subpath requires Vite base and asset-link adjustments.

## Testing and verification

Current review: **December 2, 2026**. Checks apply to the existing GitHub `main` application; this presentation update does not change application source or the resume.

| Check | Result |
| --- | --- |
| Locked dependency install (`npm ci`) | Passed; npm audit reported 0 known vulnerabilities at install time |
| Production build (`npm run build`) | Passed; 24 modules transformed |
| Automated tests / lint | No test runner, test script or lint script is configured; no automated tests were run |
| Production preview in Edge | Homepage rendered; dark-to-light theme toggle verified; both themes captured |
| Live HTTP checks | Homepage, JS, CSS, favicon and resume returned 200 |
| Public project source links | PlacementPilot and Quote Recommender returned 200 |
| Access-required source links | Study Notes Generator and Smart Complaint Tracker returned 404 to unauthenticated GitHub API requests |
| LinkedIn | Automated request blocked with 999; manual verification needed |

The prior README recorded local filter, resume-download and responsive-layout checks on December 1, 2026. Those are historical results, not new results from this review. Further interaction checks in this pass were interrupted by native browser window availability. Build success and limited browser checks do not establish complete functional or accessibility coverage.

Suggested manual checks after UI changes: navigate every section, exercise all project filters, expand/collapse credentials, switch both themes, download and inspect the resume, and check narrow-screen layout and keyboard navigation. Repeat external-link checks before sharing applications.

## Known limitations

- No automated regression suite, CI workflow or lint configuration is present.
- Theme and filter choices live in component state and reset on reload.
- Two source links are labeled access required. A public 404 cannot distinguish a private repository from a missing one; those URLs are retained rather than replaced with guessed links.
- No verified Study Notes Generator deployment URL is supplied. Its card has no live-demo link.
- Credential links lead to a LinkedIn certifications section, not individual verification pages. Email delivery has not been tested.
- Project descriptions, academic results and credentials are applicant-provided content and require ongoing owner review.
- Google Fonts requires an external request. Exhaustive cross-browser, screen-reader and mobile checks were not performed in this review.
- Resume regeneration needs optional Python dependencies and platform-specific fonts.

## Repository hygiene and public information

The existing site intentionally publishes professional contact information, name, city/region, education, academic results and profile links. See [the publication review](PUBLICATION_REVIEW.md) for existing privacy decisions. Keep private application resumes and personal documents out of this repository.

The current review found no credential-like secrets in tracked text or the public PDF's extracted text, metadata and links. This is a targeted scan, not a guarantee that no secret exists. The PDF has one page and 11 links; no phone number, home address or date of birth was found in that content. The PDF was not modified or regenerated.

`.gitignore` excludes dependencies, builds, environment files, Vercel state, logs, caches, Python environments/bytecode, common editor/OS artifacts and private-key file extensions. These rules do not detect secrets in arbitrary files or remove secrets already committed. Review staged changes before every push; never put credentials in client-side `VITE_` variables, which are shipped to browsers.
