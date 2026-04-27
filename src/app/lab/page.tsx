import { renderHighlightedCode } from "@/lib/shiki";

const exampleSnippet = `import { createClient } from "@supabase/supabase-js";

const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);

export async function trackEvent() {
  const { error } = await supabase.from("events").insert({
    action: "portfolio_view",
    source: "lab",
  });
  if (error) throw error;
}`;

export default async function LabPage() {
  const highlighted = await renderHighlightedCode(exampleSnippet, "ts");

  return (
    <main className="container py-12 md:py-16">
      <p className="text-xs uppercase tracking-[0.22em]" style={{ color: "var(--text-muted)" }}>
        The Lab
      </p>
      <h1 className="mt-3 text-4xl md:text-5xl" style={{ fontFamily: "var(--font-serif)" }}>
        Experiments and Snippets
      </h1>
      <p className="mt-4 max-w-2xl" style={{ color: "var(--text-muted)" }}>
        Small technical explorations for SQL hardening, Supabase trackers, and
        UI prototypes.
      </p>

      <section className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-6 auto-rows-[130px]">
        <article
          className="md:col-span-4 md:row-span-2 rounded-3xl border p-6"
          style={{
            borderColor: "var(--border)",
            background: "var(--surface)",
            boxShadow: "var(--shadow-layered)"
          }}
        >
          <h2 className="mb-4 text-lg">Snippet: Supabase Event Tracker</h2>
          <div
            className="[&_.shiki]:!bg-transparent [&_.shiki]:text-sm"
            dangerouslySetInnerHTML={{ __html: highlighted }}
          />
        </article>

        <article
          className="md:col-span-2 md:row-span-1 rounded-3xl border p-5"
          style={{
            borderColor: "var(--border)",
            background: "color-mix(in srgb, var(--color-taupe-300) 16%, var(--surface) 84%)",
            boxShadow: "var(--shadow-layered)"
          }}
        >
          <p className="text-xs uppercase tracking-[0.16em]" style={{ color: "var(--text-muted)" }}>
            SQL Hardening
          </p>
          <p className="mt-2 text-sm">Parameterized query checks and role policy test notes.</p>
        </article>

        <article
          className="md:col-span-2 md:row-span-1 rounded-3xl border p-5"
          style={{
            borderColor: "var(--border)",
            background: "color-mix(in srgb, var(--color-olive-300) 15%, var(--surface) 85%)",
            boxShadow: "var(--shadow-layered)"
          }}
        >
          <p className="text-xs uppercase tracking-[0.16em]" style={{ color: "var(--text-muted)" }}>
            UI Prototype
          </p>
          <p className="mt-2 text-sm">Component micro-interactions and accessibility tests.</p>
        </article>

        <article
          className="md:col-span-3 md:row-span-1 rounded-3xl border p-5"
          style={{
            borderColor: "var(--border)",
            background: "var(--surface)",
            boxShadow: "var(--shadow-layered)"
          }}
        >
          <p className="text-xs uppercase tracking-[0.16em]" style={{ color: "var(--text-muted)" }}>
            Tracker Idea
          </p>
          <p className="mt-2 text-sm">Daily dashboard pulse using event ingestion from Supabase webhooks.</p>
        </article>

        <article
          className="md:col-span-3 md:row-span-1 rounded-3xl border p-5"
          style={{
            borderColor: "var(--border)",
            background: "var(--surface)",
            boxShadow: "var(--shadow-layered)"
          }}
        >
          <p className="text-xs uppercase tracking-[0.16em]" style={{ color: "var(--text-muted)" }}>
            Component Sandbox
          </p>
          <p className="mt-2 text-sm">Testing warm palette UI states and stagger transitions in isolation.</p>
        </article>
      </section>
    </main>
  );
}
