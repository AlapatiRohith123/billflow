"use client";

import { useEffect, useRef, useState } from "react";
import { Bell, LogOut, Menu, Search, Settings, User } from "lucide-react";
import { useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";

import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Button } from "@/components/ui/button";
import { api } from "@/services/api";
import { useAuthStore } from "@/store/auth-store";
import { useUiStore } from "@/store/ui-store";

type JwtPayload = {
  email?: string;
  sub?: string;
  [key: string]: unknown;
};

type Notification = {
  id?: string | number;
  title?: string;
  message?: string;
};

function decodeJwtEmail(token: string): string {
  try {
    const parts = token.split(".");
    if (parts.length > 1 && parts[1]) {
      const payload = JSON.parse(atob(parts[1])) as JwtPayload;
      return payload.email ?? "";
    }
    return "";
  } catch {
    return "";
  }
}

export function TopNavbar() {
  const setSidebarOpen = useUiStore((state) => state.setSidebarOpen);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [notificationsDropdownOpen, setNotificationsDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const profileRef = useRef<HTMLDivElement>(null);
  const notificationsRef = useRef<HTMLDivElement>(null);

  const accessToken = useAuthStore((state) => state.accessToken);
  const clear = useAuthStore((state) => state.clear);
  const router = useRouter();

  const userEmail = accessToken ? decodeJwtEmail(accessToken) : "";
  const initial = userEmail ? userEmail.charAt(0).toUpperCase() : "U";

  const { data: notifications = [] } = useQuery<Notification[]>({
    queryKey: ["notifications"],
    queryFn: api.notifications as () => Promise<Notification[]>,
    enabled: !!accessToken,
  });

  const handleLogout = () => {
    clear();
    router.push("/login");
  };

  const handleNavigate = (path: string) => {
    setProfileDropdownOpen(false);
    router.push(path);
  };

  // Close dropdowns on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setProfileDropdownOpen(false);
      }
      if (notificationsRef.current && !notificationsRef.current.contains(event.target as Node)) {
        setNotificationsDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-20 border-b bg-white/90 backdrop-blur dark:bg-slate-900/90">
      <div className="flex h-16 items-center gap-4 px-4 sm:px-6 lg:px-8">
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden"
          onClick={() => setSidebarOpen(true)}
          aria-label="Open navigation"
        >
          <Menu className="h-5 w-5" />
        </Button>
        <div className="relative hidden flex-1 max-w-md sm:flex">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search BillFlow..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-md border border-slate-200 bg-slate-50 py-2 pl-10 pr-4 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-blue-500"
          />
        </div>
        <div className="ml-auto flex items-center gap-2">
          <ThemeToggle />

          {/* Notifications Dropdown */}
          <div className="relative" ref={notificationsRef}>
            <Button
              variant="ghost"
              size="icon"
              aria-label="Notifications"
              onClick={() => setNotificationsDropdownOpen(!notificationsDropdownOpen)}
              className="relative"
            >
              <Bell className="h-5 w-5" />
              {notifications.length > 0 && (
                <span className="absolute right-1 top-1 flex h-2.5 w-2.5 rounded-full bg-red-500 ring-2 ring-white dark:ring-slate-900" />
              )}
            </Button>
            {notificationsDropdownOpen && (
              <div className="absolute right-0 mt-2 w-80 origin-top-right rounded-md border bg-white py-1 shadow-lg ring-1 ring-black/5 outline-none dark:bg-slate-800">
                <div className="px-4 py-2 border-b font-medium text-sm text-slate-700 dark:text-slate-200">
                  Notifications
                </div>
                <div className="max-h-60 overflow-y-auto">
                  {notifications.length === 0 ? (
                    <div className="px-4 py-6 text-center text-sm text-slate-500 dark:text-slate-400">
                      No new notifications
                    </div>
                  ) : (
                    notifications.map((n, i) => (
                      <div
                        key={String(n.id ?? i)}
                        className="px-4 py-3 border-b last:border-b-0 hover:bg-slate-50 dark:hover:bg-slate-700 cursor-pointer"
                      >
                        <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                          {n.title}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                          {n.message}
                        </p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Profile Dropdown */}
          <div className="relative" ref={profileRef}>
            <button
              onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
              className="grid h-9 w-9 place-items-center rounded-full bg-blue-600 text-sm font-semibold text-white hover:bg-blue-700 focus:outline-none transition"
            >
              {initial}
            </button>
            {profileDropdownOpen && (
              <div className="absolute right-0 mt-2 w-56 origin-top-right rounded-md border bg-white py-1 shadow-lg ring-1 ring-black/5 outline-none dark:bg-slate-800">
                {userEmail && (
                  <div className="px-4 py-2 border-b">
                    <p className="text-xs text-slate-500 dark:text-slate-400">Signed in as</p>
                    <p className="text-sm font-semibold text-slate-900 truncate dark:text-slate-100">
                      {userEmail}
                    </p>
                  </div>
                )}
                <div className="py-1">
                  <button
                    onClick={() => handleNavigate("/profile")}
                    className="flex w-full items-center gap-2 px-4 py-2 text-left text-sm text-slate-700 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-700"
                  >
                    <User className="h-4 w-4" />
                    Profile
                  </button>
                  <button
                    onClick={() => handleNavigate("/settings")}
                    className="flex w-full items-center gap-2 px-4 py-2 text-left text-sm text-slate-700 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-700"
                  >
                    <Settings className="h-4 w-4" />
                    Settings
                  </button>
                </div>
                <div className="border-t py-1">
                  <button
                    onClick={handleLogout}
                    className="flex w-full items-center gap-2 px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/30"
                  >
                    <LogOut className="h-4 w-4" />
                    Sign out
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
