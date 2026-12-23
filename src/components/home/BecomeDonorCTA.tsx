
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Heart, ArrowRight, Droplet, Users } from "lucide-react";
import { useIsDark } from "@/hooks/useIsDark";

const BecomeDonorCTA = () => {
    const isDark = useIsDark();

    // Inverse theme
    const ctaIsDark = !isDark;

    const sectionBg = ctaIsDark ? "bg-[#211B22]" : "bg-[#F8F1EF]";
    const headingColor = ctaIsDark ? "text-white" : "text-[#302832]";
    const descriptionColor = ctaIsDark
        ? "text-white/65"
        : "text-[#302832]/70";

    const borderColor = ctaIsDark
        ? "border-white/10"
        : "border-[#493747]/10";

    const iconBg = ctaIsDark
        ? "bg-[#493747]"
        : "bg-[#FCE7E7]";

    const iconColor = ctaIsDark
        ? "text-[#E8B4B8]"
        : "text-[#991B1B]";

    const buttonGradient = ctaIsDark
        ? "from-[#B87586] via-[#D58A9B] to-[#E8B4B8]"
        : "from-[#7F1D1D] via-[#991B1B] to-[#B91C1C]";

    return (
        <section className={`${sectionBg} px-5 py-14 transition-colors duration-300 sm:px-8 md:py-16`}>
            <motion.div
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className={`relative mx-auto max-w-6xl overflow-hidden rounded-3xl border ${borderColor} p-7 shadow-sm sm:p-10 md:p-12`}
            >
                {/* Decorative Background */}
                <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-[#D58A9B]/10 blur-3xl" />
                <div className="pointer-events-none absolute -bottom-20 -left-16 h-64 w-64 rounded-full bg-[#A87579]/10 blur-3xl" />

                <div className="relative flex flex-col items-center justify-between gap-8 text-center md:flex-row md:text-left">

                    {/* Content */}
                    <div className="max-w-2xl">
                        <div className={`mb-4 inline-flex items-center gap-2 rounded-full border ${borderColor} px-3.5 py-1.5`}>
                            <Heart size={14} className={iconColor} />
                            <span className={`text-[11px] font-semibold uppercase tracking-[0.16em] ${iconColor}`}>
                                Be a Lifesaver
                            </span>
                        </div>

                        <h2 className={`text-3xl font-extrabold leading-tight sm:text-4xl md:text-5xl ${headingColor}`}>
                            Your One Donation,{" "}
                            <span className="bg-gradient-to-r from-[#B87586] via-[#D58A9B] to-[#E8B4B8] bg-clip-text text-transparent">
                                Multiple Smiles.
                            </span>
                        </h2>

                        <p className={`mt-4 max-w-xl text-sm leading-7 sm:text-base ${descriptionColor}`}>
                            A single blood donation can make a life-changing difference.
                            Join RedPulse and become a reason someone gets another chance at life.
                        </p>

                        {/* Small Highlights */}
                        <div className={`mt-5 flex flex-wrap items-center justify-center gap-5 text-xs font-medium md:justify-start ${descriptionColor}`}>
                            <span className="flex items-center gap-2">
                                <Droplet size={15} className={iconColor} />
                                Donate Blood
                            </span>

                            <span className="flex items-center gap-2">
                                <Users size={15} className={iconColor} />
                                Join Our Community
                            </span>
                        </div>
                    </div>

                    {/* CTA Button */}
                    <div className="shrink-0">
                        <Link
                            href="/register"
                            className={`group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r ${buttonGradient} px-6 py-3.5 text-sm font-bold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl`}
                        >
                            Become a Donor
                            <ArrowRight
                                size={17}
                                className="transition-transform duration-300 group-hover:translate-x-1"
                            />
                        </Link>

                        <p className={`mt-3 text-center text-[11px] ${descriptionColor}`}>
                            Every drop counts.
                        </p>
                    </div>
                </div>
            </motion.div>
        </section>
    );
};

export default BecomeDonorCTA;
