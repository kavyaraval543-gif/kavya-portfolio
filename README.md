# Kavya Raval — Portfolio

Personal portfolio site. Technical Project Management × Product × Data.

Built with Next.js (App Router), TypeScript, Tailwind CSS v4, and Framer Motion.

## Structure

| Path | What it is |
|---|---|
| [`src/app/page.tsx`](src/app/page.tsx) | Homepage — assembles every section in order. |
| [`src/app/projects/[slug]/page.tsx`](src/app/projects/[slug]/page.tsx) | Individual project case-study pages, statically generated from [`src/data/projects.ts`](src/data/projects.ts). |
| [`src/components/`](src/components/) | One component per section (`Hero`, `Metrics`, `Experience`, `Projects`, `Workflow`, `Skills`, `Leadership`, `Certifications`, `Contact`) plus shared primitives (`Button`, `Reveal`, `CornerFrame`, `FlowDiagram`, `AnimatedCounter`, `ProjectVisual`). |
| [`src/data/`](src/data/) | All copy and content, typed. Edit here, not in components. |
| [`src/lib/accent.ts`](src/lib/accent.ts) | Per-project accent color → literal Tailwind class map. |

## Editing content

- **Contact links / resume**: [`src/data/contact.ts`](src/data/contact.ts)
- **Stats section**: [`src/data/metrics.ts`](src/data/metrics.ts)
- **Internship**: [`src/data/experience.ts`](src/data/experience.ts)
- **Projects / case studies**: [`src/data/projects.ts`](src/data/projects.ts) — each project has `sections` (case-study copy), `stats`, an optional `flow` (rendered by `FlowDiagram`), and a `visual` key that picks an illustrative preview graphic in [`ProjectVisual.tsx`](src/components/ProjectVisual.tsx). Swap `ProjectVisual` for a real screenshot (`next/image`) once you have one.
- **Toolbox**: [`src/data/skills.ts`](src/data/skills.ts)
- **Leadership / achievements**: [`src/data/leadership.ts`](src/data/leadership.ts)
- **Certifications**: [`src/data/certifications.ts`](src/data/certifications.ts)

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # type-check + production build
npm run lint    # eslint
```

## Deploying

Deploy on [Vercel](https://vercel.com/new) — no configuration needed, it's a standard Next.js app.
