export default function Header() {
  return (
    <header className="flex items-center justify-between mb-8">
      <div>
        <h1 className="text-4xl font-bold">
          おかえり、Kaede 👋
        </h1>

        <p className="text-gray-500 mt-2">
          今日も一歩ずつ成長しよう。
        </p>
      </div>

      <div className="bg-white rounded-xl shadow px-5 py-3">
        🔥 7日連続
      </div>
    </header>
  );
}