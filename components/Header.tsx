"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Bell,
  Clock,
  CheckCircle2,
  Zap,
  Flame,
  Check,
  Trash2,
  Menu,
  HelpCircle,
  ListChecks,
  Keyboard,
  Mail,
} from "lucide-react";
import { calculateUserXP, calculateUserLevel } from "@/lib/user-service";
import {
  useNotifications,
  NotificationItem,
  STORAGE_KEY_NOTIFICATIONS,
  NOTIFICATION_EVENT,
} from "@/lib/NotificationContext";

export type { NotificationItem };
export { STORAGE_KEY_NOTIFICATIONS, NOTIFICATION_EVENT };

interface HeaderProps {
  timerActive: boolean;
  timerTime: string;
  userName?: string;
  userTitle?: string;
  onOpenProfile?: () => void;
  userAvatar?: string;
  onToggleMobileMenu?: () => void;
  focusHours?: number;
  completedTasksCount?: number;
}

export function Header({
  timerActive,
  timerTime,
  userName = "Guest User",
  userTitle = "New User",
  onOpenProfile,
  userAvatar = "",
  onToggleMobileMenu,
  focusHours = 0,
  completedTasksCount = 0,
}: HeaderProps) {
  const [isMounted, setIsMounted] = useState(false);
  const [greeting, setGreeting] = useState("Good Afternoon");
  const [currentDateStr, setCurrentDateStr] = useState("");
  const [showNotifications, setShowNotifications] = useState(false);
  const [showHelpMenu, setShowHelpMenu] = useState(false);
  const [showShortcuts, setShowShortcuts] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const helpDropdownRef = useRef<HTMLDivElement>(null);

  const {
    notifications,
    unreadCount,
    markAllAsRead,
    markAsRead,
    clearAllNotifications,
  } = useNotifications();

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowNotifications(false);
      }
      if (helpDropdownRef.current && !helpDropdownRef.current.contains(event.target as Node)) {
        setShowHelpMenu(false);
        setShowShortcuts(false);
      }
    }

    if (showNotifications || showHelpMenu) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showNotifications, showHelpMenu]);

  const toggleNotifications = () => {
    const nextState = !showNotifications;
    setShowNotifications(nextState);
    if (nextState) {
      markAllAsRead();
    }
  };

  useEffect(() => {
    setIsMounted(true);
    const updateTime = () => {
      const now = new Date();
      const hours = now.getHours();
      if (hours < 12) setGreeting("Good Morning");
      else if (hours < 18) setGreeting("Good Afternoon");
      else setGreeting("Good Evening");

      const options: Intl.DateTimeFormatOptions = {
        weekday: "long",
        month: "short",
        day: "numeric",
      };
      setCurrentDateStr(now.toLocaleDateString("en-US", options));
    };

    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  const currentXP = calculateUserXP(focusHours, completedTasksCount);
  const currentLevel = calculateUserLevel(currentXP);
  const isGuestOrNew = userName === "Guest User" || userName === "New User";

  const initials = isGuestOrNew
    ? "GU"
    : userName
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2);

  return (
    <header className="sticky top-0 z-40 flex h-12 w-full items-center border-b border-white/[0.06] bg-zinc-950/80 px-3 backdrop-blur-xl sm:px-6">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={onToggleMobileMenu}
            aria-label="Open Navigation Menu"
            className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg border border-white/[0.06] bg-zinc-900/50 text-slate-300 transition hover:text-white md:hidden"
          >
            <Menu className="h-4 w-4" />
          </button>

          <div className="flex min-w-0 items-center gap-2.5">
            <h1
              className="truncate text-sm font-semibold tracking-tight text-slate-50 sm:text-base"
              suppressHydrationWarning
            >
              {greeting}, {userName.split(" ")[0]}
            </h1>
            {isMounted && currentDateStr ? (
              <span
                className="hidden truncate text-xs text-zinc-400 sm:inline"
                suppressHydrationWarning
              >
                {currentDateStr}
              </span>
            ) : null}
          </div>

          {timerActive && (
            <div className="hidden items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-300 tabular-nums lg:flex">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Deep focus {timerTime}
            </div>
          )}
        </div>

        <div className="ml-auto flex items-center gap-2">
          <div className="relative hidden items-center lg:flex">
            <Search className="pointer-events-none absolute left-2.5 h-3.5 w-3.5 text-zinc-400" />
            <input
              type="text"
              placeholder="Search tasks, sessions, commands..."
              className="h-8 w-60 rounded-lg border border-white/[0.06] bg-zinc-900/50 pl-8 pr-10 text-xs text-slate-200 placeholder:text-zinc-400 focus:border-emerald-500/40 focus:outline-none"
            />
            <kbd className="absolute right-2 rounded border border-white/[0.06] bg-zinc-800 px-1.5 py-0.5 text-[10px] font-medium text-zinc-400">
              ⌘K
            </kbd>
          </div>

          <div ref={helpDropdownRef} className="relative flex-shrink-0">
            <button
              type="button"
              onClick={() => {
                setShowHelpMenu((prev) => !prev);
                setShowShortcuts(false);
              }}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.06] bg-zinc-900/50 text-slate-300 transition hover:text-white active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/20 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950 cursor-pointer"
              aria-label="Help menu"
              aria-expanded={showHelpMenu}
              title="Help & Support"
            >
              <HelpCircle className="h-4 w-4" />
            </button>

            <AnimatePresence>
              {showHelpMenu && (
                <motion.div
                  initial={{ opacity: 0, y: 6, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.97 }}
                  transition={{ duration: 0.14, ease: "easeOut" }}
                  className="absolute right-0 top-full z-50 mt-2 w-64 rounded-xl bg-zinc-900 border border-white/10 shadow-xl p-1.5"
                >
                  <button
                    type="button"
                    onClick={() => {
                      if (typeof window !== "undefined") {
                        window.dispatchEvent(
                          new CustomEvent("flowstate_open_getting_started")
                        );
                      }
                      setShowHelpMenu(false);
                    }}
                    className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-xs font-medium text-zinc-200 hover:bg-white/[0.06] transition-colors cursor-pointer"
                  >
                    <ListChecks className="h-3.5 w-3.5 text-emerald-400" />
                    <span>Getting Started</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setShowShortcuts((prev) => !prev)}
                    className="flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-xs font-medium text-zinc-200 hover:bg-white/[0.06] transition-colors cursor-pointer"
                  >
                    <span className="flex items-center gap-2.5">
                      <Keyboard className="h-3.5 w-3.5 text-zinc-400" />
                      <span>Keyboard Shortcuts</span>
                    </span>
                    <span className="text-[10px] text-zinc-400">
                      {showShortcuts ? "Hide" : "View"}
                    </span>
                  </button>

                  {showShortcuts && (
                    <div className="mx-1.5 my-1 rounded-lg bg-zinc-950/80 border border-white/[0.06] p-2 space-y-1.5 text-[11px]">
                      <div className="flex items-center justify-between text-zinc-300">
                        <span>Search</span>
                        <kbd className="rounded bg-zinc-800 px-1.5 py-0.5 text-[10px] font-mono text-zinc-400">
                          ⌘K
                        </kbd>
                      </div>
                      <div className="flex items-center justify-between text-zinc-300">
                        <span>Start / Pause</span>
                        <kbd className="rounded bg-zinc-800 px-1.5 py-0.5 text-[10px] font-mono text-zinc-400">
                          Space
                        </kbd>
                      </div>
                      <div className="flex items-center justify-between text-zinc-300">
                        <span>Close modal</span>
                        <kbd className="rounded bg-zinc-800 px-1.5 py-0.5 text-[10px] font-mono text-zinc-400">
                          Esc
                        </kbd>
                      </div>
                    </div>
                  )}

                  <a
                    href="mailto:humammoin09@gmail.com"
                    onClick={() => setShowHelpMenu(false)}
                    className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-xs font-medium text-zinc-200 hover:bg-white/[0.06] transition-colors"
                  >
                    <Mail className="h-3.5 w-3.5 text-zinc-400" />
                    <span>Contact Support</span>
                  </a>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div ref={dropdownRef} className="relative flex-shrink-0">
            <button
              type="button"
              onClick={toggleNotifications}
              aria-label="Notifications"
              aria-expanded={showNotifications}
              className="relative flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.06] bg-zinc-900/50 text-slate-300 transition hover:text-white"
            >
              <Bell className="h-4 w-4" />
              {unreadCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full border border-zinc-950 bg-emerald-400 px-1 text-[9px] font-bold text-zinc-950">
                  {unreadCount > 99 ? "99+" : unreadCount}
                </span>
              )}
            </button>

            <AnimatePresence>
              {showNotifications && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.96 }}
                  transition={{ duration: 0.16, ease: "easeOut" }}
                  className="absolute right-0 top-full z-50 mt-2 w-[min(22rem,calc(100vw-1.5rem))] rounded-2xl border border-slate-800 bg-zinc-950/95 p-4 shadow-2xl"
                >
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-300">
                        Notifications
                      </span>
                      {unreadCount > 0 ? (
                        <span className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-medium text-emerald-300">
                          {unreadCount} New
                        </span>
                      ) : (
                        <span className="rounded-full bg-slate-800 px-2 py-0.5 text-[10px] font-medium text-slate-400">
                          All caught up
                        </span>
                      )}
                    </div>
                    {notifications.length > 0 && (
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={markAllAsRead}
                          className="inline-flex items-center gap-1 text-[10px] text-slate-400 transition hover:text-emerald-400"
                        >
                          <Check className="h-3 w-3" />
                          Read
                        </button>
                        <span className="text-slate-700">•</span>
                        <button
                          type="button"
                          onClick={clearAllNotifications}
                          className="inline-flex items-center gap-1 text-[10px] text-slate-400 transition hover:text-rose-400"
                        >
                          <Trash2 className="h-3 w-3" />
                          Clear
                        </button>
                      </div>
                    )}
                  </div>

                  <div className="mt-3 max-h-80 space-y-2 overflow-y-auto pr-1">
                    {notifications.length === 0 ? (
                      <div className="py-8 text-center text-xs text-slate-400">No notifications yet</div>
                    ) : (
                      notifications.map((n, idx) => (
                        <div
                          key={n.id || `notif-${idx}`}
                          onClick={() => {
                            if (!n.read) markAsRead(n.id);
                            if (String(n.title).toLowerCase().includes("welcome to flowstate")) {
                              if (typeof window !== "undefined") {
                                window.dispatchEvent(new CustomEvent("flowstate_open_welcome_modal"));
                              }
                              setShowNotifications(false);
                            }
                          }}
                          className={`flex cursor-pointer items-start gap-2.5 rounded-xl border p-2.5 text-left transition ${
                            n.read
                              ? "border-slate-800 bg-slate-900/60 opacity-80 hover:bg-slate-900"
                              : "border-emerald-500/20 bg-emerald-500/10 hover:bg-emerald-500/15"
                          }`}
                        >
                          <div
                            className={`mt-0.5 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg border ${
                              n.type === "pomodoro"
                                ? "border-amber-500/20 bg-amber-500/10 text-amber-400"
                                : n.type === "task"
                                  ? "border-cyan-500/20 bg-cyan-500/10 text-cyan-400"
                                  : n.type === "streak"
                                    ? "border-orange-500/20 bg-orange-500/10 text-orange-400"
                                    : "border-emerald-500/20 bg-emerald-500/10 text-emerald-400"
                            }`}
                          >
                            {n.type === "pomodoro" ? (
                              <Clock className="h-3.5 w-3.5" />
                            ) : n.type === "task" ? (
                              <CheckCircle2 className="h-3.5 w-3.5" />
                            ) : n.type === "streak" ? (
                              <Flame className="h-3.5 w-3.5" />
                            ) : (
                              <Zap className="h-3.5 w-3.5" />
                            )}
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className={`break-words text-xs leading-snug ${n.read ? "text-slate-300" : "font-semibold text-white"}`}>
                              {n.title}
                            </p>
                            <p className="mt-1 text-[10px] text-slate-400">{n.time}</p>
                          </div>
                          {!n.read && <span className="mt-1.5 h-2 w-2 flex-shrink-0 rounded-full bg-emerald-400" />}
                        </div>
                      ))
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </header>
  );
}
