
import { Link } from 'react-router'

export function HomePage() {
  return (
    <main className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-4xl font-bold text-emerald-700">
        Ayano Portfolio
      </h1>

      <p className="mt-4 text-gray-600">
        Tailwind CSS・React Routerの動作確認
      </p>

      <Link
        to="/projects/sample"
        className="mt-6 inline-block rounded-lg bg-emerald-600 px-6 py-3 text-white hover:bg-emerald-700"
      >
        制作物の詳細を見る
      </Link>
    </main>
  )
}
