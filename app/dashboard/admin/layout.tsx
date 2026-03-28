"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Calendar,
  Users,
  CreditCard,
  BarChart3,
  Settings,
  ShieldAlert,
  Database,
  Sparkles,
} from "lucide-react";

const menu = [
  { name: "Events", href: "/dashboard/admin/events", icon: Calendar },
  { name: "Users", href: "/dashboard/admin/users", icon: Users },
  { name: "Bookings", href: "/dashboard/admin/bookings", icon: CreditCard },
  { name: "Analytics", href: "/dashboard/admin/analytics", icon: BarChart3 },
  { name: "Scraper Monitor", href: "/dashboard/admin/scraper", icon: Database },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    // FIX: force admin to fully own the viewport (prevents body scroll/background fight)
      <div className="min-h-screen w-full bg-slate-950 text-white overflow-hidden">      <div className="flex h-full w-full">
        {/* ================= Sidebar (fixed) ================= */}
        <aside className="w-[290px] h-full planora-glass border-r border-white/10 overflow-y-auto custom-scrollbar">
          {/* Brand */}
          <div className="px-6 py-6 border-b border-white/10">
            <div className="flex items-center gap-3">
              <div className="h-11 w-11 rounded-2xl grid place-items-center bg-gradient-to-r from-indigo-600 to-purple-600 shadow-[0_0_32px_rgba(124,58,237,0.35)]">
                <Sparkles className="h-5 w-5 text-white" />
              </div>
              <div className="leading-tight">
                <div className="text-xl font-bold tracking-tight">Planora</div>
                <div className="text-xs text-white/60">Admin Control Center</div>
              </div>
            </div>
          </div>

          {/* Menu */}
          <nav className="p-4 space-y-2">
            {menu.map((item) => {
              const Icon = item.icon;

              // highlight active (works for nested routes too)
              const active =
                pathname === item.href || pathname.startsWith(item.href + "/");

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={[
                    "group flex items-center gap-3 rounded-2xl px-3 py-2.5 transition",
                    "border border-transparent",
                    active
                      ? "bg-white/12 border-white/12 text-white"
                      : "text-white/80 hover:bg-white/8 hover:border-white/10 hover:text-white",
                  ].join(" ")}
                >
                  {/* icon container: perfect center alignment */}
                  <span
                    className={[
                      "h-10 w-10 rounded-2xl grid place-items-center shrink-0",
                      active
                        ? "bg-white/10 shadow-[0_0_26px_rgba(124,58,237,0.20)]"
                        : "bg-white/6 group-hover:bg-white/10",
                    ].join(" ")}
                  >
                    <Icon className="h-[18px] w-[18px] text-white" />
                  </span>

                  <span className="text-sm font-medium">{item.name}</span>
                </Link>
              );
            })}
          </nav>

          {/* optional bottom spacer so last item doesn’t stick to edge */}
          <div className="h-6" />
        </aside>

        {/* ================= Main ================= */}
        <div className="flex-1 h-full flex flex-col overflow-hidden">
          {/* Topbar */}
          <header className=" bg-white/5 backdrop-blur-xl border-b border-white/10">
            <div className="px-6 py-4 flex items-center justify-between">
              <div>
                <div className="text-lg font-semibold">Admin Dashboard</div>
                <div className="text-xs text-white/60">
                  Monitor events • manage approvals • track bookings
                </div>
              </div>

              <button className="px-4 py-2 rounded-2xl font-semibold bg-gradient-to-r from-indigo-600 to-purple-600 shadow-[0_0_30px_rgba(124,58,237,0.35)] hover:opacity-95 active:scale-[0.99] transition">
                New Event
              </button>
            </div>
          </header>

          {/* Content scrolls (sidebar stays fixed) */}
          <main className="flex-1 overflow-y-auto custom-scrollbar p-6 lg:p-8">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
