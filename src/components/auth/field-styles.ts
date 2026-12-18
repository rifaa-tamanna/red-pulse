import { cn } from "cn";

/** Input & select styling shared by the RedPulse auth forms. */
export function fieldClass(isDark: boolean, hasError = false): string {
  return cn(
    "h-12 w-full rounded-xl border px-4 text-sm transition-all duration-200 outline-none",
    isDark
      ? "border-white/10 bg-[#211820]/90 text-white placeholder:text-white/40 hover:border-white/20 focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/15"
      : "border-[#991B1B]/25 bg-white text-[#30232D] placeholder:text-[#493747]/50 hover:border-[#991B1B]/45 focus-visible:border-[#991B1B] focus-visible:ring-2 focus-visible:ring-[#991B1B]/15",
    hasError &&
      "border-destructive focus-visible:border-destructive focus-visible:ring-destructive/20",
  );
}

/** Primary call-to-action button (dark-red gradient in light mode, pink gradient in dark mode). */
export function ctaButtonClass(isDark: boolean): string {
  return cn(
    "flex h-[52px] w-full items-center justify-center gap-2.5 rounded-xl text-sm font-bold shadow-lg transition-all duration-300 hover:-translate-y-0.5",
    "focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none",
    "disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0",
    isDark
      ? "bg-gradient-to-r from-[#C77D91] to-[#F0B6C5] text-[#291923] shadow-primary/15 hover:shadow-primary/25"
      : "bg-gradient-to-r from-[#7F1D1D] via-[#991B1B] to-[#B91C1C] text-white shadow-[#991B1B]/20 hover:shadow-[#991B1B]/30",
  );
}

/** Card surface shared by both auth forms (matches the Hero search card). */
// export function authCardClass(isDark: boolean): string {
//   return cn(
//     "relative rounded-[28px] border p-6 shadow-2xl backdrop-blur-2xl transition-colors duration-500 sm:p-8",
//     isDark
//       ? "border-white/15 bg-[#30232D]/85 shadow-black/20"
//       : "border-white/70 bg-white/90 shadow-[#493747]/10",
//   );
// }


export function authCardClass(_isDark: boolean): string {
  return "relative w-full";
}