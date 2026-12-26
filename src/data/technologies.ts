import type { Technology } from "../types/technology";

export const technologies: Technology[] = [
  {
    id: "python",
    name: "Python",
    category: "language",
  },
  {
    id: "typescript",
    name: "TypeScript",
    category: "language",
  },
  {
    id: "javascript",
    name: "JavaScript",
    category: "language",
  },
  {
    id: "react",
    name: "React",
    category: "frontend",
  },
  {
    id: "tailwindcss",
    name: "Tailwind CSS",
    category: "frontend",
  },
  {
    id: "vite",
    name: "Vite",
    category: "tool",
  },
  {
    id: "wxt",
    name: "WXT",
    category: "tool",
  },
  {
    id: "supabase",
    name: "Supabase",
    category: "backend",
  },
  {
    id: "pytorch",
    name: "PyTorch",
    category: "machine-learning",
  },
  {
    id: "librosa",
    name: "librosa",
    category: "other",
  },
  {
    id: "git",
    name: "Git",
    category: "tool",
  },
  {
    id: "github",
    name: "GitHub",
    category: "tool",
  },
  {
    id: "github-actions",
    name: "GitHub Actions",
    category: "infrastructure",
  },
];

export function getTechnology(id: string) {
  return technologies.find(
    (technology) => technology.id === id
  );
}