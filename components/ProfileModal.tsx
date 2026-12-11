"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import {
  User,
  X,
  Check,
  Upload,
  AlertCircle,
  Zap,
  Laptop,
  Flame,
  Shield,
  Code,
  ChevronDown,
} from "lucide-react";
import { supabase } from "@/lib/supabase";
import {
  isUserSettingsTableMissing,
  markUserSettingsTableMissingIf404,
} from "@/lib/streak-service";

type ProfileModalProps = {
  isOpen: boolean;
  onClose: () => void;
  userName: string;
  setUserName: (name: string) => void;
  userTitle: string;
  setUserTitle: (title: string) => void;
  dailyGoal?: string;
  setDailyGoal?: (goal: string) => void;
  userAvatar?: string;
  setUserAvatar?: (avatar: string) => void;
  onOpenAuth?: () => void;
};

export function ProfileModal({
  isOpen,
  onClose,
  userName,
  setUserName,
  userTitle,
  setUserTitle,
  dailyGoal: dailyGoalProp,
  setDailyGoal: setDailyGoalProp,
  userAvatar: userAvatarProp,
  setUserAvatar: setUserAvatarProp,
  onOpenAuth,
}: ProfileModalProps) {
  const [name, setName] = useState(userName);
  const [title, setTitle] = useState(userTitle);
  const [dailyGoal, setDailyGoal] = useState<string>(dailyGoalProp || "6");
  const [selectedAvatar, setSelectedAvatar] = useState<string>(userAvatarProp || "zap");
  const [saving, setSaving] = useState(false);
  const [authEmail, setAuthEmail] = useState<string | null>(null);
  const [isGuest, setIsGuest] = useState(true);
  const [errorToast, setErrorToast] = useState<string | null>(null);
  const [goalMenuOpen, setGoalMenuOpen] = useState(false);
  const goalMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (goalMenuRef.current && !goalMenuRef.current.contains(event.target as Node)) {
        setGoalMenuOpen(false);
      }
    };
    if (goalMenuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [goalMenuOpen]);

  useEffect(() => {
    if (errorToast) {
      const timer = setTimeout(() => {
        setErrorToast(null);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [errorToast]);

  useEffect(() => {
    if (!isOpen) return;
    setName(userName);
    setTitle(userTitle);
    const savedGoal = localStorage.getItem("flowstate_daily_goal") || dailyGoalProp || "6";
    const savedAvatar = localStorage.getItem("flowstate_user_avatar") || userAvatarProp || "zap";
    setDailyGoal(savedGoal);
    setSelectedAvatar(savedAvatar);
    setErrorToast(null);
    setGoalMenuOpen(false);

    // Correctly fetch active Supabase session & user
    (async () => {
      try {
        const { data: userData, error: userError } = await supabase.auth.getUser();
        let user = userData?.user || null;

        if (!user || userError) {
          const { data: sessionData } = await supabase.auth.getSession();
          user = sessionData?.session?.user || null;
        }

        if (user) {
          setAuthEmail(user.email || null);
          setIsGuest(false);

          const userId = user.id;
          const meta = user.user_metadata || {};
          const savedName = localStorage.getItem(`flowstate_name_${userId}`) || meta.full_name || meta.name;
          const savedTitle = localStorage.getItem(`flowstate_title_${userId}`) || meta.professional_title;
          const savedGoal = localStorage.getItem(`flowstate_goal_${userId}`) || meta.daily_goal;
          const savedAvatar = localStorage.getItem(`flowstate_avatar_${userId}`) || meta.avatar;

          if (savedName) setName(savedName);
          if (savedTitle) setTitle(savedTitle);
          if (savedGoal) setDailyGoal(String(savedGoal));
          if (savedAvatar) setSelectedAvatar(savedAvatar);
        } else {
          setAuthEmail(null);
          setIsGuest(true);
        }
      } catch (err) {
        console.warn("Profile auth check notice:", err);
        setIsGuest(true);
      }
    })();
  }, [isOpen, userName, userTitle, dailyGoalProp, userAvatarProp]);

  if (!isOpen) {
    if (errorToast) {
      return (
        <div className="fixed bottom-5 right-5 z-[100] max-w-sm p-3.5 rounded-2xl bg-slate-900 border border-rose-500/40 shadow-2xl flex items-center gap-2.5 text-xs text-rose-300 animate-in fade-in slide-in-from-bottom-2">
          <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
          <span className="flex-1">{errorToast}</span>
          <button
            type="button"
            onClick={() => setErrorToast(null)}
            className="p-1 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white transition cursor-pointer"
            aria-label="Dismiss error"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      );
    }
    return null;
  }

  const avatars = [
    { id: "zap", label: "Zap", icon: Zap },
    { id: "laptop", label: "Laptop", icon: Laptop },
    { id: "flame", label: "Flame", icon: Flame },
    { id: "user", label: "User", icon: User },
    { id: "shield", label: "Shield", icon: Shield },
    { id: "code", label: "Code", icon: Code },
  ];

  const goalOptions = [
    { value: "4", label: "4 Hours (Light Execution)" },
    { value: "6", label: "6 Hours (Optimal Deep Work)" },
    { value: "8", label: "8 Hours (Hardcore Flow)" },
    { value: "10", label: "10 Hours (Elite Beast Mode)" },
  ];

  const selectedGoalLabel =
    goalOptions.find((opt) => opt.value === dailyGoal)?.label || "6 Hours (Optimal Deep Work)";

  const isCustomImage = (str: string) => {
    return str.startsWith("data:image/") || str.startsWith("http://") || str.startsWith("https://") || str.startsWith("blob:");
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result as string;
      if (!result) return;

      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        const maxDim = 300;
        let width = img.width;
        let height = img.height;

        if (width > height) {
          if (width > maxDim) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          }
        } else {
          if (height > maxDim) {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        ctx?.drawImage(img, 0, 0, width, height);
        const resizedDataUrl = canvas.toDataURL(file.type || "image/png");
        setSelectedAvatar(resizedDataUrl);
      };
      img.onerror = () => {
        setSelectedAvatar(result);
      };
      img.src = result;
    };
    reader.readAsDataURL(file);
  };

  const handleSignOut = async () => {
    try {
      await supabase.auth.signOut();
      if (typeof window !== "undefined") {
        window.location.reload();
      }
    } catch (err) {
      console.warn("Sign out error:", err);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorToast(null);
    setSaving(true);

    let localSaveSucceeded = false;
    try {
      // 1. Optimistic UI update: instantly update React state
      setUserName(name);
      setUserTitle(title);
      if (setDailyGoalProp) setDailyGoalProp(dailyGoal);
      if (setUserAvatarProp) setUserAvatarProp(selectedAvatar);

      // 2. Persist to localStorage instantly
      const activeUserId =
        typeof window !== "undefined"
          ? localStorage.getItem("flowstate_active_user_id") || "guest_default"
          : "guest_default";

      if (typeof window !== "undefined") {
        localStorage.setItem("flowstate_user_name", name);
        localStorage.setItem("flowstate_user_title", title);
        localStorage.setItem("flowstate_daily_goal", dailyGoal);
        localStorage.setItem("flowstate_user_avatar", selectedAvatar);

        localStorage.setItem(`flowstate_name_${activeUserId}`, name);
        localStorage.setItem(`flowstate_title_${activeUserId}`, title);
        localStorage.setItem(`flowstate_goal_${activeUserId}`, dailyGoal);
        localStorage.setItem(`flowstate_avatar_${activeUserId}`, selectedAvatar);
      }
      localSaveSucceeded = true;
    } catch (localErr) {
      console.error("Failed to persist profile locally:", localErr);
    }

    // 3. Wrap Supabase update in a proper try...catch
    try {
      const { data: sessionData, error: sessionErr } = await supabase.auth.getSession();
      if (sessionErr) {
        console.warn("Notice checking session:", sessionErr);
      }
      const user = sessionData?.session?.user;

      if (user) {
        // Update user auth metadata
        const { error: metaError } = await supabase.auth.updateUser({
          data: {
            full_name: name,
            name: name,
            professional_title: title,
            avatar: selectedAvatar,
            daily_goal: dailyGoal,
          },
        });
        if (metaError) throw metaError;

        // Upsert user_settings table safely with onConflict: id
        if (!isUserSettingsTableMissing()) {
          try {
            const { error: settingsError } = await supabase.from("user_settings").upsert(
              {
                id: user.id,
                user_id: user.id,
                updated_at: new Date().toISOString(),
              },
              { onConflict: "id" }
            );
            if (settingsError) {
              markUserSettingsTableMissingIf404(settingsError);
              console.warn("user_settings upsert notice:", settingsError);
            }
          } catch (settingsCatchErr) {
            markUserSettingsTableMissingIf404(settingsCatchErr);
            console.warn("user_settings upsert notice:", settingsCatchErr);
          }
        }
      }

      // If the update succeeds, clear any error states and close the modal immediately
      setErrorToast(null);
      setSaving(false);
      onClose();
    } catch (err: any) {
      console.error("Profile Supabase save error:", err);

      // Ensure the red toast doesn't show if the local state updates correctly
      if (localSaveSucceeded) {
        setErrorToast(null);
        setSaving(false);
        onClose();
      } else {
        // If it fails completely, ONLY then show the error toast
        const errorMsg = err?.message || "Failed to save profile changes.";
        setErrorToast(errorMsg);
        setSaving(false);
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.96 }}
        className="max-w-md w-full rounded-xl bg-zinc-900 border border-white/[0.08] shadow-2xl p-6 relative text-zinc-100 space-y-5"
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            e.preventDefault();
            onClose();
          }}
          aria-label="Close modal"
          className="absolute top-5 right-5 z-50 p-1.5 rounded-lg text-zinc-500 hover:text-zinc-100 hover:bg-white/[0.06] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header */}
        <div className="pr-8">
          <h2 className="text-lg font-semibold text-zinc-100">Profile & Identity Setup</h2>
          <p className="text-xs text-zinc-400 mt-0.5">
            Customize your FlowState dashboard presence & goals
          </p>
        </div>

        {/* Error Toast */}
        {errorToast && (
          <div className="p-3 rounded-lg bg-rose-500/10 border border-rose-500/20 flex items-center gap-2.5 text-xs text-rose-300">
            <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
            <span className="flex-1">{errorToast}</span>
          </div>
        )}

        {/* Account Sync Status Banner */}
        {isGuest ? (
          <div className="bg-white/[0.04] border border-white/[0.06] rounded-lg px-3 py-2 text-sm text-zinc-300 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 min-w-0">
              <span className="w-2 h-2 rounded-full bg-amber-400 shrink-0" />
              <span className="truncate text-xs text-zinc-300">
                <strong className="font-medium text-zinc-100">Guest Mode</strong> · Stored locally
              </span>
            </div>
            {onOpenAuth && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenAuth();
                }}
                className="text-xs font-medium text-emerald-400 hover:text-emerald-300 transition-colors shrink-0 cursor-pointer"
              >
                Save Progress
              </button>
            )}
          </div>
        ) : (
          <div className="bg-white/[0.04] border border-white/[0.06] rounded-lg px-3 py-2 text-sm text-zinc-300 flex items-center justify-between gap-3">
            <span className="truncate">
              Signed in as <span className="text-zinc-100 font-medium">{authEmail}</span>
            </span>
            <button
              type="button"
              onClick={handleSignOut}
              className="text-xs text-zinc-500 hover:text-zinc-300 transition-colors shrink-0 cursor-pointer"
              title="Sign out of account"
            >
              Sign out
            </button>
          </div>
        )}

        <form onSubmit={handleSave} className="space-y-4">
          {/* Avatar Selection */}
          <div>
            <label className="block text-xs font-medium text-zinc-400 mb-2">
              Avatar
            </label>
            <div className="flex items-center gap-2 flex-wrap">
              {avatars.map(({ id, label, icon: Icon }) => {
                const isSelected = selectedAvatar === id;
                return (
                  <button
                    type="button"
                    key={id}
                    onClick={() => setSelectedAvatar(id)}
                    aria-label={label}
                    title={label}
                    className={`flex items-center justify-center w-9 h-9 rounded-lg border transition-colors cursor-pointer ${
                      isSelected
                        ? "border-emerald-500 text-emerald-400 bg-emerald-500/10"
                        : "bg-zinc-950 border-white/10 text-zinc-400 hover:border-white/20"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </button>
                );
              })}

              {/* Local File Upload Button */}
              <label
                className={`flex items-center justify-center w-9 h-9 rounded-lg border transition-colors cursor-pointer relative ${
                  isCustomImage(selectedAvatar)
                    ? "border-emerald-500 text-emerald-400 bg-emerald-500/10"
                    : "bg-zinc-950 border-white/10 text-zinc-400 hover:border-white/20"
                }`}
                title="Upload image from device"
              >
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
                <Upload className="w-4 h-4" />
              </label>

              {/* Custom Image Preview */}
              {isCustomImage(selectedAvatar) && (
                <div
                  className="relative w-9 h-9 rounded-lg overflow-hidden border border-emerald-500"
                  title="Uploaded Avatar Preview"
                >
                  <img
                    src={selectedAvatar}
                    alt="Custom Avatar"
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-zinc-400 mb-1.5">
                Display Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full h-9 px-3 bg-zinc-950 border border-white/10 rounded-lg text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-white/20 transition-colors"
                placeholder="e.g. John Doe"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-400 mb-1.5">
                Professional Title
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full h-9 px-3 bg-zinc-950 border border-white/10 rounded-lg text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-white/20 transition-colors"
                placeholder="e.g. Software Engineer"
                required
              />
            </div>
          </div>

          <div ref={goalMenuRef} className="relative">
            <label className="block text-xs font-medium text-zinc-400 mb-1.5">
              Daily Focus Target
            </label>
            <button
              type="button"
              onClick={() => setGoalMenuOpen((prev) => !prev)}
              aria-haspopup="listbox"
              aria-expanded={goalMenuOpen}
              className="w-full h-9 px-3 bg-zinc-950 border border-white/10 rounded-lg text-sm text-zinc-100 focus:outline-none focus:border-white/20 hover:border-white/20 transition-colors flex items-center justify-between cursor-pointer"
            >
              <span className="truncate">{selectedGoalLabel}</span>
              <ChevronDown
                className={`w-4 h-4 text-zinc-500 transition-transform ${
                  goalMenuOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {goalMenuOpen && (
              <div
                role="listbox"
                className="absolute left-0 right-0 mt-1.5 z-50 rounded-lg bg-zinc-950 border border-white/10 shadow-xl py-1"
              >
                {goalOptions.map((option) => {
                  const isActive = option.value === dailyGoal;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      role="option"
                      aria-selected={isActive}
                      onClick={() => {
                        setDailyGoal(option.value);
                        setGoalMenuOpen(false);
                      }}
                      className={`w-full px-3 py-2 text-left text-sm flex items-center justify-between transition-colors cursor-pointer ${
                        isActive
                          ? "bg-white/[0.06] text-zinc-100 font-medium"
                          : "text-zinc-400 hover:bg-white/[0.04] hover:text-zinc-200"
                      }`}
                    >
                      <span>{option.label}</span>
                      {isActive && <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <div className="pt-4 flex items-center justify-end gap-2 border-t border-white/[0.06]">
            <button
              type="button"
              onClick={onClose}
              className="h-9 px-4 rounded-lg text-sm font-medium text-zinc-400 hover:text-zinc-100 transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="h-9 px-4 rounded-lg bg-emerald-500 text-sm font-medium text-zinc-950 hover:bg-emerald-400 transition-colors disabled:opacity-50 cursor-pointer"
            >
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
