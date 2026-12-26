
import { Link, useParams } from 'react-router'


export function ProjectDetailPage() {
  const { id } = useParams<{ id: string }>()

  return (
    <main className="min-h-screen bg-white p-10">
      <h1 className="text-3xl font-bold">
        制作物詳細ページ
      </h1>

      <p className="mt-4 text-gray-600">
        制作物ID：{id}
      </p>

      <Link
        to="/"
        className="mt-6 inline-block text-emerald-600 underline"
      >
        トップページに戻る
      </Link>
    </main>
  )
}
