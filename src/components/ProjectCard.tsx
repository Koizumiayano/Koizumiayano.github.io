import { Link } from "react-router";
import type { Project } from "../types/project";
import { getTechnology } from "../data/technologies";
import { Card } from "./ui/Card";
import { Tag } from "./ui/Tag";
import { MediaImage } from "./ui/MediaImage";

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link
      to={`/projects/${project.id}`}
      className="block h-full rounded-card"
    >
      <Card className="flex h-full flex-col gap-4 transition-shadow hover:shadow-card-hover">
        {project.thumbnail ? (
          <MediaImage
            src={project.thumbnail}
            alt={project.thumbnailAlt ?? project.title}
            className="aspect-video object-cover"
          />
        ) : (
          <div className="flex aspect-video items-center justify-center rounded-card bg-secondary text-primary">
            {project.title}
          </div>
        )}

        <div className="flex gap-3 text-caption text-muted">
          <span>{project.period}</span>

          <span>
            {project.developmentType === "individual"
              ? "個人開発"
              : "チーム開発"}
          </span>
        </div>

        <h3 className="text-card font-bold">
          {project.title}
        </h3>

        <p className="text-muted">
          {project.summary}
        </p>

        <div className="flex flex-wrap gap-2">
          {project.technologies.map(({ technologyId }) => (
            <Tag key={technologyId}>
              {getTechnology(technologyId)?.name ?? technologyId}
            </Tag>
          ))}
        </div>

        <p className="mt-auto font-medium text-primary">
          詳しく見る →
        </p>
      </Card>
    </Link>
  );
}