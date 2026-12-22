import { Link } from "react-router";
import type { To } from "react-router";

type BackLinkProps = {
  to: To;
  label?: string;
};

export function BackLink({
  to,
  label = "戻る",
}: BackLinkProps) {
  return (
    <Link
      to={to}
      className="
        inline-flex items-center gap-2
        text-caption text-primary
        hover:underline
      "
    >
      <span aria-hidden="true">←</span>
      {label}
    </Link>
  );
}