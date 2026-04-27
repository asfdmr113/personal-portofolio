import { ThemeToggle } from "./theme-toggle";

export function Hero() {
  return (
    <header className="container py-12 md:py-20">
      <div className="mb-8 flex items-center justify-between">
        <p className="text-xs uppercase tracking-[0.24em]" style={{ color: "var(--text-muted)" }}>
          Design Engineer
        </p>
        <ThemeToggle />
      </div>
      <h1
        className="max-w-4xl text-4xl leading-tight md:text-6xl"
        style={{ fontFamily: "var(--font-serif)" }}
      >
        Sophisticated minimalist portfolio for cinematic media and technical
        innovation.
      </h1>
      <p className="mt-6 max-w-2xl text-base md:text-lg" style={{ color: "var(--text-muted)" }}>
        Photography, videography, and engineering case studies in one cohesive
        system - crafted for high-end brand presentation and measurable business
        outcomes.
      </p>
    </header>
  );
}
