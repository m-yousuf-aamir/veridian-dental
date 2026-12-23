<div align="center">

# Veridian Dental & Implant Studio

**Architectural Luxury Meets Clinical Precision — Surgical Implantology & Prosthodontic Reconstruction (Westlake Hills, Austin, TX)**

[![Next.js 15](https://img.shields.io/badge/Next.js-15_App_Router-122B2E?style=flat-square&logo=next.js&logoColor=FAF9F6)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-122B2E?style=flat-square&logo=typescript&logoColor=FAF9F6)](https://www.typescriptlang.org/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4-122B2E?style=flat-square&logo=tailwindcss&logoColor=FAF9F6)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-122B2E?style=flat-square&logo=framer&logoColor=FAF9F6)](https://www.framer.com/motion/)
[![Vercel Ready](https://img.shields.io/badge/Deploy-Vercel_Ready-7D6237?style=flat-square&logo=vercel&logoColor=FAF9F6)](https://veridian-dental.vercel.app)

**[Live Concept Showcase](https://veridian-dental.vercel.app)** · **[Engineered by NeuroCardio](https://neurocardio.app)**

> *Illustrative clinical concept showcase built to demonstrate bespoke editorial design, interactive medical UX, WCAG AA light/dark craft, and full technical SEO in production Next.js.*

</div>

---

## Visual Preview

<table>
  <tr>
    <td width="50%">
      <strong>Desktop — Editorial Architectural Hero (Light Mode)</strong><br/>
      <img src="docs/screenshots/desktop-home-light.png" alt="Veridian Dental & Implant Studio desktop hero in light mode" />
    </td>
    <td width="50%">
      <strong>Desktop — Interactive Clinical Cases Curtain (Dark Mode)</strong><br/>
      <img src="docs/screenshots/desktop-cases-dark.png" alt="Veridian Dental & Implant Studio interactive before and after curtain slider in dark mode" />
    </td>
  </tr>
  <tr>
    <td width="50%">
      <strong>Desktop — Real-Time USD Treatment Fee Estimator</strong><br/>
      <img src="docs/screenshots/desktop-fees-light.png" alt="Veridian Dental & Implant Studio live USD fee estimator with 30/40/30 phased milestones" />
    </td>
    <td width="50%" align="center">
      <strong>Mobile — 375px Responsive Hero &amp; Header</strong><br/>
      <img src="docs/screenshots/mobile-home-light.png" alt="Veridian Dental & Implant Studio mobile responsive hero at 375px" width="240" />
    </td>
  </tr>
</table>

---

## Design Direction & Clinical Philosophy

Most specialty dental websites default to loud gradients, stock smiles, and ambiguous pricing. **Veridian Dental & Implant Studio** takes the opposite stance—pairing Kinfolk / Swiss editorial restraint with transparent US specialty clinical prose:

- **Dual Light & Dark Color Architecture:** Warm Ivory (`#FAF9F6`), Soft Alabaster (`#F2EFE9`), Deep Forest Slate (`#122B2E`), and WCAG AA-calibrated Brushed Brass (`#7D6237`) in Light Mode; Deep Obsidian-Teal (`#0C1618`), Elevated Slate (`#132226`), Accessible Sage-Teal (`#6FA8AC`, `6.88:1`), and Refined Brass (`#C5A670`, `7.92:1`) in Dark Mode.
- **Typography Pairing:** `Cormorant Garamond` with `lining-nums` for architectural headlines and USD financial figures, paired with `Outfit` for crisp UI controls and tabular schedules (`tabular-nums`).
- **Curated Bespoke Media:** 24 custom `.webp` architectural, portrait (`object-[50%_15%]` headroom protection), macro-ceramic, and matched `800×800` diagnostic/definitive case pairs—zero stock URLs or placeholders.

---

## Engineering Highlights

- **60fps Interactive Before / After Curtain Slider (`/cases`):** Pointer-capture, touch, and keyboard-accessible (`ArrowLeft` / `ArrowRight` / `Home` / `End`) `clip-path` comparison across 4 matched diagnostic vs. definitive ceramic studies, with corner labels that auto-fade cleanly to prevent overlap on narrow viewports.
- **Real-Time USD Fee Estimator with Session Persistence (`/fees`):** Integer implant selector (`1–6`), restoration tiers with biomechanical guardrails (auto-requiring 4–6 implants for fixed full-arch zirconia), comfort/imaging options, smooth `requestAnimationFrame` animated USD ticker (`implants × $2,200 + restoration + comfort`), live `30% / 40% / 30%` milestone schedule, and `localStorage` persistence surfaced cleanly in the navigation bar and consultation summary.
- **Schedule-Aware Central Time Consultation Flow (`/consultation`):** Filters upcoming weekday slots dynamically to each specialist's actual clinic schedule (Dr. Caldwell Mon/Tue/Thu, Dr. Marchetti Tue/Wed/Fri, Coordinator Intake Mon–Fri), pairs 45-minute Central Time slots, attaches saved fee estimates automatically, and generates instant `VRD-XXXX` confirmations.
- **Referring Clinician Portal (`/referrals`):** 4-step turnaround promise, TX License/NPI intake, clinical scope validation, restorative-return selection, and drag-and-drop radiograph / CBCT DICOM / STL attachment UI with instant `REF-XXXX` reference logging.
- **Static & SSG Clinical Protocols (`/treatments` & `/treatments/[slug]`):** Filterable 7-discipline catalogue, Framer Motion `layoutId` pathway comparison tabs (`Single Implant`, `Full-Arch Bridge`, `Complex Restorative`), and statically generated detail pages via `generateStaticParams`.
- **Zero-FOUC Theme System & Sleek Custom Scrollbars:** Inline head script initializes theme state prior to first paint with zero hydration mismatch, paired with theme-matched thin scrollbars across Chromium and Firefox.
- **WhatsApp-Readable Open Graph Card & Complete Technical SEO:** Bespoke `1200×630` progressive JPEG (`public/og-veridian.jpg`, ~78 KB) designed for crisp legibility at compact mobile preview widths, plus dynamic `robots.ts`, `sitemap.ts` (all static + 7 SSG treatment routes), canonical alternates, `viewport.themeColor`, and `Dentist` / `MedicalClinic` JSON-LD structured data.

---

## Tech Stack & Project Structure

```text
veridian-dental/
├── docs/screenshots/              # Retina showcase captures for documentation
├── public/
│   ├── images/veridian/           # 24 curated local WebP studio, portrait, & case assets
│   └── og-veridian.jpg            # Bespoke 1200×630 editorial Open Graph card
├── scripts/
│   ├── run-next.mjs               # Cross-platform Next.js runner (native on Linux/Vercel)
│   └── patch-readlink.cjs         # Windows Node 24 readlink EISDIR compatibility shim
└── src/
    ├── app/
    │   ├── cases/                 # Interactive 4-case Before/After curtain archive
    │   ├── clinicians/            # Dual-specialist + coordinator editorial profiles
    │   ├── consultation/          # Schedule-aware Central Time booking flow
    │   ├── contact/               # Westlake Hills access, ADA notes, map & inquiry form
    │   ├── fees/                  # Live USD estimator, 30/40/30 visual, CDT table & FAQ
    │   ├── privacy/ & terms/      # Concept showcase legal disclosures
    │   ├── referrals/             # Referring dentist intake & DICOM dropzone
    │   ├── treatments/            # Filterable catalogue, pathway tabs & [slug] SSG pages
    │   ├── globals.css            # Light/Dark tokens, custom scrollbars, lining numerals
    │   ├── icon.svg               # Sculptural Veridian V + diamond crest favicon
    │   ├── layout.tsx             # Fonts, anti-FOUC theme script, OG/Twitter, JSON-LD
    │   ├── robots.ts              # Dynamic robots.txt
    │   └── sitemap.ts             # Dynamic XML sitemap (17 routes)
    ├── components/                # Navbar, Footer, BeforeAfterSlider, FeeEstimatorClient, etc.
    └── data/veridian.ts           # Typed clinical catalogue, cases, clinicians, & fee tables
```

---

## Local Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Type-check, lint, and verify production build
npx tsc --noEmit
npm run lint
npm run build

# Start production server
npm run start
```

### Vercel Deployment

This repository is ready for zero-configuration import into **Vercel**:
- Set optional `NEXT_PUBLIC_SITE_URL` (defaults to `https://veridian-dental.vercel.app`) to align canonical URLs, `robots.txt`, `sitemap.xml`, and Open Graph links with your custom domain.
- On Linux/Vercel, `scripts/run-next.mjs` delegates directly to `next build` with zero Windows-specific flags or environment mutations.

---

## Attribution & License

Licensed under the [MIT License](LICENSE).

<p>
  <strong>Engineered by <a href="https://neurocardio.app">NeuroCardio</a></strong> — Founded &amp; Architected by <strong>Dr. Syed M. Yousuf Aamir</strong> (<a href="https://github.com/m-yousuf-aamir">M. Yousuf Aamir</a>)
</p>
