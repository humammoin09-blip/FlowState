"use client";

import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BarChart3,
  Calendar,
  Sparkles,
  TrendingUp,
  Zap,
  Clock,
  Target,
  Award,
  Flame,
  FileSpreadsheet,
  Check,
  WifiOff,
  ShieldAlert,
  AlertOctagon,
  Trophy,
  History,
  HeartCrack,
  ShieldCheck,
} from "lucide-react";
import { supabase } from "@/lib/supabase";
import { calculateConsistencyAnalytics } from "@/lib/discipline-service";
import {
  calculateStreakState,
  fetchUserSettingsFromDB,
  FocusSessionRecord,
} from "@/lib/streak-service";
import {
  filterSessionsByUserId,
  filterTasksByUserId,
} from "@/lib/user-service";

interface DayStat {
  day: string;
  hours: number;
  tasks: number;
  intensity: number;
  isPast?: boolean;
  isToday?: boolean;
  isMissed?: boolean;
  dateLabel?: string;
}

interface MatrixCell {
  dayIndex: number;
  intensity: number;
  hours: string;
  dateStr: string;
  formattedDate: string;
  isPast: boolean;
  isToday: boolean;
  isMissed: boolean;
}

export function ConsistencyHeatmap() {
  const [activeView, setActiveView] = useState<"weekly" | "matrix">("weekly");
  const [hoveredDay, setHoveredDay] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [exported, setExported] = useState<boolean>(false);
  const [isOfflineFallback, setIsOfflineFallback] = useState<boolean>(false);
  
  // Real Dynamic States
  const [totalFocusHours, setTotalFocusHours] = useState<number>(0);
  const [completedMitsCount, setCompletedMitsCount] = useState<number>(0);
  const [totalMitsCount, setTotalMitsCount] = useState<number>(0);
  const [consistencyScore, setConsistencyScore] = useState<number>(0);
  const [activeStreak, setActiveStreak] = useState<number>(0);
  const [maxStreak, setMaxStreak] = useState<number>(0);
  const [isStreakBroken, setIsStreakBroken] = useState<boolean>(false);
  const [daysSinceLastBreak, setDaysSinceLastBreak] = useState<number>(0);
  const [missedDaysCount, setMissedDaysCount] = useState<number>(0);

  const [daysData, setDaysData] = useState<DayStat[]>([
    { day: "Mon", hours: 0, tasks: 0, intensity: 0 },
    { day: "Tue", hours: 0, tasks: 0, intensity: 0 },
    { day: "Wed", hours: 0, tasks: 0, intensity: 0 },
    { day: "Thu", hours: 0, tasks: 0, intensity: 0 },
    { day: "Fri", hours: 0, tasks: 0, intensity: 0 },
    { day: "Sat", hours: 0, tasks: 0, intensity: 0 },
    { day: "Sun", hours: 0, tasks: 0, intensity: 0 },
  ]);

  const [matrixData, setMatrixData] = useState<MatrixCell[]>([]);

  const fetchRealAnalytics = useCallback(async () => {
    try {
      setLoading(true);
      setIsOfflineFallback(false);

      const { data: authData } = await supabase.auth.getUser();
      const activeUid =
        authData?.user?.id ||
        (typeof window !== "undefined"
          ? localStorage.getItem("flowstate_active_user_id") || "guest_default"
          : "guest_default");

      // 1. Fetch Focus Sessions from Supabase with safe fallback
      let sessions: Array<{ duration_minutes?: number; created_at?: string; mode?: string }> | null = null;
      try {
        const { data, error } = await supabase.from("focus_sessions").select("*");
        if (error) throw error;
        sessions = filterSessionsByUserId(data || [], activeUid);
        if (sessions && typeof window !== "undefined") {
          localStorage.setItem(`flowstate_cached_focus_sessions_${activeUid}`, JSON.stringify(sessions));
          localStorage.setItem("flowstate_cached_focus_sessions", JSON.stringify(sessions));
        }
      } catch (dbErr) {
        console.warn("Supabase focus_sessions fetch failed, using offline fallback:", dbErr);
        setIsOfflineFallback(true);
        if (typeof window !== "undefined") {
          const cached =
            localStorage.getItem(`flowstate_cached_focus_sessions_${activeUid}`) ||
            localStorage.getItem("flowstate_cached_focus_sessions");
          if (cached) {
            try {
              sessions = filterSessionsByUserId(JSON.parse(cached), activeUid);
            } catch {
              sessions = null;
            }
          }
        }
      }

      // 2. Fetch User Settings & calculate streak
      const userSettings = await fetchUserSettingsFromDB(activeUid);
      const streakState = calculateStreakState({
        sessions: (sessions || []) as FocusSessionRecord[],
        storedData: userSettings,
      });

      setActiveStreak(streakState.currentStreak);
      setMaxStreak(streakState.maxStreak);
      setIsStreakBroken(streakState.isStreakBroken);
      setDaysSinceLastBreak(streakState.daysSinceLastBreak);

      // 3. Map focus session minutes by date & find valid session timestamps
      const sessionMinutesByDate: Record<string, number> = {};
      const validSessionTimestamps: number[] = [];

      if (sessions && sessions.length > 0) {
        sessions.forEach((s) => {
          if (!s.created_at) return;
          let rawTimestamp = s.created_at;
          if (typeof rawTimestamp === "string" && !rawTimestamp.includes("Z") && !rawTimestamp.includes("+")) {
            rawTimestamp = rawTimestamp.replace(" ", "T") + "Z";
          }
          const d = new Date(rawTimestamp);
          const t = d.getTime();
          if (isNaN(t)) return;
          validSessionTimestamps.push(t);

          const y = d.getFullYear();
          const m = String(d.getMonth() + 1).padStart(2, "0");
          const date = String(d.getDate()).padStart(2, "0");
          const key = `${y}-${m}-${date}`;
          sessionMinutesByDate[key] = (sessionMinutesByDate[key] || 0) + (s.duration_minutes || 25);
        });
      }

      // Check if user has had at least 1 active focus day
      const activeDaysCount = Object.keys(sessionMinutesByDate).filter(
        (key) => sessionMinutesByDate[key] > 0
      ).length;
      const hasActiveDay = activeDaysCount > 0;

      // Determine user's account creation date or first session date
      let accountCreatedAtTime: number | null = null;
      if (authData?.user?.created_at) {
        const t = new Date(authData.user.created_at).getTime();
        if (!isNaN(t)) accountCreatedAtTime = t;
      }
      if (!accountCreatedAtTime && userSettings?.createdAt) {
        const t = new Date(userSettings.createdAt).getTime();
        if (!isNaN(t)) accountCreatedAtTime = t;
      }
      if (!accountCreatedAtTime && typeof window !== "undefined") {
        const stored =
          localStorage.getItem(`flowstate_account_created_at_${activeUid}`) ||
          localStorage.getItem("flowstate_account_created_at");
        if (stored) {
          const t = new Date(stored).getTime();
          if (!isNaN(t)) accountCreatedAtTime = t;
        }
      }
      if (!accountCreatedAtTime && activeUid.startsWith("guest_")) {
        const parts = activeUid.split("_");
        const ts = parseInt(parts[1], 10);
        if (!isNaN(ts) && ts > 0) accountCreatedAtTime = ts;
      }
      if (!accountCreatedAtTime && typeof window !== "undefined") {
        accountCreatedAtTime = Date.now();
        localStorage.setItem(
          `flowstate_account_created_at_${activeUid}`,
          new Date(accountCreatedAtTime).toISOString()
        );
      }

      const firstSessionTime =
        validSessionTimestamps.length > 0 ? Math.min(...validSessionTimestamps) : null;

      // Effective start date anchor: use earliest of account creation or first session date
      let effectiveStartTime = accountCreatedAtTime || firstSessionTime || Date.now();
      if (accountCreatedAtTime && firstSessionTime) {
        effectiveStartTime = Math.min(accountCreatedAtTime, firstSessionTime);
      }

      const effectiveStartDate = new Date(effectiveStartTime);
      const startY = effectiveStartDate.getFullYear();
      const startM = String(effectiveStartDate.getMonth() + 1).padStart(2, "0");
      const startD = String(effectiveStartDate.getDate()).padStart(2, "0");
      const userStartDateStr = `${startY}-${startM}-${startD}`;

      // Unified calculation matching app/page.tsx and AIDisciplineCoach
      const analytics = calculateConsistencyAnalytics(sessions || []);
      const currentWeekMins = Object.values(analytics.dayMap).reduce((sum, d) => sum + d.mins, 0);
      const calculatedHours = Number((currentWeekMins / 60).toFixed(1));
      setTotalFocusHours(calculatedHours);

      const now = new Date();
      const todayDayIndex = (now.getDay() + 6) % 7; // Mon = 0, ..., Sun = 6
      const diffToMonday = todayDayIndex;
      const monday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - diffToMonday);

      const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
      const updatedDays = weekDays.map((d, idx) => {
        const hrs = Number((analytics.dayMap[d].mins / 60).toFixed(1));
        let intensity = 0;
        if (hrs >= 6) intensity = 4;
        else if (hrs >= 4) intensity = 3;
        else if (hrs >= 2) intensity = 2;
        else if (hrs > 0) intensity = 1;

        const isPast = idx < todayDayIndex;
        const isToday = idx === todayDayIndex;

        const dayDate = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + idx);
        const dayY = dayDate.getFullYear();
        const dayM = String(dayDate.getMonth() + 1).padStart(2, "0");
        const dayD = String(dayDate.getDate()).padStart(2, "0");
        const dayDateKey = `${dayY}-${dayM}-${dayD}`;

        // Only mark missed if user has at least 1 active day, day is in the past, hrs is 0,
        // and day is on or after user's account creation date / first session date
        const isBeforeUserStart = dayDateKey < userStartDateStr;
        const isMissed = hasActiveDay && isPast && hrs === 0 && !isBeforeUserStart;

        return {
          day: d,
          hours: hrs,
          tasks: analytics.dayMap[d].count,
          intensity,
          isPast,
          isToday,
          isMissed,
        };
      });
      setDaysData(updatedDays);

      // Consistency Score Calculation (Based on weekly target of 30 hours)
      const weeklyTarget = 30;
      const calculatedScore = Math.min(100, Math.round((calculatedHours / weeklyTarget) * 100));
      setConsistencyScore(calculatedScore > 0 ? calculatedScore : 0);

      // 4. Fetch Tasks / MITs with safe fallback
      let tasksData: Array<{ completed?: boolean; duration?: string }> | null = null;
      try {
        const { data, error } = await supabase.from("tasks").select("*");
        if (error) throw error;
        tasksData = filterTasksByUserId(data || [], activeUid);
        if (tasksData && typeof window !== "undefined") {
          localStorage.setItem(`flowstate_cached_tasks_${activeUid}`, JSON.stringify(tasksData));
          localStorage.setItem("flowstate_cached_tasks", JSON.stringify(tasksData));
        }
      } catch (taskErr) {
        console.warn("Supabase tasks fetch failed, using offline fallback:", taskErr);
        setIsOfflineFallback(true);
        if (typeof window !== "undefined") {
          const cached =
            localStorage.getItem(`flowstate_cached_tasks_${activeUid}`) ||
            localStorage.getItem("flowstate_cached_tasks");
          if (cached) {
            try {
              tasksData = filterTasksByUserId(JSON.parse(cached), activeUid);
            } catch {
              tasksData = null;
            }
          }
        }
      }

      if (tasksData) {
        setTotalMitsCount(tasksData.length);
        const completed = tasksData.filter((t) => t.completed).length;
        setCompletedMitsCount(completed);
      }

      // 5. Generate 28-Day Matrix mapping actual daily sessions or immutable failure log
      let matrixMissed = 0;
      const generatedMatrix: MatrixCell[] = Array.from({ length: 28 }, (_, i) => {
        // Day 28 = today (offset 0), Day 1 = 27 days ago (offset 27)
        const daysAgo = 27 - i;
        const targetDate = new Date(now.getFullYear(), now.getMonth(), now.getDate() - daysAgo);
        const y = targetDate.getFullYear();
        const m = String(targetDate.getMonth() + 1).padStart(2, "0");
        const d = String(targetDate.getDate()).padStart(2, "0");
        const dateKey = `${y}-${m}-${d}`;
        const formattedDate = targetDate.toLocaleDateString("en-US", { month: "short", day: "numeric" });

        const mins = sessionMinutesByDate[dateKey] || 0;
        const hrs = Number((mins / 60).toFixed(1));

        let intensity = 0;
        if (hrs >= 6) intensity = 4;
        else if (hrs >= 4) intensity = 3;
        else if (hrs >= 2) intensity = 2;
        else if (hrs > 0) intensity = 1;

        const isPast = daysAgo > 0;
        const isToday = daysAgo === 0;

        // A day is only missed if:
        // 1. User has at least 1 active day (for new users, show 0 missed days until at least 1 active day)
        // 2. The day is in the past
        // 3. Focus hours are 0
        // 4. The day is on or after the user's account creation date / first session date
        const isBeforeUserStart = dateKey < userStartDateStr;
        const isMissed = hasActiveDay && isPast && hrs === 0 && !isBeforeUserStart;

        if (isMissed) matrixMissed++;

        return {
          dayIndex: i + 1,
          intensity,
          hours: hrs.toFixed(1),
          dateStr: dateKey,
          formattedDate,
          isPast,
          isToday,
          isMissed,
        };
      });

      setMatrixData(generatedMatrix);
      setMissedDaysCount(matrixMissed);

    } catch (err) {
      console.error("Graceful error handling in analytics:", err);
      setIsOfflineFallback(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchRealAnalytics();

    const handleAuth = () => {
      fetchRealAnalytics();
    };
    window.addEventListener("flowstate_user_authenticated", handleAuth);
    return () => {
      window.removeEventListener("flowstate_user_authenticated", handleAuth);
    };
  }, [fetchRealAnalytics]);

  // Weekly Productivity Summary & CSV Export
  const handleExportWeeklyReport = () => {
    try {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = { month: "short", day: "numeric", year: "numeric" };
      const dateRangeStr = now.toLocaleDateString("en-US", options);

      let csvContent = `FlowState Weekly Productivity Report\n`;
      csvContent += `Generated At,${now.toISOString()}\n`;
      csvContent += `Report Period,Current Week (${dateRangeStr})\n`;
      csvContent += `Total Weekly Focus Hours,${totalFocusHours} hrs\n`;
      csvContent += `Weekly Consistency Score,${consistencyScore}%\n`;
      csvContent += `Completed MITs,${completedMitsCount} / ${totalMitsCount}\n`;
      csvContent += `Active Streak,${activeStreak} Days\n`;
      csvContent += `Immutable Ledger Missed Days,${missedDaysCount}\n\n`;

      csvContent += `Day,Focus Hours,Sessions Logged,Status,Intensity Level\n`;
      daysData.forEach((d) => {
        const status = d.isMissed
          ? "MISSED (0h Failure Log)"
          : d.hours > 0
          ? "Logged"
          : d.isToday
          ? "Today (In Progress)"
          : "Upcoming";
        csvContent += `${d.day},${d.hours},${d.tasks},${status},Level ${d.intensity}\n`;
      });

      const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.setAttribute("href", url);
      link.setAttribute("download", `FlowState_Weekly_Report_${now.toISOString().split("T")[0]}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      setExported(true);
      setTimeout(() => setExported(false), 2500);
    } catch (err) {
      console.error("Error exporting report:", err);
    }
  };

  const getHeatmapColor = (intensity: number, isMissed?: boolean) => {
    if (isMissed) {
      return "bg-rose-950/60 border-rose-600/70 text-rose-400 font-bold";
    }
    switch (intensity) {
      case 0:
        return "bg-slate-900 border-white/5 text-slate-600";
      case 1:
        return "bg-emerald-950/80 border-emerald-800/40 text-emerald-300";
      case 2:
        return "bg-emerald-800/80 border-emerald-700/50 text-emerald-200";
      case 3:
        return "bg-emerald-600/90 border-emerald-500/60 text-white";
      case 4:
        return "bg-emerald-400 border-emerald-300 text-slate-950 font-bold animate-pulse";
      default:
        return "bg-slate-900";
    }
  };

  const maxHours = 8.0;

  return (
    <div className="space-y-6 pb-12">
      {/* Offline Fallback Banner */}
      <AnimatePresence>
        {isOfflineFallback && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs flex items-center justify-between gap-3 shadow-lg"
          >
            <div className="flex items-center gap-2.5">
              <WifiOff className="w-4 h-4 text-amber-400 shrink-0" />
              <span>
                <strong>Offline Persistence Active:</strong> Operating in cached offline mode. Local session data will sync automatically when connected.
              </span>
            </div>
            <button
              onClick={fetchRealAnalytics}
              className="px-2.5 py-1 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 text-[10px] font-bold text-amber-200 transition-colors"
            >
              Retry Sync
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Plain Analytics Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-xl font-semibold tracking-tight text-white">
          Analytics
        </h1>

        <div className="flex items-center gap-2">
          <div className="flex items-center rounded-lg border border-white/[0.06] bg-zinc-900/50 p-0.5 text-xs">
            <button
              type="button"
              onClick={() => setActiveView("weekly")}
              className={`px-2.5 py-1 rounded-md font-medium transition-colors cursor-pointer ${
                activeView === "weekly"
                  ? "bg-white/[0.08] text-white"
                  : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              7 days
            </button>
            <button
              type="button"
              onClick={() => setActiveView("matrix")}
              className={`px-2.5 py-1 rounded-md font-medium transition-colors cursor-pointer ${
                activeView === "matrix"
                  ? "bg-white/[0.08] text-white"
                  : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              28 days
            </button>
          </div>

          <button
            type="button"
            onClick={handleExportWeeklyReport}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/[0.06] bg-transparent hover:bg-white/[0.06] text-xs font-medium text-zinc-300 hover:text-white transition-all duration-150 active:scale-[0.98] cursor-pointer"
            title="Download Weekly Summary CSV"
          >
            {exported ? (
              <>
                <Check className="w-4 h-4 text-emerald-400" />
                <span>Exported</span>
              </>
            ) : (
              <>
                <FileSpreadsheet className="w-4 h-4 text-zinc-400" />
                <span>Export</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Top 4 Quick Metric Strip */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/[0.06] rounded-xl border border-white/[0.06] bg-zinc-900/50">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="p-4 sm:p-5 animate-pulse space-y-3">
              <div className="h-3 w-24 bg-zinc-800 rounded" />
              <div className="h-8 w-20 bg-zinc-800 rounded" />
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/[0.06] rounded-xl border border-white/[0.06] bg-zinc-900/50 transition-colors duration-150 hover:border-white/[0.12]">
          {/* Total Focus Time */}
          <div className="p-4 sm:p-5">
            <div className="flex items-center justify-between text-zinc-400 mb-2">
              <span className="text-xs font-medium">Total focus time</span>
              <Clock className="w-4 h-4 text-zinc-400" />
            </div>
            <div className="text-2xl sm:text-3xl font-semibold tabular-nums tracking-tight text-white">
              {totalFocusHours} hrs
            </div>
          </div>

          {/* Consistency */}
          <div className="p-4 sm:p-5">
            <div className="flex items-center justify-between text-zinc-400 mb-2">
              <span className="text-xs font-medium">Consistency</span>
              <Target className="w-4 h-4 text-zinc-400" />
            </div>
            <div className="text-2xl sm:text-3xl font-semibold tabular-nums tracking-tight text-white">
              {consistencyScore}%
            </div>
          </div>

          {/* Completed MITs */}
          <div className="p-4 sm:p-5">
            <div className="flex items-center justify-between text-zinc-400 mb-2">
              <span className="text-xs font-medium">Completed MITs</span>
              <Award className="w-4 h-4 text-zinc-400" />
            </div>
            <div className="text-2xl sm:text-3xl font-semibold tabular-nums tracking-tight text-white">
              {completedMitsCount} / {totalMitsCount}
            </div>
          </div>

          {/* Sessions */}
          <div className="p-4 sm:p-5">
            <div className="flex items-center justify-between text-zinc-400 mb-2">
              <span className="text-xs font-medium">Sessions</span>
              <Zap className="w-4 h-4 text-zinc-400" />
            </div>
            <div className="text-2xl sm:text-3xl font-semibold tabular-nums tracking-tight text-white">
              {daysData.reduce((acc, d) => acc + d.tasks, 0)}
            </div>
          </div>
        </div>
      )}

      {/* Main Heatmap & Consistency Card */}
      <div className="relative p-5 sm:p-6 rounded-2xl border border-white/[0.06] bg-zinc-900/50 transition-colors duration-150 hover:border-white/[0.12] overflow-hidden">
        {/* Inline Streak Stat Row Above Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-white/[0.06] pb-5 mb-5 border-b border-white/[0.06]">
          <div className="pb-4 sm:pb-0 sm:pr-6">
            <div className="flex items-center gap-1.5 text-xs font-medium text-zinc-400">
              <Flame
                className={`w-4 h-4 ${
                  activeStreak > 0 && !isStreakBroken
                    ? "text-amber-400"
                    : "text-zinc-400"
                }`}
              />
              <span>Current streak</span>
            </div>
            <div className="mt-1.5 text-4xl font-semibold tabular-nums tracking-tight text-white">
              {isStreakBroken ? 0 : activeStreak}{" "}
              <span className="text-base font-normal text-zinc-400">
                {(isStreakBroken ? 0 : activeStreak) === 1 ? "day" : "days"}
              </span>
            </div>
          </div>

          <div className="py-4 sm:py-0 sm:px-6">
            <div className="flex items-center gap-1.5 text-xs font-medium text-zinc-400">
              <Trophy className="w-4 h-4 text-zinc-400" />
              <span>Longest streak</span>
            </div>
            <div className="mt-1.5 text-2xl font-semibold tabular-nums tracking-tight text-white">
              {maxStreak}{" "}
              <span className="text-sm font-normal text-zinc-400">
                {maxStreak === 1 ? "day" : "days"}
              </span>
            </div>
          </div>

          <div className="pt-4 sm:pt-0 sm:pl-6">
            <div className="flex items-center gap-1.5 text-xs font-medium text-zinc-400">
              <Calendar className="w-4 h-4 text-zinc-400" />
              <span>Last missed date</span>
            </div>
            <div className="mt-1.5 text-2xl font-semibold tabular-nums tracking-tight text-white">
              {[...matrixData].reverse().find((c) => c.isMissed)?.formattedDate || "None"}
            </div>
          </div>
        </div>

        {/* Header & Toggle */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-white/[0.06]">
          <div>
            <h2 className="text-base font-semibold text-slate-100">
              Consistency heatmap
            </h2>
            <p className="text-xs text-zinc-400">
              Deep focus intensity &amp; habit consistency breakdown
            </p>
          </div>

          {/* View Switcher */}
          <div className="flex items-center gap-1.5 p-1 rounded-xl bg-zinc-950/60 border border-white/[0.06]">
            <button
              onClick={() => setActiveView("weekly")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                activeView === "weekly"
                  ? "bg-white/[0.08] text-white"
                  : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              Weekly
            </button>
            <button
              onClick={() => setActiveView("matrix")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                activeView === "matrix"
                  ? "bg-white/[0.08] text-white"
                  : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              28-Day Matrix
            </button>
          </div>
        </div>

        {/* View Content */}
        <div className="py-6">
          {loading ? (
            /* Shimmer Loading Skeleton for Chart */
            <div className="h-48 flex items-end justify-between gap-3 sm:gap-6 px-4 pt-6 pb-2 animate-pulse">
              {[40, 65, 30, 80, 50, 20, 10].map((h, idx) => (
                <div key={idx} className="flex-1 flex flex-col items-center justify-end h-full">
                  <div
                    style={{ height: `${h}%` }}
                    className="w-full max-w-[42px] rounded-t-xl bg-white/10"
                  />
                  <div className="h-3 w-6 bg-white/10 rounded mt-2" />
                </div>
              ))}
            </div>
          ) : totalFocusHours === 0 ? (
            <div className="relative py-2">
              <div className="grid grid-cols-7 gap-2 max-w-xl mx-auto opacity-60 pointer-events-none select-none">
                {Array.from({ length: 28 }).map((_, idx) => (
                  <div
                    key={idx}
                    className="h-9 rounded-lg bg-zinc-800/50 border border-white/[0.04]"
                  />
                ))}
              </div>
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-center px-4">
                <p className="text-sm font-medium text-zinc-200">
                  Your week starts with your first session.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    if (typeof window !== "undefined") {
                      window.dispatchEvent(new CustomEvent("flowstate_start_timer"));
                    }
                  }}
                  className="px-3.5 py-1.5 rounded-lg text-xs font-medium border border-white/15 bg-zinc-950/80 hover:bg-white/[0.06] text-zinc-200 transition-colors cursor-pointer"
                >
                  Start session
                </button>
              </div>
            </div>
          ) : activeView === "weekly" ? (
            <div className="space-y-4">
              <div className="relative h-48 flex items-end justify-between gap-3 sm:gap-6 px-4 pt-6 pb-2">
                <div className="absolute left-0 right-0 top-12 border-b border-dashed border-emerald-500/30 flex justify-between px-2">
                  <span className="text-[10px] font-mono text-emerald-400/80 bg-zinc-950/80 px-1 rounded">
                    Target: 6.0h / day
                  </span>
                </div>

                {daysData.map((item) => {
                  const heightPercent = Math.min(100, (item.hours / maxHours) * 100);
                  const isHovered = hoveredDay === item.day;

                  return (
                    <div
                      key={item.day}
                      onMouseEnter={() => setHoveredDay(item.day)}
                      onMouseLeave={() => setHoveredDay(null)}
                      className="relative flex-1 flex flex-col items-center h-full justify-end group/bar cursor-pointer"
                    >
                      {isHovered && (
                        <motion.div
                          initial={{ opacity: 0, y: 5 }}
                          animate={{ opacity: 1, y: 0 }}
                          className={`absolute -top-14 z-20 px-2.5 py-1.5 rounded-xl border text-[10px] shadow-xl flex flex-col items-center whitespace-nowrap ${
                            item.isMissed
                              ? "bg-rose-950/95 border-rose-500/50 text-rose-200"
                              : "bg-slate-900 border-white/20 text-white"
                          }`}
                        >
                          {item.isMissed ? (
                            <>
                              <span className="font-semibold text-rose-400 flex items-center gap-1">
                                <AlertOctagon className="w-3 h-3 text-rose-400" /> MISSED DAY • 0.0 hrs
                              </span>
                              <span className="text-rose-300/80 text-[9px] font-mono">Immutable Consistency Failure</span>
                            </>
                          ) : (
                            <>
                              <span className="font-bold text-emerald-400">{item.hours} hrs</span>
                              <span className="text-slate-400">{item.tasks} sessions logged</span>
                            </>
                          )}
                        </motion.div>
                      )}

                      <div className="w-full max-w-[42px] h-full flex items-end">
                        {item.isMissed ? (
                          <div className="w-full h-12 rounded-t-xl bg-rose-950/40 border border-dashed border-rose-500/60 flex flex-col items-center justify-center group-hover/bar:bg-rose-950/70 transition-all">
                            <span className="text-[12px] font-semibold text-rose-400 leading-none">✕</span>
                            <span className="text-[7.5px] font-mono font-semibold text-rose-400/90 tracking-tight mt-0.5 uppercase">MISSED</span>
                          </div>
                        ) : (
                          <motion.div
                            initial={{ height: 0 }}
                            animate={{ height: `${heightPercent}%` }}
                            transition={{ duration: 0.6, ease: "easeOut" }}
                            className={`w-full rounded-t-xl transition-all ${
                              item.hours >= 4
                                ? "bg-gradient-to-t from-emerald-500 to-emerald-300 border-t border-emerald-200"
                                : "bg-slate-800 group-hover/bar:bg-emerald-500/50 border-t border-white/[0.06]"
                            }`}
                          />
                        )}
                      </div>

                      <span
                        className={`text-xs font-semibold mt-2 flex items-center gap-0.5 ${
                          item.isMissed
                            ? "text-rose-400 font-bold"
                            : item.hours >= 4
                            ? "text-emerald-400"
                            : "text-slate-400"
                        }`}
                      >
                        {item.day}
                        {item.isMissed && <span className="text-[9px] text-rose-500 font-semibold">✕</span>}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Zero-session helpful empty state notice */}
              {totalFocusHours === 0 && (
                <div className="py-3 px-4 rounded-xl bg-white/[0.02] border border-white/5 text-center text-xs text-slate-400 flex items-center justify-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                  <span>No focus sessions recorded yet this week. Complete a Pomodoro session above to light up your consistency bars!</span>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              <div className="grid grid-cols-7 gap-2 max-w-xl mx-auto">
                {matrixData.map((cell) => (
                  <motion.div
                    key={cell.dayIndex}
                    whileHover={{ scale: 1.15 }}
                    className={`h-9 rounded-lg border flex flex-col items-center justify-center text-[10px] font-mono cursor-pointer transition-all ${
                      cell.isMissed
                        ? "bg-rose-950/60 border-rose-600/70 text-rose-400 font-bold hover:border-rose-400 relative"
                        : getHeatmapColor(cell.intensity)
                    }`}
                    title={
                      cell.isMissed
                        ? `Day ${cell.dayIndex} (${cell.formattedDate}): MISSED DAY • 0.0h focus logged (Immutable Consistency Ledger)`
                        : `Day ${cell.dayIndex} (${cell.formattedDate}): ${cell.hours}h focus hours`
                    }
                  >
                    {cell.isMissed ? (
                      <div className="flex items-center gap-0.5 leading-none">
                        <span className="text-[11px] text-rose-400 font-semibold">✕</span>
                        <span className="text-[8px] text-rose-400/90 font-bold">0h</span>
                      </div>
                    ) : (
                      `${cell.hours}h`
                    )}
                  </motion.div>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 text-[11px] text-slate-400 pt-2">
                <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-lg bg-rose-950/40 border border-rose-500/30 text-rose-400 font-semibold">
                  <div className="w-3.5 h-3.5 rounded border border-rose-500/60 bg-rose-950 text-rose-400 flex items-center justify-center text-[8px] font-semibold">
                    ✕
                  </div>
                  <span>Missed (0h Failure Log)</span>
                </div>

                <div className="flex items-center gap-1.5">
                  <span>Less</span>
                  <div className="flex items-center gap-1.5">
                    {[0, 1, 2, 3, 4].map((lvl) => (
                      <div key={lvl} className={`w-3.5 h-3.5 rounded border ${getHeatmapColor(lvl)}`} />
                    ))}
                  </div>
                  <span>More (Deep Flow)</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Insights Banner */}
        <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/[0.06] flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 text-slate-300">
            {missedDaysCount === 0 ? (
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            ) : (
              <ShieldAlert className="w-4 h-4 text-rose-400 shrink-0" />
            )}
            <span>
              <strong>Immutable Consistency Ledger:</strong>{" "}
              {missedDaysCount === 0
                ? "0 missed days recorded. Clean slate preserved since joining."
                : `${missedDaysCount} missed day${missedDaysCount === 1 ? "" : "s"} permanently recorded. Zero-hour days cannot be hidden or forgiven.`}
            </span>
          </div>
          <span
            className={`text-[11px] font-bold px-2.5 py-1 rounded-lg border flex items-center gap-1 transition-colors ${
              missedDaysCount === 0
                ? "text-emerald-400 bg-emerald-500/10 border-emerald-500/20"
                : "text-rose-400 bg-rose-500/10 border-rose-500/20"
            }`}
          >
            {missedDaysCount === 0 ? (
              <ShieldCheck className="w-3 h-3 text-emerald-400" />
            ) : (
              <AlertOctagon className="w-3 h-3 text-rose-400" />
            )}
            <span>{missedDaysCount === 0 ? "Clean Slate" : "Permanent Ledger"}</span>
          </span>
        </div>
      </div>
    </div>
  );
}