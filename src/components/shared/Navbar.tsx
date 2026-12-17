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

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={`fixed top-0 left-0 z-50 w-full border-b transition-all duration-300 ${
        scrolled
          ? "bg-background/95 backdrop-blur-xl border-border shadow-lg"
          : "bg-background/80 backdrop-blur-md border-transparent"
      }`}
    >
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
        {/* Logo */}
        <Link
          href="/"
          onClick={closeMenu}
          className="group/logo flex h-20 shrink-0 items-center gap-2.5"
        >
          {/* Logo Icon */}
          <span className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 transition-colors duration-300 group-hover/logo:bg-primary/20">
            <span className="absolute inset-0 rounded-lg bg-primary/10 opacity-0 blur-md transition-opacity duration-300 group-hover/logo:opacity-100" />

            <Droplet
              size={20}
              strokeWidth={2.5}
              className="relative text-primary transition-transform duration-300 group-hover/logo:rotate-[-8deg] group-hover/logo:scale-105"
            />

            <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full border-2 border-background bg-primary transition-transform duration-300 group-hover/logo:scale-110" />
          </span>

          {/* Logo Text */}
          <span className="flex flex-col">
            <span className="text-[19px] font-extrabold leading-none tracking-tight text-foreground transition-colors duration-300 group-hover/logo:text-primary">
              Red
              <span className="text-primary transition-colors duration-300 group-hover/logo:text-foreground">
                Pulse
              </span>
              <span className="text-primary">.</span>
            </span>

            <span className="mt-1 text-[7px] font-semibold uppercase tracking-[2.5px] text-muted-foreground">
              Donate. Save. Repeat.
            </span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : !link.href.startsWith("/#") && pathname === link.href;

            return (
              <Link
                key={link.name}
                href={link.href}
                className={`group relative py-2 text-[15px] font-medium transition-colors duration-200 ${
                  isActive
                    ? "text-primary"
                    : "text-foreground hover:text-primary"
                }`}
              >
                {link.name}

                <span
                  className={`absolute bottom-0 left-0 h-[2px] rounded-full bg-primary transition-all duration-300 ${
                    isActive ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            );
          })}
        </div>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground transition-all duration-200 hover:border-primary hover:bg-accent hover:text-accent-foreground hover:rotate-12"
          >
            {mounted ? (
              theme === "dark" ? (
                <Sun size={18} />
              ) : (
                <Moon size={18} />
              )
            ) : (
              <Sun size={18} />
            )}
          </button>

          {/* Login */}
          <Link
            href="/login"
            className="flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:text-primary"
          >
            <LogIn size={17} />
            Login
          </Link>

          {/* Join as Donor */}
          <Link
            href="/register"
            className="rounded-full bg-[linear-gradient(100deg,#493747_0%,#76566E_50%,#A87579_100%)] px-5 py-3 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/20"
          >
            Join as a Donor
          </Link>
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-2 lg:hidden">
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground transition-all duration-200 hover:border-primary hover:text-primary hover:rotate-12"
          >
            {mounted && theme === "light" ? (
              <Moon size={19} />
            ) : (
              <Sun size={19} />
            )}
          </button>

          {/* Hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground transition-all duration-200 hover:border-primary hover:text-primary"
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`overflow-hidden border-t border-border bg-background transition-all duration-300 lg:hidden ${
          menuOpen
            ? "max-h-[500px] opacity-100"
            : "max-h-0 border-transparent opacity-0"
        }`}
      >
        <div className="mx-auto max-w-7xl space-y-2 px-5 py-5">
          {navLinks.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : !link.href.startsWith("/#") && pathname === link.href;

            return (
              <Link
                key={link.name}
                href={link.href}
                onClick={closeMenu}
                className={`flex items-center justify-between rounded-lg px-4 py-3 text-base font-medium transition-all duration-200 hover:translate-x-1 ${
                  isActive
                    ? "bg-accent text-accent-foreground"
                    : "text-foreground hover:bg-accent hover:text-accent-foreground"
                }`}
              >
                {link.name}
              </Link>
            );
          })}

          {/* Mobile Auth Buttons */}
          <div className="grid grid-cols-2 gap-3 pt-3">
            <Link
              href="/login"
              onClick={closeMenu}
              className="flex items-center justify-center gap-2 rounded-full border border-border px-4 py-3 text-sm font-semibold text-foreground transition-all duration-300 hover:border-primary hover:text-primary"
            >
              <LogIn size={16} />
              Login
            </Link>

            <Link
              href="/register"
              onClick={closeMenu}
              className="flex items-center justify-center gap-2 rounded-full bg-[linear-gradient(100deg,#493747_0%,#76566E_50%,#A87579_100%)] px-4 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5"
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
