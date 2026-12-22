import { Link } from "react-router";

export function NotFoundPage() {
  return (
    <div className="py-section text-center">
      <h1 className="text-hero text-primary">
        404
      </h1>

      <p className="mt-4 text-body">
        ページが見つかりません。
      </p>

      <Link
        to="/"
        className="mt-6 inline-block rounded-button bg-primary px-6 py-3 text-white"
      >
        トップページへ戻る
      </Link>
    </div>
  );
}