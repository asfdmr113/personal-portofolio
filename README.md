# Design Engineer Portfolio

A high-end portfolio built with Next.js that blends creative media (Photography/Videography) with technical engineering case studies.

This project is designed around a **Warm & Organic** visual system: analog-film tones, editorial spacing, soft depth, and motion that feels cinematic without being noisy.

## Highlights

- Hybrid homepage grid for media + technical projects
- Project detail template with:
  - cinematic header
  - `Technical Spec` sidebar
  - Markdown narrative body
- Dedicated `/lab` route for experiments and snippets
- Shiki-based code highlighting for technical showcases
- Sanity client/query foundation for galleries and blog posts
- Dark/light mode toggle and Framer Motion transitions

## Tech Stack

- `Next.js 16.2` (App Router)
- `React 19`
- `TypeScript`
- `Tailwind CSS 4`
- `Framer Motion`
- `Shiki`
- `@sanity/client`
- `react-markdown`

## Project Structure

```txt
src/
  app/
    page.tsx                 # Homepage
    lab/page.tsx             # Bento-style experiment lab
    projects/[slug]/page.tsx # Dynamic project detail route
    globals.css              # Theme tokens + global styles
  components/
    ui/
      hero.tsx
      hybrid-grid.tsx
      page-transition.tsx
      theme-toggle.tsx
    project/
      project-template.tsx
  lib/
    projects/
      data.ts
      types.ts
    sanity/
      client.ts
      queries.ts
    shiki.ts
```

## Getting Started

### 1) Install dependencies

```bash
npm install
```

### 2) Configure environment variables

Copy `.env.example` to `.env.local` and set your values:

```env
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
NEXT_PUBLIC_SANITY_DATASET=production
```

### 3) Run development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Available Scripts

- `npm run dev` - run development server
- `npm run build` - create production build
- `npm run start` - run production server
- `npm run lint` - run lint checks

## Design Direction

- **Palette:** warm paper / soft charcoal / faded terracotta, extended with taupe and olive accents
- **Typography:** high-contrast serif headers + clean geometric sans body
- **Surface Language:** rounded cards, layered shadows, soft grain texture
- **Layout Rhythm:** offset/masonry and bento patterns for a more editorial feel

## Content Roadmap

- Replace placeholder project content with real media assets
- Connect Sanity schemas for `galleryItem` and `post`
- Expand `/lab` with interactive experiments and reusable UI prototypes
- Add SEO metadata, OG image generation, and analytics

## Patch Notes

Iteration updates are tracked in [`PATCHNOTES.md`](./PATCHNOTES.md).
