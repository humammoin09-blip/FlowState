"use client";

import React from "react";
import { motion } from "framer-motion";
import { Flame, Target, CheckCircle2, HeartCrack, ShieldCheck } from "lucide-react";

type StatCardsProps = {
  totalFocusHours: number;
  weeklyFocusHours?: number;
  streakDays: number;
  completedTasks: number;
  totalTasks: number;
  dailyGoalHours: number;
  loading?: boolean;
  isStreakBroken?: boolean;
  daysSinceLastActive?: number;
  canUseStreakSaver?: boolean;
  onUseStreakSaver?: () => void;
  onOpenStreakLossModal?: () => void;
};

export function StatCards({
  totalFocusHours,
  weeklyFocusHours,
  streakDays,
  completedTasks,
  totalTasks,
  dailyGoalHours,
  loading = false,
  isStreakBroken = false,
  daysSinceLastActive = 0,
  canUseStreakSaver = false,
  onUseStreakSaver,
  onOpenStreakLossModal,
}: StatCardsProps) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/[0.06] rounded-xl border border-white/[0.06] bg-zinc-900/50">
        {[1, 2, 3].map((idx) => (
          <div key={idx} className="animate-pulse p-4 sm:p-5">
            <div className="mb-4 flex items-center justify-between">
              <div className="h-3 w-24 rounded-full bg-zinc-800" />
              <div className="h-6 w-20 rounded-full bg-zinc-800" />
            </div>
            <div className="h-8 w-20 rounded-xl bg-zinc-800" />
            <div className="mt-4 h-2 w-full rounded-full bg-zinc-800" />
            <div className="mt-2 h-3 w-32 rounded-full bg-zinc-800" />
          </div>
        ))}
      </div>
    );
  }

  const weekGoalHours = 30;
  const weekHours = weeklyFocusHours ?? totalFocusHours;
  const weekProgressPercent = Math.min(100, Math.round((weekHours / weekGoalHours) * 100));
  const focusGoalPercent = dailyGoalHours > 0 ? Math.min(100, Math.round((totalFocusHours / dailyGoalHours) * 100)) : 0;

  const shakeAnimation = isStreakBroken
    ? {
        x: [0, -5, 5, -4, 4, -2, 2, 0],
        transition: { duration: 0.5, ease: "easeInOut" as const },
      }
    : { x: 0 };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/[0.06] rounded-xl border border-white/[0.06] bg-zinc-900/50 transition-colors duration-150 hover:border-white/[0.12]">
      <div className="p-4 sm:p-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
            <span className="flex h-7 w-7 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-300">
              <Target className="h-3.5 w-3.5" />
            </span>
            Today&apos;s focus
          </div>
          <span className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-medium tabular-nums tracking-tight text-emerald-300">
            {dailyGoalHours}.0h target
          </span>
        </div>

        <div className="mt-5 flex items-end gap-2">
          <span className="text-3xl font-semibold tabular-nums tracking-tight text-white sm:text-4xl">
            {totalFocusHours.toFixed(1)}
          </span>
          <span className="pb-1 text-sm text-slate-400">hrs</span>
        </div>

        <div className="mt-5 space-y-2">
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-800">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${focusGoalPercent}%` }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="h-full rounded-full bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400"
            />
          </div>
          <div className="flex items-center justify-between text-[11px] text-slate-400">
            <span className="tabular-nums tracking-tight">{focusGoalPercent}% of target</span>
            <span className="font-medium text-emerald-300">{totalFocusHours > 0 ? "On track" : "Ready"}</span>
          </div>
        </div>
      </div>

      <motion.div
        animate={shakeAnimation}
        className={`p-4 sm:p-5 ${
          isStreakBroken
            ? "bg-rose-500/[0.04]"
            : streakDays > 0
              ? "bg-emerald-500/[0.03]"
              : ""
        }`}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
            <span
              className={`flex h-7 w-7 items-center justify-center rounded-xl border ${
                isStreakBroken
                  ? "border-rose-500/20 bg-rose-500/10 text-rose-300"
                  : streakDays > 0
                    ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-300"
                    : "border-amber-500/20 bg-amber-500/10 text-amber-300"
              }`}
            >
              {isStreakBroken ? <HeartCrack className="h-3.5 w-3.5" /> : <Flame className="h-3.5 w-3.5" />}
            </span>
            Active streak
          </div>

          {isStreakBroken ? (
            <span
              onClick={onOpenStreakLossModal}
              className="cursor-pointer rounded-full border border-rose-500/20 bg-rose-500/10 px-2 py-0.5 text-[10px] font-medium text-rose-300"
            >
              Broken
            </span>
          ) : streakDays > 0 ? (
            <span className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-medium text-emerald-300">
              Active
            </span>
          ) : (
            <span className="rounded-full border border-white/[0.06] bg-zinc-800 px-2 py-0.5 text-[10px] font-medium text-slate-300">
              Start
            </span>
          )}
        </div>

        {isStreakBroken ? (
          <div className="mt-5 space-y-3">
            <div className="text-2xl font-semibold text-rose-300">Streak broken</div>
            <div className="flex items-center justify-between gap-2 border-t border-rose-500/15 pt-3 text-[11px] text-rose-200">
              <span>
                Last active: {daysSinceLastActive === 1 ? "yesterday" : `${daysSinceLastActive || 2} days ago`}
              </span>
              {canUseStreakSaver && onUseStreakSaver && (
                <button
                  type="button"
                  onClick={onUseStreakSaver}
                  className="inline-flex items-center gap-1 rounded-lg border border-emerald-500/20 bg-emerald-500/10 px-2 py-1 font-medium text-emerald-300"
                >
                  <ShieldCheck className="h-3 w-3" />
                  Save
                </button>
              )}
            </div>
          </div>
        ) : streakDays > 0 ? (
          <div className="mt-5 space-y-3">
            <div className="flex items-end gap-2">
              <span className="text-3xl font-semibold tabular-nums tracking-tight text-white sm:text-4xl">
                {streakDays}
              </span>
              <span className="pb-1 text-sm font-medium text-emerald-300">days</span>
            </div>
            <div className="flex items-center justify-between border-t border-white/[0.06] pt-3 text-[11px] text-slate-400">
              <span className="text-emerald-300">Daily momentum alive</span>
              <span>Keep it rolling</span>
            </div>
          </div>
        ) : (
          <div className="mt-5 space-y-3">
            <div className="flex items-end gap-2">
              <span className="text-3xl font-semibold tabular-nums tracking-tight text-white sm:text-4xl">
                0
              </span>
              <span className="pb-1 text-sm font-medium text-zinc-400">days</span>
            </div>
            <div className="flex items-center justify-between border-t border-white/[0.06] pt-3">
              <div className="flex items-center gap-1.5" aria-label="7-day streak progress">
                {[0, 1, 2, 3, 4, 5, 6].map((dayIdx) => (
                  <span
                    key={dayIdx}
                    className={`h-2 w-2 rounded-full ${
                      dayIdx === 6
                        ? "border border-emerald-400/80 bg-transparent"
                        : "bg-zinc-800"
                    }`}
                  />
                ))}
              </div>
              <span className="text-[11px] text-zinc-400">Today</span>
            </div>
          </div>
        )}
      </motion.div>

      <div className="p-4 sm:p-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
            <span className="flex h-7 w-7 items-center justify-center rounded-xl border border-cyan-500/20 bg-cyan-500/10 text-cyan-300">
              <CheckCircle2 className="h-3.5 w-3.5" />
            </span>
            Week progress
          </div>
          <span className="rounded-full border border-cyan-500/20 bg-cyan-500/10 px-2 py-0.5 text-[10px] font-medium tabular-nums tracking-tight text-cyan-300">
            {weekGoalHours}h goal
          </span>
        </div>

        <div className="mt-5 flex items-end gap-2">
          <span className="text-3xl font-semibold tabular-nums tracking-tight text-white sm:text-4xl">
            {weekHours.toFixed(1)}
          </span>
          <span className="pb-1 text-sm text-slate-400">/ {weekGoalHours}h</span>
        </div>

        <div className="mt-5 space-y-2">
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-800">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${weekProgressPercent}%` }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-400"
            />
          </div>
          <div className="flex items-center justify-between text-[11px] text-slate-400">
            <span className="tabular-nums tracking-tight">{weekProgressPercent}% of goal</span>
            <span className="font-medium tabular-nums tracking-tight text-cyan-300">
              {Math.max(0, weekGoalHours - weekHours).toFixed(1)}h left
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
