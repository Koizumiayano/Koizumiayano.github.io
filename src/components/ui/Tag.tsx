import type { ReactNode } from "react";

type TagProps = {
  children: ReactNode;
};

export function Tag({ children }: TagProps) {
  return (
    <span
      className="
        inline-flex items-center
        rounded-tag bg-secondary
        px-3 py-1 text-caption text-text
      "
    >
      {children}
    </span>
  );
}