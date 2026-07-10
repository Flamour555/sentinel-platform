export default function Sidebar() {
  return (
    <aside className="w-72 border-r border-zinc-800 min-h-screen p-6">
      <h1 className="text-3xl font-bold">SENTINEL</h1>

      <p className="mt-2 text-sm text-zinc-400">
        AI Competitive Intelligence
      </p>

      <button className="mt-10 w-full rounded-lg bg-blue-600 py-3 font-semibold hover:bg-blue-700">
        + New Analysis
      </button>

      <nav className="mt-10 space-y-2">
        <div className="rounded-lg bg-zinc-900 p-3">Dashboard</div>
        <div className="rounded-lg p-3 hover:bg-zinc-900">Reports</div>
        <div className="rounded-lg p-3 hover:bg-zinc-900">Competitors</div>
        <div className="rounded-lg p-3 hover:bg-zinc-900">Settings</div>
      </nav>
    </aside>
  );
}
