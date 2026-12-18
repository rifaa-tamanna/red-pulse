"use client";

import { useSyncExternalStore } from "react";

/** No-op subscribe: theme changes are observed on the document element below. */
function subscribe(onStoreChange: () => void): () => void {
  const observer = new MutationObserver(onStoreChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  return () => observer.disconnect();
}

/**
 * Returns whether the RedPulse dark (pink/plum) theme is active.
 *
 * Reads the `dark`/`light` class that next-themes writes on `<html>` and
 * re-renders whenever it changes. The server snapshot assumes the default
 * dark theme, so hydration never mismatches.
 */
export function useIsDark(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => document.documentElement.classList.contains("dark"),
    () => true,
  );
}
