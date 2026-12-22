"use client";

import { usePathname } from "next/navigation";
import Navbar from "@/components/shared/Navbar";

const HEADERLESS_PATHS = new Set([
  "/login",
  "/signin",
  "/register",
  "/signup",
  "/dashboard",
]);

function normalizePathname(pathname: string): string {
  if (!pathname) return "/";
  const trimmed = pathname.replace(/\/+$/, "");
  return trimmed === "" ? "/" : trimmed;
}

export default function ConditionalNavbar() {
  const pathname = normalizePathname(usePathname() ?? "");

  const isHeaderless =
    HEADERLESS_PATHS.has(pathname) ||
    pathname.startsWith("/dashboard/");

  if (isHeaderless) return null;

  return <Navbar />;
}
