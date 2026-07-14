"use client";

import { useState } from "react";
import Sidebar from "@/components/Sidebar";

export default function Home() {
  const [goals, setGoals] = useState<string[]>([
    "筋トレ",
    "勉強2時間",
    "アプリ開発",
  ]);

  const [newGoal, setNewGoal] = useState("");

  const addGoal = () => {
    if (newGoal.trim() === "") return;

    setGoals([...goals, newGoal]);
    setNewGoal("");
  };

  return (
    <main className="flex min-h-screen bg-gray-100">
      <Sidebar />

      <section className="flex-1 p-10">

        <h1 className="text-4xl font-bold">
          おかえり、Kaede 👋
        </h1>

        <p className="text-gray-500 mt-2">
          今日も一歩ずつ成長しよう。
        </p>

        <div className="bg-white rounded-2xl shadow p-6 mt-10">

          <h2 className="text-2xl font-bold mb-5">
            🎯 今日の目標
          </h2>

          <div className="flex gap-3">

            <input
              className="border rounded-xl p-3 flex-1"
              placeholder="目標を入力"
              value={newGoal}
              onChange={(e) => setNewGoal(e.target.value)}
            />

            <button
              onClick={addGoal}
              className="bg-blue-600 text-white px-6 rounded-xl"
            >
              追加
            </button>

          </div>

          <ul className="mt-6 space-y-3">

            {goals.map((goal, index) => (

              <li
                key={index}
                className="bg-gray-100 rounded-xl p-4"
              >
                ✅ {goal}
              </li>

            ))}

          </ul>

        </div>

      </section>
    </main>
  );
}