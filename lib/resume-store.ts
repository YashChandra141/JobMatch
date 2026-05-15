"use client";

import type { ParsedResume } from "@/lib/types/job";

const STORAGE_KEY = "jobmatch-resume";

export function saveResumeProfile(profile: ParsedResume): void {
  if (typeof window === "undefined") return;
  sessionStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
}

export function loadResumeProfile(): ParsedResume | null {
  if (typeof window === "undefined") return null;
  const raw = sessionStorage.getItem(STORAGE_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as ParsedResume;
  } catch {
    return null;
  }
}

export function clearResumeProfile(): void {
  if (typeof window === "undefined") return;
  sessionStorage.removeItem(STORAGE_KEY);
}
