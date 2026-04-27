import { Hero } from "@/components/ui/hero";
import { HybridGrid } from "@/components/ui/hybrid-grid";
import { projects } from "@/lib/projects/data";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <HybridGrid projects={projects} />
    </main>
  );
}
