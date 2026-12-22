"use client";
import { usePreferences } from "./PreferencesProvider";
export function Localized({ id, en }: { id: string; en: string }) {
  return usePreferences().en ? en : id;
}
