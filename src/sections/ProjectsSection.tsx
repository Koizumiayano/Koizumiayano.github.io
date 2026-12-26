import { projects } from "../data/projects";
import { SectionHeading } from "../components/ui/SectionHeading";
import { ProjectGrid } from "../components/ProjectGrid";

export function ProjectsSection() {
  return (
    <section id="projects" className="py-section">
      <SectionHeading
        title="Projects"
        description="これまでの開発実績・制作物"
      />

      <ProjectGrid projects={projects} />
    </section>
  );
}