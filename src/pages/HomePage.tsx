export function HomePage() {
  return (
    <main className="p-8">
      <h1 className="text-heading text-primary">
        デザイントークン確認
      </h1>

      <div className="mt-6 rounded-card bg-surface p-card shadow-card">
        <h2 className="text-subheading">
          サンプルカード
        </h2>

        <p className="text-body text-muted">
          デザインの反映を確認しています。
        </p>

        <button className="mt-4 rounded-button bg-primary px-6 py-3 text-white">
          サンプルボタン
        </button>
      </div>
    </main>
  );
}