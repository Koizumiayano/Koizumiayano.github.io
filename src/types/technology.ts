export type TechnologyCategory =
  | "language"
  | "frontend"
  | "backend"
  | "database"
  | "machine-learning"
  | "infrastructure"
  | "tool"
  | "other";

export type Technology = {
  id: string;
  name: string;
  category: TechnologyCategory;
};

export type TechnologyUse = {
  technologyId: string;
  description: string;
};