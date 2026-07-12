"use client";

import Link from "next/link";
import {
  BarChart3,
  Building2,
  CreditCard,
  FileText,
  Gauge,
  Receipt,
  Settings,
  User,
  Users,
  X,
} from "lucide-react";
import type { Route } from "next";

import { APP_NAME } from "@billflow/shared";
import { useUiStore } from "@/store/ui-store";
import { Button } from "@/components/ui/button";

const navItems: Array<{ href: Route; icon: typeof Gauge; label: string }> = [
  { href: "/dashboard", label: "Dashboard", icon: Gauge },
  { href: "/organization", label: "Organization", icon: Building2 },
  { href: "/billing", label: "Billing", icon: CreditCard },
  { href: "/invoices", label: "Invoices", icon: Receipt },
  { href: "/subscriptions", label: "Subscriptions", icon: FileText },
  { href: "/users", label: "Users", icon: Users },
  { href: "/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/settings", label: "Settings", icon: Settings },
  { href: "/profile", label: "Profile", icon: User },
];

export function Sidebar() {
  const sidebarOpen = useUiStore((state) => state.sidebarOpen);
  const setSidebarOpen = useUiStore((state) => state.setSidebarOpen);

  return (
    <>
      {/* Mobile backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 w-72 border-r bg-white px-5 py-6 dark:bg-slate-900 transition-transform duration-300 lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="flex items-center justify-between mb-8">
          <Link
            href="/dashboard"
            className="flex items-center gap-3"
            onClick={() => setSidebarOpen(false)}
          >
            <span className="grid h-10 w-10 place-items-center rounded-lg bg-blue-600 font-semibold text-white">
              BF
            </span>
            <span className="text-lg font-semibold">{APP_NAME}</span>
          </Link>
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close navigation"
          >
            <X className="h-5 w-5" />
          </Button>
        </div>
        <nav className="space-y-1">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setSidebarOpen(false)}
              className="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
            >
              <item.icon className="h-4 w-4" aria-hidden="true" />
              {item.label}
            </Link>
          ))}
        </nav>
      </aside>
    </>
  );
}
