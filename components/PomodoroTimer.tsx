"use client";

import { supabase } from "@/lib/supabase";
import React, { useState, useEffect, useCallback, useRef, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Play,
  Pause,
  RotateCcw,
  SkipForward,
  Headphones,
  Sparkles,
  Timer,
  SlidersHorizontal,
  AlertTriangle,
  Lock,
  ShieldAlert,
  ShieldCheck,
  Maximize2,
  Minimize2,
  Globe,
  Check,
  Plus,
  Trash2,
  X,
  RefreshCw,
  Target,
  Edit3,
  CloudRain,
  Music,
  Brain,
  VolumeX,
} from "lucide-react";
import { PanicButton } from "@/components/PanicButton";
import { PanicInterventionModal } from "@/components/PanicInterventionModal";
import { FocusBlueprintModal, FocusBlueprintRecord } from "@/components/FocusBlueprintModal";
import { isExtensionInstalled, ExtensionRequiredModal } from "@/components/InstallExtensionBanner";
import { SessionCompleteCelebration } from "@/components/SessionCompleteCelebration";
import { handleSessionCompletedStreakUpdate } from "@/lib/streak-service";
import { encodeSessionMode } from "@/lib/user-service";

export type TimerMode = "focus" | "shortBreak" | "longBreak";

export interface AllowedDomainItem {
  domain: string;
  isDefault?: boolean;
}

export interface WarningHistoryEntry {
  id: string;
  timestamp: number;
  awaySeconds: number;
  status: "working_approved" | "distracted_flagged";
  domain?: string;
}

export interface WarningState {
  count: number;
  lastTriggeredAt: number | null;
  history: WarningHistoryEntry[];
}

export interface SmartAlertState {
  isOpen: boolean;
  awaySeconds: number;
  suggestedDomain: string;
  isExternalApp?: boolean;
}

interface PomodoroTimerProps {
  timerActive: boolean;
  setTimerActive: (active: boolean) => void;
  timerTime: string;
  setTimerTime: (time: string) => void;
  onFocusComplete?: () => void;
  heroLayout?: boolean;
  blueprintGoal?: string | null;
  blueprintPlannedWork?: string | null;
  blueprintAllowlist?: string[];
}

const STORAGE_KEY_TIMER_END = "flowstate_timer_end";
const STORAGE_KEY_TIMER_DURATION = "flowstate_timer_duration";
const STORAGE_KEY_TARGET_END_TIME = "flowstate_pomodoro_target_end_time";
const STORAGE_KEY_RUNNING = "flowstate_pomodoro_running";
const STORAGE_KEY_MODE = "flowstate_pomodoro_mode";
const STORAGE_KEY_REMAINING = "flowstate_pomodoro_remaining";
const STORAGE_KEY_COMPLETED_SESSIONS = "flowstate_pomodoro_completed_sessions";
const STORAGE_KEY_FOCUS_DURATION = "flowstate_pomodoro_focus_duration_mins";
const STORAGE_KEY_ALLOWED_DOMAINS = "flowstate_pomodoro_allowed_domains";
const STORAGE_KEY_BLOCKED_PATHS = "flowstate_pomodoro_blocked_paths";
const STORAGE_KEY_WARNING_STATE = "flowstate_pomodoro_warning_state";
const STORAGE_KEY_GRACE_PERIOD = "flowstate_pomodoro_grace_period_secs";
const STORAGE_KEY_SESSION_START_TIME = "flowstate_session_start_time";

export const DEFAULT_GRACE_PERIOD_SECS = 10;
export const DEFAULT_ALLOWED_DOMAINS: string[] = ["youtube.com"];
export const DEFAULT_BLOCKED_PATHS: string[] = [
  "/shorts",
  "/shorts/*",
  "youtube.com/shorts",
  "youtube.com/shorts/*",
];

/**
 * Reads the latest allowlist domains and blocked paths from localStorage with default fallbacks.
 */
export function getSavedAllowlistSettings(): { allowlistDomains: string[]; blockedPaths: string[] } {
  let allowlistDomains = DEFAULT_ALLOWED_DOMAINS;
  let blockedPaths = DEFAULT_BLOCKED_PATHS;

  if (typeof window !== "undefined") {
    try {
      const savedDomains = localStorage.getItem(STORAGE_KEY_ALLOWED_DOMAINS);
      if (savedDomains) {
        const parsed = JSON.parse(savedDomains);
        if (Array.isArray(parsed) && parsed.length > 0) {
          allowlistDomains = parsed;
        }
      }
      const savedPaths = localStorage.getItem(STORAGE_KEY_BLOCKED_PATHS);
      if (savedPaths) {
        const parsedPaths = JSON.parse(savedPaths);
        if (Array.isArray(parsedPaths) && parsedPaths.length > 0) {
          blockedPaths = parsedPaths;
        }
      }
    } catch {
      // fallback to defaults
    }
  }

  return { allowlistDomains, blockedPaths };
}

/**
 * Normalizes a hostname or domain string:
 * - Trims whitespace and lowercases
 * - Strips protocol (http://, https://)
 * - Strips paths, queries, and hash fragments
 * - Strips port numbers (:3000)
 * - Strips leading 'www.' (e.g. 'www.youtube.com' -> 'youtube.com')
 */
export function normalizeDomain(input: string): string {
  if (!input) return "";
  let cleaned = input.trim().toLowerCase();
  cleaned = cleaned.replace(/^https?:\/\//, "");
  cleaned = cleaned.split("/")[0].split("?")[0].split("#")[0];
  cleaned = cleaned.split(":")[0];
  cleaned = cleaned.replace(/^www\./, "");
  return cleaned;
}

// Backward-compatible alias
export const sanitizeDomain = normalizeDomain;

/**
 * Normalizes a pathname:
 * - Trims and lowercases
 * - Ensures a leading slash
 * - Strips trailing query and hash fragments
 */
export function normalizePathname(input: string): string {
  if (!input) return "/";
  let cleaned = input.trim().toLowerCase();
  cleaned = cleaned.split("?")[0].split("#")[0];
  if (!cleaned.startsWith("/")) {
    cleaned = "/" + cleaned;
  }
  return cleaned;
}

/**
 * Checks if a normalized hostname is in the allowed domains array.
 * Matches exact hostname or subdomains (e.g., 'docs.github.com' matches 'github.com').
 */
export function isDomainAllowed(
  hostname: string,
  allowedDomains: string[]
): boolean {
  if (!hostname || !allowedDomains || allowedDomains.length === 0) return false;
  const normHost = normalizeDomain(hostname);
  if (!normHost) return false;

  return allowedDomains.some((item) => {
    const normAllowed = normalizeDomain(item);
    if (!normAllowed) return false;
    return normHost === normAllowed || normHost.endsWith("." + normAllowed);
  });
}

/**
 * Checks if a URL matches any pattern in the blockedPaths array.
 * Supports patterns such as:
 * - "/shorts" or "/shorts/*"
 * - "youtube.com/shorts" or "youtube.com/shorts/*"
 */
export function isPathBlocked(
  hostname: string,
  pathname: string,
  blockedPaths: string[]
): boolean {
  if (!blockedPaths || blockedPaths.length === 0) return false;
  const normHost = normalizeDomain(hostname);
  const normPath = normalizePathname(pathname);

  return blockedPaths.some((raw) => {
    if (!raw) return false;
    let pattern = raw.trim().toLowerCase();
    if (!pattern) return false;

    pattern = pattern.replace(/^https?:\/\//, "");

    const slashIdx = pattern.indexOf("/");
    if (slashIdx > 0) {
      const patternDomain = normalizeDomain(pattern.slice(0, slashIdx));
      const patternSubpath = normalizePathname(pattern.slice(slashIdx));

      if (patternDomain) {
        const domainMatches =
          normHost === patternDomain || normHost.endsWith("." + patternDomain);
        if (!domainMatches) return false;
      }
      return matchPathPattern(normPath, patternSubpath);
    } else {
      const patternSubpath = normalizePathname(pattern);
      return matchPathPattern(normPath, patternSubpath);
    }
  });
}

function matchPathPattern(actualPath: string, patternPath: string): boolean {
  if (patternPath.endsWith("/*")) {
    const base = patternPath.slice(0, -2);
    return actualPath === base || actualPath.startsWith(base + "/") || actualPath.startsWith(base);
  }
  if (patternPath.endsWith("*")) {
    const base = patternPath.slice(0, -1);
    return actualPath.startsWith(base);
  }
  return actualPath === patternPath || actualPath.startsWith(patternPath + "/");
}

/**
 * Resolves the primary host of the running FlowState application.
 * Dynamically resolves window.location.hostname in browser or parses NEXT_PUBLIC_APP_URL.
 */
export function getAppHostname(): string {
  if (typeof window !== "undefined" && window.location?.hostname) {
    return normalizeDomain(window.location.hostname);
  }
  if (process.env.NEXT_PUBLIC_APP_URL) {
    try {
      return normalizeDomain(new URL(process.env.NEXT_PUBLIC_APP_URL).hostname);
    } catch {}
  }
  return "localhost";
}

/**
 * Extension Bridge: broadcasts Focus Chamber state updates to browser extensions.
 * Uses window.location.origin directly for target origin — works across localhost and production.
 */
export function broadcastExtensionMessage(type: string, payload: Record<string, unknown> = {}) {
  if (typeof window === "undefined" || !window.location?.origin) return;
  console.log('[FlowState] Broadcasting:', type, payload);
  try {
    window.postMessage(
      {
        source: "flowstate-focus-chamber",
        type,
        payload,
        timestamp: Date.now(),
      },
      window.location.origin
    );
  } catch (err) {
    console.debug("Extension bridge postMessage notice:", err);
  }
}

/**
 * Combined check: returns true if the hostname is allowlisted AND the path is not blocked.
 * The running app's own hostname is dynamically recognized across localhost and production domains.
 */
export function isUrlAllowed(
  hostname: string,
  pathname: string,
  allowedDomains: string[],
  blockedPaths: string[]
): boolean {
  const normHost = normalizeDomain(hostname);
  const currentAppHost = getAppHostname();

  const isHostPermitted =
    normHost === currentAppHost ||
    normHost === "localhost" ||
    normHost === "127.0.0.1" ||
    isDomainAllowed(normHost, allowedDomains);

  return (
    isHostPermitted &&
    !isPathBlocked(normHost, pathname, blockedPaths)
  );
}

export function PomodoroTimer({
  timerActive,
  setTimerActive,
  timerTime,
  setTimerTime,
  onFocusComplete,
  heroLayout = false,
  blueprintGoal = null,
  blueprintPlannedWork = null,
  blueprintAllowlist,
}: PomodoroTimerProps) {
  // Custom focus duration in minutes (default: 25)
  const [customFocusMins, setCustomFocusMins] = useState<number>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem(STORAGE_KEY_FOCUS_DURATION);
      if (saved) {
        const parsed = parseInt(saved, 10);
        if (!isNaN(parsed) && parsed >= 1 && parsed <= 120) {
          return parsed;
        }
      }
    }
    return 25;
  });
  const [showCustomDuration, setShowCustomDuration] = useState<boolean>(false);
  const [pendingModeSwitch, setPendingModeSwitch] = useState<TimerMode | null>(null);

  const modeDurations: Record<TimerMode, number> = useMemo(
    () => ({
      focus: customFocusMins * 60,
      shortBreak: 5 * 60,
      longBreak: 15 * 60,
    }),
    [customFocusMins]
  );

  const [mode, setMode] = useState<TimerMode>("focus");
  const [timeLeft, setTimeLeft] = useState<number>(modeDurations.focus);
  const [completedSessions, setCompletedSessions] = useState(0);
  const [selectedSound, setSelectedSound] = useState<string>("Rain");
  const [soundPlaying, setSoundPlaying] = useState(false);

  // Focus Lockdown & Distraction Deterrent states
  const [distractionCount, setDistractionCount] = useState<number>(0);
  const [showDistractionOverlay, setShowDistractionOverlay] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const chamberRef = useRef<HTMLDivElement>(null);

  // Smart Allowlist & Grace Period states
  const [allowedDomains, setAllowedDomains] = useState<string[]>(DEFAULT_ALLOWED_DOMAINS);
  const [blockedPaths, setBlockedPaths] = useState<string[]>(DEFAULT_BLOCKED_PATHS);
  const [showAllowlistModal, setShowAllowlistModal] = useState<boolean>(false);
  const [newDomainInput, setNewDomainInput] = useState<string>("");
  const [newBlockedPathInput, setNewBlockedPathInput] = useState<string>("");
  const [allowlistFeedback, setAllowlistFeedback] = useState<string | null>(null);

  // Warning state
  const [warningState, setWarningState] = useState<WarningState>({
    count: 0,
    lastTriggeredAt: null,
    history: [],
  });

  // Minimal tab switched indicator state (no toasts or alerts)
  const [isTabActive, setIsTabActive] = useState<boolean>(true);

  // Smart Alert state (retained for backward compatibility)
  const [smartAlertState, setSmartAlertState] = useState<SmartAlertState>({
    isOpen: false,
    awaySeconds: 0,
    suggestedDomain: "External Application",
    isExternalApp: true,
  });

  // Friction-based Panic Button & AI Intervention modal state
  const [showPanicModal, setShowPanicModal] = useState<boolean>(false);

  // Focus Blueprint pre-session setup modal state
  const [showBlueprintModal, setShowBlueprintModal] = useState<boolean>(false);
  const [prefilledBlueprint, setPrefilledBlueprint] = useState<FocusBlueprintRecord | null>(null);
  const [showExtensionRequiredModal, setShowExtensionRequiredModal] = useState<boolean>(false);
  const [successToast, setSuccessToast] = useState<string | null>(null);
  const successToastTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Session Complete Celebration state
  const [showCelebration, setShowCelebration] = useState<boolean>(false);
  const [celebrationDuration, setCelebrationDuration] = useState<number>(() => {
    if (typeof window !== "undefined") {
      const pendingDur = localStorage.getItem("pending_celebration_duration");
      if (pendingDur) {
        const parsed = parseInt(pendingDur, 10);
        if (!isNaN(parsed) && parsed > 0) return parsed;
      }
      const lastSession = localStorage.getItem("flowstate_last_completed_session_duration");
      if (lastSession) {
        const parsed = parseInt(lastSession, 10);
        if (!isNaN(parsed) && parsed > 0) return parsed;
      }
      const customFocus = localStorage.getItem(STORAGE_KEY_FOCUS_DURATION);
      if (customFocus) {
        const parsed = parseInt(customFocus, 10);
        if (!isNaN(parsed) && parsed > 0) return parsed;
      }
    }
    return 25;
  });
  const [celebrationStartTime, setCelebrationStartTime] = useState<number | null>(null);
  const [celebrationEndTime, setCelebrationEndTime] = useState<number | null>(null);
  const sessionStartTimeRef = useRef<number | null>(null);

  // Listen for test or manual celebration trigger
  useEffect(() => {
    const handleTestCelebration = (e: Event) => {
      const customEvt = e as CustomEvent<{ duration?: number }>;
      const testDur = customEvt.detail?.duration ?? customFocusMins ?? 25;
      setCelebrationDuration(testDur);
      setShowCelebration(true);
    };
    window.addEventListener("flowstate_show_celebration", handleTestCelebration);
    return () => {
      window.removeEventListener("flowstate_show_celebration", handleTestCelebration);
    };
  }, [customFocusMins]);

  // Listen for external extension required trigger
  useEffect(() => {
    const handleReq = () => setShowExtensionRequiredModal(true);
    window.addEventListener("flowstate_show_extension_required", handleReq);
    return () => {
      window.removeEventListener("flowstate_show_extension_required", handleReq);
    };
  }, []);

  // Listen for reuse or open blueprint event from Welcome modal, RecentBlueprints, or dashboard
  useEffect(() => {
    // Check if auto-open was requested prior to mount (e.g. from Welcome modal tab transition)
    if (typeof window !== "undefined" && sessionStorage.getItem("flowstate_auto_open_blueprint") === "true") {
      sessionStorage.removeItem("flowstate_auto_open_blueprint");
      setPrefilledBlueprint(null);
      setShowBlueprintModal(true);
    }

    const handleReuseBlueprint = (e: Event) => {
      const customEvent = e as CustomEvent<FocusBlueprintRecord>;
      if (customEvent.detail) {
        setPrefilledBlueprint(customEvent.detail);
        setShowBlueprintModal(true);
      }
    };

    const handleOpenBlueprint = () => {
      setPrefilledBlueprint(null);
      setShowBlueprintModal(true);
    };

    window.addEventListener("flowstate_reuse_blueprint", handleReuseBlueprint);
    window.addEventListener("flowstate_open_blueprint", handleOpenBlueprint);
    return () => {
      window.removeEventListener("flowstate_reuse_blueprint", handleReuseBlueprint);
      window.removeEventListener("flowstate_open_blueprint", handleOpenBlueprint);
    };
  }, []);

  const graceTimerRef = useRef<NodeJS.Timeout | null>(null);
  const awayTimestampRef = useRef<number | null>(null);
  const timerActiveRef = useRef<boolean>(timerActive);
  const modeRef = useRef<TimerMode>(mode);

  const allowedDomainsRef = useRef<string[]>(allowedDomains);
  const blockedPathsRef = useRef<string[]>(blockedPaths);


  useEffect(() => {
    timerActiveRef.current = timerActive;
  }, [timerActive]);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    allowedDomainsRef.current = allowedDomains;
  }, [allowedDomains]);

  useEffect(() => {
    blockedPathsRef.current = blockedPaths;
  }, [blockedPaths]);

  const isCompletingRef = useRef(false);
  const notifiedTimesRef = useRef<Set<number>>(new Set());
  const completionTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const scheduledEndTimeRef = useRef<number | null>(null);
  const workerRef = useRef<Worker | null>(null);
  const hasNotifiedCompletionRef = useRef<boolean>(false);
  const notificationPromiseRef = useRef<Promise<void> | null>(null);

  const requestNotificationPermission = useCallback(() => {
    if (typeof window !== "undefined" && "Notification" in window) {
      if (Notification.permission === "default") {
        Notification.requestPermission().catch(() => {});
      }
    }
  }, []);

  const triggerCompletionNotification = useCallback(
    (modeToFinish: TimerMode = "focus"): Promise<void> => {
      if (notificationPromiseRef.current) {
        return notificationPromiseRef.current;
      }

      const promise = new Promise<void>((resolve) => {
        if (hasNotifiedCompletionRef.current) {
          resolve();
          return;
        }
        hasNotifiedCompletionRef.current = true;

        const savedDuration =
          typeof window !== "undefined"
            ? localStorage.getItem(STORAGE_KEY_TIMER_DURATION) ||
              localStorage.getItem("flowstate_current_session_duration") ||
              localStorage.getItem(STORAGE_KEY_FOCUS_DURATION) ||
              String(customFocusMins || 25)
            : String(customFocusMins || 25);
        const sessionMins = parseInt(savedDuration, 10) || customFocusMins || 25;

        if (typeof window !== "undefined") {
          window.dispatchEvent(
            new CustomEvent("flowstate_new_notification", {
              detail: {
                title: `FlowState Session Complete! You completed ${sessionMins} minutes!`,
                type: "pomodoro",
              },
            })
          );
        }

        const fireNotification = () => {
          if (
            typeof window !== "undefined" &&
            "Notification" in window &&
            Notification.permission === "granted"
          ) {
            try {
              const notif = new Notification("FlowState Session Complete!", {
                body: `You completed ${sessionMins} minutes!`,
                icon: "/favicon.ico",
                tag: "flowstate-session-complete",
                requireInteraction: true,
              });
              notif.onclick = () => {
                window.focus();
                notif.close();
                setCelebrationDuration(sessionMins);
                setCelebrationEndTime(Date.now());
                setShowCelebration(true);
                localStorage.removeItem("pending_celebration");
                localStorage.removeItem("pending_celebration_duration");
                localStorage.removeItem(STORAGE_KEY_TIMER_END);
              };
            } catch (err) {
              console.warn("Notification error:", err);
            }
          }
          resolve();
        };

        if (
          typeof window !== "undefined" &&
          "Notification" in window &&
          Notification.permission === "default"
        ) {
          Notification.requestPermission()
            .then(() => {
              fireNotification();
            })
            .catch(() => {
              fireNotification();
            });
        } else {
          fireNotification();
        }
      });

      notificationPromiseRef.current = promise;
      return promise;
    },
    [customFocusMins]
  );

  // Load custom focus duration, allowed domains, blocked paths, and warning state on mount
  useEffect(() => {
    if (typeof window === "undefined") return;
    const savedCustom = localStorage.getItem(STORAGE_KEY_FOCUS_DURATION);
    if (savedCustom) {
      const parsed = parseInt(savedCustom, 10);
      if (!isNaN(parsed) && parsed >= 1 && parsed <= 120) {
        setCustomFocusMins(parsed);
      }
    }

    // Load Allowed Domains (defaults to localhost & youtube.com)
    try {
      const savedDomains = localStorage.getItem(STORAGE_KEY_ALLOWED_DOMAINS);
      if (savedDomains) {
        const parsed = JSON.parse(savedDomains);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setAllowedDomains(parsed);
          allowedDomainsRef.current = parsed;
        } else {
          localStorage.setItem(STORAGE_KEY_ALLOWED_DOMAINS, JSON.stringify(DEFAULT_ALLOWED_DOMAINS));
        }
      } else {
        localStorage.setItem(STORAGE_KEY_ALLOWED_DOMAINS, JSON.stringify(DEFAULT_ALLOWED_DOMAINS));
      }
    } catch {
      setAllowedDomains(DEFAULT_ALLOWED_DOMAINS);
    }

    // Load Blocked Paths (defaults to /shorts, youtube.com/shorts/*)
    try {
      const savedBlocked = localStorage.getItem(STORAGE_KEY_BLOCKED_PATHS);
      if (savedBlocked) {
        const parsed = JSON.parse(savedBlocked);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setBlockedPaths(parsed);
          blockedPathsRef.current = parsed;
        } else {
          localStorage.setItem(STORAGE_KEY_BLOCKED_PATHS, JSON.stringify(DEFAULT_BLOCKED_PATHS));
        }
      } else {
        localStorage.setItem(STORAGE_KEY_BLOCKED_PATHS, JSON.stringify(DEFAULT_BLOCKED_PATHS));
      }
    } catch {
      setBlockedPaths(DEFAULT_BLOCKED_PATHS);
    }

    // Load Warning State
    try {
      const savedWarnings = localStorage.getItem(STORAGE_KEY_WARNING_STATE);
      if (savedWarnings) {
        const parsed: WarningState = JSON.parse(savedWarnings);
        if (parsed && typeof parsed.count === "number") {
          setWarningState(parsed);
          setDistractionCount(parsed.count);
        }
      }
    } catch {
      // ignore
    }

    // Sync Today's Blueprint from Supabase to check if daily blueprint exists
    const syncTodayBlueprint = async () => {
      const today = new Date().toISOString().split("T")[0];
      const lastBlueprintDate = localStorage.getItem("flowstate_last_blueprint_date");
      if (lastBlueprintDate === today) return;

      try {
        const now = new Date();
        const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate()).toISOString();

        const { data, error } = await supabase
          .from("focus_blueprints")
          .select("*")
          .gte("created_at", startOfDay)
          .order("created_at", { ascending: false })
          .limit(1);

        if (!error && data && data.length > 0) {
          localStorage.setItem("flowstate_last_blueprint_date", today);
          localStorage.setItem("flowstate_today_blueprint", JSON.stringify(data[0]));
        }
      } catch {
        // ignore
      }
    };
    syncTodayBlueprint();
  }, []);

  const formatTime = useCallback((seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  }, []);

  const handleTimerCompletion = useCallback(async (currentMode: TimerMode) => {
    if (isCompletingRef.current) return;
    isCompletingRef.current = true;

    setTimerActive(false);
    localStorage.setItem(STORAGE_KEY_RUNNING, "false");
    localStorage.removeItem(STORAGE_KEY_TARGET_END_TIME);
    localStorage.removeItem(STORAGE_KEY_TIMER_END);

    const defaultDuration = modeDurations[currentMode];
    localStorage.setItem(STORAGE_KEY_REMAINING, String(defaultDuration));
    setTimeLeft(defaultDuration);
    setTimerTime(formatTime(defaultDuration));
    setShowDistractionOverlay(false);
    setSmartAlertState({ isOpen: false, awaySeconds: 0, suggestedDomain: "External Application", isExternalApp: true });
    if (graceTimerRef.current) {
      clearTimeout(graceTimerRef.current);
      graceTimerRef.current = null;
    }
    if (typeof window !== "undefined") {
      sessionStorage.removeItem("flowstate_tab_wandered_alert");
      sessionStorage.removeItem("flowstate_away_timestamp");
      sessionStorage.removeItem("flowstate_smart_alert_due");
    }

    // Notify extension companion that focus lockdown has ended
    console.log('[FlowState] Broadcasting LOCKDOWN_END');
    broadcastExtensionMessage("FLOWSTATE_LOCKDOWN_END");

    if (currentMode === "focus") {
      setCompletedSessions((prev) => {
        const next = Math.min(prev + 1, 4);
        localStorage.setItem(STORAGE_KEY_COMPLETED_SESSIONS, String(next));
        return next;
      });

      const now = Date.now();
      const startTimeVal =
        sessionStartTimeRef.current ||
        (typeof window !== "undefined" && localStorage.getItem(STORAGE_KEY_SESSION_START_TIME)
          ? Number(localStorage.getItem(STORAGE_KEY_SESSION_START_TIME))
          : null);
      const elapsedMins =
        startTimeVal && now > startTimeVal ? Math.round((now - startTimeVal) / (60 * 1000)) : null;

      // Dynamic calculation: use saved setting, customFocusMins, or elapsed duration, fallback to 25
      const savedDurationSetting =
        typeof window !== "undefined"
          ? localStorage.getItem(STORAGE_KEY_TIMER_DURATION) ||
            localStorage.getItem(STORAGE_KEY_FOCUS_DURATION) ||
            localStorage.getItem("flowstate_current_session_duration")
          : null;
      const configuredMins = savedDurationSetting ? parseInt(savedDurationSetting, 10) : null;
      const sessionMins =
        configuredMins && !isNaN(configuredMins) && configuredMins > 0
          ? configuredMins
          : customFocusMins || (elapsedMins && elapsedMins > 0 ? elapsedMins : 25);

      const newSessionRecord = {
        duration_minutes: sessionMins,
        mode: "focus",
        created_at: new Date().toISOString(),
      };

      // Always cache in localStorage for robust offline persistence
      if (typeof window !== "undefined") {
        try {
          localStorage.setItem("flowstate_last_completed_session_duration", String(sessionMins));
          localStorage.removeItem(STORAGE_KEY_SESSION_START_TIME);
          const activeUid = localStorage.getItem("flowstate_active_user_id") || "guest_default";
          const cacheKey = `flowstate_cached_focus_sessions_${activeUid}`;
          const cached = localStorage.getItem(cacheKey);
          const existing = cached ? JSON.parse(cached) : [];
          existing.unshift(newSessionRecord);
          localStorage.setItem(cacheKey, JSON.stringify(existing.slice(0, 100)));
          localStorage.setItem("flowstate_cached_focus_sessions", JSON.stringify(existing.slice(0, 100)));
        } catch {
          // ignore cache error
        }
      }

      // Check whether user is currently away from the FlowState tab (tab is hidden)
      const isUserAway = typeof document !== "undefined" && document.hidden;

      // Browser notification MUST fire at exactly 0:00 regardless of which tab is active
      // Ensure the new Notification is called strictly BEFORE setShowCelebration(true)
      await triggerCompletionNotification(currentMode);

      setCelebrationDuration(sessionMins);
      setCelebrationStartTime(startTimeVal || null);
      setCelebrationEndTime(now);

      if (isUserAway) {
        // Do NOT show the full-screen celebration overlay while the user is away
        setShowCelebration(false);
        // Set flag pending_celebration in localStorage
        if (typeof window !== "undefined") {
          localStorage.setItem("pending_celebration", "true");
          localStorage.setItem("pending_celebration_duration", String(sessionMins));
        }
      } else {
        // User is present on the tab: show celebration immediately
        if (typeof window !== "undefined") {
          localStorage.removeItem("pending_celebration");
          localStorage.removeItem("pending_celebration_duration");
          localStorage.removeItem(STORAGE_KEY_TIMER_END);
        }
        setShowCelebration(true);
      }

      (async () => {
        try {
          const { data: authData } = await supabase.auth.getUser();
          const activeUid =
            authData?.user?.id ||
            (typeof window !== "undefined"
              ? localStorage.getItem("flowstate_active_user_id") || "guest_default"
              : "guest_default");

          const { error } = await supabase
            .from("focus_sessions")
            .insert([
              {
                duration_minutes: sessionMins,
                mode: encodeSessionMode("focus", activeUid),
              },
            ]);
          if (error) console.warn("Supabase focus session sync notice (saved to local cache):", error);
        } catch (err) {
          console.warn("Offline/Network notice saving focus session:", err);
        }

        try {
          const streakResult = await handleSessionCompletedStreakUpdate(sessionMins);
          if (streakResult && streakResult.currentStreak > 0) {
            const current = streakResult.currentStreak;
            const prev = streakResult.previousStreak || 0;
            if (current > prev || [1, 3, 5, 7, 10, 14, 21, 30, 50, 100].includes(current)) {
              if (typeof window !== "undefined") {
                window.dispatchEvent(
                  new CustomEvent("flowstate_new_notification", {
                    detail: {
                      title: `🔥 Streak Milestone: ${current}-day streak reached! Keep up the momentum!`,
                      type: "streak",
                    },
                  })
                );
              }
            }
          }
        } catch (streakErr) {
          console.warn("Streak update error:", streakErr);
        }

        if (onFocusComplete) onFocusComplete();
      })();
    } else {
      if (typeof window !== "undefined") {
        window.dispatchEvent(
          new CustomEvent("flowstate_new_notification", {
            detail: {
              title: "Pomodoro break complete! Ready to start another focus block?",
              type: "pomodoro",
            },
          })
        );
      }
      if (typeof window !== "undefined" && "Notification" in window && Notification.permission === "granted") {
        try {
          new Notification("FlowState Break Complete! ☕", {
            body: "Great recovery! Ready to start another focus block?",
            icon: "/favicon.ico",
          });
        } catch {
          // ignore
        }
      }
    }

    setTimeout(() => {
      isCompletingRef.current = false;
    }, 1000);
  }, [customFocusMins, modeDurations, onFocusComplete, setTimerActive, setTimerTime, triggerCompletionNotification]);

  const syncStateFromStorage = useCallback(() => {
    if (typeof window === "undefined") return;

    const savedMode = (localStorage.getItem(STORAGE_KEY_MODE) as TimerMode) || "focus";
    const savedRunning = localStorage.getItem(STORAGE_KEY_RUNNING) === "true";
    const savedTargetEndTime =
      localStorage.getItem(STORAGE_KEY_TIMER_END) ||
      localStorage.getItem(STORAGE_KEY_TARGET_END_TIME);
    const savedRemaining = localStorage.getItem(STORAGE_KEY_REMAINING);
    const savedCompleted = localStorage.getItem(STORAGE_KEY_COMPLETED_SESSIONS);
    const savedSound = localStorage.getItem("flowstate_active_soundscape");
    const savedSoundPlaying = localStorage.getItem("flowstate_soundscape_playing") === "true";

    if (savedSound) {
      setSelectedSound(savedSound);
      setSoundPlaying(savedSoundPlaying);
    }

    setMode(savedMode);
    if (savedCompleted) {
      setCompletedSessions(parseInt(savedCompleted, 10));
    }

    if (savedRunning && savedTargetEndTime) {
      const targetEndTime = Number(savedTargetEndTime);
      const now = Date.now();
      const left = Math.max(0, Math.ceil((targetEndTime - now) / 1000));
      if (left > 0) {
        setTimeLeft(left);
        setTimerActive(true);
        setTimerTime(formatTime(left));
        if (savedMode === "focus") {
          console.log('[FlowState] Broadcasting LOCKDOWN_START');
          const { allowlistDomains: currentAllowed, blockedPaths: currentBlocked } = getSavedAllowlistSettings();
          broadcastExtensionMessage("FLOWSTATE_LOCKDOWN_START", {
            allowlistDomains: currentAllowed,
            blockedPaths: currentBlocked,
          });
        }
      } else {
        triggerCompletionNotification(savedMode);
        handleTimerCompletion(savedMode);
      }
    } else if (savedRemaining !== null) {
      const remaining = Math.max(0, Number(savedRemaining));
      setTimeLeft(remaining);
      setTimerActive(false);
      setTimerTime(formatTime(remaining));
    } else {
      const defaultTime = modeDurations[savedMode];
      setTimeLeft(defaultTime);
      setTimerActive(false);
      setTimerTime(formatTime(defaultTime));
    }
  }, [handleTimerCompletion, modeDurations, setTimerActive, setTimerTime, triggerCompletionNotification]);

  useEffect(() => {
    syncStateFromStorage();
  }, [syncStateFromStorage]);

  // Sync soundscape selection with external events (e.g. sidebar player)
  useEffect(() => {
    const handleSoundChange = (e: Event) => {
      const customEvent = e as CustomEvent<{ name: string; playing: boolean }>;
      if (customEvent.detail && customEvent.detail.name) {
        setSelectedSound(customEvent.detail.name);
        setSoundPlaying(customEvent.detail.playing);
      }
    };

    window.addEventListener("flowstate_sound_change", handleSoundChange);
    return () => {
      window.removeEventListener("flowstate_sound_change", handleSoundChange);
    };
  }, []);

  const handleSoundSelect = (soundName: string) => {
    setSelectedSound(soundName);
    const playing = soundName !== "Silent";
    setSoundPlaying(playing);

    if (typeof window !== "undefined") {
      localStorage.setItem("flowstate_active_soundscape", soundName);
      localStorage.setItem("flowstate_soundscape_playing", String(playing));
      window.dispatchEvent(
        new CustomEvent("flowstate_sound_change", {
          detail: { name: soundName, playing },
        })
      );
    }
  };

  const handleTimerCompletionRef = useRef(handleTimerCompletion);
  useEffect(() => {
    handleTimerCompletionRef.current = handleTimerCompletion;
  }, [handleTimerCompletion]);

  const triggerCompletionNotificationRef = useRef(triggerCompletionNotification);
  useEffect(() => {
    triggerCompletionNotificationRef.current = triggerCompletionNotification;
  }, [triggerCompletionNotification]);

  const scheduleExactCompletion = useCallback((targetEndTime: number, modeToSchedule: TimerMode) => {
    const now = Date.now();
    const exactMs = targetEndTime - now;
    if (exactMs <= 0) {
      triggerCompletionNotification(modeToSchedule).finally(() => {
        handleTimerCompletion(modeToSchedule);
      });
      return;
    }

    if (completionTimeoutRef.current) {
      clearTimeout(completionTimeoutRef.current);
      completionTimeoutRef.current = null;
    }

    scheduledEndTimeRef.current = targetEndTime;

    // 1. Direct setTimeout for the exact remaining milliseconds to trigger the Web Notification immediately at 0:00
    completionTimeoutRef.current = setTimeout(async () => {
      const savedRunning = typeof window !== "undefined" && localStorage.getItem(STORAGE_KEY_RUNNING) === "true";
      const currentEnd =
        typeof window !== "undefined"
          ? localStorage.getItem(STORAGE_KEY_TIMER_END) || localStorage.getItem(STORAGE_KEY_TARGET_END_TIME)
          : null;
      if (savedRunning && currentEnd && Date.now() >= Number(currentEnd) - 500) {
        await triggerCompletionNotification(modeToSchedule);
        handleTimerCompletion(modeToSchedule);
      }
    }, exactMs);

    // 2. Dedicated background worker for guaranteed 0:00 execution across all tabs
    if (workerRef.current) {
      try {
        workerRef.current.postMessage({ type: "start", endTime: targetEndTime });
      } catch (err) {
        console.warn("Worker start notice:", err);
      }
    }
  }, [handleTimerCompletion, triggerCompletionNotification]);

  // Dedicated Worker lifecycle to avoid background tab timer throttling
  useEffect(() => {
    let worker: Worker | null = null;
    let workerBlobUrl: string | null = null;
    try {
      if (typeof window !== "undefined" && typeof Worker !== "undefined") {
        const blob = new Blob(
          [
            `let timerId = null;
             let targetEnd = null;
             self.onmessage = function(e) {
               if (e.data && e.data.type === 'start') {
                 targetEnd = e.data.endTime;
                 if (timerId) clearInterval(timerId);
                 timerId = setInterval(function() {
                   const now = Date.now();
                   if (targetEnd && now >= targetEnd) {
                     self.postMessage({ type: 'timer_complete', endTime: targetEnd });
                     clearInterval(timerId);
                     timerId = null;
                     targetEnd = null;
                   } else {
                     self.postMessage({ type: 'tick' });
                   }
                 }, 500);
               } else if (e.data && e.data.type === 'stop') {
                 if (timerId) {
                   clearInterval(timerId);
                   timerId = null;
                 }
                 targetEnd = null;
               }
             };`,
          ],
          { type: "application/javascript" }
        );
        workerBlobUrl = URL.createObjectURL(blob);
        worker = new Worker(workerBlobUrl);
        workerRef.current = worker;

        worker.onmessage = async (e) => {
          if (e.data && e.data.type === "timer_complete") {
            const savedRunning = typeof window !== "undefined" && localStorage.getItem(STORAGE_KEY_RUNNING) === "true";
            const currentEnd =
              typeof window !== "undefined"
                ? localStorage.getItem(STORAGE_KEY_TIMER_END) ||
                  localStorage.getItem(STORAGE_KEY_TARGET_END_TIME)
                : null;
            const savedMode = (typeof window !== "undefined" && (localStorage.getItem(STORAGE_KEY_MODE) as TimerMode)) || "focus";
            if (savedRunning && currentEnd && Date.now() >= Number(currentEnd) - 500) {
              await triggerCompletionNotificationRef.current(savedMode);
              handleTimerCompletionRef.current(savedMode);
            }
          }
        };

        const savedRunning = typeof window !== "undefined" && localStorage.getItem(STORAGE_KEY_RUNNING) === "true";
        const savedTargetEndTime =
          typeof window !== "undefined"
            ? localStorage.getItem(STORAGE_KEY_TIMER_END) ||
              localStorage.getItem(STORAGE_KEY_TARGET_END_TIME)
            : null;
        if (savedRunning && savedTargetEndTime) {
          worker.postMessage({ type: "start", endTime: Number(savedTargetEndTime) });
        }
      }
    } catch {
      // Worker fallback
    }

    return () => {
      const terminateWorker = () => {
        if (worker) {
          worker.postMessage({ type: "stop" });
          worker.terminate();
          if (workerRef.current === worker) {
            workerRef.current = null;
          }
        }
        if (workerBlobUrl) {
          URL.revokeObjectURL(workerBlobUrl);
        }
      };

      if (notificationPromiseRef.current) {
        notificationPromiseRef.current.finally(() => {
          terminateWorker();
        });
      } else {
        terminateWorker();
      }
    };
  }, []);

  // Pomodoro countdown timer tick interval
  useEffect(() => {
    const tick = () => {
      const savedRunning = typeof window !== "undefined" && localStorage.getItem(STORAGE_KEY_RUNNING) === "true";
      const savedTargetEndTime =
        typeof window !== "undefined"
          ? localStorage.getItem(STORAGE_KEY_TIMER_END) ||
            localStorage.getItem(STORAGE_KEY_TARGET_END_TIME)
          : null;
      const savedMode = (typeof window !== "undefined" && (localStorage.getItem(STORAGE_KEY_MODE) as TimerMode)) || "focus";

      if (savedRunning && savedTargetEndTime) {
        const targetEndTime = Number(savedTargetEndTime);
        const now = Date.now();
        const left = Math.max(0, Math.ceil((targetEndTime - now) / 1000));

        // Ensure exact timeout is scheduled
        if (!completionTimeoutRef.current || scheduledEndTimeRef.current !== targetEndTime) {
          scheduleExactCompletion(targetEndTime, savedMode);
        }

        // Low time notification trigger (2 mins = 120s, 1 min = 60s)
        if (left === 120 || left === 60) {
          if (!notifiedTimesRef.current.has(left)) {
            notifiedTimesRef.current.add(left);
            if (savedMode === "focus" && left === 120 && typeof window !== "undefined") {
              window.dispatchEvent(
                new CustomEvent("flowstate_new_notification", {
                  detail: {
                    title: "2 minutes left in your focus session.",
                    type: "pomodoro",
                  },
                })
              );
            }
            if (typeof window !== "undefined" && "Notification" in window && Notification.permission === "granted") {
              new Notification("FlowState Focus Alert ⚡", {
                body: `Focus session ending soon! ${Math.ceil(left / 60)} minute${left > 60 ? "s" : ""} remaining.`,
                icon: "/favicon.ico",
              });
            }
          }
        }

        if (left > 120) {
          notifiedTimesRef.current.clear();
        }

        if (left <= 0) {
          if (completionTimeoutRef.current) {
            clearTimeout(completionTimeoutRef.current);
            completionTimeoutRef.current = null;
          }
          triggerCompletionNotification(savedMode).finally(() => {
            handleTimerCompletion(savedMode);
          });
        } else {
          setTimeLeft(left);
          setTimerActive(true);
          setTimerTime(formatTime(left));
        }
      } else {
        if (completionTimeoutRef.current) {
          clearTimeout(completionTimeoutRef.current);
          completionTimeoutRef.current = null;
        }
        scheduledEndTimeRef.current = null;
      }
    };

    tick();

    const interval = setInterval(tick, 1000);
    window.addEventListener("focus", tick);
    document.addEventListener("visibilitychange", tick);
    window.addEventListener("flowstate_timer_started", tick);

    return () => {
      clearInterval(interval);
      window.removeEventListener("focus", tick);
      document.removeEventListener("visibilitychange", tick);
      window.removeEventListener("flowstate_timer_started", tick);
    };
  }, [formatTime, handleTimerCompletion, scheduleExactCompletion, setTimerActive, setTimerTime, triggerCompletionNotification]);

  // Page Visibility API & tab focus listener - fires notifications when away & celebration upon tab return
  useEffect(() => {
    if (typeof window === "undefined") return;

    const checkVisibilityAndTimer = () => {
      const endTime = parseInt(
        localStorage.getItem(STORAGE_KEY_TIMER_END) ||
        localStorage.getItem(STORAGE_KEY_TARGET_END_TIME) ||
        "0",
        10
      );
      const isRunning = localStorage.getItem(STORAGE_KEY_RUNNING) === "true";
      const savedMode = (localStorage.getItem(STORAGE_KEY_MODE) as TimerMode) || "focus";

      // If user is away (or returning) and timer has reached endTime:
      // Immediately trigger browser notification!
      if (isRunning && endTime && Date.now() >= endTime) {
        triggerCompletionNotification(savedMode).finally(() => {
          handleTimerCompletion(savedMode);
        });
      }

      // If tab has become visible and celebration is pending, open celebration modal
      if (document.visibilityState === "visible") {
        const isPending = localStorage.getItem("pending_celebration") === "true";
        if (isPending) {
          localStorage.removeItem("pending_celebration");

          let dur = customFocusMins || 25;
          const pendingDur = localStorage.getItem("pending_celebration_duration");
          if (pendingDur) {
            const parsed = parseInt(pendingDur, 10);
            if (!isNaN(parsed) && parsed > 0) dur = parsed;
            localStorage.removeItem("pending_celebration_duration");
          } else {
            const lastSession = localStorage.getItem("flowstate_last_completed_session_duration");
            if (lastSession) {
              const parsed = parseInt(lastSession, 10);
              if (!isNaN(parsed) && parsed > 0) dur = parsed;
            }
          }

          setCelebrationDuration(dur);
          setCelebrationEndTime(Date.now());
          setShowCelebration(true);
        }
      }
    };

    if (document.visibilityState === "visible") {
      checkVisibilityAndTimer();
    }

    const handleVisibilityChange = () => {
      checkVisibilityAndTimer();
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("focus", checkVisibilityAndTimer);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("focus", checkVisibilityAndTimer);
    };
  }, [customFocusMins, handleTimerCompletion, triggerCompletionNotification]);


  // Minimal Tab State Monitor (for visual indicator only - no toasts or alerts)
  useEffect(() => {
    if (typeof window === "undefined") return;

    const handleVisibility = () => {
      setIsTabActive(!document.hidden);
    };

    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener("visibilitychange", handleVisibility);
    document.addEventListener("fullscreenchange", handleFullscreenChange);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibility);
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
    };
  }, []);

  const toggleFullscreen = () => {
    if (typeof document === "undefined") return;
    if (!document.fullscreenElement) {
      chamberRef.current?.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  };

  const toggleTimer = () => {
    const isRunning = timerActive;

    if (isRunning) {
      // Pause
      if (completionTimeoutRef.current) {
        clearTimeout(completionTimeoutRef.current);
        completionTimeoutRef.current = null;
      }
      scheduledEndTimeRef.current = null;
      if (workerRef.current) {
        workerRef.current.postMessage({ type: "stop" });
      }

      const savedTargetEndTime =
      localStorage.getItem(STORAGE_KEY_TIMER_END) ||
      localStorage.getItem(STORAGE_KEY_TARGET_END_TIME);
      let left = timeLeft;
      if (savedTargetEndTime) {
        left = Math.max(0, Math.ceil((Number(savedTargetEndTime) - Date.now()) / 1000));
      }
      localStorage.setItem(STORAGE_KEY_RUNNING, "false");
      localStorage.removeItem(STORAGE_KEY_TARGET_END_TIME);
      localStorage.removeItem(STORAGE_KEY_TIMER_END);
      localStorage.setItem(STORAGE_KEY_REMAINING, String(left));

      setTimeLeft(left);
      setTimerActive(false);
      setTimerTime(formatTime(left));

      if (mode === "focus") {
        console.log('[FlowState] Broadcasting LOCKDOWN_END');
        broadcastExtensionMessage("FLOWSTATE_LOCKDOWN_END");
      }
    } else {
      // Start / Resume
      const currentMode = mode || (localStorage.getItem(STORAGE_KEY_MODE) as TimerMode) || "focus";
      const isPausedMidSession =
        timeLeft > 0 &&
        timeLeft < modeDurations[currentMode] &&
        localStorage.getItem(STORAGE_KEY_REMAINING) !== null;

      // CRITICAL BLOCKING CHECK: Extension required to start/resume focus sessions
      if (currentMode === "focus" && !isExtensionInstalled()) {
        setShowExtensionRequiredModal(true);
        if (typeof window !== "undefined") {
          window.dispatchEvent(new CustomEvent("flowstate_show_extension_required"));
        }
        return;
      }

      // When starting a focus session anew:
      // The AI Agent 'Focus Blueprint' wizard should ONLY appear once per day — the first time the user starts a Focus Timer after 12:00 AM (midnight local time).
      if (currentMode === "focus" && !isPausedMidSession) {
        const today = new Date().toISOString().split("T")[0];
        const lastBlueprintDate = typeof window !== "undefined" ? localStorage.getItem("flowstate_last_blueprint_date") : null;

        if (lastBlueprintDate !== today) {
          // First focus of the day: show wizard
          setShowBlueprintModal(true);
          return;
        } else {
          // Second+ focus on the same day: skip wizard, use existing blueprint for today, start timer directly
          console.log("[FlowState] Today's blueprint already exists. Skipping wizard and starting timer directly.");
          try {
            const cachedBpStr = localStorage.getItem("flowstate_today_blueprint");
            if (cachedBpStr) {
              const cachedBp = JSON.parse(cachedBpStr);
              if (cachedBp && Array.isArray(cachedBp.allowlist) && cachedBp.allowlist.length > 0) {
                const currentAllowed = allowedDomainsRef.current || allowedDomains;
                const merged = Array.from(new Set([...currentAllowed, ...cachedBp.allowlist]));
                setAllowedDomains(merged);
                allowedDomainsRef.current = merged;
                localStorage.setItem(STORAGE_KEY_ALLOWED_DOMAINS, JSON.stringify(merged));
              }
            }
          } catch {
            // ignore
          }
        }
      }

      const timeToUse = timeLeft <= 0 ? modeDurations[currentMode] : timeLeft;
      const targetEndTime = Date.now() + timeToUse * 1000;
      const durationMins =
        currentMode === "focus"
          ? customFocusMins || Math.max(1, Math.round(timeToUse / 60))
          : Math.max(1, Math.round(timeToUse / 60));

      localStorage.setItem(STORAGE_KEY_TIMER_END, String(targetEndTime));
      localStorage.setItem(STORAGE_KEY_TIMER_DURATION, String(durationMins));
      localStorage.setItem(STORAGE_KEY_TARGET_END_TIME, String(targetEndTime));
      localStorage.setItem(STORAGE_KEY_RUNNING, "true");
      localStorage.setItem(STORAGE_KEY_MODE, currentMode);
      localStorage.removeItem(STORAGE_KEY_REMAINING);

      hasNotifiedCompletionRef.current = false;
      notificationPromiseRef.current = null;
      requestNotificationPermission();

      scheduleExactCompletion(targetEndTime, currentMode);

      if (typeof window !== "undefined") {
        window.dispatchEvent(new CustomEvent("flowstate_timer_started"));
      }

      setTimeLeft(timeToUse);
      setTimerActive(true);
      setTimerTime(formatTime(timeToUse));

      if (currentMode === "focus") {
        const now = Date.now();
        if (!isPausedMidSession || !sessionStartTimeRef.current) {
          sessionStartTimeRef.current = now;
          localStorage.setItem(STORAGE_KEY_SESSION_START_TIME, String(now));
          localStorage.setItem("flowstate_current_session_duration", String(customFocusMins));
        }
        console.log('[FlowState] Broadcasting LOCKDOWN_START');
        const { allowlistDomains: currentAllowed, blockedPaths: currentBlocked } = getSavedAllowlistSettings();
        broadcastExtensionMessage("FLOWSTATE_LOCKDOWN_START", {
          allowlistDomains: currentAllowed,
          blockedPaths: currentBlocked,
        });
      }
    }
  };

  // Handle Focus Blueprint Confirmation from 3-Step Wizard
  const handleConfirmBlueprint = useCallback(
    (blueprint: FocusBlueprintRecord) => {
      // CRITICAL BLOCKING CHECK: Extension required to start focus sessions
      if (!isExtensionInstalled()) {
        setShowExtensionRequiredModal(true);
        if (typeof window !== "undefined") {
          window.dispatchEvent(new CustomEvent("flowstate_show_extension_required"));
        }
        return;
      }

      setShowBlueprintModal(false);
      setPrefilledBlueprint(null);

      // Record today's date so the wizard only appears once per day
      const today = new Date().toISOString().split("T")[0];
      if (typeof window !== "undefined") {
        localStorage.setItem("flowstate_last_blueprint_date", today);
        localStorage.setItem("flowstate_today_blueprint", JSON.stringify(blueprint));
      }

      // 1. Update the Study Allowlist in localStorage with the selected domains (merge with existing, don't overwrite)
      const incomingDomains = blueprint.allowlist || [];
      const currentAllowed = allowedDomainsRef.current || allowedDomains;
      const mergedDomains = Array.from(new Set([...currentAllowed, ...incomingDomains]));

      setAllowedDomains(mergedDomains);
      allowedDomainsRef.current = mergedDomains;
      if (typeof window !== "undefined") {
        localStorage.setItem(STORAGE_KEY_ALLOWED_DOMAINS, JSON.stringify(mergedDomains));
      }

      // 2. Start the Pomodoro timer
      const currentMode: TimerMode = "focus";
      const timeToUse = modeDurations[currentMode];
      const targetEndTime = Date.now() + timeToUse * 1000;
      const durationMins = customFocusMins || Math.max(1, Math.round(timeToUse / 60));

      localStorage.setItem(STORAGE_KEY_TIMER_END, String(targetEndTime));
      localStorage.setItem(STORAGE_KEY_TIMER_DURATION, String(durationMins));
      localStorage.setItem(STORAGE_KEY_TARGET_END_TIME, String(targetEndTime));
      localStorage.setItem(STORAGE_KEY_RUNNING, "true");
      localStorage.setItem(STORAGE_KEY_MODE, currentMode);
      localStorage.removeItem(STORAGE_KEY_REMAINING);

      hasNotifiedCompletionRef.current = false;
      notificationPromiseRef.current = null;
      requestNotificationPermission();

      scheduleExactCompletion(targetEndTime, currentMode);

      if (typeof window !== "undefined") {
        window.dispatchEvent(new CustomEvent("flowstate_timer_started"));
      }

      setTimeLeft(timeToUse);
      setTimerActive(true);
      setTimerTime(formatTime(timeToUse));

      const now = Date.now();
      sessionStartTimeRef.current = now;
      if (typeof window !== "undefined") {
        localStorage.setItem(STORAGE_KEY_SESSION_START_TIME, String(now));
        localStorage.setItem("flowstate_current_session_duration", String(customFocusMins));
      }

      // 3. Broadcast FLOWSTATE_LOCKDOWN_START with the new allowlistDomains and blockedPaths
      console.log("[FlowState] Broadcasting LOCKDOWN_START with blueprint allowlist");
      broadcastExtensionMessage("FLOWSTATE_LOCKDOWN_START", {
        allowlistDomains: mergedDomains,
        blockedPaths: blockedPathsRef.current || blockedPaths,
      });

      // 4. Close the wizard modal with a success toast: '🎯 Blueprint locked in. Let\'s go.'
      setSuccessToast("🎯 Blueprint locked in. Let's go.");
      if (typeof window !== "undefined") {
        window.dispatchEvent(
          new CustomEvent("flowstate_new_notification", {
            detail: {
              title: "🎯 Blueprint locked in. Let's go.",
              type: "system",
            },
          })
        );
        window.dispatchEvent(new CustomEvent("flowstate_blueprint_locked", { detail: blueprint }));
      }

      if (successToastTimerRef.current) {
        clearTimeout(successToastTimerRef.current);
      }
      successToastTimerRef.current = setTimeout(() => {
        setSuccessToast(null);
        successToastTimerRef.current = null;
      }, 4000);
    },
    [allowedDomains, blockedPaths, customFocusMins, formatTime, modeDurations, requestNotificationPermission, scheduleExactCompletion, setTimerActive, setTimerTime]
  );
  // Listen for external start trigger (e.g. from AI Discipline Coach or Streak Rebuild Modal)
  const toggleTimerRef = useRef(toggleTimer);
  useEffect(() => {
    toggleTimerRef.current = toggleTimer;
  });
  useEffect(() => {
    const handleExternalStart = () => {
      const savedRunning = localStorage.getItem(STORAGE_KEY_RUNNING) === "true";
      if (!savedRunning) {
        requestNotificationPermission();
        toggleTimerRef.current();
      }
    };
    window.addEventListener("flowstate_start_timer", handleExternalStart);
    return () => {
      window.removeEventListener("flowstate_start_timer", handleExternalStart);
    };
  }, []);

  // State-protected mode change: prevents accidental resets while active
  const applyModeChange = useCallback(
    (newMode: TimerMode) => {
      if (completionTimeoutRef.current) {
        clearTimeout(completionTimeoutRef.current);
        completionTimeoutRef.current = null;
      }
      scheduledEndTimeRef.current = null;
      if (workerRef.current) {
        workerRef.current.postMessage({ type: "stop" });
      }

      setMode(newMode);
      const duration = modeDurations[newMode];

      if (newMode !== "focus") {
        console.log('[FlowState] Broadcasting LOCKDOWN_END');
        broadcastExtensionMessage("FLOWSTATE_LOCKDOWN_END");
      }

      localStorage.setItem(STORAGE_KEY_MODE, newMode);
      localStorage.setItem(STORAGE_KEY_RUNNING, "false");
      localStorage.removeItem(STORAGE_KEY_TARGET_END_TIME);
      localStorage.removeItem(STORAGE_KEY_TIMER_END);
      localStorage.setItem(STORAGE_KEY_REMAINING, String(duration));

      setTimeLeft(duration);
      setTimerActive(false);
      setTimerTime(formatTime(duration));
      setPendingModeSwitch(null);
    },
    [formatTime, modeDurations, setTimerActive, setTimerTime]
  );

  // Celebration Action: 'Start Another Session' (resets timer to focus mode)
  const handleStartAnotherSession = useCallback(() => {
    setShowCelebration(false);
    if (typeof window !== "undefined") {
      localStorage.removeItem("pending_celebration");
      localStorage.removeItem("pending_celebration_duration");
      localStorage.removeItem(STORAGE_KEY_TIMER_END);
    }
    applyModeChange("focus");
  }, [applyModeChange]);

  // Celebration Action: 'Take a Break' (switches to break mode)
  const handleTakeBreak = useCallback(() => {
    setShowCelebration(false);
    if (typeof window !== "undefined") {
      localStorage.removeItem("pending_celebration");
      localStorage.removeItem("pending_celebration_duration");
      localStorage.removeItem(STORAGE_KEY_TIMER_END);
    }
    const breakMode: TimerMode =
      completedSessions % 4 === 0 && completedSessions > 0 ? "longBreak" : "shortBreak";
    applyModeChange(breakMode);
  }, [completedSessions, applyModeChange]);

  const handleModeChange = (newMode: TimerMode) => {
    if (newMode === mode) return;

    // Check if a session is currently running
    const isRunning = timerActive || localStorage.getItem(STORAGE_KEY_RUNNING) === "true";
    if (isRunning) {
      // State Protection: prompt the user to confirm switching modes instead of silently resetting
      setPendingModeSwitch(newMode);
      return;
    }

    applyModeChange(newMode);
  };

  // Fully resets the current mode's timer back to default duration, clears target end time, and pauses
  const handleReset = () => {
    const duration = modeDurations[mode];

    console.log('[FlowState] Broadcasting LOCKDOWN_END');
    broadcastExtensionMessage("FLOWSTATE_LOCKDOWN_END");

    localStorage.setItem(STORAGE_KEY_RUNNING, "false");
    localStorage.removeItem(STORAGE_KEY_TARGET_END_TIME);
    localStorage.removeItem(STORAGE_KEY_TIMER_END);
    localStorage.setItem(STORAGE_KEY_REMAINING, String(duration));

    setTimeLeft(duration);
    setTimerActive(false);
    setTimerTime(formatTime(duration));
    setPendingModeSwitch(null);
    setDistractionCount(0);
    setShowDistractionOverlay(false);
    setSmartAlertState({ isOpen: false, awaySeconds: 0, suggestedDomain: "External Application", isExternalApp: true });
    if (graceTimerRef.current) {
      clearTimeout(graceTimerRef.current);
      graceTimerRef.current = null;
    }
    if (typeof window !== "undefined") {
      sessionStorage.removeItem("flowstate_tab_wandered_alert");
      sessionStorage.removeItem("flowstate_away_timestamp");
      sessionStorage.removeItem("flowstate_smart_alert_due");
    }
  };

  // Trigger Google Gemini AI Intervention modal after 5 seconds hold
  const handlePanicTrigger = useCallback(() => {
    // Pause timer during intervention modal
    const savedRunning = localStorage.getItem(STORAGE_KEY_RUNNING) === "true";
    if (savedRunning) {
      const savedTargetEndTime =
      localStorage.getItem(STORAGE_KEY_TIMER_END) ||
      localStorage.getItem(STORAGE_KEY_TARGET_END_TIME);
      let left = timeLeft;
      if (savedTargetEndTime) {
        left = Math.max(0, Math.ceil((Number(savedTargetEndTime) - Date.now()) / 1000));
      }
      localStorage.setItem(STORAGE_KEY_RUNNING, "false");
      localStorage.removeItem(STORAGE_KEY_TARGET_END_TIME);
      localStorage.removeItem(STORAGE_KEY_TIMER_END);
      localStorage.setItem(STORAGE_KEY_REMAINING, String(left));
      setTimeLeft(left);
      setTimerActive(false);
      setTimerTime(formatTime(left));
    }

    // Do NOT exit immediately! Show AI intervention modal
    setShowPanicModal(true);
  }, [formatTime, setTimerActive, setTimerTime, timeLeft]);

  // Modal Action 1: 'No, I'll continue' -> Close modal, resume timer
  const handlePanicContinue = () => {
    setShowPanicModal(false);
    const timeToUse = timeLeft <= 0 ? modeDurations[mode] : timeLeft;
    const targetEndTime = Date.now() + timeToUse * 1000;
    const durationMins =
      mode === "focus"
        ? customFocusMins || Math.max(1, Math.round(timeToUse / 60))
        : Math.max(1, Math.round(timeToUse / 60));

    localStorage.setItem(STORAGE_KEY_TIMER_END, String(targetEndTime));
    localStorage.setItem(STORAGE_KEY_TIMER_DURATION, String(durationMins));
    localStorage.setItem(STORAGE_KEY_TARGET_END_TIME, String(targetEndTime));
    localStorage.setItem(STORAGE_KEY_RUNNING, "true");
    localStorage.setItem(STORAGE_KEY_MODE, mode);
    localStorage.removeItem(STORAGE_KEY_REMAINING);

    if (typeof window !== "undefined" && "Notification" in window && Notification.permission === "default") {
      Notification.requestPermission().catch(() => {});
    }
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("flowstate_timer_started"));
    }

    setTimeLeft(timeToUse);
    setTimerActive(true);
    setTimerTime(formatTime(timeToUse));

    if (mode === "focus") {
      const now = Date.now();
      if (!sessionStartTimeRef.current) {
        sessionStartTimeRef.current = now;
        if (typeof window !== "undefined") {
          localStorage.setItem(STORAGE_KEY_SESSION_START_TIME, String(now));
          localStorage.setItem("flowstate_current_session_duration", String(customFocusMins));
        }
      }
      console.log('[FlowState] Broadcasting LOCKDOWN_START');
      const { allowlistDomains: currentAllowed, blockedPaths: currentBlocked } = getSavedAllowlistSettings();
      broadcastExtensionMessage("FLOWSTATE_LOCKDOWN_START", {
        allowlistDomains: currentAllowed,
        blockedPaths: currentBlocked,
      });
    }
  };

  // Modal Action 2: 'I need a 5-min break' -> Pause timer, switch to Break mode
  const handlePanicBreak = () => {
    setShowPanicModal(false);
    console.log('[FlowState] Broadcasting LOCKDOWN_END');
    broadcastExtensionMessage("FLOWSTATE_LOCKDOWN_END");
    applyModeChange("shortBreak");
  };

  // Modal Action 3: 'Yes, I quit' -> End session, log a 'Panic Quit' event in the Supabase database
  const handlePanicQuit = async () => {
    setShowPanicModal(false);
    console.log('[FlowState] Broadcasting LOCKDOWN_END');
    broadcastExtensionMessage("FLOWSTATE_LOCKDOWN_END");
    handleReset();

    if (isFullscreen && typeof document !== "undefined" && document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }

    try {
      const { data: authData } = await supabase.auth.getUser();
      const activeUid =
        authData?.user?.id ||
        (typeof window !== "undefined"
          ? localStorage.getItem("flowstate_active_user_id") || "guest_default"
          : "guest_default");

      const { error } = await supabase.from("focus_sessions").insert([
        {
          duration_minutes: 0,
          mode: encodeSessionMode("Panic Quit", activeUid),
        },
      ]);
      if (error) console.warn("Supabase focus_sessions log notice:", error);
    } catch (err) {
      console.warn("Supabase panic quit network notice:", err);
    }

    try {
      await supabase.from("panic_events").insert([
        {
          event_type: "Panic Quit",
          mode: "focus",
          created_at: new Date().toISOString(),
          details: "User initiated early session exit via Panic Button",
        },
      ]);
    } catch {
      // ignore if table doesn't exist
    }

    if (typeof window !== "undefined") {
      try {
        const cached = localStorage.getItem("flowstate_panic_quit_events");
        const list = cached ? JSON.parse(cached) : [];
        list.unshift({
          event: "Panic Quit",
          mode: "focus",
          timestamp: Date.now(),
          date: new Date().toISOString(),
        });
        localStorage.setItem("flowstate_panic_quit_events", JSON.stringify(list.slice(0, 50)));
      } catch {
        // ignore cache error
      }

      window.dispatchEvent(new CustomEvent("flowstate_panic_quit"));
    }
  };

  // Smart Alert Action: Yes, Working (adds domain to allowlist, no warning increment)
  const handleSmartAlertYesWorking = (domainCandidate?: string) => {
    const rawCandidate = (
      domainCandidate ||
      smartAlertState.suggestedDomain ||
      "External Application"
    ).trim();

    const isExternal =
      rawCandidate.toLowerCase() === "external application" ||
      smartAlertState.isExternalApp;

    const domain = isExternal ? "External Application" : normalizeDomain(rawCandidate);

    if (!isExternal && domain && !allowedDomains.includes(domain)) {
      const nextDomains = [...allowedDomains, domain];
      setAllowedDomains(nextDomains);
      if (typeof window !== "undefined") {
        localStorage.setItem(STORAGE_KEY_ALLOWED_DOMAINS, JSON.stringify(nextDomains));
      }
    }

    // Safe working return: record history, keep warning count clean
    setWarningState((prev) => {
      const updated: WarningState = {
        ...prev,
        history: [
          {
            id: Math.random().toString(36).substring(2, 9),
            timestamp: Date.now(),
            awaySeconds: smartAlertState.awaySeconds,
            status: "working_approved",
            domain: domain || "External Application",
          },
          ...prev.history.slice(0, 49),
        ],
      };
      if (typeof window !== "undefined") {
        localStorage.setItem(STORAGE_KEY_WARNING_STATE, JSON.stringify(updated));
      }
      return updated;
    });

    setSmartAlertState({
      isOpen: false,
      awaySeconds: 0,
      suggestedDomain: "External Application",
      isExternalApp: true,
    });
  };

  // Smart Alert Action: No, Distracted (increments warning count)
  const handleSmartAlertNoDistracted = () => {
    const nextCount = distractionCount + 1;
    setDistractionCount(nextCount);

    const domain = smartAlertState.suggestedDomain || "External Application";

    setWarningState((prev) => {
      const updated: WarningState = {
        count: prev.count + 1,
        lastTriggeredAt: Date.now(),
        history: [
          {
            id: Math.random().toString(36).substring(2, 9),
            timestamp: Date.now(),
            awaySeconds: smartAlertState.awaySeconds,
            status: "distracted_flagged",
            domain: domain,
          },
          ...prev.history.slice(0, 49),
        ],
      };
      if (typeof window !== "undefined") {
        localStorage.setItem(STORAGE_KEY_WARNING_STATE, JSON.stringify(updated));
      }
      return updated;
    });

    setSmartAlertState({
      isOpen: false,
      awaySeconds: 0,
      suggestedDomain: "External Application",
      isExternalApp: true,
    });
  };

  // Allowlist domain management
  const handleAddDomain = (domain: string) => {
    const sanitized = normalizeDomain(domain);
    if (!sanitized) {
      setAllowlistFeedback("Please enter a valid domain (e.g. github.com)");
      return;
    }
    if (allowedDomains.includes(sanitized)) {
      setAllowlistFeedback(`"${sanitized}" is already in your allowlist.`);
      return;
    }
    const updated = [...allowedDomains, sanitized];
    setAllowedDomains(updated);
    setNewDomainInput("");
    setAllowlistFeedback(`Added "${sanitized}" to allowlist.`);
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEY_ALLOWED_DOMAINS, JSON.stringify(updated));
    }
    if (timerActiveRef.current && modeRef.current === "focus") {
      broadcastExtensionMessage("FLOWSTATE_LOCKDOWN_START", {
        allowlistDomains: updated,
        blockedPaths: blockedPathsRef.current || blockedPaths,
      });
    }
  };

  const handleRemoveDomain = (domainToRemove: string) => {
    const updated = allowedDomains.filter((d) => d !== domainToRemove);
    setAllowedDomains(updated);
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEY_ALLOWED_DOMAINS, JSON.stringify(updated));
    }
    if (timerActiveRef.current && modeRef.current === "focus") {
      broadcastExtensionMessage("FLOWSTATE_LOCKDOWN_START", {
        allowlistDomains: updated,
        blockedPaths: blockedPathsRef.current || blockedPaths,
      });
    }
  };

  // Blocked paths management (Strict path matching)
  const handleAddBlockedPath = (path: string) => {
    if (!path) return;
    const cleaned = path.trim().toLowerCase();
    if (!cleaned) return;

    // Normalize check: strip leading protocol/www and trailing slash
    const stripped = cleaned.replace(/^https?:\/\//i, "").replace(/^www\./i, "");
    const withoutTrailingSlash = stripped.replace(/\/+$/, "");

    // Regex for common Top-Level Domains (.com, .io, .org, etc.)
    const TLD_REGEX = /\.(com|org|net|edu|gov|io|ai|app|co|dev|me|so|in|uk|ca|de|fr|xyz|tech|info|site|online|tv|cc|to|[a-z]{2,})$/i;

    // Check if input contains no '/' AND ends with a TLD (.com, .io, .org, etc.)
    if (!withoutTrailingSlash.includes("/") && TLD_REGEX.test(withoutTrailingSlash)) {
      setAllowlistFeedback(
        "This looks like a domain. To allow this site, add it to the Allowlist above. To block it, it must be NOT in the allowlist."
      );
      return;
    }

    // Since we're moving to allowlist-based blocking, Blocked Paths section should ONLY accept path patterns containing '/'
    if (!cleaned.includes("/")) {
      setAllowlistFeedback(
        "Blocked paths must include a '/' (e.g. /shorts/* or youtube.com/shorts)."
      );
      return;
    }

    if (blockedPaths.includes(cleaned)) {
      setAllowlistFeedback(`Path "${cleaned}" is already in blocked paths.`);
      return;
    }

    const updated = [...blockedPaths, cleaned];
    setBlockedPaths(updated);
    setNewBlockedPathInput("");
    setAllowlistFeedback(`Added "${cleaned}" to blocked paths.`);
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEY_BLOCKED_PATHS, JSON.stringify(updated));
    }
    if (timerActiveRef.current && modeRef.current === "focus") {
      broadcastExtensionMessage("FLOWSTATE_LOCKDOWN_START", {
        allowlistDomains: allowedDomainsRef.current || allowedDomains,
        blockedPaths: updated,
      });
    }
  };

  const handleRemoveBlockedPath = (pathToRemove: string) => {
    const updated = blockedPaths.filter((p) => p !== pathToRemove);
    setBlockedPaths(updated);
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEY_BLOCKED_PATHS, JSON.stringify(updated));
    }
    if (timerActiveRef.current && modeRef.current === "focus") {
      broadcastExtensionMessage("FLOWSTATE_LOCKDOWN_START", {
        allowlistDomains: allowedDomainsRef.current || allowedDomains,
        blockedPaths: updated,
      });
    }
  };

  const handleResetAllowlist = () => {
    setAllowedDomains(DEFAULT_ALLOWED_DOMAINS);
    setBlockedPaths(DEFAULT_BLOCKED_PATHS);
    setAllowlistFeedback("Reset settings to default values");
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEY_ALLOWED_DOMAINS, JSON.stringify(DEFAULT_ALLOWED_DOMAINS));
      localStorage.setItem(STORAGE_KEY_BLOCKED_PATHS, JSON.stringify(DEFAULT_BLOCKED_PATHS));
    }
    if (timerActiveRef.current && modeRef.current === "focus") {
      broadcastExtensionMessage("FLOWSTATE_LOCKDOWN_START", {
        allowlistDomains: DEFAULT_ALLOWED_DOMAINS,
        blockedPaths: DEFAULT_BLOCKED_PATHS,
      });
    }
  };

  const handleSkip = () => {
    const nextMode: TimerMode = mode === "focus" ? "shortBreak" : "focus";
    applyModeChange(nextMode);
  };

  // Set custom duration for Focus mode
  const handleSetCustomFocus = (mins: number) => {
    const validMins = Math.max(1, Math.min(120, mins));
    setCustomFocusMins(validMins);
    localStorage.setItem(STORAGE_KEY_FOCUS_DURATION, String(validMins));

    if (mode === "focus" && !timerActive) {
      const newDurationSec = validMins * 60;
      setTimeLeft(newDurationSec);
      setTimerTime(formatTime(newDurationSec));
      localStorage.setItem(STORAGE_KEY_REMAINING, String(newDurationSec));
    }
  };

  const totalModeDuration = modeDurations[mode];
  const progressRatio = timerActive && totalModeDuration > 0
    ? (totalModeDuration - timeLeft) / totalModeDuration
    : 0;
  const displayTime = timerActive ? timerTime : formatTime(totalModeDuration);
  const cycleNumber = Math.min(4, completedSessions + 1);
  const blockMinutes = mode === "focus" ? customFocusMins : mode === "shortBreak" ? 5 : 15;
  const effectiveAllowedDomains = (blueprintAllowlist && blueprintAllowlist.length > 0
    ? blueprintAllowlist
    : allowedDomains
  ).filter((d) => Boolean(d) && !d.includes("localhost") && !d.includes("127.0.0.1"));

  // SVG Circular Ring parameters
  const ringRadius = 78;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringDashoffset = ringCircumference - progressRatio * ringCircumference;

  const modeColors: Record<TimerMode, { accent: string; glow: string; badge: string }> = {
    focus: {
      accent: "from-emerald-500 to-teal-400",
      glow: "rgba(16,185,129,0.35)",
      badge: "text-emerald-400 bg-emerald-500/10 border-emerald-500/30",
    },
    shortBreak: {
      accent: "from-cyan-500 to-blue-400",
      glow: "rgba(6,182,212,0.35)",
      badge: "text-cyan-400 bg-cyan-500/10 border-cyan-500/30",
    },
    longBreak: {
      accent: "from-indigo-500 to-purple-400",
      glow: "rgba(99,102,241,0.35)",
      badge: "text-indigo-400 bg-indigo-500/10 border-indigo-500/30",
    },
  };

  const sounds = [
    { name: "Rain", Icon: CloudRain },
    { name: "Lo-Fi", Icon: Music },
    { name: "Alpha", Icon: Brain },
    { name: "Silent", Icon: VolumeX },
  ];

  return (
    <div
      ref={chamberRef}
      className={`glass-card relative p-4 sm:p-6 rounded-2xl sm:rounded-3xl border shadow-2xl flex flex-col justify-between h-full overflow-hidden group transition-all duration-500 ${
        timerActive && mode === "focus"
          ? "border-emerald-500/40 ring-1 ring-emerald-500/30"
          : "border-white/[0.06]"
      }`}
    >
      {/* Background glow orb */}
      <div
        className="absolute -top-10 -left-10 w-48 h-48 rounded-full blur-3xl transition-all duration-700 pointer-events-none"
        style={{ background: modeColors[mode].glow }}
      />

      {/* Header Controls & Mode Switcher */}
      <div className="space-y-3 sm:space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-1.5 sm:p-2 rounded-xl bg-white/[0.05] border border-white/[0.06] text-emerald-400">
              <Timer className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-slate-100 tracking-wide">
                Timer
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Focus Lockdown Visual State Pill */}
            {timerActive && mode === "focus" && (
              <div className="flex items-center gap-1.5">
                <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-[10px] font-bold">
                  <Lock className="w-3 h-3 text-emerald-400 animate-pulse" />
                  <span className="hidden sm:inline">Focus Lockdown</span> Active
                </div>

                {distractionCount > 0 && (
                  <button
                    onClick={() => setShowDistractionOverlay(true)}
                    className="flex items-center gap-1 text-[10px] font-mono font-bold text-rose-400 bg-rose-500/10 border border-rose-500/30 px-2 py-0.5 rounded-full hover:bg-rose-500/20 transition-all"
                    title="Distraction Deterrent: Click to view wandering alert"
                  >
                    <ShieldAlert className="w-3 h-3 text-rose-400" />
                    <span>{distractionCount} Wander{distractionCount === 1 ? "" : "s"}</span>
                  </button>
                )}
              </div>
            )}

            {/* Minimal Tab Switched Indicator */}
            {timerActive && mode === "focus" && (
              <div
                className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-zinc-900/50 border border-white/[0.06] text-[10px] font-medium text-slate-300"
                title={isTabActive ? "FlowState tab active" : "FlowState tab in background"}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    isTabActive
                      ? "bg-emerald-400"
                      : "bg-amber-400"
                  }`}
                />
                <span className="hidden sm:inline">{isTabActive ? "Active" : "Away"}</span>
              </div>
            )}

            {/* Allowlist & Settings Trigger */}
            {!heroLayout && (
              <button
                onClick={() => setShowAllowlistModal(true)}
                className={`p-1.5 px-2 rounded-lg border text-xs transition-all flex items-center gap-1.5 ${
                  showAllowlistModal
                    ? "bg-emerald-500/20 border-emerald-500/40 text-emerald-300"
                    : "bg-zinc-900/50 border-white/[0.06] text-slate-300 hover:text-white hover:bg-slate-800"
                }`}
                title="Configure Settings: Study Allowlist"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-[11px] font-semibold hidden sm:inline">Allowlist</span>
              </button>
            )}

            <button
              onClick={toggleFullscreen}
              className="p-1.5 rounded-lg border border-white/[0.06] text-slate-400 hover:text-white bg-zinc-900/50 transition-all"
              title={isFullscreen ? "Exit Fullscreen Chamber" : "Enter Fullscreen Chamber"}
            >
              {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
            </button>

            {mode === "focus" && (
              <button
                onClick={() => setShowCustomDuration(!showCustomDuration)}
                className={`p-1.5 rounded-lg border text-xs transition-all flex items-center gap-1 ${
                  showCustomDuration
                    ? "bg-emerald-500/20 border-emerald-500/40 text-emerald-300"
                    : "bg-zinc-900/50 border-white/[0.06] text-slate-400 hover:text-slate-200"
                }`}
                title="Customize Focus Duration"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
              </button>
            )}

            <span
              className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${modeColors[mode].badge}`}
            >
              {mode === "focus"
                ? "Deep Work"
                : mode === "shortBreak"
                ? "Short Rest"
                : "Long Recovery"}
            </span>
          </div>
        </div>

        {/* Custom Duration Selector Dropdown / Inline Controls */}
        <AnimatePresence>
          {showCustomDuration && mode === "focus" && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="p-3 rounded-2xl bg-zinc-900/50 border border-white/[0.06] backdrop-blur-xl space-y-2 overflow-hidden"
            >
              <div className="flex items-center justify-between text-xs text-slate-300">
                <span className="font-semibold flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-emerald-400" /> Focus Session Length:
                </span>
                <span className="font-mono text-emerald-400 font-bold">{customFocusMins} minutes</span>
              </div>
              <div className="flex items-center gap-2">
                {[2, 15, 20, 25, 40, 50, 60].map((mins) => (
                  <button
                    key={mins}
                    onClick={() => handleSetCustomFocus(mins)}
                    className={`flex-1 py-1 rounded-lg text-xs font-semibold font-mono transition-all border ${
                      customFocusMins === mins
                        ? "bg-emerald-500/25 border-emerald-500/50 text-emerald-300 shadow-sm"
                        : "bg-slate-800/60 border-white/5 text-slate-400 hover:text-white hover:bg-slate-800"
                    }`}
                  >
                    {mins}m
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-2 pt-1">
                <input
                  type="range"
                  min="1"
                  max="90"
                  step="1"
                  value={customFocusMins}
                  onChange={(e) => handleSetCustomFocus(Number(e.target.value))}
                  className="w-full accent-emerald-400 cursor-pointer h-1.5 bg-slate-800 rounded-lg appearance-none"
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mode Selector Tabs */}
        <div className="grid grid-cols-3 gap-1 sm:gap-1.5 p-1 rounded-xl sm:rounded-2xl bg-zinc-900/50 border border-white/[0.06]">
          {(["focus", "shortBreak", "longBreak"] as TimerMode[]).map(
            (m) => (
              <button
                key={m}
                onClick={() => handleModeChange(m)}
                className={`relative py-1 sm:py-1.5 rounded-lg sm:rounded-xl text-[11px] sm:text-xs font-semibold transition-all duration-200 cursor-pointer ${
                  mode === m
                    ? "text-white shadow-md"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                {mode === m && (
                  <motion.div
                    layoutId="timerModeIndicator"
                    className="absolute inset-0 rounded-lg sm:rounded-xl bg-white/10 border border-white/20 backdrop-blur-md"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10 capitalize">
                  {m === "focus"
                    ? `Focus (${customFocusMins}m)`
                    : m === "shortBreak"
                    ? "Break (5m)"
                    : "Rest (15m)"}
                </span>
              </button>
            )
          )}
        </div>

        {/* Pre-session Setup Bar: Study Allowlist Quick Status */}
        {!heroLayout && !timerActive && mode === "focus" && (
          <div className="flex items-center justify-between px-3 py-1.5 rounded-xl bg-zinc-900/50 border border-white/5 text-xs text-slate-400">
            <div className="flex items-center gap-1.5 overflow-hidden">
              <span className="text-[10px] font-bold text-slate-300 flex items-center gap-1 shrink-0">
                <ShieldCheck className="w-3 h-3 text-emerald-400" />
                Allowlist:
              </span>
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">
                {allowedDomains.slice(0, 2).map((d, i) => (
                  <span
                    key={`${d}-${i}`}
                    className="px-2 py-0.5 rounded-md bg-white/[0.06] border border-white/[0.06] text-[10px] font-mono text-slate-200"
                  >
                    {d}
                  </span>
                ))}
                {allowedDomains.length > 2 && (
                  <span className="text-[10px] text-slate-400 font-mono">
                    +{allowedDomains.length - 2} more
                  </span>
                )}
              </div>
            </div>
            <div className="flex items-center gap-2 ml-2 shrink-0">
              <button
                type="button"
                onClick={() => setShowBlueprintModal(true)}
                className="text-[10px] font-bold text-[#00ff88] hover:text-[#00ff88]/80 transition-colors flex items-center gap-0.5"
                title="Open Focus Blueprint Wizard"
              >
                <Sparkles className="w-3 h-3 text-[#00ff88]" />
                <span>Blueprint</span>
              </button>
              <span className="text-slate-600">|</span>
              <button
                onClick={() => setShowAllowlistModal(true)}
                className="text-[10px] font-bold text-slate-400 hover:text-slate-200 transition-colors"
              >
                Settings →
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Mode Switch State Protection Modal */}
      <AnimatePresence>
        {pendingModeSwitch && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="absolute inset-4 z-30 rounded-2xl bg-zinc-950/95 backdrop-blur-2xl border border-amber-500/30 p-5 flex flex-col justify-center items-center text-center space-y-4 shadow-2xl"
          >
            <div className="p-3 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-400">
              <AlertTriangle className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white">Focus Session Active</h3>
              <p className="text-xs text-slate-400 mt-1 max-w-xs">
                Your current session countdown is still running. Switching modes will pause and change your active cycle.
              </p>
            </div>
            <div className="flex items-center gap-3 w-full max-w-xs">
              <button
                onClick={() => setPendingModeSwitch(null)}
                className="flex-1 py-2 rounded-xl text-xs font-semibold bg-slate-850 hover:bg-slate-800 text-slate-300 border border-white/[0.06] transition-all"
              >
                Keep Active
              </button>
              <button
                onClick={() => applyModeChange(pendingModeSwitch)}
                className="flex-1 py-2 rounded-xl text-xs font-semibold bg-amber-500 hover:bg-amber-400 text-slate-950 transition-all shadow-lg"
              >
                Switch & Reset
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Focus Chamber Settings Modal */}
      <AnimatePresence>
        {showAllowlistModal && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-2 sm:inset-4 z-40 rounded-2xl bg-zinc-950/95 backdrop-blur-2xl border border-white/15 p-4 sm:p-5 flex flex-col justify-between shadow-2xl overflow-y-auto"
          >
            <div className="space-y-3.5">
              {/* Header */}
              <div className="flex items-center justify-between pb-2 border-b border-white/[0.06]">
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div className="text-left">
                    <h3 className="text-sm font-bold text-white">Focus Chamber Settings</h3>
                    <p className="text-[11px] text-slate-400">
                      Configure Study Allowlist
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    setShowAllowlistModal(false);
                    setAllowlistFeedback(null);
                  }}
                  className="p-1.5 rounded-lg border border-white/[0.06] text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Add Domain Input */}
              <div className="space-y-1.5 text-left">
                <label className="text-[11px] font-semibold text-slate-300 block">
                  Add Allowed Domain
                </label>
                <div className="flex items-center gap-2">
                  <div className="relative flex-1">
                    <Globe className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      value={newDomainInput}
                      onChange={(e) => setNewDomainInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          handleAddDomain(newDomainInput);
                        }
                      }}
                      placeholder="e.g. github.com, stackoverflow.com"
                      className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-slate-900 border border-white/[0.06] text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500/50 font-mono"
                    />
                  </div>
                  <button
                    onClick={() => handleAddDomain(newDomainInput)}
                    className="px-3 py-1.5 rounded-xl text-xs font-bold bg-emerald-500 hover:bg-emerald-400 text-slate-950 transition-all flex items-center gap-1 shrink-0"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add</span>
                  </button>
                </div>
                {allowlistFeedback && (
                  <p
                    className={`text-[11px] font-medium ${
                      allowlistFeedback.includes("looks like a domain") ||
                      allowlistFeedback.includes("already") ||
                      allowlistFeedback.includes("valid") ||
                      allowlistFeedback.includes("must include")
                        ? "text-amber-400"
                        : "text-emerald-400"
                    }`}
                  >
                    {allowlistFeedback}
                  </p>
                )}
              </div>

              {/* Quick Preset Badges */}
              <div className="space-y-1 text-left">
                <span className="text-[10px] text-slate-400 font-semibold block">
                  Popular Study & Dev Sites (Click to add):
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {["github.com", "stackoverflow.com", "chatgpt.com", "docs.google.com", "notion.so"].map((preset) => {
                    const isAlreadyAdded = allowedDomains.includes(preset);
                    return (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => handleAddDomain(preset)}
                        disabled={isAlreadyAdded}
                        className={`px-2 py-0.5 rounded-lg text-[10px] font-mono transition-all flex items-center gap-1 border ${
                          isAlreadyAdded
                            ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400 opacity-60 cursor-default"
                            : "bg-slate-900 border-white/[0.06] text-slate-300 hover:text-white hover:border-emerald-500/40 hover:bg-slate-800"
                        }`}
                      >
                        {isAlreadyAdded ? <Check className="w-2.5 h-2.5 text-emerald-400" /> : <Plus className="w-2.5 h-2.5 text-slate-400" />}
                        <span>{preset}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Active Allowed Domains List */}
              <div className="space-y-1.5 text-left">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-semibold text-slate-300">
                    Active Allowed Domains ({allowedDomains.length})
                  </span>
                  <span className="text-slate-500 text-[10px]">Active in Focus Session</span>
                </div>
                <div className="max-h-32 overflow-y-auto space-y-1.5 pr-1">
                  {allowedDomains.map((domain, dIdx) => {
                    const isDefault = DEFAULT_ALLOWED_DOMAINS.includes(domain);
                    return (
                      <div
                        key={`${domain}-${dIdx}`}
                        className="flex items-center justify-between px-3 py-1.5 rounded-xl bg-zinc-900/50 border border-white/5"
                      >
                        <div className="flex items-center gap-2">
                          <Globe className="w-3.5 h-3.5 text-emerald-400" />
                          <span className="text-xs font-mono text-slate-200">{domain}</span>
                          {isDefault && (
                            <span className="text-[9px] px-1.5 py-0.2 rounded bg-white/5 border border-white/[0.06] text-slate-400">
                              Default
                            </span>
                          )}
                        </div>
                        <button
                          onClick={() => handleRemoveDomain(domain)}
                          className="p-1 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
                          title={`Remove ${domain}`}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Blocked Paths (Bonus Path Matching) */}
              <div className="space-y-1.5 text-left pt-2 border-t border-white/[0.06]">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-semibold text-rose-300">
                    Blocked Paths / Routes ({blockedPaths.length})
                  </span>
                  <span className="text-slate-500 text-[10px]">Strict Path Matching</span>
                </div>
                <p className="text-[10px] text-slate-400">
                  Blocks specific sub-paths (e.g. /shorts/*, youtube.com/shorts/*) even if domain is allowed.
                </p>
                <div className="flex items-center gap-2">
                  <div className="relative flex-1">
                    <input
                      type="text"
                      value={newBlockedPathInput}
                      onChange={(e) => setNewBlockedPathInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          handleAddBlockedPath(newBlockedPathInput);
                        }
                      }}
                      placeholder="e.g. /shorts/*, youtube.com/shorts/*"
                      className="w-full px-3 py-1.5 rounded-xl bg-slate-900 border border-white/[0.06] text-xs text-white placeholder-slate-500 focus:outline-none focus:border-rose-500/50 font-mono"
                    />
                  </div>
                  <button
                    onClick={() => handleAddBlockedPath(newBlockedPathInput)}
                    className="px-3 py-1.5 rounded-xl text-xs font-bold bg-rose-500/80 hover:bg-rose-500 text-white transition-all flex items-center gap-1 shrink-0"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Block</span>
                  </button>
                </div>

                {allowlistFeedback && (
                  <p
                    className={`text-[11px] font-medium ${
                      allowlistFeedback.includes("looks like a domain") ||
                      allowlistFeedback.includes("already") ||
                      allowlistFeedback.includes("valid") ||
                      allowlistFeedback.includes("must include")
                        ? "text-amber-400"
                        : "text-emerald-400"
                    }`}
                  >
                    {allowlistFeedback}
                  </p>
                )}

                <div className="max-h-24 overflow-y-auto space-y-1 pr-1 pt-0.5">
                  {blockedPaths.map((path, pIdx) => (
                    <div
                      key={`${path}-${pIdx}`}
                      className="flex items-center justify-between px-2.5 py-1 rounded-lg bg-rose-950/40 border border-rose-500/20 text-rose-200 text-xs font-mono"
                    >
                      <span className="truncate">{path}</span>
                      <button
                        onClick={() => handleRemoveBlockedPath(path)}
                        className="p-0.5 text-slate-400 hover:text-rose-400 transition-colors ml-2"
                        title={`Remove blocked path ${path}`}
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="flex items-center justify-between pt-2.5 border-t border-white/[0.06] mt-3">
              <button
                onClick={handleResetAllowlist}
                className="text-[11px] text-slate-400 hover:text-white flex items-center gap-1 transition-colors"
              >
                <RefreshCw className="w-3 h-3" />
                <span>Reset Defaults</span>
              </button>
              <button
                onClick={() => {
                  setShowAllowlistModal(false);
                  setAllowlistFeedback(null);
                }}
                className="px-4 py-1.5 rounded-xl text-xs font-bold bg-white/10 hover:bg-white/20 text-white transition-colors"
              >
                Done
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Gentle Distraction Deterrent Overlay */}
      <AnimatePresence>
        {showDistractionOverlay && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="absolute inset-4 z-40 rounded-2xl bg-zinc-950/95 backdrop-blur-2xl border border-rose-500/40 p-5 flex flex-col justify-center items-center text-center space-y-3.5 shadow-2xl"
          >
            <div className="relative">
              <div className="p-3.5 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-400">
                <ShieldAlert className="w-7 h-7 animate-pulse text-rose-400" />
              </div>
              <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-slate-900 border border-rose-500/50 text-[10px] font-mono font-bold text-rose-400 flex items-center justify-center">
                {distractionCount}
              </div>
            </div>

            <div className="space-y-1 max-w-sm">
              <span className="text-[10px] font-semibold text-rose-400 bg-rose-500/15 px-2.5 py-0.5 rounded-full border border-rose-500/30">
                Focus Lockdown Alert
              </span>
              <h3 className="text-base font-semibold text-white">
                Tab Wandering Detected
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                You strayed from the active Focus Chamber. Context switching fragments cognitive momentum and destroys deep flow state. Maintain discipline and stay locked in.
              </p>
            </div>

            <div className="flex items-center gap-3 px-3 py-1.5 rounded-xl bg-slate-900 border border-white/[0.06] text-xs font-mono text-slate-300">
              <span className="text-slate-400">Time Remaining:</span>
              <span className="text-emerald-400 font-bold">{timerTime}</span>
              <span className="text-slate-600">|</span>
              <span className="text-rose-400 font-bold">{distractionCount} Wander{distractionCount === 1 ? "" : "s"} Logged</span>
            </div>

            <div className="flex items-center gap-3 w-full max-w-xs pt-1">
              <button
                onClick={() => setShowDistractionOverlay(false)}
                className="w-full py-2.5 rounded-xl text-xs font-semibold bg-gradient-to-r from-emerald-400 to-teal-400 text-slate-950 hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-2"
              >
                <Lock className="w-3.5 h-3.5 fill-slate-950" />
                <span>Recommit & Lock In</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* AI Intervention Modal (Triggered after 5 seconds hold) */}
      <PanicInterventionModal
        isOpen={showPanicModal}
        onContinue={handlePanicContinue}
        onBreak={handlePanicBreak}
        onQuit={handlePanicQuit}
        minutesLeft={Math.max(1, Math.ceil(timeLeft / 60))}
        userName={
          typeof window !== "undefined"
            ? localStorage.getItem("flowstate_user_name") || "Guest User"
            : "Guest User"
        }
      />

      {/* Focus Blueprint 3-Step Wizard Modal */}
      <FocusBlueprintModal
        isOpen={showBlueprintModal}
        onClose={() => {
          setShowBlueprintModal(false);
          setPrefilledBlueprint(null);
        }}
        onConfirm={handleConfirmBlueprint}
        sessionDuration={customFocusMins}
        existingAllowlist={allowedDomains}
        prefilledBlueprint={prefilledBlueprint}
      />

      {/* Extension Required Blocking Modal */}
      <ExtensionRequiredModal
        isOpen={showExtensionRequiredModal}
        onClose={() => setShowExtensionRequiredModal(false)}
        onSuccess={() => {
          setShowExtensionRequiredModal(false);
          toggleTimer();
        }}
      />

      {/* Full-Screen Session Complete Celebration Modal */}
      <SessionCompleteCelebration
        isOpen={showCelebration}
        durationMinutes={celebrationDuration}
        startTime={celebrationStartTime}
        endTime={celebrationEndTime}
        onStartAnother={handleStartAnotherSession}
        onTakeBreak={handleTakeBreak}
        onClose={() => {
          setShowCelebration(false);
          if (typeof window !== "undefined") {
            localStorage.removeItem("pending_celebration");
            localStorage.removeItem("pending_celebration_duration");
            localStorage.removeItem(STORAGE_KEY_TIMER_END);
          }
        }}
      />

      {/* Blueprint Locked Success Toast */}
      <AnimatePresence>
        {successToast && (
          <motion.div
            initial={{ opacity: 0, y: -25, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -25, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 350, damping: 25 }}
            className="fixed top-6 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-2xl bg-zinc-950/95 backdrop-blur-2xl border border-[#00ff88]/40 shadow-[0_10px_40px_rgba(0,0,0,0.6),0_0_25px_rgba(0,255,136,0.3)] flex items-center gap-3 text-white text-xs font-bold pointer-events-auto"
          >
            <div className="w-2.5 h-2.5 rounded-full bg-[#00ff88] animate-ping" />
            <span className="text-sm">🎯</span>
            <span>{successToast}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {heroLayout ? (
        <div className="space-y-6 pt-2">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            {/* Left Side: Timer Ring */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center py-2">
              <div className="relative w-44 h-44 sm:w-52 sm:h-52 flex items-center justify-center">
                <svg viewBox="0 0 192 192" className="w-full h-full transform -rotate-90">
                  <circle
                    cx="96"
                    cy="96"
                    r={ringRadius}
                    className="stroke-zinc-800/90"
                    strokeWidth="6"
                    fill="transparent"
                  />
                  <motion.circle
                    cx="96"
                    cy="96"
                    r={ringRadius}
                    className="stroke-emerald-400"
                    strokeWidth="6"
                    strokeDasharray={ringCircumference}
                    animate={{ strokeDashoffset: ringDashoffset }}
                    transition={{ duration: 0.5, ease: "easeInOut" }}
                    strokeLinecap="round"
                    fill="transparent"
                  />
                </svg>

                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="text-4xl sm:text-5xl font-semibold tabular-nums tracking-tight font-mono text-white">
                    {displayTime}
                  </span>
                  <span className="text-[11px] font-semibold text-slate-400 mt-1 flex items-center gap-1">
                    {timerActive ? (
                      mode === "focus" ? (
                        <span className="text-emerald-400 flex items-center gap-1 font-semibold">
                          <Lock className="w-3 h-3 animate-pulse" />
                          Lockdown active
                        </span>
                      ) : (
                        <>
                          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
                          Recovery mode
                        </>
                      )
                    ) : (
                      "Ready to flow"
                    )}
                  </span>
                </div>
              </div>

              {/* Cycle Indicators */}
              <div className="flex items-center gap-2 mt-3">
                {[1, 2, 3, 4].map((s) => (
                  <div
                    key={s}
                    className={`w-2 h-2 rounded-full transition-all ${
                      s <= completedSessions
                        ? "bg-emerald-400"
                        : s === cycleNumber
                        ? "bg-emerald-400/40 border border-emerald-400/60"
                        : "bg-zinc-800 border border-white/[0.06]"
                    }`}
                  />
                ))}
                <span className="text-xs text-slate-400 font-mono tabular-nums tracking-tight ml-1">
                  Cycle {cycleNumber} of 4
                </span>
              </div>
            </div>

            {/* Right Side: Next Session Details */}
            <div className="lg:col-span-7 rounded-2xl border border-white/[0.06] bg-zinc-950/60 p-4 sm:p-5 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-semibold text-white tracking-tight">
                    Next session
                  </h3>
                  <p className="text-xs text-slate-400">
                    Session blueprint &amp; focus environment
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowBlueprintModal(true)}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-zinc-900/50 hover:bg-zinc-800 border border-white/[0.06] text-xs font-medium text-slate-300 hover:text-white transition-colors cursor-pointer"
                >
                  <Edit3 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{blueprintGoal ? "Edit blueprint" : "Set target"}</span>
                </button>
              </div>

              <div className="divide-y divide-white/[0.06] rounded-xl border border-white/[0.06] bg-zinc-900/50">
                <div className="p-3 sm:p-3.5 flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2 text-xs text-slate-400 shrink-0">
                    <Target className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Target</span>
                  </div>
                  <div className="text-right min-w-0">
                    <div className="text-xs sm:text-sm font-semibold text-white truncate">
                      {blueprintGoal || "Pick an MIT"}
                    </div>
                    {blueprintPlannedWork && (
                      <div className="text-[11px] text-slate-400 truncate mt-0.5">
                        {blueprintPlannedWork}
                      </div>
                    )}
                  </div>
                </div>

                <div className="p-3 sm:p-3.5 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-xs text-slate-400 shrink-0">
                    <Globe className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Allowed</span>
                  </div>
                  <div className="flex items-center gap-1.5 flex-wrap justify-end">
                    {effectiveAllowedDomains.length > 0 ? (
                      <>
                        <span className="text-xs font-mono text-slate-200">
                          {effectiveAllowedDomains.slice(0, 2).join(", ")}
                        </span>
                        {effectiveAllowedDomains.length > 2 && (
                          <span className="px-1.5 py-0.5 rounded-md bg-white/[0.06] border border-white/[0.06] text-[10px] font-mono tabular-nums text-slate-300">
                            +{effectiveAllowedDomains.length - 2}
                          </span>
                        )}
                      </>
                    ) : (
                      <span className="text-xs text-slate-400">Essential tools only</span>
                    )}
                    <button
                      type="button"
                      onClick={() => setShowAllowlistModal(true)}
                      className="ml-1 text-[11px] font-medium text-emerald-400 hover:text-emerald-300 cursor-pointer"
                    >
                      Edit
                    </button>
                  </div>
                </div>

                <div className="p-3 sm:p-3.5 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-xs text-slate-400 shrink-0">
                    <Headphones className="w-3.5 h-3.5 text-indigo-400" />
                    <span>Sound</span>
                  </div>
                  <div className="flex items-center gap-1.5 flex-wrap justify-end">
                    <span className="text-xs font-medium text-slate-200 mr-1">
                      {selectedSound}
                    </span>
                    {sounds.map((s) => {
                      const SoundIcon = s.Icon;
                      return (
                        <button
                          key={s.name}
                          type="button"
                          onClick={() => handleSoundSelect(s.name)}
                          title={s.name}
                          className={`p-1.5 rounded-lg transition-all cursor-pointer ${
                            selectedSound === s.name && soundPlaying
                              ? "bg-indigo-500/20 text-indigo-300 border border-indigo-500/30"
                              : "bg-zinc-950/60 border border-white/[0.06] text-zinc-400 hover:text-zinc-200"
                          }`}
                        >
                          <SoundIcon className="w-3.5 h-3.5 text-zinc-400" strokeWidth={1.5} />
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Prominent Action Bar */}
          <div className="pt-2 border-t border-white/[0.06] flex items-center justify-center gap-3 flex-wrap">
            {mode === "focus" && timerActive ? (
              <PanicButton onTrigger={handlePanicTrigger} />
            ) : timerActive ? (
              <button
                onClick={handleReset}
                className="p-2.5 sm:p-3 rounded-xl bg-zinc-900/50 border border-white/[0.06] text-slate-400 hover:text-white transition-all active:scale-95 cursor-pointer"
                title="Reset Timer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            ) : null}

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={toggleTimer}
              className={`flex items-center justify-center gap-2 px-7 sm:px-9 py-3 rounded-xl font-semibold text-sm text-zinc-950 transition-all duration-150 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/20 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950 cursor-pointer ${
                timerActive
                  ? "bg-amber-400 hover:bg-amber-300"
                  : "bg-emerald-500 hover:bg-emerald-400"
              }`}
            >
              {timerActive ? (
                <>
                  <Pause className="w-4 h-4 fill-zinc-950" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 fill-zinc-950" />
                  <span>Start {blockMinutes}m block</span>
                </>
              )}
            </motion.button>

            <button
              onClick={handleSkip}
              className="p-2.5 sm:p-3 rounded-xl bg-zinc-900/50 border border-white/[0.06] text-slate-400 hover:text-white hover:border-white/[0.12] transition-all duration-150 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/20 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950 cursor-pointer"
              title="Skip Session"
            >
              <SkipForward className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : (
        <>
          {/* Main Timer Dial & Numerical Countdown */}
          <div className="relative py-2 sm:py-4 md:py-6 flex flex-col items-center justify-center">
            <div className="relative w-40 h-40 sm:w-48 sm:h-48 flex items-center justify-center">
              {/* Outer SVG Ring with viewBox to scale cleanly */}
              <svg viewBox="0 0 192 192" className="w-full h-full transform -rotate-90">
                <circle
                  cx="96"
                  cy="96"
                  r={ringRadius}
                  className="stroke-slate-800/80"
                  strokeWidth="6"
                  fill="transparent"
                />
                <motion.circle
                  cx="96"
                  cy="96"
                  r={ringRadius}
                  className="stroke-emerald-400"
                  strokeWidth="6"
                  strokeDasharray={ringCircumference}
                  animate={{ strokeDashoffset: ringDashoffset }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                  strokeLinecap="round"
                  fill="transparent"
                />
              </svg>

              {/* Time Display inside Ring */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="text-3xl sm:text-4xl md:text-5xl font-semibold tabular-nums tracking-tight font-mono text-white">
                  {displayTime}
                </span>
                <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400 mt-0.5 sm:mt-1 flex items-center gap-1">
                  {timerActive ? (
                    mode === "focus" ? (
                      <span className="text-emerald-400 flex items-center gap-1 font-bold">
                        <Lock className="w-2.5 h-2.5 animate-pulse" />
                        Lockdown Active
                      </span>
                    ) : (
                      <>
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
                        Recovery Mode
                      </>
                    )
                  ) : (
                    "Ready to Flow"
                  )}
                </span>
              </div>
            </div>

            {/* Session Indicators */}
            <div className="flex items-center gap-1.5 sm:gap-2 mt-1.5 sm:mt-2">
              {[1, 2, 3, 4].map((s) => (
                <div
                  key={s}
                  className={`w-2 h-2 rounded-full transition-all ${
                    s <= completedSessions
                      ? "bg-emerald-400"
                      : s === cycleNumber
                      ? "bg-emerald-400/40 border border-emerald-400/60"
                      : "bg-slate-800 border border-white/[0.06]"
                  }`}
                />
              ))}
              <span className="text-[10px] text-slate-400 font-mono tabular-nums tracking-tight ml-1">
                Cycle {cycleNumber} of 4
              </span>
            </div>
          </div>

          {/* Timer Action Controls & Ambient Sound Select */}
          <div className="space-y-3 sm:space-y-4 pt-1 sm:pt-2">
            {/* Play/Pause / Panic Button / Reset / Skip Action Buttons */}
            <div className="flex items-center justify-center gap-2 sm:gap-4 flex-wrap">
              {/* Friction-based Panic Button only appears when actively running in Focus mode */}
              {mode === "focus" && timerActive ? (
                <PanicButton onTrigger={handlePanicTrigger} />
              ) : timerActive ? (
                <button
                  onClick={handleReset}
                  className="p-2.5 sm:p-3 rounded-xl sm:rounded-2xl bg-zinc-900/50 border border-white/[0.06] text-slate-400 hover:text-white hover:border-white/20 transition-all active:scale-95 cursor-pointer"
                  title="Reset Timer"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              ) : null}

              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={toggleTimer}
                className={`flex items-center justify-center gap-2 px-6 sm:px-8 py-2.5 sm:py-3 rounded-xl sm:rounded-2xl font-semibold text-xs sm:text-sm text-zinc-950 transition-all cursor-pointer ${
                  timerActive
                    ? "bg-gradient-to-r from-amber-400 to-amber-300"
                    : "bg-gradient-to-r from-emerald-400 to-teal-300"
                }`}
              >
                {timerActive ? (
                  <>
                    <Pause className="w-4 h-4 fill-zinc-950" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 fill-zinc-950" />
                    <span>Start {blockMinutes}m block</span>
                  </>
                )}
              </motion.button>

              <button
                onClick={handleSkip}
                className="p-2.5 sm:p-3 rounded-xl sm:rounded-2xl bg-zinc-900/50 border border-white/[0.06] text-slate-400 hover:text-white hover:border-white/20 transition-all active:scale-95 cursor-pointer"
                title="Skip Session"
              >
                <SkipForward className="w-4 h-4" />
              </button>
            </div>

            {/* Ambient Sound Selector */}
            <div className="pt-2 border-t border-white/5 flex items-center justify-between text-xs">
              <div className="flex items-center gap-1.5 text-slate-400 font-medium">
                <Headphones className="w-3.5 h-3.5 text-indigo-400" />
                <span>Soundscape:</span>
              </div>

              <div className="flex items-center gap-1.5">
                {sounds.map((s) => {
                  const SoundIcon = s.Icon;
                  return (
                    <button
                      key={s.name}
                      onClick={() => handleSoundSelect(s.name)}
                      className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[10px] font-semibold transition-all ${
                        selectedSound === s.name && soundPlaying
                          ? "bg-indigo-500/20 text-indigo-300 border border-indigo-500/30"
                          : "bg-zinc-900/50 text-zinc-400 hover:bg-slate-800"
                      }`}
                    >
                      <SoundIcon className="w-3.5 h-3.5 text-zinc-400" strokeWidth={1.5} />
                      <span className="hidden sm:inline">{s.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
