"use client";

import { supabase } from "@/lib/supabase";

export const STORAGE_KEY_EXTENSION_INSTALLED = "flowstate_extension_installed";

export const CHROME_EXTENSION_ID = "pfogmdmeecmebledgboclipombjdneip";
export const EDGE_EXTENSION_ID = "ofphnidnpdfbfkgakpgfbjogolfebac";

// In-memory state strictly defaults to false (Inactive) on app mount
let _isExtensionActive = false;
let _hasPongBeenReceived = false;
let _isResourceDetected = false;
let _pingTimeoutId: NodeJS.Timeout | null = null;
let _probeIntervalId: NodeJS.Timeout | null = null;
let _hasInitialized = false;
const subscribers = new Set<() => void>();

function notifySubscribers() {
  subscribers.forEach((cb) => {
    try {
      cb();
    } catch (err) {
      console.warn("Notice: Error in extension subscriber callback:", err);
    }
  });
}

function hasDomExtensionFlag(): boolean {
  if (typeof document === "undefined" || !document.documentElement) return false;
  try {
    return (
      document.documentElement.getAttribute("data-flowstate-extension-installed") === "true"
    );
  } catch {
    return false;
  }
}

function tryLoadExtensionImage(url: string): Promise<boolean> {
  if (typeof window === "undefined" || typeof Image === "undefined") {
    return Promise.resolve(false);
  }

  return new Promise((resolve) => {
    const img = new Image();
    let settled = false;

    const finish = (result: boolean) => {
      if (settled) return;
      settled = true;
      img.onload = null;
      img.onerror = null;
      clearTimeout(timeoutId);
      resolve(result);
    };

    const timeoutId = setTimeout(() => finish(false), 2000);
    img.onload = () => finish(true);
    img.onerror = () => finish(false);
    img.src = url;
  });
}

/**
 * Attempts to detect the extension purely from the web app by loading icon.png
 * from the published Chrome or Edge extension IDs via a hidden Image object.
 */
export async function checkExtensionByResource(): Promise<boolean> {
  if (typeof window === "undefined") return false;

  const chromeUrl = `chrome-extension://${CHROME_EXTENSION_ID}/icon.png`;
  const edgeUrl = `chrome-extension://${EDGE_EXTENSION_ID}/icon.png`;

  const detected =
    (await tryLoadExtensionImage(chromeUrl)) ||
    (await tryLoadExtensionImage(edgeUrl));

  _isResourceDetected = detected;

  if (detected) {
    const wasActive = _isExtensionActive;
    _isExtensionActive = true;
    if (!wasActive) {
      notifySubscribers();
    }
  } else if (!_hasPongBeenReceived && !hasDomExtensionFlag()) {
    const wasActive = _isExtensionActive;
    _isExtensionActive = false;
    if (wasActive) {
      notifySubscribers();
    }
  }

  return detected;
}

/**
 * Returns whether the FlowState Blocker extension is currently active and confirmed via ping/pong,
 * the DOM attribute injected by extension content.js, or resource-based detection.
 */
export function isExtensionInstalled(): boolean {
  if (_isExtensionActive || _isResourceDetected) {
    _isExtensionActive = true;
    return true;
  }
  if (hasDomExtensionFlag()) {
    _isExtensionActive = true;
    return true;
  }
  return false;
}

/**
 * Strictly resets extension detection to false (Inactive) and clears any legacy localStorage cache.
 */
export function resetExtensionState(): void {
  if (_pingTimeoutId) {
    clearTimeout(_pingTimeoutId);
    _pingTimeoutId = null;
  }

  _hasPongBeenReceived = false;
  _isResourceDetected = false;
  const wasActive = _isExtensionActive;
  _isExtensionActive = false;

  // Ensure no stale flags linger in localStorage
  if (typeof window !== "undefined") {
    try {
      localStorage.removeItem(STORAGE_KEY_EXTENSION_INSTALLED);
    } catch {}
  }

  if (wasActive) {
    notifySubscribers();
  }
}

/**
 * Actively pings the extension.
 * 1. Fires window.postMessage({ type: 'FLOWSTATE_PING_EXTENSION' }).
 * 2. Starts a 1.5-second timer. If FLOWSTATE_EXTENSION_PONG or FLOWSTATE_EXTENSION_HEARTBEAT
 *    is received before the timer ends, status is set to true (Active).
 * 3. If timer finishes and no PONG is received, strictly keeps the status false (Inactive).
 *    Do NOT fall back to any database or localStorage cached value.
 */
export function pingExtension(): void {
  if (typeof window === "undefined") return;

  _hasPongBeenReceived = false;

  // Clear any pending timeout before starting a new 1.5s probe window
  if (_pingTimeoutId) {
    clearTimeout(_pingTimeoutId);
    _pingTimeoutId = null;
  }

  try {
    window.postMessage(
      {
        source: "flowstate-focus-chamber",
        type: "FLOWSTATE_PING_EXTENSION",
      },
      "*"
    );
  } catch (err) {
    console.warn("Notice: Extension ping postMessage error:", err);
  }

  // Also probe via extension web-accessible resource (works even without content script injection)
  void checkExtensionByResource();

  // 1.5-second verification window
  _pingTimeoutId = setTimeout(() => {
    _pingTimeoutId = null;

    if (!_hasPongBeenReceived && !hasDomExtensionFlag() && !_isResourceDetected) {
      const wasActive = _isExtensionActive;
      _isExtensionActive = false;

      // Strictly purge any legacy cached localStorage flag
      try {
        localStorage.removeItem(STORAGE_KEY_EXTENSION_INSTALLED);
      } catch {}

      if (wasActive) {
        notifySubscribers();
      }
    }
  }, 1500);
}

/**
 * Initializes global message listener, auth change hooks, and recurring probes.
 */
export function initExtensionDetection(): void {
  if (typeof window === "undefined" || _hasInitialized) return;
  _hasInitialized = true;

  // App mount: clean up any legacy localStorage flag immediately
  try {
    localStorage.removeItem(STORAGE_KEY_EXTENSION_INSTALLED);
  } catch {}

  // Fallback: check DOM attribute injected by extension content.js on mount
  if (hasDomExtensionFlag()) {
    _hasPongBeenReceived = true;
    if (!_isExtensionActive) {
      _isExtensionActive = true;
      notifySubscribers();
    }
  }

  const handleMessage = (event: MessageEvent) => {
    if (!event.data) return;
    const { type } = event.data;

    // Strict validation: only accept extension PONG or HEARTBEAT
    if (
      type === "FLOWSTATE_EXTENSION_PONG" ||
      type === "FLOWSTATE_EXTENSION_HEARTBEAT"
    ) {
      _hasPongBeenReceived = true;
      const wasActive = _isExtensionActive;
      _isExtensionActive = true;

      if (!wasActive) {
        notifySubscribers();
      }
    }
  };

  window.addEventListener("message", handleMessage);

  // Re-ping when tab regains focus to ensure live sync with browser state
  window.addEventListener("focus", () => {
    pingExtension();
  });

  // Listen for Supabase session changes (sign-in, sign-out)
  try {
    supabase.auth.onAuthStateChange((event) => {
      if (event === "SIGNED_OUT" || event === "SIGNED_IN") {
        // Reset to false on session changes, then probe for the current browser
        resetExtensionState();
        if (event === "SIGNED_IN") {
          pingExtension();
        }
      }
    });
  } catch (err) {
    console.warn("Notice: Extension detector auth listener notice:", err);
  }

  // Send initial ping probe on mount
  pingExtension();

  // Periodic active probe every 5 seconds to keep live status in sync
  if (!_probeIntervalId) {
    _probeIntervalId = setInterval(() => {
      pingExtension();
    }, 5000);
  }
}

/**
 * Subscription helper for React useSyncExternalStore or hooks.
 * Used directly by Sidebar and banners for instantaneous updates.
 */
export function subscribeToExtension(callback: () => void): () => void {
  subscribers.add(callback);
  if (typeof window !== "undefined") {
    initExtensionDetection();
  }
  return () => {
    subscribers.delete(callback);
  };
}
