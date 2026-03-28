"use client";

import { useEffect, useState } from "react";

function StatusPill({ status }: { status: string }) {
  const base = "px-3 py-1 rounded-full text-xs font-semibold border";

  if (status === "ACTIVE")
    return (
      <span className={`${base} bg-emerald-400/15 text-emerald-200 border-emerald-400/20`}>
        Active
      </span>
    );

  if (status === "WARNING")
    return (
      <span className={`${base} bg-amber-400/15 text-amber-200 border-amber-400/20`}>
        Warning
      </span>
    );

  return (
    <span className={`${base} bg-rose-400/15 text-rose-200 border-rose-400/20`}>
      Failed
    </span>
  );
}

export default function ScraperMonitorPage() {
  const [sources, setSources] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchSources() {
      try {
        const res = await fetch("/api/admin/scraper");

        if (!res.ok) throw new Error("Failed to fetch");

        const data = await res.json();

        console.log("SCRAPER DATA:", data);

        setSources(Array.isArray(data) ? data : data.sources || []);
      } catch (error) {
        console.error("Failed to load scraper sources:", error);
        setSources([]);
      } finally {
        setLoading(false);
      }
    }

    fetchSources();
  }, []);

  if (loading)
    return <p className="text-white">Loading scraper data...</p>;

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-white/12 bg-white/10 p-6">
        <h1 className="text-xl font-bold text-white">
          Scraper Monitor
        </h1>
        <p className="text-sm text-white/60">
          Check scraper status, last sync time and failures.
        </p>
      </div>

      <div className="rounded-3xl border border-white/12 bg-white/8 overflow-hidden">
        <table className="w-full text-sm text-white/85">
          <thead className="border-b border-white/10 text-white/70">
            <tr>
              <th className="text-left px-6 py-3">Source</th>
              <th className="text-left px-6 py-3">Last Sync</th>
              <th className="text-left px-6 py-3">Status</th>
              <th className="text-left px-6 py-3">Failed Attempts</th>
            </tr>
          </thead>

          <tbody>
            {sources.length === 0 ? (
              <tr>
                <td colSpan={4} className="text-center py-6 text-white/50">
                  No scraper data available ⚠️
                </td>
              </tr>
            ) : (
              sources.map((s) => (
                <tr key={s.id} className="border-b border-white/10">
                  <td className="px-6 py-4">{s.name}</td>
                  <td className="px-6 py-4">
                    {s.lastSync
                      ? new Date(s.lastSync).toLocaleString()
                      : "Never"}
                  </td>
                  <td className="px-6 py-4">
                    <StatusPill status={s.status} />
                  </td>
                  <td className="px-6 py-4">
                    {s.failedAttempts}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}