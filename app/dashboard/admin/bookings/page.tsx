"use client";
import { useEffect, useState } from "react";
import { Search, Filter, CreditCard } from "lucide-react";



function StatusPill({ status }: { status: string }) {
  const s = status.toLowerCase();
  const base = "px-3 py-1 rounded-full text-xs font-semibold border";

  if (s === "paid")
    return (
      <span className={`${base} bg-emerald-400/15 text-emerald-200 border-emerald-400/20`}>
        Paid
      </span>
    );

  if (s === "pending")
    return (
      <span className={`${base} bg-amber-400/15 text-amber-200 border-amber-400/20`}>
        Pending
      </span>
    );

  return (
    <span className={`${base} bg-rose-400/15 text-rose-200 border-rose-400/20`}>
      Cancelled
    </span>
  );
}

export default function BookingsPage() {
  const [bookings, setBookings] = useState<any[]>([]);
const [loading, setLoading] = useState(true);

useEffect(() => {
  async function fetchBookings() {
    try {
      const res = await fetch("/api/admin/bookings");
      const data = await res.json();
      setBookings(data);
    } catch (error) {
      console.error("Error loading bookings:", error);
    } finally {
      setLoading(false);
    }
  }

  fetchBookings();
}, []);
if (loading) return <p className="text-white">Loading bookings...</p>;
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="rounded-3xl border border-white/12 bg-white/10 backdrop-blur-xl p-6 shadow-[0_12px_50px_rgba(0,0,0,0.22)]">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-xl font-bold tracking-tight text-white">Bookings & Payments</h1>
            <p className="text-sm text-white/60">Track payment status, failures, refunds and cancellations.</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
            <div className="relative w-full sm:w-[360px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white/60" />
              <input
                placeholder="Search bookings..."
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

      {/* Table */}
      <div className="rounded-3xl border border-white/12 bg-white/8 backdrop-blur-xl shadow-[0_12px_40px_rgba(0,0,0,0.20)] overflow-hidden">
        <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="h-9 w-9 rounded-2xl grid place-items-center bg-white/8">
              <CreditCard className="h-5 w-5 text-white" />
            </span>
            <div className="text-sm font-semibold text-white">All Bookings</div>
          </div>
          <div className="text-xs text-white/60">{bookings.length} total</div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-white/70">
              <tr className="border-b border-white/10">
                <th className="text-left font-semibold px-6 py-3">Booking ID</th>
                <th className="text-left font-semibold px-6 py-3">User</th>
                <th className="text-left font-semibold px-6 py-3">Event</th>
                <th className="text-left font-semibold px-6 py-3">Amount</th>
                <th className="text-left font-semibold px-6 py-3">Status</th>
              </tr>
            </thead>

            <tbody className="text-white/85">
              {bookings.map((b) => (
                <tr key={b.id} className="border-b border-white/10 hover:bg-white/5 transition">
                  <td className="px-6 py-4 font-semibold text-white">{b.id}</td>
               <td className="px-6 py-4 text-white/80">{b.email}</td>
              <td className="px-6 py-4 text-white/80">{b.event?.title}</td>
<td className="px-6 py-4 text-white/80">₹{b.totalAmount}</td>  
 <td className="px-6 py-4"><StatusPill status={b.status} /></td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>
      </div>
    </div>
  );
}
