"use client";

import React, { useState, useEffect, useSyncExternalStore } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Download, X, ShieldAlert, Sparkles } from "lucide-react";
import { InstallGuideModal } from "./InstallGuideModal";
import {
  isExtensionInstalled,
  checkExtensionByResource,
  STORAGE_KEY_EXTENSION_INSTALLED,
  pingExtension,
  subscribeToExtension,
  initExtensionDetection,
} from "@/lib/extension-detector";

export {
  isExtensionInstalled,
  checkExtensionByResource,
  STORAGE_KEY_EXTENSION_INSTALLED,
  pingExtension,
  subscribeToExtension,
  initExtensionDetection,
};
export const STORAGE_KEY_BANNER_DISMISSED = "flowstate_extension_banner_dismissed";

export const EDGE_STORE_URL =
  "https://microsoftedge.microsoft.com/addons/detail/flowstate-blocker/ofphnidnpdfbfkgakpglbjiogolfebac";
export const CHROME_CRX_URL =
  "https://github.com/humammoin09-blip/Momentum-AI/releases/latest/download/extension.crx";

export { ExtensionRequiredModal } from "./ExtensionRequiredModal";

interface InstallExtensionBannerProps {
  className?: string;
}

export function InstallExtensionBanner({ className = "" }: InstallExtensionBannerProps) {
  const [isMounted, setIsMounted] = useState<boolean>(false);
  const isInstalled = useSyncExternalStore(
    subscribeToExtension,
    () => isExtensionInstalled(),
    () => false
  );
  const [isDismissed, setIsDismissed] = useState<boolean>(false);
  const [isGuideModalOpen, setIsGuideModalOpen] = useState<boolean>(false);

  useEffect(() => {
    setIsMounted(true);
    if (typeof window !== "undefined") {
      const dismissed = localStorage.getItem(STORAGE_KEY_BANNER_DISMISSED) === "true";
      if (dismissed) setIsDismissed(true);
      void checkExtensionByResource();
    }
  }, []);

  const handleDismiss = (e?: React.MouseEvent) => {
    if (e) {
      e.stopPropagation();
      e.preventDefault();
    }
    setIsDismissed(true);
    try {
      localStorage.setItem(STORAGE_KEY_BANNER_DISMISSED, "true");
    } catch {}
  };

  // Do not render if not mounted yet (SSR safe)
  if (!isMounted) {
    return null;
  }

  // If installed or dismissed, but modal is currently open, still show the modal
  if (isInstalled || isDismissed) {
    return (
      <InstallGuideModal
        isOpen={isGuideModalOpen}
        onClose={() => setIsGuideModalOpen(false)}
      />
    );
  }

  return (
    <>
      <AnimatePresence>
        <motion.div
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className={`flex h-10 items-center justify-between gap-3 rounded-xl bg-zinc-900 border border-white/[0.06] px-3.5 ${className}`}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="h-2 w-2 rounded-full bg-amber-400 shrink-0" />
            <p className="truncate text-xs text-zinc-300">
              Blocker is inactive. Install to lock out distractions.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setIsGuideModalOpen(true)}
              className="px-2.5 py-1 rounded-md text-xs font-medium bg-white/[0.06] hover:bg-white/10 text-zinc-100 border border-white/[0.06] transition-colors cursor-pointer"
            >
              Install
            </button>
            <button
              type="button"
              onClick={handleDismiss}
              aria-label="Dismiss extension banner"
              title="Dismiss banner"
              className="p-1 rounded-md text-zinc-400 hover:text-zinc-100 hover:bg-white/[0.06] transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Chrome/Brave/Edge Sideload Guide Modal */}
      <InstallGuideModal
        isOpen={isGuideModalOpen}
        onClose={() => setIsGuideModalOpen(false)}
      />
    </>
  );
}

