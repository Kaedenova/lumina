"use client";

import { useState } from "react";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/layout/Header";
import StatCard from "@/components/dashboard/StatCard";

type Goal = {
  text: string;
  completed: boolean;
};

export default function Home() {
  const [goals, setGoals] = useState<Goal[]>([
    { text: "筋トレ", completed: false },
    { text: "勉強2時間", completed: false },
    { text: "アプリ開発", completed: false },
  ]);

  const [newGoal, setNewGoal] = useState("");

  const addGoal = () => {
    if (newGoal.trim() === "") return;

    setGoals([
      ...goals,
      {
        text: newGoal,
        completed: false,
      },
    ]);

    setNewGoal("");
  };

  const toggleGoal = (index: number) => {
    const updated = [...goals];
    updated[index].completed = !updated[index].completed;
    setGoals(updated);
  };

  return (
    <main className="flex min-h-screen bg-gray-100">
      <Sidebar />

      <section className="flex-1 p-10">
        <Header />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-10">
          <StatCard
            title="📚 勉強"
            value="2.5h"
            subtitle="+30分 昨日より"
          />

          <StatCard
            title="💪 筋トレ"
            value="完了"
            subtitle="胸・肩"
          />

          <StatCard
            title="🔥 ストリーク"
            value="7日"
            subtitle="継続中"
          />
        </div>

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
                onClick={() => toggleGoal(index)}
                className={`rounded-xl p-4 cursor-pointer transition ${goal.completed
                  ? "bg-green-100 line-through text-gray-500"
                  : "bg-gray-100"
                  }`}
              >
                {goal.completed ? "✅" : "⬜"} {goal.text}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}