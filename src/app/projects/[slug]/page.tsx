import { notFound } from "next/navigation";
import { ProjectTemplate } from "@/components/project/project-template";
import { projectMap } from "@/lib/projects/data";

export default async function ProjectPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projectMap.get(slug);

  if (!project) {
    notFound();
  }

  return <ProjectTemplate project={project} />;
}
