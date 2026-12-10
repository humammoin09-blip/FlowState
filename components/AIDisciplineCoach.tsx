"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RefreshCw, Play, ChevronDown, Send } from "lucide-react";
import {
  DisciplineAssessment,
  fetchDisciplineCoaching,
} from "@/lib/discipline-service";

interface AIDisciplineCoachProps {
  focusHours: number;
  dailyGoal: number;
  streakDays: number;
  completedTasks: number;
  totalTasks: number;
  userName: string;
  isStreakBroken?: boolean;
  onStartFocusSession?: () => void;
  onOpenStreakLossModal?: () => void;
}

export function AIDisciplineCoach({
  focusHours,
  dailyGoal,
  streakDays,
  completedTasks,
  totalTasks,
  userName,
  onStartFocusSession,
}: AIDisciplineCoachProps) {
  const [tone, setTone] = useState<"reality-check" | "tactical" | "stoic">(
    "reality-check"
  );
  const [assessment, setAssessment] = useState<DisciplineAssessment | null>(
    null
  );
  const [loading, setLoading] = useState<boolean>(false);
  const [showWhy, setShowWhy] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<string>("");
  const [sessionMins, setSessionMins] = useState<number>(25);
  const [coachPrompt, setCoachPrompt] = useState<string>("");
  const [refreshCount, setRefreshCount] = useState<number>(0);

  useEffect(() => {
    const updateClockAndDuration = () => {
      setCurrentTime(
        new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
      );
      if (typeof window !== "undefined") {
        const saved = localStorage.getItem(
          "flowstate_pomodoro_focus_duration_mins"
        );
        if (saved) {
          const parsed = parseInt(saved, 10);
          if (!isNaN(parsed) && parsed >= 1 && parsed <= 120) {
            setSessionMins(parsed);
          }
        }
      }
    };

    updateClockAndDuration();
    const interval = setInterval(updateClockAndDuration, 10000);
    window.addEventListener("storage", updateClockAndDuration);
    return () => {
      clearInterval(interval);
      window.removeEventListener("storage", updateClockAndDuration);
    };
  }, []);

  const loadAssessment = async (selectedTone = tone) => {
    setLoading(true);
    try {
      const result = await fetchDisciplineCoaching({
        focusHours,
        dailyGoal,
        streakDays,
        completedTasks,
        totalTasks,
        userName,
        tone: selectedTone,
      });
      setAssessment(result);
    } catch (err) {
      console.warn("Failed to retrieve coaching evaluation:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAssessment();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [focusHours, dailyGoal, streakDays, completedTasks, totalTasks]);

  const handleToneChange = (
    newTone: "reality-check" | "tactical" | "stoic"
  ) => {
    setTone(newTone);
    loadAssessment(newTone);
  };

  const toneLabel =
    tone === "reality-check"
      ? "Reality check"
      : tone === "tactical"
      ? "Tactical"
      : "Stoic";

  return (
    <div className="rounded-2xl bg-zinc-900/50 border border-white/[0.06] transition-colors duration-150 hover:border-white/[0.12] p-5 space-y-4">
      {/* Top Row: Status Dot + Tone · Current Time + Tone Dropdown */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span className="w-2 h-2 rounded-full bg-rose-500 shrink-0" />
          <span className="text-xs font-medium text-slate-400 truncate tabular-nums tracking-tight">
            {toneLabel}
            {currentTime ? ` · ${currentTime}` : ""}
          </span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <select
            aria-label="Coach tone"
            value={tone}
            onChange={(e) =>
              handleToneChange(
                e.target.value as "reality-check" | "tactical" | "stoic"
              )
            }
            className="rounded-lg bg-zinc-950/80 border border-white/[0.06] px-2 py-1 text-[11px] font-medium text-slate-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/20 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950 cursor-pointer"
          >
            <option value="reality-check">Reality Check</option>
            <option value="tactical">Tactical</option>
            <option value="stoic">Stoic</option>
          </select>

          <button
            type="button"
            onClick={() => {
              setRefreshCount((c) => c + 1);
              loadAssessment();
            }}
            disabled={loading}
            title="Refresh directive"
            className="p-1.5 rounded-lg bg-zinc-950/80 hover:bg-zinc-800 text-slate-400 hover:text-white border border-white/[0.06] transition-all duration-150 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/20 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950 disabled:opacity-50 cursor-pointer"
          >
            <motion.span
              className="inline-flex"
              animate={{ rotate: refreshCount * 360 }}
              transition={{ duration: 0.45, ease: "easeInOut" }}
            >
              <RefreshCw
                className={`w-3.5 h-3.5 ${loading ? "animate-spin text-emerald-400" : ""}`}
              />
            </motion.span>
          </button>
        </div>
      </div>

      {/* The Verdict */}
      <div className="space-y-2">
        {loading && !assessment ? (
          <div className="space-y-2 py-1">
            <div className="h-4 w-5/6 rounded bg-zinc-800 animate-pulse" />
            <div className="h-4 w-2/3 rounded bg-zinc-800 animate-pulse" />
          </div>
        ) : (
          <>
            <p className="text-[15px] font-semibold text-white leading-snug tracking-tight">
              {assessment?.headline || "Ready to lock in your next deep work block."}
            </p>

            {assessment?.coachingMessage && (
              <div>
                <button
                  type="button"
                  onClick={() => setShowWhy((prev) => !prev)}
                  className="inline-flex items-center gap-1 rounded text-xs font-medium text-slate-400 hover:text-slate-200 transition-all duration-150 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/20 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950 cursor-pointer"
                >
                  <span>Why?</span>
                  <motion.span
                    className="inline-flex"
                    animate={{ rotate: showWhy ? 180 : 0 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                  >
                    <ChevronDown className="w-3.5 h-3.5" />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {showWhy && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2, ease: "easeOut" }}
                      className="overflow-hidden"
                    >
                      <p className="pt-2 text-xs text-slate-400 leading-relaxed">
                        {assessment.coachingMessage}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}
          </>
        )}
      </div>

      {/* Secondary Ghost Action Button */}
      {onStartFocusSession && (
        <button
          type="button"
          onClick={onStartFocusSession}
          className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-xs font-medium border border-white/15 bg-transparent hover:bg-white/[0.06] text-zinc-200 transition-all duration-150 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/20 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950 cursor-pointer"
        >
          <Play className="w-3.5 h-3.5" />
          <span>Start {sessionMins}m block</span>
        </button>
      )}

      {/* Ask Your Coach Input */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!coachPrompt.trim()) return;
          setCoachPrompt("");
        }}
        className="pt-2 border-t border-white/[0.06]"
      >
        <div className="relative flex items-center">
          <input
            type="text"
            value={coachPrompt}
            onChange={(e) => setCoachPrompt(e.target.value)}
            placeholder="Ask your coach…"
            className="w-full rounded-xl bg-zinc-950/70 border border-white/[0.06] pl-3 pr-9 py-2 text-xs text-white placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/20 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950 transition-colors"
          />
          <button
            type="submit"
            aria-label="Send message to coach"
            className="absolute right-2 p-1 rounded text-slate-500 hover:text-slate-200 transition-all duration-150 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/20 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950 cursor-pointer"
          >
            <Send className="w-3.5 h-3.5" />
          </button>
        </div>
      </form>
    </div>
  );
}
