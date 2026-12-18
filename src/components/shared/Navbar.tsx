"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { Menu, X, Sun, Moon, LogIn, Droplet } from "lucide-react";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Find Donor", href: "/search" },
  { name: "Request Blood", href: "/donation-requests" },
  { name: "About", href: "/#about" },
  { name: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();

  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);

    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isDark = !mounted || theme === "dark";
  const isHome = pathname === "/";
  const isTransparent = isHome && !scrolled;

  const toggleTheme = () => {
    setTheme(isDark ? "light" : "dark");
  };

  const closeMenu = () => setMenuOpen(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return !href.startsWith("/#") && pathname === href;
  };

  const headerStyle = isTransparent
    ? isDark
      ? "border-transparent bg-transparent text-white"
      : "border-transparent bg-white/65 text-[#30232D] shadow-sm backdrop-blur-xl"
    : "border-border bg-background/95 text-foreground shadow-lg shadow-black/5 backdrop-blur-xl";

  const navTextStyle =
    isTransparent && isDark
      ? "text-white/90 hover:text-[#F0B6C5]"
      : "text-foreground hover:text-primary";

  const iconButtonStyle =
    isTransparent && isDark
      ? "border-white/20 bg-white/5 text-white hover:border-[#E8B4B8]/60 hover:bg-[#E8B4B8]/10 hover:text-[#F0B6C5]"
      : "border-border bg-background/70 text-foreground hover:border-primary hover:bg-accent hover:text-primary";

  const loginStyle =
    isTransparent && isDark
      ? "text-white hover:text-[#F0B6C5]"
      : isDark
        ? "text-foreground hover:text-primary"
        : "text-[#493747] hover:bg-[#FCE8E8] hover:text-[#991B1B]";

  const joinButtonStyle = isDark
    ? "bg-gradient-to-r from-[#B87586] to-[#E8A8B8] text-[#291923]"
    : "bg-gradient-to-r from-[#7F1D1D] via-[#991B1B] to-[#B91C1C] text-white";

  const logoIconStyle = isDark
    ? "border border-primary/25 bg-primary/10 text-primary transition-all duration-300 group-hover/logo:bg-primary/20"
    : "border border-[#991B1B]/20 bg-[#991B1B]/10 text-[#991B1B] transition-all duration-300 group-hover/logo:border-[#991B1B]/30 group-hover/logo:bg-[#FCE8E8] group-hover/logo:text-[#7F1D1D]";

  return (
    <header
      className={`fixed left-0 top-0 z-50 w-full border-b transition-all duration-300 ${headerStyle}`}
    >
      <nav className="mx-auto flex h-[76px] max-w-[1400px] items-center justify-between px-5 sm:px-8 lg:px-12">
        {/* Logo */}
        <Link
          href="/"
          onClick={closeMenu}
          className="group/logo flex shrink-0 items-center gap-3"
        >
          <span
            className={`flex h-10 w-10 items-center justify-center rounded-full ${logoIconStyle}`}
          >
            <Droplet size={22} strokeWidth={2.3} />
          </span>

          <span className="flex flex-col">
            <span className="text-[21px] font-extrabold leading-none tracking-tight text-foreground transition-colors group-hover/logo:text-primary">
              Red<span className="text-primary">Pulse</span>.
            </span>

            <span className="mt-1.5 text-[8px] font-semibold uppercase tracking-[2.6px] text-muted-foreground">
              Donate. Save. Repeat.
            </span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-7 lg:flex xl:gap-10">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`group relative py-2 text-[15px] font-medium transition-colors duration-200 ${
                isActive(link.href)
                  ? "text-primary"
                  : navTextStyle
              }`}
            >
              {link.name}

              <span
                className={`absolute bottom-0 left-0 h-[2px] rounded-full bg-primary transition-all duration-300 ${
                  isActive(link.href) ? "w-full" : "w-0 group-hover:w-full"
                }`}
              />
            </Link>
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className={`flex h-11 w-11 items-center justify-center rounded-full border transition-all duration-300 hover:rotate-12 ${iconButtonStyle}`}
          >
            {mounted && theme === "light" ? (
              <Moon size={19} />
            ) : (
              <Sun size={19} />
            )}
          </button>

          <Link
            href="/login"
            className={`flex items-center gap-2 rounded-full px-3 py-2.5 text-sm font-medium transition-all duration-300 ${loginStyle}`}
          >
            <LogIn size={18} />
            Login
          </Link>

          <Link
            href="/register"
            className={`rounded-full px-6 py-3 text-sm font-semibold shadow-lg shadow-primary/10 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl ${joinButtonStyle}`}
          >
            Join as a Donor
          </Link>
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className={`flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-300 ${iconButtonStyle}`}
          >
            {mounted && theme === "light" ? (
              <Moon size={19} />
            ) : (
              <Sun size={19} />
            )}
          </button>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            className={`flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-300 ${iconButtonStyle}`}
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`overflow-hidden border-t border-border bg-background/95 backdrop-blur-xl transition-all duration-300 lg:hidden ${
          menuOpen
            ? "max-h-[550px] opacity-100"
            : "max-h-0 border-transparent opacity-0"
        }`}
      >
        <div className="mx-auto max-w-7xl space-y-2 px-5 py-5">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={closeMenu}
              className={`flex items-center rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                isActive(link.href)
                  ? "bg-accent text-accent-foreground"
                  : "text-foreground hover:bg-accent hover:text-accent-foreground"
              }`}
            >
              {link.name}
            </Link>
          ))}

          <div className="grid grid-cols-2 gap-3 pt-3">
            <Link
              href="/login"
              onClick={closeMenu}
              className={`flex items-center justify-center gap-2 rounded-full border border-border px-4 py-3 text-sm font-semibold transition-all duration-300 ${
                isDark
                  ? "text-foreground hover:border-primary hover:text-primary"
                  : "text-[#493747] hover:border-[#991B1B]/30 hover:bg-[#FCE8E8] hover:text-[#991B1B]"
              }`}
            >
              <LogIn size={16} />
              Login
            </Link>

            <Link
              href="/register"
              onClick={closeMenu}
              className={`flex items-center justify-center gap-2 rounded-full px-4 py-3 text-sm font-semibold ${joinButtonStyle}`}
            >
              <Droplet size={16} />
              Join Donor
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}