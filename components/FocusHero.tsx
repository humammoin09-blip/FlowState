"use client";

import React, { useState, useEffect, useCallback } from "react";
import { supabase } from "@/lib/supabase";
import { FocusBlueprintRecord } from "@/components/FocusBlueprintModal";
import { PomodoroTimer } from "@/components/PomodoroTimer";

interface FocusHeroProps {
  timerActive: boolean;
  setTimerActive: (active: boolean) => void;
  timerTime: string;
  setTimerTime: (time: string) => void;
  onFocusComplete?: () => void;
}

export function FocusHero({
  timerActive,
  setTimerActive,
  timerTime,
  setTimerTime,
  onFocusComplete,
}: FocusHeroProps) {
  const [blueprint, setBlueprint] = useState<FocusBlueprintRecord | null>(null);

  const fetchTodaysBlueprint = useCallback(async () => {
    try {
      const todayStr = new Date().toISOString().split("T")[0];
      const activeUid =
        typeof window !== "undefined"
          ? localStorage.getItem("flowstate_active_user_id") || "guest_default"
          : "guest_default";
      const storageKey = `flowstate_today_blueprint_${activeUid}`;

      if (typeof window !== "undefined") {
        const cached = localStorage.getItem(storageKey);
        if (cached) {
          try {
            const parsed = JSON.parse(cached);
            if (parsed && parsed.goal) {
              const bpDate = parsed.created_at
                ? new Date(parsed.created_at).toISOString().split("T")[0]
                : todayStr;
              if (bpDate === todayStr) {
                setBlueprint(parsed);
              }
            }
          } catch {
            // ignore
          }
        }
      }

      const now = new Date();
      const startOfDay = new Date(
        now.getFullYear(),
        now.getMonth(),
        now.getDate()
      ).toISOString();

      const { data, error } = await supabase
        .from("focus_blueprints")
        .select("*")
        .gte("created_at", startOfDay)
        .order("created_at", { ascending: false })
        .limit(1);

      if (!error && data && data.length > 0) {
        const latest = data[0] as FocusBlueprintRecord;
        setBlueprint(latest);
        if (typeof window !== "undefined") {
          localStorage.setItem(storageKey, JSON.stringify(latest));
          localStorage.setItem(
            `flowstate_last_blueprint_date_${activeUid}`,
            todayStr
          );
        }
      }
    } catch (err) {
      console.warn("Notice: Error fetching today's blueprint from Supabase:", err);
    }
  }, []);

  useEffect(() => {
    fetchTodaysBlueprint();

    const handleBlueprintLocked = (e: Event) => {
      const customEvent = e as CustomEvent<FocusBlueprintRecord>;
      if (customEvent.detail) {
        setBlueprint(customEvent.detail);
      } else {
        fetchTodaysBlueprint();
      }
    };
    window.addEventListener("flowstate_blueprint_locked", handleBlueprintLocked);

    const channel = supabase
      .channel("focus_hero_blueprint_changes")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "focus_blueprints" },
        () => {
          fetchTodaysBlueprint();
        }
      )
      .subscribe();

    return () => {
      window.removeEventListener(
        "flowstate_blueprint_locked",
        handleBlueprintLocked
      );
      supabase.removeChannel(channel);
    };
  }, [fetchTodaysBlueprint]);

  return (
    <PomodoroTimer
      timerActive={timerActive}
      setTimerActive={setTimerActive}
      timerTime={timerTime}
      setTimerTime={setTimerTime}
      onFocusComplete={onFocusComplete}
      heroLayout
      blueprintGoal={blueprint?.goal ?? null}
      blueprintPlannedWork={blueprint?.planned_work ?? null}
      blueprintAllowlist={
        Array.isArray(blueprint?.allowlist) ? blueprint.allowlist : undefined
      }
    />
  );
}
