"use client";

import { usePathname } from "next/navigation";
import Footer from "@/components/shared/Footer";

const HIDDEN_PATHS = new Set(["/login", "/signin", "/register", "/signup"]);

function normalizePathname(pathname: string): string {
  if (!pathname) return "/";
  const trimmed = pathname.replace(/\/+$/, "");
  return trimmed === "" ? "/" : trimmed;
}

export default function ConditionalFooter() {
  const pathname = normalizePathname(usePathname() ?? "");

  if (HIDDEN_PATHS.has(pathname)) return null;
  if (pathname === "/dashboard" || pathname.startsWith("/dashboard/"))
    return null;

  return <Footer />;
}
