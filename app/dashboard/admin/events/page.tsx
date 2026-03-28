"use client";
import { useEffect, useState } from "react";

import { Filter, CheckCircle, XCircle, Trash2, Calendar, MapPin, Search } from "lucide-react";

function StatusPill({ status }: { status: string }) {
  const s = status.toLowerCase();
  const base = "px-3 py-1 rounded-full text-xs font-semibold border";
  if (s === "approved") return <span className={`${base} bg-emerald-400/15 text-emerald-200 border-emerald-400/20`}>Approved</span>;
  if (s === "rejected") return <span className={`${base} bg-rose-400/15 text-rose-200 border-rose-400/20`}>Rejected</span>;
  return <span className={`${base} bg-amber-400/15 text-amber-200 border-amber-400/20`}>Pending</span>;
}

export default function EventsPage() {
  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchEvents() {
      try {
        const res = await fetch("/api/admin/events");
        const data = await res.json();
        setEvents(data);
      } catch (error) {
        console.error("Failed to load events:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchEvents();
  }, []);

  if (loading) return <p className="text-white">Loading events...</p>;
  async function updateStatus(id: string, status: string) {
  try {
    await fetch(`/api/admin/events/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });

    // Update UI immediately (no refresh needed)
    setEvents((prev) =>
      prev.map((e) =>
        e.id === id ? { ...e, status } : e
      )
    );
  } catch (error) {
    console.error("Status update failed:", error);
  }
}

async function deleteEvent(id: string) {
  try {
    await fetch(`/api/admin/events/${id}`, {
      method: "DELETE",
    });

    // Remove from UI
    setEvents((prev) => prev.filter((e) => e.id !== id));
  } catch (error) {
    console.error("Delete failed:", error);
  }
}
  return (
    <div className="space-y-6">
      {/* Header strip */}
      <div className="rounded-3xl border border-white/12 bg-white/10 backdrop-blur-xl p-6 shadow-[0_12px_50px_rgba(0,0,0,0.22)]">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-xl font-bold tracking-tight text-white">Events</h1>
            <p className="text-sm text-white/60">Approve, reject, edit and delete events.</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
            <div className="relative w-full sm:w-[360px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white/60" />
              <input
                placeholder="Search events..."
                className="w-full rounded-2xl border border-white/12 bg-white/8 px-10 py-2 text-sm text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-violet-500/40"
              />
            </div>
            <button className="rounded-2xl border border-white/12 bg-white/8 px-4 py-2 text-sm text-white/85 hover:bg-white/12 transition flex items-center justify-center gap-2">
              <Filter className="h-4 w-4" />
              Filters
            </button>
          </div>
        </div>
      </div>

      {/* Table Card */}
      <div className="rounded-3xl border border-white/12 bg-white/8 backdrop-blur-xl shadow-[0_12px_40px_rgba(0,0,0,0.20)] overflow-hidden">
        <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between">
          <div className="text-sm font-semibold text-white">All Events</div>
          <div className="text-xs text-white/60">{events.length} total</div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-white/70">
              <tr className="border-b border-white/10">
                <th className="text-left font-semibold px-6 py-3">Event</th>
                <th className="text-left font-semibold px-6 py-3">Location</th>
                <th className="text-left font-semibold px-6 py-3">Date</th>
                <th className="text-left font-semibold px-6 py-3">Status</th>
                <th className="text-right font-semibold px-6 py-3">Actions</th>
              </tr>
            </thead>

            <tbody className="text-white/85">
              {events.map((e) => (
                <tr key={e.id} className="border-b border-white/10 hover:bg-white/5 transition">
                  <td className="px-6 py-4">
                    <div className="font-semibold text-white">{e.title}</div>
                    <div className="text-xs text-white/55">ID: {e.id}</div>
                  </td>

                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-white/80">
                      <MapPin className="h-4 w-4 text-white/60" />
                      {e.city}
                    </div>
                  </td>

                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-white/80">
                      <Calendar className="h-4 w-4 text-white/60" />
                      {new Date(e.startDateTime).toLocaleDateString()}
                    </div>
                  </td>

                  <td className="px-6 py-4">
                    <StatusPill status={e.status} />
                  </td>

                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <button
  onClick={() => updateStatus(e.id, "APPROVED")}
  className="rounded-xl bg-emerald-500/15 border border-emerald-400/20 px-3 py-2 text-xs font-semibold text-emerald-200 hover:bg-emerald-500/25 transition inline-flex items-center gap-2"
> <CheckCircle className="h-4 w-4" />
  Approve
                      </button>

                      <button
  onClick={() => updateStatus(e.id, "REJECTED")}
  className="rounded-xl bg-rose-500/15 border border-rose-400/20 px-3 py-2 text-xs font-semibold text-rose-200 hover:bg-rose-500/25 transition inline-flex items-center gap-2"
> <XCircle className="h-4 w-4" />
  Reject
                      </button>

                     <button
  onClick={() => deleteEvent(e.id)}
  className="rounded-xl bg-white/8 border border-white/12 px-3 py-2 text-xs font-semibold text-white/85 hover:bg-white/12 transition inline-flex items-center gap-2"
><Trash2 className="h-4 w-4" />
  Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>
      </div>
    </div>
  );
}
