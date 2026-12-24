"use client";
import {
  createContext,
  useContext,
  useSyncExternalStore,
  useEffect,
} from "react";
import { usePathname } from "next/navigation";
type Preferences = {
  en: boolean;
  light: boolean;
  toggle: (key: "lang" | "theme") => void;
};
const Context = createContext<Preferences>({
  en: false,
  light: false,
  toggle: () => {},
});
const subscribe = (fn: () => void) => {
  window.addEventListener("preferences", fn);
  return () => window.removeEventListener("preferences", fn);
};
function toggle(key: "lang" | "theme") {
  const root = document.documentElement;
  const value =
    key === "lang"
      ? (root.lang = root.lang === "en" ? "id" : "en")
      : (root.dataset.theme =
          root.dataset.theme === "light" ? "dark" : "light");
  try {
    localStorage.setItem("pieter_" + key, value);
  } catch {}
  window.dispatchEvent(new Event("preferences"));
  root.animate?.([{ opacity: 0.88 }, { opacity: 1 }], {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 200,
  });
}
export function PreferencesProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const en = useSyncExternalStore(
    subscribe,
    () => document.documentElement.lang === "en",
    () => false,
  );
  const light = useSyncExternalStore(
    subscribe,
    () => document.documentElement.dataset.theme === "light",
    () => false,
  );
  const path = usePathname();
  useEffect(() => {
    if (
      matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !window.IntersectionObserver
    )
      return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries)
        if (entry.isIntersecting) {
          entry.target.classList.add("reveal");
          observer.unobserve(entry.target);
        }
    });
    document
      .querySelectorAll("main>section:not(:first-child)")
      .forEach((section) => observer.observe(section));
    // Pause decorative loops outside the viewport, leaving scroll reveals alone.
    const motion = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        entry.target.classList.toggle("motion-paused", !entry.isIntersecting);
      }
    }, { rootMargin: "160px" });
    document
      .querySelectorAll(
        "[data-scene], .orbit-field, .profile, .skills, .certificates, .milestones, .organizations ul, .contact .full",
      )
      .forEach((element) => motion.observe(element));
    return () => {
      observer.disconnect();
      motion.disconnect();
    };
  }, [path]);
  return (
    <Context.Provider value={{ en, light, toggle }}>
      {children}
    </Context.Provider>
  );
}
export const usePreferences = () => useContext(Context);
