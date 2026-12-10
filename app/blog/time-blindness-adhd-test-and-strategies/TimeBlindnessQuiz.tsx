"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, RotateCcw, ArrowRight } from "lucide-react";

const QUESTIONS = [
  {
    id: "q1",
    prompt:
      "1. You sit down to check one quick message or watch a short clip, and suddenly 45–60 minutes have vanished.",
  },
  {
    id: "q2",
    prompt:
      "2. You consistently underestimate how long routine tasks (getting ready, commuting, replying to emails) will take.",
  },
  {
    id: "q3",
    prompt:
      "3. Deadlines feel completely abstract until the final hours, when panic suddenly kicks you into high gear.",
  },
  {
    id: "q4",
    prompt:
      "4. You struggle to start a 15-minute task if you have a meeting in an hour ('waiting mode' paralysis).",
  },
  {
    id: "q5",
    prompt:
      "5. Without a visible countdown clock on your desk or screen, you lose track of whether 5 minutes or 30 minutes have passed.",
  },
];

const OPTIONS = [
  { label: "Rarely / Never", value: 0 },
  { label: "Sometimes", value: 1 },
  { label: "Often / Almost Always", value: 2 },
];

export default function TimeBlindnessQuiz() {
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const answeredCount = Object.keys(answers).length;
  const allAnswered = answeredCount === QUESTIONS.length;
  const totalScore = Object.values(answers).reduce((sum, val) => sum + val, 0);

  const handleSelect = (questionId: string, value: number) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
  };

  const handleReset = () => {
    setAnswers({});
  };

  let resultTitle = "";
  let resultDescription = "";
  if (allAnswered) {
    if (totalScore >= 7) {
      resultTitle = "Strong Signs of Time Blindness";
      resultDescription =
        "Your answers suggest you frequently lose track of passing minutes and rely on urgency to feel time. Externalizing time with visible sprint timers, transition buffers, and hard site blocks will make the biggest difference.";
    } else if (totalScore >= 4) {
      resultTitle = "Moderate Time Blindness Patterns";
      resultDescription =
        "You manage time well in some situations, but unanchored work blocks or distracting feeds still cause sudden time loss. Pairing a 25/5 visual timer with a distraction blocker will help stabilize your focus.";
    } else {
      resultTitle = "Mild / Low Time Blindness";
      resultDescription =
        "You appear to have a steady internal sense of passing time, though using visual timers during high-cognitive-load tasks can still protect you from hyperfocus drift.";
    }
  }

  return (
    <div className="bg-slate-900/60 border border-white/[0.06] rounded-2xl p-6 sm:p-7 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.06] pb-4">
        <div>
          <h3 className="text-lg font-bold text-white">
            5-Question Time Blindness Self-Check
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Informational self-reflection only (not a clinical diagnosis).
          </p>
        </div>
        <span className="text-xs font-semibold px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
          {answeredCount} / {QUESTIONS.length} answered
        </span>
      </div>

      <div className="space-y-5">
        {QUESTIONS.map((q) => (
          <fieldset
            key={q.id}
            className="bg-zinc-950/60 border border-white/[0.06] rounded-xl p-4 space-y-3"
          >
            <legend className="text-sm font-medium text-slate-200 leading-relaxed px-1">
              {q.prompt}
            </legend>
            <div className="grid sm:grid-cols-3 gap-2.5 pt-1">
              {OPTIONS.map((opt) => {
                const isSelected = answers[q.id] === opt.value;
                return (
                  <label
                    key={opt.value}
                    className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg border text-xs font-medium cursor-pointer transition ${
                      isSelected
                        ? "bg-emerald-500/15 border-emerald-500/50 text-emerald-300"
                        : "bg-slate-900/60 border-white/[0.06] text-slate-300 hover:border-white/25"
                    }`}
                  >
                    <input
                      type="radio"
                      name={q.id}
                      value={opt.value}
                      checked={isSelected}
                      onChange={() => handleSelect(q.id, opt.value)}
                      className="accent-emerald-400 w-3.5 h-3.5"
                    />
                    <span>{opt.label}</span>
                  </label>
                );
              })}
            </div>
          </fieldset>
        ))}
      </div>

      {allAnswered && (
        <div className="bg-emerald-950/30 border border-emerald-500/30 rounded-xl p-5 space-y-3">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div className="flex items-center gap-2 text-emerald-400 font-bold text-base">
              <CheckCircle2 className="w-5 h-5 shrink-0" />
              <span>
                {resultTitle} (Score: {totalScore}/10)
              </span>
            </div>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 hover:text-white px-2.5 py-1 rounded-lg bg-slate-900/80 border border-white/[0.06] transition"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>
          <p className="text-sm text-slate-200 leading-relaxed">
            {resultDescription}
          </p>
          <div className="pt-1">
            <Link
              href="/adhd-focus-timer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400 hover:text-emerald-300 transition"
            >
              <span>Try FlowState&apos;s ADHD Focus Timer</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
