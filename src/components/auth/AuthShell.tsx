"use client";

import Link from "next/link";
import { useTheme } from "next-themes";
import {
  Droplet,
  HandHeart,
  Heart,
  Moon,
  Search,
  ShieldCheck,
  Sun,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useIsDark } from "@/hooks/useIsDark";

const features = [
  { icon: Search, text: "Find nearby donors in seconds" },
  { icon: HandHeart, text: "Respond to urgent blood requests" },
  { icon: ShieldCheck, text: "Verified donors, real impact" },
];

interface AuthShellProps {
  badge: string;
  title: string;
  titleHighlight: string;
  description: string;
  wide?: boolean;
  children: React.ReactNode;
}

export function AuthShell({
  badge,
  title,
  titleHighlight,
  description,
  wide,
  children,
}: AuthShellProps) {
  const isDark = useIsDark();
  const { setTheme } = useTheme();

  const toggleTheme = () => setTheme(isDark ? "light" : "dark");

  return (
    <div
      className={cn(
        "flex min-h-screen items-center justify-center px-3 py-5 transition-colors duration-500 sm:px-6 sm:py-8 lg:px-8",
        isDark ? "bg-[#171319]" : "bg-[#F0E8E7]",
      )}
    >
      <div
        className={cn(
          "mx-auto grid w-full max-w-[1450px] grid-cols-1 overflow-hidden rounded-[28px] border shadow-2xl transition-colors duration-500 sm:rounded-[34px] lg:grid-cols-[0.9fr_1.1fr]",
          isDark
            ? "border-white/10 bg-[#211B22] shadow-black/30"
            : "border-white/80 bg-white shadow-[#493747]/10",
        )}
      >
        {/* LEFT: Brand Panel */}
        <aside
          className={cn(
            "relative hidden overflow-hidden p-8 lg:flex lg:flex-col lg:justify-between xl:p-12",
            isDark
              ? "bg-[#211B22]"
              : "bg-gradient-to-br from-[#4A0715] via-[#790D22] to-[#A71935]",
          )}
        >
          {/* Background Decorations */}
          <div
            className={cn(
              "pointer-events-none absolute -left-28 top-0 h-96 w-96 rounded-full blur-[110px]",
              isDark ? "bg-[#E8B4B8]/15" : "bg-[#E8B4B8]/10",
            )}
          />

          <div
            className={cn(
              "pointer-events-none absolute -right-28 bottom-0 h-96 w-96 rounded-full blur-[110px]",
              isDark ? "bg-[#A87579]/25" : "bg-[#21030B]/40",
            )}
          />

          {/* Logo */}
          <Link
            href="/"
            className="group/logo relative z-10 inline-flex items-center gap-3 self-start"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-all duration-300 group-hover/logo:bg-white/20">
              <Droplet size={24} strokeWidth={2.3} />
            </span>

            <span className="flex flex-col">
              <span className="text-[22px] font-extrabold leading-none tracking-tight text-white">
                Red<span className="text-[#F0B6C5]">Pulse</span>.
              </span>

              <span className="mt-1.5 text-[9px] font-semibold uppercase tracking-[2.8px] text-white/65">
                Donate. Save. Repeat.
              </span>
            </span>
          </Link>

          {/* Main Content */}
          <div className="relative z-10 my-12 max-w-xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold tracking-wide text-white">
              <Heart size={14} />
              {badge}
            </div>

            <h1 className="text-[34px] font-extrabold leading-[1.15] tracking-[-1.5px] text-white xl:text-[46px]">
              {title}{" "}
              <span
                className={cn(
                  "bg-clip-text text-transparent",
                  isDark
                    ? "bg-gradient-to-r from-[#B87586] via-[#D58A9B] to-[#E8A8B8]"
                    : "bg-gradient-to-r from-[#F8D7D7] via-[#F3BDBD] to-[#F0B6C5]",
                )}
              >
                {titleHighlight}
              </span>
            </h1>

            <p className="mt-4 max-w-[520px] text-sm leading-7 text-white/80">
              {description}
            </p>

            {/* Features */}
            <ul className="mt-7 space-y-4">
              {features.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white">
                    <Icon size={19} strokeWidth={2} aria-hidden="true" />
                  </span>

                  <span className="text-sm font-medium text-white/90">
                    {text}
                  </span>
                </li>
              ))}
            </ul>

            {/* Blood Donation Image */}
            <div className="relative mt-9 overflow-hidden rounded-2xl border border-white/20 shadow-2xl">
              <img
                src="https://cst.brightspotcdn.com/dims4/default/c7a7431/2147483647/strip/true/crop/4403x2935%2B0%2B0/resize/1680x1120%21/quality/90/?url=https%3A%2F%2Fchorus-production-cst-web.s3.us-east-1.amazonaws.com%2Fbrightspot%2Fc9%2F71%2F3c67f0a9555cbd617ff6c5392996%2Fdonating-blood.jpg"
                alt="Blood donation"
                className="h-52 w-full object-cover object-center xl:h-60"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#211B22]/60 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-5 flex items-center gap-2 text-sm font-semibold text-white">
                <Heart size={17} className="text-[#F0B6C5]" />
                Every Drop Counts
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="relative z-10 flex flex-wrap items-center gap-4 border-t border-white/20 pt-5 text-[10px] font-bold uppercase tracking-widest text-white/75 xl:gap-5">
            <span>64 Districts</span>

            <span className="h-1 w-1 rounded-full bg-white/70" />

            <span>8 Blood Groups</span>

            <span className="h-1 w-1 rounded-full bg-white/70" />

            <span>1 Shared Mission</span>
          </div>
        </aside>

        {/* RIGHT: Form Panel */}
        <main
          className={cn(
            "relative flex min-w-0 items-center justify-center overflow-hidden px-5 py-7 transition-colors duration-500 sm:px-8 sm:py-10 lg:px-10 lg:py-12 xl:px-14",
            isDark ? "bg-[#211B22]" : "bg-white",
          )}
        >
          {/* Decorative Glow */}
          <div
            className={cn(
              "pointer-events-none absolute -right-28 top-10 h-72 w-72 rounded-full blur-[110px]",
              isDark ? "bg-[#A87579]/10" : "bg-[#E8B4B8]/20",
            )}
          />

          <div
            className={cn(
              "pointer-events-none absolute -left-24 bottom-10 h-64 w-64 rounded-full blur-[110px]",
              isDark ? "bg-[#493747]/30" : "bg-[#F8F1EF]",
            )}
          />

          <div
            className={cn(
              "relative w-full",
              wide ? "max-w-[620px]" : "max-w-[470px]",
            )}
          >
            {/* Mobile Logo + Theme Toggle */}
            <div className="mb-8 flex items-center justify-between gap-4 lg:justify-end">
              <Link
                href="/"
                className="group/logo flex items-center gap-3 lg:hidden"
              >
                <span
                  className={cn(
                    "flex h-11 w-11 items-center justify-center rounded-full border transition-all duration-300",
                    isDark
                      ? "border-[#E8B4B8]/25 bg-[#E8B4B8]/10 text-[#E8B4B8]"
                      : "border-[#493747]/20 bg-[#493747]/10 text-[#493747]",
                  )}
                >
                  <Droplet size={24} strokeWidth={2.3} />
                </span>

                <span className="flex flex-col">
                  <span className="text-[21px] font-extrabold leading-none tracking-tight text-foreground">
                    Red<span className="text-primary">Pulse</span>.
                  </span>

                  <span className="mt-1.5 text-[8px] font-semibold uppercase tracking-[2.6px] text-muted-foreground">
                    Donate. Save. Repeat.
                  </span>
                </span>
              </Link>

              <button
                type="button"
                onClick={toggleTheme}
                aria-label="Toggle theme"
                className={cn(
                  "flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-300 hover:rotate-12 lg:h-11 lg:w-11",
                  isDark
                    ? "border-[#E8B4B8]/25 bg-[#E8B4B8]/10 text-[#E8B4B8] hover:bg-[#E8B4B8]/20"
                    : "border-[#493747]/20 bg-[#493747]/10 text-[#493747] hover:bg-[#F8F1EF]",
                )}
              >
                {isDark ? (
                  <Sun size={19} aria-hidden="true" />
                ) : (
                  <Moon size={19} aria-hidden="true" />
                )}
              </button>
            </div>

            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
