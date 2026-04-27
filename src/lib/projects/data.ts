import { Project } from "./types";

export const projects: Project[] = [
  {
    slug: "project-alpha",
    title: "Project Alpha",
    kind: "hybrid",
    summary:
      "A cinematic showcase balancing visual storytelling with robust product analytics.",
    coverType: "image",
    coverImage:
      "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1600&q=80",
    coverPlaceholder: "Muted portrait sequence with soft contrast and filmic texture.",
    metadata: [
      { label: "Stack", value: "TypeScript, PostgreSQL, Supabase" },
      { label: "Gear", value: "35mm equiv, f/1.8, handheld rig" }
    ],
    technicalSpec: [
      { label: "Frontend", value: "Next.js 16.2 + Tailwind 4" },
      { label: "Data", value: "Supabase with role-aware SQL policies" },
      { label: "Media", value: "Optimized responsive image/video delivery" }
    ],
    body: `# Case Study\n\nProject Alpha combines a high-touch art direction process with measurable conversion outcomes.\n\n## Engineering Notes\n\n- Built reusable content blocks for visual and technical narratives.\n- Added structured metadata to unify EXIF and software details.\n\n## Business Impact\n\n- Reduced content publishing friction with a component-driven system.\n- Improved technical transparency for non-technical stakeholders.`
  },
  {
    slug: "series-01",
    title: "Series 01",
    kind: "photography",
    summary:
      "A still-image sequence focused on motion, texture, and urban minimalism.",
    coverType: "video",
    coverImage:
      "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1600&q=80",
    coverPlaceholder: "Slow pan over urban dusk scene, muted tones, shallow depth.",
    metadata: [
      { label: "Gear", value: "Poco F6, 26mm equiv, f/1.7" },
      { label: "Grade", value: "Muted highlights, reality-club inspired palette" }
    ],
    technicalSpec: [
      { label: "Capture", value: "Mobile-first high-res RAW workflow" },
      { label: "Post", value: "Lightweight grade for fast web delivery" },
      { label: "Output", value: "Adaptive sizes and modern image formats" }
    ],
    body: `# Visual Narrative\n\nSeries 01 explores emotional restraint through composition and tonal rhythm.\n\n## Production Notes\n\n- Shot and previewed directly on mobile to preserve spontaneity.\n- Prepared lightweight assets for responsive gallery experiences.`
  }
];

export const projectMap = new Map(projects.map((project) => [project.slug, project]));
