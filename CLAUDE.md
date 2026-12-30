# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
yarn dev        # Start development server at localhost:3000
yarn build      # Build for production
yarn start      # Serve the production build (run `yarn build` first, or it fails on missing .next/BUILD_ID)
yarn lint       # Run ESLint
```

There are no tests in this project. Use `npx tsc --noEmit -p .` to type-check after editing `config.tsx`.

## Architecture

This is a single-page personal resume/portfolio website built with Next.js 14 (App Router), TypeScript, and Tailwind CSS.

**All resume content lives in one file:** `src/app/config.tsx`. This exports a single `resume` object typed by the `Resume` interface in `src/app/interface.tsx`. To update any resume data (name, contacts, skills, work experience, education, projects), edit only `config.tsx`.

**Page rendering:** `src/app/page.tsx` is the sole page component. It imports the `resume` object from `config.tsx` and renders everything in a single layout — a pink left sidebar (contact info + skills) and a white right panel (work experience, education, projects). `src/app/layout.tsx` only sets up the font and metadata; there is no nav or menu bar. No routing, no additional pages.

**Content structure in `Resume` interface:**

- `summary` — the paragraph shown in the SUMMARY section at the top of the right panel
- `contacts` — array of icon + name + link items
- `skills` — rendered under the "SKILLS & TOOLS" heading, grouped by topic, each skill with icon path + name. The array order is the display order: Programming Language (always first), Backend, Frontend, Database (MongoDB first), API & Integration, Cloud, Security / Identity, DevOps, Web proxy, Observability, Testing, AI Tools, Collaboration. Programming languages (Java, Kotlin, JS/TS, SQL) belong in their own group, not under Backend.
- `mainSection` — sections (Work Experience, Education, Projects), each with `details` entries that have `name`, `subheader`, optional `dateTime`/`link`, and `descriptions` array
- `descriptions` use a `selector` field: `"label"` renders bold subheadings, `"item"` renders bullet points; `label` field supports inline HTML via `dangerouslySetInnerHTML`
- Work Experience entries use these labels in order: `Responsibilities`, `Key Projects` (items start with a `<b>Project name</b> – ` prefix), `Awards` when there are any, and `Tools`. Older entries use `Highlights` instead of Responsibilities/Key Projects. Write bullets in past tense (present tense for the current job) and as outcomes, not task lists.

**Static assets** are in `public/resume/` — icons in `public/resume/icons/` (`contact/` and `technology/`), profile image at `public/resume/profile.png`, logo at `public/resume/logo.png`. New technology icons usually come from devicon (`cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/...`) or simple-icons (`cdn.jsdelivr.net/npm/simple-icons@<version>/icons/...`). Simple-icons are black unless a `fill` is added, which is how `claude.svg` gets its brand color. When neither set has a logo, use the project's official asset (e.g. `unleash.png`).

**Styling:** Tailwind CSS with the K2D Google Font (Thai subset, weights 300/500/600). Brand colors are `#fd79a8` (pink) and `#a60e32` (dark red). The layout is responsive: single-column on mobile, two-column (`lg:flex-row`) on large screens.
