const summaryCards = [
  { title: "引継ぎタスク", value: "12件", sub: "要確認 3件" },
  { title: "定期タスク", value: "8件", sub: "本日対応 5件" },
  { title: "進行中タスク", value: "14件", sub: "期限注意 2件" },
  { title: "スタッフ", value: "6名", sub: "稼働中 5名" },
];

const handoverTasks = [
  { title: "A店：広告入稿の引継ぎ", staff: "高尾麻美", due: "今日" },
  { title: "B店：見積確認", staff: "濱野あゆみ", due: "明日" },
];

const recurringTasks = [
  { title: "月次レポート作成", staff: "高尾麻美", cycle: "毎月" },
  { title: "求人媒体チェック", staff: "演野あゆみ", cycle: "毎週" },
];

const progressTasks = [
  { title: "新店LP制作", staff: "高尾麻美", progress: "80%" },
  { title: "Instagram運用改善", staff: "濱野あゆみ", progress: "45%" },
];

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-slate-100 text-slate-900">
      <div className="flex min-h-screen">
        <aside className="w-64 bg-slate-900 px-6 py-8 text-white">
          <div className="mb-10">
            <p className="text-xs text-slate-400">TASK MANAGEMENT</p>
            <h1 className="mt-2 text-2xl font-bold">H-CORE</h1>
          </div>

          <nav className="space-y-3">
            <div className="rounded-lg bg-white/10 px-4 py-3 font-medium">
              タスク管理
            </div>
            <div className="rounded-lg px-4 py-3 text-slate-300">
              企業情報
            </div>
            <div className="rounded-lg px-4 py-3 text-slate-300">
              アカウント管理
            </div>
          </nav>

          <div className="mt-10 rounded-xl border border-white/10 bg-white/5 p-4 text-sm text-slate-300">
            <p className="font-semibold text-white">ログイン情報</p>
            <p className="mt-2">担当者: Homare Works</p>
            <p>権限: 管理者</p>
          </div>
        </aside>

        <section className="flex-1 p-8">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">ダッシュボード</p>
              <h2 className="text-3xl font-bold">タスク管理</h2>
            </div>
            <div className="rounded-full bg-white px-4 py-2 text-sm shadow">
              2026 / H-CORE TASK APP
            </div>
          </div>

          <div className="mb-8 flex flex-wrap gap-3">
            <button className="rounded-full border border-blue-600 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
              Dashboard
            </button>
            <button className="rounded-full bg-white px-4 py-2 text-sm text-slate-600 shadow-sm">
              高尾麻美
            </button>
            <button className="rounded-full bg-white px-4 py-2 text-sm text-slate-600 shadow-sm">
              濱野あゆみ
            </button>
            <button className="rounded-full bg-white px-4 py-2 text-sm text-slate-600 shadow-sm">
              演野あゆみ
            </button>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {summaryCards.map((card) => (
              <div key={card.title} className="rounded-2xl bg-white p-5 shadow-sm">
                <p className="text-sm text-slate-500">{card.title}</p>
                <p className="mt-3 text-3xl font-bold">{card.value}</p>
                <p className="mt-2 text-sm text-slate-400">{card.sub}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 grid gap-6 xl:grid-cols-3">
            <section className="rounded-2xl bg-white p-6 shadow-sm">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-lg font-bold">引継ぎタスク</h3>
                <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-700">
                  要対応
                </span>
              </div>
              <div className="space-y-4">
                {handoverTasks.map((task) => (
                  <div key={task.title} className="rounded-xl border border-slate-200 p-4">
                    <p className="font-medium">{task.title}</p>
                    <p className="mt-2 text-sm text-slate-500">担当: {task.staff}</p>
                    <p className="text-sm text-slate-500">期限: {task.due}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-2xl bg-white p-6 shadow-sm">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-lg font-bold">定期タスク</h3>
                <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-medium text-emerald-700">
                  定常運用
                </span>
              </div>
              <div className="space-y-4">
                {recurringTasks.map((task) => (
                  <div key={task.title} className="rounded-xl border border-slate-200 p-4">
                    <p className="font-medium">{task.title}</p>
                    <p className="mt-2 text-sm text-slate-500">担当: {task.staff}</p>
                    <p className="text-sm text-slate-500">周期: {task.cycle}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-2xl bg-white p-6 shadow-sm">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-lg font-bold">進行中タスク</h3>
                <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700">
                  進行中
                </span>
              </div>
              <div className="space-y-4">
                {progressTasks.map((task) => (
                  <div key={task.title} className="rounded-xl border border-slate-200 p-4">
                    <p className="font-medium">{task.title}</p>
                    <p className="mt-2 text-sm text-slate-500">担当: {task.staff}</p>
                    <p className="text-sm text-slate-500">進捗: {task.progress}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </section>
      </div>
    </main>
  );
}
