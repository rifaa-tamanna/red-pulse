"use client";

import { Toaster } from "sonner";
import { useIsDark } from "@/hooks/useIsDark";

/**
 * Toast notifications for RedPulse, themed with the existing
 * design tokens (popover surface, border and radius).
 */
export default function ToasterProvider() {
  const isDark = useIsDark();

  return (
    <Toaster
      position="top-center"
      offset={92}
      theme={isDark ? "dark" : "light"}
      gap={10}
      toastOptions={{
        style: {
          background: "var(--popover)",
          color: "var(--popover-foreground)",
          border: "1px solid var(--border)",
          borderRadius: "var(--radius-lg)",
          boxShadow: "0 12px 32px rgba(0, 0, 0, 0.18)",
          fontFamily: "inherit",
        },
      }}
    />
  );
}
