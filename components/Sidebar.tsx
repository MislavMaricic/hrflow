"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  CalendarDays,
  CheckSquare,
  Bell,
  Building2,
} from "lucide-react";

const nav = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/zaposlenici", label: "Zaposlenici", icon: Users },
  { href: "/odmori", label: "Godišnji odmori", icon: CalendarDays },
  { href: "/onboarding", label: "Onboarding", icon: CheckSquare },
  { href: "/compliance", label: "Rokovi", icon: Bell },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-60 min-h-screen bg-white border-r border-gray-200 flex flex-col">
      <div className="px-6 py-5 border-b border-gray-100 flex items-center gap-2">
        <Building2 className="w-6 h-6 text-blue-600" />
        <span className="font-semibold text-gray-900 text-lg">HRFlow</span>
      </div>
      <nav className="flex-1 px-3 py-4 space-y-1">
        {nav.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                active
                  ? "bg-blue-50 text-blue-700"
                  : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              {label}
            </Link>
          );
        })}
      </nav>
      <div className="px-4 py-4 border-t border-gray-100">
        <p className="text-xs text-gray-400">HRFlow MVP v0.1</p>
      </div>
    </aside>
  );
}
