import type { TechnologyUse } from "./technology";

export type ProjectLinkType =
  | "github"
  | "demo"
  | "slides"
  | "document"
  | "video"
  | "article"
  | "other";

export type ProjectLink = {
  label: string;
  url: string;
  type: ProjectLinkType;
};

export type ProjectImage = {
  src: string;
  alt: string;
  caption?: string;
};

export type Project = {
  id: string;
  title: string;
  summary: string;
  period: string;
  developmentType: "individual" | "team";

  thumbnail?: string;
  thumbnailAlt?: string;

  background: string;
  features: string[];
  roles: string[];
  technologies: TechnologyUse[];

  challenges?: string[];
  results: string[];
  futureWorks?: string[];

  images?: ProjectImage[];
  links?: ProjectLink[];
};