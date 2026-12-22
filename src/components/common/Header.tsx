import { Link } from "react-router";
import { Navigation } from "./Navigation";

export function Header() {
  return (
    <header className="border-b border-border bg-surface">
      <div className="mx-auto flex max-w-content flex-wrap items-center justify-between gap-4 px-gutter py-4">
        <Link
          to="/"
          className="text-card font-bold text-primary"
        >
            小泉綾乃/Koizumi Ayano
        </Link>

        <Navigation />
      </div>
    </header>
  );
}