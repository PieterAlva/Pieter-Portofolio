import type { PointerEvent } from "react";

// Keep the coordinates local so pointer movement never re-renders the gallery.
export function trackPointer({
  currentTarget,
  clientX,
  clientY,
  pointerType,
}: PointerEvent<HTMLElement>) {
  if (
    pointerType !== "mouse" ||
    !matchMedia("(prefers-reduced-motion: no-preference)").matches
  )
    return;
  const { left, top, width, height } = currentTarget.getBoundingClientRect();
  currentTarget.style.setProperty(
    "--x",
    String(((clientX - left) / width) * 2 - 1),
  );
  currentTarget.style.setProperty(
    "--y",
    String(((clientY - top) / height) * 2 - 1),
  );
}

export function resetPointer({ currentTarget }: PointerEvent<HTMLElement>) {
  currentTarget.style.removeProperty("--x");
  currentTarget.style.removeProperty("--y");
}
