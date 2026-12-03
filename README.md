# Ahmad Sajid — Portfolio

![Portfolio Screenshot](https://iiwoduahtoqiyplgogfl.supabase.co/storage/v1/object/public/media/portfolio-showcase.jpg)

Personal portfolio of **Ahmad Sajid**, a software engineer based in Lahore, Pakistan, specialising in backend systems, AI agents, CRM automation and frontend development. The site presents twelve detailed case studies and a technical blog, and is itself a full production build: a Next.js application with a headless CMS, a relational database and object storage behind it.

[![Live Site](https://img.shields.io/badge/Live_Site-ahmad--sajid.vercel.app-brightgreen?style=for-the-badge)](https://ahmad-sajid.vercel.app)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-ahmad--sajid--offcial-0A66C2?style=for-the-badge&logo=linkedin)](https://www.linkedin.com/in/ahmad-sajid-offcial)

## Features

- **CMS-driven catalogue** — Projects and blog posts are managed in Payload CMS (admin at `/admin`) and rendered as structured case studies: overview, problem, solution, architecture, features, challenges and outcome blocks, with galleries, diagrams and click-to-play video.
- **Custom design system** — "Lahore Dusk", a semantic-token theme in Tailwind CSS v4 with two WCAG-audited modes (Dusk dark / Dawn light), Fraunces display type, Manrope body text and JetBrains Mono labels.
- **Motion throughout** — A gear loader ported from the original static site, staggered hero typography, replaying scroll reveals, a 3D coverflow of featured projects and an auto-advancing blog spotlight.
- **Working contact pipeline** — Contact form protected by Cloudflare Turnstile and delivered by email through Resend, with CMS-managed social links shared across the site.
- **SEO built in** — Per-page metadata and canonical URLs, Open Graph/Twitter cards, Person and BlogPosting structured data, a generated sitemap and robots rules, verified in Google Search Console.
- **Custom error pages** — Branded 404 and error screens in the site's route-map design language.
- **Responsive, gated** — A scripted mobile-overflow sweep (7 routes × 2 phone widths × 5 scroll positions) runs before every release; no sideways scroll is allowed to ship.

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js 16 (App Router), React 19, TypeScript |
| CMS | Payload CMS 3 (Lexical rich text, Postgres adapter, S3 storage) |
| Database & Storage | PostgreSQL on Supabase, S3-compatible media bucket |
| Styling | Tailwind CSS v4, semantic CSS-variable tokens |
| Animation | Motion (`motion/react`), Lenis smooth scrolling |
| Email & Security | Resend, Cloudflare Turnstile |
| Hosting | Vercel (production on `main`) |

## Architecture

One Next.js application serves both the public site and the Payload admin. Dynamic content (projects, posts, technologies, media, social links) lives in Payload collections backed by Postgres; stable page copy lives in typed JSON content files under `content/`, so text changes never require touching components. The full design and build contract is documented in [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md), and the round-by-round build history in [`docs/PLAN.md`](docs/PLAN.md).

```
app/          Routes — (site) public pages, (payload) admin & API
components/   UI, layout, home sections, motion primitives
content/      JSON content houses for stable copy
lib/          Data access, content loaders, labels, images
payload/      CMS config, collections, blocks, globals
assets/       Statically imported brand imagery
scripts/      Verification tooling (mobile-overflow sweep)
docs/         Architecture contract, agent guide, build plan
```

## Local Development

```bash
npm install
# Copy .env.example to .env.local and fill in the values
# (database, Payload secret, S3 storage, Resend, Turnstile) — never commit it
npm run dev        # site on :3000, admin at /admin
```

Quality gates:

```bash
npm run lint
npm run typecheck
npm run build
node scripts/mobile-overflow-check.mjs   # responsive regression sweep
```

## Deployment

Pushes to `main` deploy to Vercel automatically; the canonical address is [ahmad-sajid.vercel.app](https://ahmad-sajid.vercel.app). The original hand-written HTML/CSS/JS site is preserved on the `legacy-html` branch.

## Contact

- **Email:** ahmadsajid41324@gmail.com
- **LinkedIn:** [in/ahmad-sajid-offcial](https://www.linkedin.com/in/ahmad-sajid-offcial)
- **GitHub:** [ahmad-sajid-32](https://github.com/ahmad-sajid-32)

---

© 2026 Ahmad Sajid. All rights reserved.
