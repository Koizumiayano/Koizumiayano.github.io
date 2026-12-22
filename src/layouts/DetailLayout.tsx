import { Link, Outlet } from "react-router";

export function DetailLayout() {
  return (
    <div className="mx-auto max-w-3xl py-section-sm">
      <Link
        to="/"
        className="text-caption text-primary hover:underline"
      >
        ← トップページへ戻る
      </Link>

      <div className="mt-8">
        <Outlet />
      </div>
    </div>
  );
}