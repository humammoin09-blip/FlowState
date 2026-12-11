import React from "react";
import { Sparkles } from "lucide-react";

interface AnswerBoxProps {
  children: React.ReactNode;
  label?: string;
  className?: string;
}

export default function AnswerBox({
  children,
  label = "Direct Answer",
  className = "",
}: AnswerBoxProps) {
  return (
    <aside
      aria-label={label}
      className={`rounded-2xl bg-zinc-900/50 border border-white/10 p-6 sm:p-7 backdrop-blur-sm shadow-lg ${className}`}
    >
      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-400 mb-2.5">
        <Sparkles className="w-3.5 h-3.5" />
        <span>{label}</span>
      </div>
      <div className="text-base sm:text-lg font-medium text-white leading-relaxed">
        {children}
      </div>
    </aside>
  );
}
