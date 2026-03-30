"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { KeyRound, LoaderCircle, Lock, UserRound } from "lucide-react";
import { loginWithPassword } from "@/lib/api-client";

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!username.trim() || !password.trim()) {
      setError("请输入用户名和密码。");
      return;
    }

    setError(null);
    setLoading(true);
    try {
      const response = await loginWithPassword(username.trim(), password);
      if (!response.access_token) {
        throw new Error("登录返回缺少 access_token");
      }
      window.localStorage.setItem("access_token", response.access_token);
      router.replace("/");
    } catch {
      setError("登录失败，请检查账号或密码。");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="page-shell grain-overlay relative flex min-h-screen items-center justify-center p-4">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(136,200,255,0.24),transparent_36%),radial-gradient(circle_at_82%_12%,rgba(177,150,255,0.2),transparent_32%),radial-gradient(circle_at_52%_84%,rgba(126,232,210,0.16),transparent_30%)]" />
      <section className="glass-panel-strong relative z-10 w-full max-w-md rounded-3xl p-7 shadow-aurora md:p-8">
        <div className="mb-6 flex items-center gap-3">
          <div className="rounded-2xl border border-white/20 bg-white/10 p-3">
            <KeyRound className="h-5 w-5 text-[#A9D8FF]" />
          </div>
          <div>
            <p className="section-kicker mb-1">Secure Login</p>
            <h1 className="font-display text-3xl text-white/95">欢迎回到栖光</h1>
          </div>
        </div>

        <p className="mb-5 text-sm leading-relaxed text-white/72">登录后即可继续记录你的情绪轨迹。我们会用温和的方式陪你把今天安放好。</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <label className="block">
            <span className="mb-1.5 block text-xs text-white/65">用户名</span>
            <div className="relative">
              <UserRound className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/45" />
              <input
                type="text"
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                className="gentle-input py-3 pl-10 pr-3 text-sm"
                placeholder="请输入用户名"
                autoComplete="username"
              />
            </div>
          </label>

          <label className="block">
            <span className="mb-1.5 block text-xs text-white/65">密码</span>
            <div className="relative">
              <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/45" />
              <input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="gentle-input py-3 pl-10 pr-3 text-sm"
                placeholder="请输入密码"
                autoComplete="current-password"
              />
            </div>
          </label>

          {error ? <p className="rounded-xl border border-[#ffc9c9]/30 bg-[#4f2c37]/45 px-3 py-2 text-sm text-[#ffd8d8]">{error}</p> : null}

          <button type="submit" disabled={loading} className="primary-btn inline-flex w-full items-center justify-center gap-2 px-4 py-3 text-sm">
            {loading ? <LoaderCircle className="h-4 w-4 animate-spin" /> : null}
            {loading ? "登录中..." : "登录并进入首页"}
          </button>
        </form>
      </section>
    </main>
  );
}
