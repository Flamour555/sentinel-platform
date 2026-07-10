"use client";

import { useState } from "react";
import Sidebar from "../components/Sidebar";
import StatsCard from "../components/StatsCard";

export default function Home() {
  const [website, setWebsite] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleAnalyze = async () => {
    if (!website.trim()) {
      alert("Please enter a website");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch("http://127.0.0.1:8000/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          website,
        }),
      });

      const data = await response.json();
      setResult(data);
    } catch (error) {
      console.error(error);
      alert("Backend is not running.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-zinc-950 text-white">
      <div className="flex">
        <Sidebar />

        <section className="flex-1">
          <header className="border-b border-zinc-800 px-10 py-6">
            <h1 className="text-4xl font-bold tracking-wide">
              SENTINEL
            </h1>

            <p className="mt-2 text-zinc-400">
              AI Competitive Intelligence Platform
            </p>
          </header>

          <section className="mx-auto mt-16 max-w-6xl px-8">
            <h2 className="text-2xl font-semibold">
              Analyze a Competitor
            </h2>

            <div className="mt-6 flex gap-4">
              <input
                type="text"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                placeholder="https://company.com"
                className="flex-1 rounded-xl border border-zinc-700 bg-zinc-900 px-5 py-4 outline-none focus:border-blue-500"
              />

              <button
                onClick={handleAnalyze}
                disabled={loading}
                className="rounded-xl bg-blue-600 px-8 py-4 font-semibold hover:bg-blue-700 disabled:opacity-50"
              >
                {loading ? "Analyzing..." : "Analyze"}
              </button>
            </div>
          </section>

          <section className="mx-auto mt-16 max-w-6xl px-8">
            <h2 className="mb-6 text-2xl font-semibold">
              Dashboard
            </h2>

            <div className="grid grid-cols-3 gap-6">
              <StatsCard title="Analyses" value={0} />
              <StatsCard title="Reports" value={0} />
              <StatsCard title="Competitors" value={0} />
            </div>
          </section>

          {result && (
            <section className="mx-auto mt-10 max-w-6xl px-8">
              <div className="rounded-xl border border-green-700 bg-green-950 p-6">
                <h2 className="text-2xl font-bold">
                  Analysis Result
                </h2>

                <p className="mt-4">
                  <strong>Website:</strong> {result.website}
                </p>

                <p>
                  <strong>Company:</strong> {result.company}
                </p>

                <p>
                  <strong>Status:</strong> {result.message}
                </p>
              </div>
            </section>
          )}

          <section className="mx-auto mt-12 max-w-6xl px-8">
            <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-6">
              <h3 className="text-lg font-semibold">
                System Status
              </h3>

              <p className="mt-3 text-green-400">
                🟢 Ready to analyze competitors
              </p>
            </div>
          </section>

          <section className="mx-auto mt-8 max-w-6xl px-8 pb-12">
            <h2 className="mb-4 text-2xl font-semibold">
              Recent Analyses
            </h2>

            <div className="rounded-xl border border-dashed border-zinc-700 p-10 text-center text-zinc-500">
              No analyses yet.
            </div>
          </section>
        </section>
      </div>
    </main>
  );
}