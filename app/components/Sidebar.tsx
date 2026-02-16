"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import {
  LayoutDashboard,
  Users,
  MapPinned,
  CalendarDays,
  BarChart3,
  Settings,
  X,
} from "lucide-react";
import LogoutButton from "@/app/components/LogoutButton";

interface AdminSidebarProps {
  isMobile?: boolean;
  onClose?: () => void;
}

const navItems = [
  {
    name: "Dashboard",
    href: "/admin/dashboard",
    icon: LayoutDashboard,
    color: "text-sky-400",
  },
  {
    name: "Partners",
    href: "/admin/partners",
    icon: Users,
    color: "text-emerald-400",
  },
  {
    name: "Destinations",
    href: "/admin/destinations",
    icon: MapPinned,
    color: "text-amber-400",
  },
  {
    name: "Bookings",
    href: "/admin/bookings",
    icon: CalendarDays,
    color: "text-purple-400",
  },
  {
    name: "Analytics",
    href: "/admin/analytics",
    icon: BarChart3,
    color: "text-pink-400",
  },
  {
    name: "Settings",
    href: "/admin/settings",
    icon: Settings,
    color: "text-gray-400",
  },
];

export default function AdminSidebar({
  isMobile = false,
  onClose,
}: AdminSidebarProps) {
  const pathname = usePathname();

  const baseClasses = `
     left-0 z-50 w-full h-full
    bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900
    text-white transform transition-transform duration-300
    shadow-2xl
  `;

  return (
    <aside
      className={`${baseClasses} ${
        isMobile ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
      }`}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-5 border-b border-white/10">
        <div className="flex flex-col">
          <h1 className="text-lg font-bold tracking-wide">
            Bovn<span className="text-sky-400">Admin</span>
          </h1>
          <span className="text-xs text-gray-400">Operations Panel</span>
        </div>

        {isMobile && (
          <button
            onClick={onClose}
            className="lg:hidden rounded-md p-1 hover:bg-white/10 transition"
          >
            <X size={18} />
          </button>
        )}
      </div>

      {/* Navigation */}
      <nav className="mt-6 px-3 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={isMobile ? onClose : undefined}
              className={`group flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200
                ${
                  isActive
                    ? "bg-white/10 shadow-inner"
                    : "hover:bg-white/5"
                }
              `}
            >
              <Icon
                size={18}
                className={`transition-colors duration-200
                  ${
                    isActive
                      ? item.color
                      : "text-gray-400 group-hover:" + item.color
                  }
                `}
              />

              <span
                className={`text-sm font-medium transition-colors
                  ${
                    isActive
                      ? "text-white"
                      : "text-gray-300 group-hover:text-white"
                  }
                `}
              >
                {item.name}
              </span>

              {isActive && (
                <span className="ml-auto h-2 w-2 rounded-full bg-sky-400" />
              )}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="absolute bottom-0 w-full p-4 border-t border-white/10">
        <div className="mb-3 rounded-xl bg-white/5 px-3 py-2">
          <p className="text-xs text-gray-400">Logged in as</p>
          <p className="text-sm font-medium text-white truncate">
            SUPER_ADMIN
          </p>
        </div>

        <LogoutButton />
      </div>
    </aside>
  );
}
