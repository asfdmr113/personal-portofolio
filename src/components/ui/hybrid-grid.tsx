"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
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

const softBlurDataUrl =
  "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0nMTYwMCcgaGVpZ2h0PScxMDAwJyB4bWxucz0naHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmcnPjxmaWx0ZXIgaWQ9J2InPjxmZUdhdXNzaWFuQmx1ciBzdGREZXZpYXRpb249JzE4Jy8+PC9maWx0ZXI+PHJlY3Qgd2lkdGg9JzEwMCUnIGhlaWdodD0nMTAwJScgZmlsbD0nI2Q2Y2VjNScvPjxyZWN0IHdpZHRoPScxMDAlJyBoZWlnaHQ9JzEwMCUnIGZpbGw9JyNjMTY2NmInIG9wYWNpdHk9JzAuMjgnIGZpbHRlcj0ndXJsKCNiKScvPjwvc3ZnPg==";

function MediaCover({ project }: { project: Project }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      <Image
        src={project.coverImage}
        alt={`${project.title} cover`}
        fill
        sizes="(min-width: 768px) 50vw, 100vw"
        className={`object-cover transition-all duration-700 ${
          loaded ? "scale-100 blur-0 saturate-100" : "scale-[1.03] blur-md saturate-75"
        }`}
        placeholder="blur"
        blurDataURL={softBlurDataUrl}
        onLoad={() => setLoaded(true)}
      />
      <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(33,33,33,0.44),rgba(33,33,33,0.08))]" />
    </>
  );
}

export function HybridGrid({ projects }: HybridGridProps) {
  return (
    <section className="container pb-16 md:pb-24">
      <motion.ul
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="columns-1 gap-6 md:columns-2"
      >
        {projects.map((project, index) => (
          <motion.li
            key={project.slug}
            variants={cardVariants}
            className={`mb-6 break-inside-avoid ${index % 2 === 1 ? "md:translate-y-8" : ""}`}
          >
            <Link href={`/projects/${project.slug}`} className="group block">
              <article
                className="overflow-hidden rounded-3xl border"
                style={{
                  borderColor: "var(--border)",
                  background: "var(--surface)",
                  boxShadow: "var(--shadow-layered)"
                }}
              >
                <div className="relative flex min-h-72 items-end p-6 md:min-h-80">
                  <MediaCover project={project} />
                  <p className="max-w-xs text-sm" style={{ color: "var(--color-paper-50)" }}>
                    {project.coverPlaceholder}
                  </p>

                  <div className="absolute inset-0 bg-[rgba(33,33,33,0.58)] p-6 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <div className="mt-auto flex h-full flex-col justify-end">
                      {project.metadata.map((item) => (
                        <p key={item.label} className="text-sm text-[rgba(234,231,226,0.94)]">
                          <span className="text-[rgba(234,231,226,0.7)]">{item.label}:</span> {item.value}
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
