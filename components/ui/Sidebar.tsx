"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn, deviceOnlineStatus } from "@/lib/utils";
import { useDevices } from "@/hooks/useDevices";

const NAV = [
  { href: "/dashboard", label: "Dashboard",      icon: "⬛" },
  { href: "/graph",     label: "Realtime graph",  icon: "📈" },
  { href: "/logs",      label: "Logs / history",  icon: "📋" },
  { href: "/settings",  label: "Settings",         icon: "⚙️" },
];

const STATUS_DOT: Record<string, string> = {
  online:  "bg-green-500",
  warning: "bg-amber-400",
  offline: "bg-red-400",
};

export default function Sidebar() {
  const pathname = usePathname();
  const { devices } = useDevices();

  return (
    <aside className="w-[220px] shrink-0 h-screen sticky top-0 bg-white border-r border-gray-200 flex flex-col overflow-y-auto scrollbar-thin">
      {/* Logo */}
      <div className="px-5 py-4 border-b border-gray-100">
        <p className="text-sm font-semibold text-gray-900 leading-tight">ESP32 Monitor</p>
        <p className="text-xs text-gray-400 mt-0.5">MPU6050 · Supabase · Next.js</p>
      </div>

      {/* Nav */}
      <nav className="px-3 py-3 flex flex-col gap-0.5">
        <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest px-2 mb-1">Menu</p>
        {NAV.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            className={cn(
              "flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-colors",
              pathname.startsWith(href)
                ? "bg-brand-50 text-brand-800 font-medium"
                : "text-gray-600 hover:bg-gray-100"
            )}
          >
            <span className="text-base">{label}</span>
          </Link>
        ))}
      </nav>

      {/* Devices */}
      <div className="px-3 py-3 border-t border-gray-100 mt-2">
        <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest px-2 mb-2">
          Devices ({devices.length})
        </p>
        <div className="flex flex-col gap-0.5">
          {devices.length === 0 && (
            <p className="text-xs text-gray-400 px-2">No devices found</p>
          )}
          {devices.map((d) => {
            const status = deviceOnlineStatus(d.lastSeen);
            return (
              <Link
                key={d.id}
                href={`/device/${d.id}`}
                className={cn(
                  "flex items-center gap-2 px-3 py-2 rounded-lg text-xs transition-colors",
                  pathname === `/device/${d.id}`
                    ? "bg-brand-50 text-brand-800 font-medium"
                    : "text-gray-600 hover:bg-gray-100"
                )}
              >
                <span className={cn("w-2 h-2 rounded-full shrink-0", STATUS_DOT[status])} />
                <span className="truncate font-mono">{d.id}</span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Footer */}
      <div className="mt-auto px-5 py-4 border-t border-gray-100">
        <p className="text-[10px] text-gray-400">v1.0 · Realtime enabled</p>
      </div>
    </aside>
  );
}
