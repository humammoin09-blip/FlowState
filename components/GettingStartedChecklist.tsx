"use client";

import React, { useState, useEffect, useSyncExternalStore } from "react";
import { Check, X } from "lucide-react";
import {
  isExtensionInstalled,
  subscribeToExtension,
} from "@/components/InstallExtensionBanner";

export const STORAGE_KEY_GETTING_STARTED_DISMISSED =
  "flowstate_getting_started_dismissed";

interface GettingStartedChecklistProps {
  tasksCount: number;
  focusHours: number;
  onAddMit?: () => void;
  onStartSession?: () => void;
}

export function GettingStartedChecklist({
  tasksCount,
  focusHours,
  onAddMit,
  onStartSession,
}: GettingStartedChecklistProps) {
  const [isMounted, setIsMounted] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  const isBlockerInstalled = useSyncExternalStore(
    subscribeToExtension,
    () => isExtensionInstalled(),
    () => false
  );

  useEffect(() => {
    setIsMounted(true);
    if (typeof window !== "undefined") {
      setIsDismissed(
        localStorage.getItem(STORAGE_KEY_GETTING_STARTED_DISMISSED) === "true"
      );

      const handleReopen = () => {
        try {
          localStorage.removeItem(STORAGE_KEY_GETTING_STARTED_DISMISSED);
        } catch {}
        setIsDismissed(false);
      };

      window.addEventListener("flowstate_open_getting_started", handleReopen);
      return () => {
        window.removeEventListener(
          "flowstate_open_getting_started",
          handleReopen
        );
      };
    }
  }, []);

  const handleDismiss = () => {
    setIsDismissed(true);
    try {
      localStorage.setItem(STORAGE_KEY_GETTING_STARTED_DISMISSED, "true");
    } catch {}
  };

  if (!isMounted || isDismissed) {
    return null;
  }

  const steps = [
    {
      id: "blocker",
      label: "Install the blocker",
      done: isBlockerInstalled,
      actionLabel: "Install",
      onAction: () => {
        if (typeof window !== "undefined") {
          window.dispatchEvent(
            new CustomEvent("flowstate_show_extension_required")
          );
        }
      },
    },
    {
      id: "mit",
      label: "Add your first MIT",
      done: tasksCount > 0,
      actionLabel: "Add",
      onAction: () => {
        if (onAddMit) {
          onAddMit();
        } else if (typeof document !== "undefined") {
          const input = document.querySelector<HTMLInputElement>(
            'input[placeholder*="makes today a win"]'
          );
          input?.focus();
          input?.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      },
    },
    {
      id: "session",
      label: "Complete your first session",
      done: focusHours > 0,
      actionLabel: "Start",
      onAction: () => {
        if (onStartSession) {
          onStartSession();
        } else if (typeof window !== "undefined") {
          window.dispatchEvent(new CustomEvent("flowstate_start_timer"));
        }
      },
    },
  ];

  const completedCount = steps.filter((s) => s.done).length;

  return (
    <div className="rounded-2xl bg-zinc-900/50 border border-white/[0.06] transition-colors duration-150 hover:border-white/[0.12] p-4 space-y-2">
      <div className="flex items-center justify-between gap-2 pb-1">
        <span className="text-xs font-semibold text-zinc-100">Get started</span>
        <div className="flex items-center gap-2">
          <span className="text-xs text-zinc-400 tabular-nums tracking-tight">
            {completedCount} of {steps.length}
          </span>
          <button
            type="button"
            onClick={handleDismiss}
            aria-label="Dismiss getting started checklist"
            className="p-1 rounded text-zinc-400 hover:text-zinc-100 hover:bg-white/[0.06] transition-colors cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="divide-y divide-white/[0.06]">
        {steps.map((step) => (
          <div
            key={step.id}
            className="flex h-10 items-center justify-between gap-2"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <span
                className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                  step.done
                    ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-400"
                    : "border-white/[0.12] bg-zinc-950"
                }`}
              >
                {step.done && <Check className="h-2.5 w-2.5" />}
              </span>
              <span
                className={`truncate text-xs ${
                  step.done ? "line-through text-zinc-500" : "text-zinc-200"
                }`}
              >
                {step.label}
              </span>
            </div>

            {!step.done && (
              <button
                type="button"
                onClick={step.onAction}
                className="shrink-0 rounded-md border border-white/[0.06] bg-zinc-950/70 px-2 py-1 text-[11px] font-medium text-zinc-300 hover:text-white hover:border-white/[0.12] transition-all duration-150 active:scale-[0.98] cursor-pointer"
              >
                {step.actionLabel}
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
