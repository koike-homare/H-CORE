"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const handleLogin = () => {
    if (password === "HOMARE") {
      setError("");
      router.push("/dashboard");
    } else {
      setError("パスワードが違います");
    }
  };

  return (
    <main className="min-h-screen bg-slate-950 text-white flex items-center justify-center px-6">
      <div className="w-full max-w-md rounded-2xl border border-white/10 bg-white/5 p-8 shadow-2xl">
        <div className="mb-8 text-center">
          <p className="text-sm tracking-[0.3em] text-cyan-300">H-CORE</p>
          <h1 className="mt-3 text-3xl font-bold">ログイン</h1>
          <p className="mt-2 text-sm text-slate-300">
            初期パスワードを入力してください
          </p>
        </div>

        <div className="space-y-4">
          <div>
            <label className="mb-2 block text-sm text-slate-300">
              パスワード
            </label>
            <div className="flex items-center rounded-xl border border-white/10 bg-slate-900/70 px-4">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="HOMARE"
                className="w-full bg-transparent py-3 outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="text-sm text-cyan-300 hover:text-cyan-200"
              >
                {showPassword ? "非表示" : "表示"}
              </button>
            </div>
          </div>

          {error && (
            <p className="text-sm text-rose-400">{error}</p>
          )}

          <button
            onClick={handleLogin}
            className="w-full rounded-xl bg-cyan-400 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300"
          >
            ログイン
          </button>
        </div>

        <div className="mt-6 rounded-xl border border-white/10 bg-white/5 p-4 text-sm text-slate-300">
          <p className="font-semibold text-white">ログイン情報</p>
          <p className="mt-2">担当者: Homare Works</p>
          <p>権限: 管理者</p>
        </div>
      </div>
    </main>
  );
}
