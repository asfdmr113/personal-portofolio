import Image from "next/image";
import ReactMarkdown from "react-markdown";
import { Project } from "@/lib/projects/types";

type ProjectTemplateProps = {
  project: Project;
};

export function ProjectTemplate({ project }: ProjectTemplateProps) {
  const softBlurDataUrl =
    "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0nMTYwMCcgaGVpZ2h0PScxMDAwJyB4bWxucz0naHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmcnPjxyZWN0IHdpZHRoPScxMDAlJyBoZWlnaHQ9JzEwMCUnIGZpbGw9JyNkNmNlYzUnLz48cmVjdCB3aWR0aD0nMTAwJScgaGVpZ2h0PScxMDAlJyBmaWxsPScjYzE2NjZiJyBvcGFjaXR5PScwLjI2Jy8+PC9zdmc+";

  return (
    <article className="container py-12 md:py-16">
      <header
        className="mb-10 overflow-hidden rounded-3xl border p-8 md:p-12"
        style={{
          borderColor: "var(--border)",
          background:
            "linear-gradient(160deg, color-mix(in srgb, var(--accent) 78%, var(--color-taupe-500) 22%), color-mix(in srgb, var(--color-film-blue) 72%, var(--color-taupe-300) 28%) 60%, color-mix(in srgb, var(--color-film-sage) 80%, var(--color-olive-300) 20%))",
          boxShadow: "var(--shadow-layered)"
        }}
      >
        <Image
          src={project.coverImage}
          alt={`${project.title} cinematic backdrop`}
          fill={false}
          width={1400}
          height={560}
          className="mb-6 h-52 w-full rounded-2xl object-cover opacity-70"
          placeholder="blur"
          blurDataURL={softBlurDataUrl}
        />
        <p className="text-xs uppercase tracking-[0.22em] text-white/70">
          Cinematic Header
        </p>
        <h1 className="mt-4 text-4xl text-white md:text-6xl" style={{ fontFamily: "var(--font-serif)" }}>
          {project.title}
        </h1>
        <p className="mt-4 max-w-2xl text-white/80">{project.summary}</p>
      </header>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-[280px_1fr]">
        <aside
          className="h-fit rounded-3xl border p-6"
          style={{
            borderColor: "var(--border)",
            background: "var(--surface)",
            boxShadow: "var(--shadow-layered)"
          }}
        >
          <h2 className="mb-4 text-lg" style={{ fontFamily: "var(--font-serif)" }}>
            Technical Spec
          </h2>
          <ul className="space-y-3">
            {project.technicalSpec.map((item) => (
              <li key={item.label}>
                <p className="text-xs uppercase tracking-[0.16em]" style={{ color: "var(--text-muted)" }}>
                  {item.label}
                </p>
                <p>{item.value}</p>
              </li>
            ))}
          </ul>
        </aside>

        <section
          className="rounded-3xl border p-6 md:p-8"
          style={{
            borderColor: "var(--border)",
            background: "var(--surface)",
            boxShadow: "var(--shadow-layered)"
          }}
        >
          <div className="prose warm-prose max-w-none dark:prose-invert">
            <ReactMarkdown>{project.body}</ReactMarkdown>
          </div>
        </section>
      </div>
    </article>
  );
}
