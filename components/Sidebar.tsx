const menuItems = [
  "🏠 ダッシュボード",
  "🎯 目標",
  "📈 ライフ",
  "📚 勉強",
  "💪 運動",
  "🍚 食事",
  "⚖️ 身体",
  "💰 家計",
  "📝 ジャーナル",
  "⚙️ 設定",
];

export default function Sidebar() {
  return (
    <aside className="w-64 min-h-screen bg-slate-900 text-white p-6">
      <h1 className="text-3xl font-bold mb-8">
        Lumina
      </h1>

      <nav>
        {menuItems.map((item) => (
          <button
            key={item}
            className="w-full text-left px-4 py-3 rounded-xl hover:bg-slate-700 transition mb-2"
          >
            {item}
          </button>
        ))}
      </nav>
    </aside>
  );
}