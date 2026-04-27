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

      <section
        className="mt-8 rounded-2xl border p-6"
        style={{ borderColor: "var(--border)", background: "var(--surface)" }}
      >
        <h2 className="mb-4 text-lg">Snippet: Supabase Event Tracker</h2>
        <div
          className="[&_.shiki]:!bg-transparent [&_.shiki]:text-sm"
          dangerouslySetInnerHTML={{ __html: highlighted }}
        />
      </section>
    </main>
  );
}
