
"use client";

import Link from "next/link";
import { ArrowLeft, Home, Droplet } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function NotFound() {
    const { theme } = useTheme();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    const isDark = !mounted || theme === "dark";

    const logoIconStyle = isDark
        ? "border border-primary/25 bg-primary/10 text-primary"
        : "border border-[#991B1B]/20 bg-[#991B1B]/10 text-[#991B1B]";

    const homeButtonStyle = isDark
        ? "bg-gradient-to-r from-[#493747] via-[#76566E] to-[#A87579] text-white shadow-lg shadow-[#493747]/25 hover:shadow-[#A87579]/30"
        : "bg-gradient-to-r from-[#7F1D1D] via-[#991B1B] to-[#B91C1C] text-white shadow-lg shadow-red-900/20 hover:shadow-red-900/35";

    return (
        <main className="flex min-h-[calc(100vh-76px)] items-center justify-center px-5 pb-16 pt-32 sm:pt-36">
            <section className="mx-auto w-full max-w-xl text-center">

                {/* Blood Drop Icon */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                    className="mb-8"
                >
                    <motion.div
                        animate={{ y: [0, -10, 0] }}
                        transition={{
                            duration: 3,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                        whileHover={{ scale: 1.1, rotate: 8 }}
                        className={`mx-auto flex h-24 w-24 items-center justify-center rounded-full ${logoIconStyle}`}
                    >
                        <Droplet size={48} strokeWidth={2.3} />
                    </motion.div>
                </motion.div>

                {/* Error Code */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="mb-3 text-sm font-bold uppercase tracking-[0.3em] text-primary"
                >
                    Error 404
                </motion.p>

                {/* Heading */}
                <motion.h1
                    initial={{ opacity: 0, y: 25 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.35 }}
                    className="mb-4 text-4xl font-extrabold tracking-tight text-foreground sm:text-6xl"
                >
                    Page Not Found
                </motion.h1>

                {/* Description */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.5 }}
                    className="mx-auto mb-9 max-w-md text-sm leading-7 text-muted-foreground sm:text-base"
                >
                    Oops! The page you are looking for doesn't exist,
                    may have been moved, or is temporarily unavailable.
                    Let's get you back to saving lives.
                </motion.p>

                {/* Action Buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.65 }}
                    className="flex flex-wrap items-center justify-center gap-3"
                >
                    {/* Back to Home */}
                    <motion.div whileHover={{ y: -4 }} whileTap={{ scale: 0.96 }}>
                        <Link
                            href="/"
                            className={`inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold transition-all duration-300 hover:shadow-xl ${homeButtonStyle}`}
                        >
                            <Home size={17} />
                            Back to Home
                        </Link>
                    </motion.div>

                    {/* Go Back */}
                    <motion.button
                        type="button"
                        onClick={() => window.history.back()}
                        whileHover={{ y: -4 }}
                        whileTap={{ scale: 0.96 }}
                        className="inline-flex items-center gap-2 rounded-xl border border-border bg-background px-6 py-3 text-sm font-semibold text-foreground transition-all duration-300 hover:bg-muted"
                    >
                        <ArrowLeft size={17} />
                        Go Back
                    </motion.button>
                </motion.div>

            </section>
        </main>
    );
}
