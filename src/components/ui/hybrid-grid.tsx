"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Project } from "@/lib/projects/types";

type HybridGridProps = {
  projects: Project[];
};

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12
    }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 22 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55 }
  }
};

export function HybridGrid({ projects }: HybridGridProps) {
  return (
    <section className="container pb-16 md:pb-24">
      <motion.ul
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 gap-6 md:grid-cols-2"
      >
        {projects.map((project) => (
          <motion.li key={project.slug} variants={cardVariants}>
            <Link href={`/projects/${project.slug}`} className="group block">
              <article
                className="overflow-hidden rounded-2xl border"
                style={{ borderColor: "var(--border)", background: "var(--surface)" }}
              >
                <div
                  className="relative flex min-h-72 items-end p-6 md:min-h-80"
                  style={{
                    background:
                      "linear-gradient(145deg, var(--color-reality-rose), var(--color-reality-slate) 65%, var(--color-reality-olive))"
                  }}
                >
                  <p className="max-w-xs text-sm" style={{ color: "var(--color-ink-100)" }}>
                    {project.coverPlaceholder}
                  </p>

                  <div className="absolute inset-0 bg-black/60 p-6 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <div className="mt-auto flex h-full flex-col justify-end">
                      {project.metadata.map((item) => (
                        <p key={item.label} className="text-sm text-white/90">
                          <span className="text-white/60">{item.label}:</span> {item.value}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="space-y-2 p-6">
                  <p className="text-xs uppercase tracking-[0.18em]" style={{ color: "var(--text-muted)" }}>
                    {project.kind}
                  </p>
                  <h2 className="text-2xl" style={{ fontFamily: "var(--font-serif)" }}>
                    {project.title}
                  </h2>
                  <p style={{ color: "var(--text-muted)" }}>{project.summary}</p>
                </div>
              </article>
            </Link>
          </motion.li>
        ))}
      </motion.ul>
    </section>
  );
}
