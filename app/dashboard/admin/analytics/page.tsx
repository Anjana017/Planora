"use client";

import { useEffect, useState } from "react";
import { BarChart3, TrendingUp } from "lucide-react";

export default function AnalyticsPage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchAnalytics() {
      try {
        const res = await fetch("/api/admin/analytics");
        const json = await res.json();
        setData(json);
      } catch (error) {
        console.error("Failed to load analytics:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchAnalytics();
  }, []);

  if (loading) return <p className="text-white">Loading analytics...</p>;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="rounded-3xl border border-white/12 bg-white/10 backdrop-blur-xl p-6 shadow-[0_12px_50px_rgba(0,0,0,0.22)]">
        <h1 className="text-xl font-bold tracking-tight text-white">
          Analytics
        </h1>
        <p className="text-sm text-white/60">
          Top cities, engagement and search insights.
        </p>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* City Engagement */}
        <div className="rounded-3xl border border-white/12 bg-white/8 backdrop-blur-xl shadow-[0_12px_40px_rgba(0,0,0,0.20)] overflow-hidden">
          <div className="px-6 py-4 border-b border-white/10 flex items-center gap-3">
            <span className="h-9 w-9 rounded-2xl grid place-items-center bg-white/8">
              <BarChart3 className="h-5 w-5 text-white" />
            </span>
            <div className="text-sm font-semibold text-white">
              City Engagement
            </div>
          </div>

          <div className="p-6 space-y-4">
            {data?.cities?.length > 0 ? (
              data.cities.map((c: any) => {
                const engagement = Math.min(c.bookings * 10, 100); // simple scaling logic

                return (
                  <div key={c.city}>
                    <div className="flex justify-between text-sm">
                      <span className="text-white/90">
                        {c.city || "Unknown"}
                      </span>
                      <span className="text-white/60">
                        {engagement}%
                      </span>
                    </div>

                    <div className="mt-2 h-2 rounded-full bg-white/12">
                      <div
                        className="h-2 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-500"
                        style={{ width: `${engagement}%` }}
                      />
                    </div>
                  </div>
                );
              })
            ) : (
              <p className="text-white/60 text-sm">No city data available</p>
            )}
          </div>
        </div>

        {/* Highlights */}
        <div className="rounded-3xl border border-white/12 bg-white/8 backdrop-blur-xl shadow-[0_12px_40px_rgba(0,0,0,0.20)] overflow-hidden">
          <div className="px-6 py-4 border-b border-white/10 flex items-center gap-3">
            <span className="h-9 w-9 rounded-2xl grid place-items-center bg-white/8">
              <TrendingUp className="h-5 w-5 text-white" />
            </span>
            <div className="text-sm font-semibold text-white">
              Highlights
            </div>
          </div>

          <div className="p-6 space-y-3 text-sm text-white/80">
            <div className="rounded-2xl border border-white/12 bg-white/8 p-4">
              <div className="font-semibold text-white">
                Most searched time
              </div>
              <div className="text-white/60 text-xs mt-1">
                Based on booking peak hours
              </div>
            </div>

            <div className="rounded-2xl border border-white/12 bg-white/8 p-4">
              <div className="font-semibold text-white">
                Most booked event
              </div>
              <div className="text-white/60 text-xs mt-1">
                {data?.topEvent || "No data"}
              </div>
            </div>

            <div className="rounded-2xl border border-white/12 bg-white/8 p-4">
              <div className="font-semibold text-white">
                Abandoned bookings
              </div>
              <div className="text-white/60 text-xs mt-1">
                {data?.abandonedBookings || 0} this month
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}