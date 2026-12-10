"use client";

import SoundscapePlayer from "./SoundscapePlayer";
import React, { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { isExtensionInstalled, subscribeToExtension } from "./InstallExtensionBanner";
import {
  LayoutDashboard,
  Timer,
  CheckSquare,
  BarChart3,
  ChevronLeft,
  ChevronRight,
  Zap,
  X,
  User,
} from "lucide-react";

export type NavTab = "dashboard" | "timer" | "tasks" | "analytics";

interface SidebarProps {
  activeTab: NavTab;
  setActiveTab: (tab: NavTab) => void;
  pendingTasksCount: number;
  timerActive: boolean;
  timerTime: string;
  userAvatar?: string;
  userName?: string;
  userTitle?: string;
  isMobileOpen?: boolean;
  onCloseMobile?: () => void;
  onOpenProfile?: () => void;
}

export function Sidebar({
  activeTab,
  setActiveTab,
  pendingTasksCount,
  timerActive,
  timerTime,
  userAvatar = "",
  userName = "Guest User",
  isMobileOpen = false,
  onCloseMobile,
  onOpenProfile,
}: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const isExtensionActive = useSyncExternalStore(
    subscribeToExtension,
    () => isExtensionInstalled(),
    () => false
  );

  const handleExtensionIndicatorClick = () => {
    if (!isExtensionActive && typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("flowstate_show_extension_required"));
    }
  };

  const navItems = [
    { id: "dashboard" as NavTab, label: "Dashboard", icon: LayoutDashboard },
    {
      id: "timer" as NavTab,
      label: "Timer",
      icon: Timer,
      badge: timerActive ? (
        <span className="rounded-full bg-emerald-500/10 px-1.5 py-0.5 text-[10px] font-medium tabular-nums text-emerald-300">
          {timerTime}
        </span>
      ) : null,
    },
    {
      id: "tasks" as NavTab,
      label: "MIT Tasks",
      icon: CheckSquare,
      badge:
        pendingTasksCount > 0 ? (
          <span className="rounded-full bg-white/[0.06] px-1.5 py-0.5 text-[10px] font-medium tabular-nums text-zinc-300">
            {pendingTasksCount}
          </span>
        ) : null,
    },
    { id: "analytics" as NavTab, label: "Analytics", icon: BarChart3 },
  ];

  const renderAvatar = () => (
    <div className="flex h-6 w-6 shrink-0 items-center justify-center overflow-hidden rounded-full border border-white/[0.06] bg-zinc-900 text-[10px] font-semibold text-zinc-100">
      {userAvatar && (userAvatar.startsWith("data:image/") || userAvatar.startsWith("http")) ? (
        <img src={userAvatar} alt="Avatar" className="h-full w-full object-cover" />
      ) : userAvatar ? (
        <span>{userAvatar}</span>
      ) : userName === "Guest User" ? (
        <User className="h-3.5 w-3.5 text-zinc-400" />
      ) : (
        userName.slice(0, 2).toUpperCase()
      )}
    </div>
  );

  return (
    <>
      <motion.aside
        initial={false}
        animate={{ width: isCollapsed ? 68 : 224 }}
        transition={{ duration: 0.2, ease: "easeInOut" }}
        className={`relative hidden h-screen shrink-0 flex-col border-r border-white/[0.06] bg-zinc-950 md:flex ${
          isCollapsed ? "" : "w-56"
        }`}
      >
        <button
          type="button"
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="absolute -right-3 top-3.5 z-40 flex h-6 w-6 items-center justify-center rounded-full border border-white/[0.06] bg-zinc-900 text-zinc-400 transition hover:text-zinc-100 cursor-pointer"
          title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {isCollapsed ? <ChevronRight className="h-3.5 w-3.5" /> : <ChevronLeft className="h-3.5 w-3.5" />}
        </button>

        {/* Brand */}
        <div className="flex h-12 items-center gap-2.5 border-b border-white/[0.06] px-3.5">
          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-white/[0.06] bg-zinc-900 text-emerald-400">
            <Zap className="h-3.5 w-3.5" />
          </div>

          <AnimatePresence>
            {!isCollapsed && (
              <motion.div
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -6 }}
                transition={{ duration: 0.15 }}
                className="flex items-center gap-2 min-w-0"
              >
                <span className="text-sm font-semibold tracking-tight text-zinc-100">FlowState</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-0.5 px-2 py-3">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`relative flex h-8 w-full items-center gap-2.5 rounded-md px-2 text-left text-[13px] transition-colors duration-150 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/20 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950 cursor-pointer ${
                  isActive
                    ? "text-zinc-100"
                    : "text-zinc-400 hover:bg-white/[0.03] hover:text-zinc-200"
                } ${isCollapsed ? "justify-center" : ""}`}
              >
                {isActive && (
                  <motion.div
                    layoutId="sidebarActiveNav"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    className="absolute inset-0 rounded-md bg-white/[0.06]"
                  />
                )}
                <Icon className={`relative z-10 h-4 w-4 shrink-0 ${isActive ? "text-zinc-100" : "text-zinc-400"}`} />
                {!isCollapsed && <span className="relative z-10 flex-1 truncate font-medium">{item.label}</span>}
                {!isCollapsed && item.badge && <div className="relative z-10 ml-auto">{item.badge}</div>}
              </button>
            );
          })}
        </nav>

        {/* Bottom Compact Rows: Soundscape, Blocker, Profile */}
        <div className="space-y-1 border-t border-white/[0.06] p-2">
          {!isCollapsed && <SoundscapePlayer compact />}

          {/* Quiet Blocker Status Row */}
          <div
            onClick={handleExtensionIndicatorClick}
            className={`flex h-8 items-center rounded-md px-2 text-[13px] ${
              !isExtensionActive ? "cursor-pointer hover:bg-white/[0.03]" : ""
            } ${isCollapsed ? "justify-center" : "justify-between"}`}
            title={
              isExtensionActive
                ? "FlowState Blocker is active"
                : "FlowState Blocker is inactive. Click to install."
            }
          >
            <div className="flex items-center gap-2">
              <span
                className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                  isExtensionActive ? "bg-emerald-400" : "bg-zinc-500"
                }`}
              />
              {!isCollapsed && (
                <span className="text-zinc-400 font-medium">Blocker</span>
              )}
            </div>
            {!isCollapsed && !isExtensionActive && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleExtensionIndicatorClick();
                }}
                className="text-xs font-medium text-zinc-400 hover:text-zinc-100 transition-colors cursor-pointer"
              >
                Install
              </button>
            )}
          </div>

          {/* Single-row Profile */}
          <div
            onClick={onOpenProfile}
            className={`flex h-9 items-center gap-2 rounded-md px-2 transition ${
              onOpenProfile ? "cursor-pointer hover:bg-white/[0.04]" : ""
            } ${isCollapsed ? "justify-center" : ""}`}
            title={onOpenProfile ? "View / edit profile" : undefined}
          >
            {renderAvatar()}
            {!isCollapsed && (
              <>
                <span className="min-w-0 flex-1 truncate text-[13px] font-medium text-zinc-200">
                  {userName}
                </span>
                <ChevronRight className="h-3.5 w-3.5 shrink-0 text-zinc-400" />
              </>
            )}
          </div>

          {!isCollapsed && (
            <div className="flex items-center justify-center gap-3 pt-1 text-[10px] text-zinc-400">
              <Link href="/privacy" className="transition hover:text-zinc-200">
                Privacy
              </Link>
              <span>•</span>
              <Link href="/terms" className="transition hover:text-zinc-200">
                Terms
              </Link>
            </div>
          )}
        </div>
      </motion.aside>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileOpen && (
          <div className="fixed inset-0 z-50 flex md:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={onCloseMobile}
              className="fixed inset-0 bg-zinc-950/80 backdrop-blur-sm"
            />

            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 340, damping: 30 }}
              className="relative z-10 flex h-full w-56 flex-col border-r border-white/[0.06] bg-zinc-950"
            >
              <div className="flex h-12 items-center justify-between border-b border-white/[0.06] px-3.5">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/[0.06] bg-zinc-900 text-emerald-400">
                    <Zap className="h-3.5 w-3.5" />
                  </div>
                  <span className="text-sm font-semibold text-zinc-100">FlowState</span>
                </div>
                <button
                  type="button"
                  onClick={onCloseMobile}
                  aria-label="Close menu"
                  className="flex h-7 w-7 items-center justify-center rounded-md text-zinc-400 transition hover:bg-white/[0.06] hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <nav className="flex-1 space-y-0.5 px-2 py-3">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        setActiveTab(item.id);
                        if (onCloseMobile) onCloseMobile();
                      }}
                      className={`relative flex h-8 w-full items-center gap-2.5 rounded-md px-2 text-left text-[13px] transition-colors duration-150 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/20 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950 ${
                        isActive
                          ? "text-zinc-100"
                          : "text-zinc-400 hover:bg-white/[0.03] hover:text-zinc-200"
                      }`}
                    >
                      {isActive && (
                        <motion.div
                          layoutId="mobileSidebarActiveNav"
                          transition={{ type: "spring", stiffness: 400, damping: 32 }}
                          className="absolute inset-0 rounded-md bg-white/[0.06]"
                        />
                      )}
                      <Icon className={`relative z-10 h-4 w-4 ${isActive ? "text-zinc-100" : "text-zinc-400"}`} />
                      <span className="relative z-10 flex-1 font-medium">{item.label}</span>
                      {item.badge && <div className="relative z-10">{item.badge}</div>}
                    </button>
                  );
                })}
              </nav>

              <div className="space-y-1 border-t border-white/[0.06] p-2">
                <SoundscapePlayer compact />

                <div
                  onClick={handleExtensionIndicatorClick}
                  className="flex h-8 items-center justify-between rounded-md px-2 text-[13px]"
                >
                  <div className="flex items-center gap-2">
                    <span
                      className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                        isExtensionActive ? "bg-emerald-400" : "bg-zinc-500"
                      }`}
                    />
                    <span className="font-medium text-zinc-400">Blocker</span>
                  </div>
                  {!isExtensionActive && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleExtensionIndicatorClick();
                      }}
                      className="text-xs font-medium text-zinc-400 hover:text-zinc-100"
                    >
                      Install
                    </button>
                  )}
                </div>

                <div
                  onClick={() => {
                    if (onCloseMobile) onCloseMobile();
                    if (onOpenProfile) onOpenProfile();
                  }}
                  className="flex h-9 items-center gap-2 rounded-md px-2 hover:bg-white/[0.04]"
                >
                  {renderAvatar()}
                  <span className="min-w-0 flex-1 truncate text-[13px] font-medium text-zinc-200">
                    {userName}
                  </span>
                  <ChevronRight className="h-3.5 w-3.5 shrink-0 text-zinc-400" />
                </div>

                <div className="flex items-center justify-center gap-3 pt-1 text-[10px] text-zinc-400">
                  <Link href="/privacy" onClick={onCloseMobile} className="transition hover:text-zinc-200">
                    Privacy
                  </Link>
                  <span>•</span>
                  <Link href="/terms" onClick={onCloseMobile} className="transition hover:text-zinc-200">
                    Terms
                  </Link>
                </div>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
