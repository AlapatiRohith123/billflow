"use client";

import { Bell, Menu, Search } from "lucide-react";

import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Button } from "@/components/ui/button";

export function TopNavbar() {
  return (
    <header className="sticky top-0 z-20 border-b bg-white/90 backdrop-blur dark:bg-slate-900/90">
      <div className="flex h-16 items-center gap-4 px-4 sm:px-6 lg:px-8">
        <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Open navigation">
          <Menu className="h-5 w-5" />
        </Button>
        <div className="hidden flex-1 items-center rounded-md border bg-slate-50 px-3 py-2 text-sm text-slate-500 dark:bg-slate-950 sm:flex">
          <Search className="mr-2 h-4 w-4" />
          Search BillFlow
        </div>
        <div className="ml-auto flex items-center gap-2">
          <ThemeToggle />
          <Button variant="ghost" size="icon" aria-label="Notifications">
            <Bell className="h-5 w-5" />
          </Button>
          <div className="grid h-9 w-9 place-items-center rounded-full bg-blue-600 text-sm font-semibold text-white">
            R
          </div>
        </div>
      </div>
    </header>
  );
}
