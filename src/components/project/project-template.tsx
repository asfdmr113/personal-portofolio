import ReactMarkdown from "react-markdown";
import { Project } from "@/lib/projects/types";

type ProjectTemplateProps = {
  project: Project;
};

export function ProjectTemplate({ project }: ProjectTemplateProps) {
  return (
    <article className="container py-12 md:py-16">
      <header
        className="mb-10 overflow-hidden rounded-2xl border p-8 md:p-12"
        style={{
          borderColor: "var(--border)",
          background:
            "linear-gradient(160deg, var(--color-reality-rose), var(--color-reality-slate) 60%, var(--color-reality-olive))"
        }}
      >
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
          className="h-fit rounded-2xl border p-6"
          style={{ borderColor: "var(--border)", background: "var(--surface)" }}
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
          className="rounded-2xl border p-6 md:p-8"
          style={{ borderColor: "var(--border)", background: "var(--surface)" }}
        >
          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <ReactMarkdown>{project.body}</ReactMarkdown>
          </div>
        </section>
      </div>
    </article>
  );
}
