"use client";

import { usePathname } from "next/navigation";
import Navbar from "@/components/shared/Navbar";

/**
 * Routes that render their own full-screen layout (AuthShell) and therefore
 * do not show the site header. Trailing slashes are normalised before matching.
 */
const HEADERLESS_PATHS = new Set([
  "/login",
  "/signin",
  "/register",
  "/signup",
]);

function normalizePathname(pathname: string): string {
  if (!pathname) return "/";
  const trimmed = pathname.replace(/\/+$/, "");
  return trimmed === "" ? "/" : trimmed;
}

/**
 * Renders the shared Navbar on every route except the authentication pages.
 * The Navbar component itself is untouched — this only decides where it is shown.
 */
export default function ConditionalNavbar() {
  const pathname = usePathname();

  if (HEADERLESS_PATHS.has(normalizePathname(pathname ?? ""))) return null;

  return <Navbar />;
}
