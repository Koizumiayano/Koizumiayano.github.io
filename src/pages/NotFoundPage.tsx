
import { Link } from 'react-router'

export function NotFoundPage() {
  return (
    <main className="p-10">
      <h1 className="text-4xl font-bold">404</h1>

      <p className="mt-4">
        ページが見つかりませんでした。
      </p>

      <Link to="/" className="text-emerald-600 underline">
        トップページに戻る
      </Link>
    </main>
  )
}
