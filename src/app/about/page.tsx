
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
    ArrowRight,
    Heart,
    Droplet,
    Target,
    Eye,
    ShieldCheck,
    Users,
    HeartHandshake,
    HandHeart,
    Quote,
    MapPin,
} from "lucide-react";
import { useIsDark } from "@/hooks/useIsDark";
import type { ReactElement } from "react";

const teamMembers = [
    {
        name: "Rifa Tamanna",
        role: "Founder & Developer",
        initial: "R",
        description: "Building technology to connect people and save lives.",
    },
    {
        name: "Team Member",
        role: "Community Manager",
        initial: "T",
        description: "Helping donors and recipients connect with each other.",
    },
    {
        name: "Team Member",
        role: "Volunteer Coordinator",
        initial: "V",
        description: "Supporting our volunteers and growing our community.",
    },
];

const AboutPage = (): ReactElement => {
    const isDark = useIsDark();

    const sectionBg = isDark ? "bg-[#211B22]" : "bg-[#F8F1EF]";
    const cardBg = isDark ? "bg-[#302832]" : "bg-white";
    const headingColor = isDark ? "text-white" : "text-[#302832]";
    const mutedColor = isDark ? "text-white/60" : "text-[#302832]/65";
    const borderColor = isDark ? "border-white/10" : "border-[#493747]/10";
    const accentColor = isDark ? "text-[#E8B4B8]" : "text-[#991B1B]";

    const gradientText = isDark
        ? "from-[#B87586] via-[#D58A9B] to-[#E8B4B8]"
        : "from-[#7F1D1D] via-[#991B1B] to-[#B91C1C]";

    const iconBg = isDark ? "bg-[#493747]" : "bg-[#FCE7E7]";

    return (
        <main className={`${sectionBg} overflow-hidden transition-colors duration-300`}>

            {/* ================= ABOUT HERO ================= */}
            <section className="relative px-5 pb-20 pt-28 sm:px-8 md:pb-28 md:pt-36">
                <div className="pointer-events-none absolute -right-32 top-10 h-80 w-80 rounded-full bg-[#D58A9B]/10 blur-3xl" />
                <div className="pointer-events-none absolute -left-32 bottom-0 h-72 w-72 rounded-full bg-[#A87579]/10 blur-3xl" />

                <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">

                    <motion.div
                        initial={{ opacity: 0, x: -25 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className={`mb-5 inline-flex items-center gap-2 rounded-full border ${borderColor} px-4 py-2`}>
                            <Heart size={15} className={accentColor} />
                            <span className={`text-xs font-semibold uppercase tracking-[0.16em] ${accentColor}`}>
                                About RedPulse
                            </span>
                        </div>

                        <h1 className={`text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl md:text-6xl ${headingColor}`}>
                            Every Drop Has a{" "}
                            <span className={`bg-gradient-to-r ${gradientText} bg-clip-text text-transparent`}>
                                Purpose.
                            </span>
                        </h1>

                        <p className={`mt-6 max-w-xl text-sm leading-7 sm:text-base ${mutedColor}`}>
                            RedPulse is a blood donation platform dedicated to connecting
                            blood donors with people in need. We believe that a small act
                            of kindness can make a life-changing difference.
                        </p>

                        <div className="mt-8 flex flex-wrap gap-4">
                            <Link
                                href="/search"
                                className={`group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r ${gradientText} px-6 py-3.5 text-sm font-bold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl`}
                            >
                                Find a Donor
                                <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
                            </Link>

                            <Link
                                href="/register"
                                className={`inline-flex items-center gap-2 rounded-xl border ${borderColor} px-6 py-3.5 text-sm font-semibold ${headingColor} transition-colors hover:border-[#A87579]`}
                            >
                                Join RedPulse
                            </Link>
                        </div>
                    </motion.div>

                    {/* Hero Visual */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.7 }}
                        className="relative mx-auto w-full max-w-md"
                    >
                        <div className={`relative flex aspect-square items-center justify-center overflow-hidden rounded-[2rem] border ${borderColor} ${cardBg}`}>
                            <div className="absolute h-64 w-64 rounded-full bg-[#D58A9B]/10 blur-3xl" />

                            <div className="relative flex h-52 w-52 items-center justify-center rounded-full bg-gradient-to-br from-[#493747] via-[#76566E] to-[#A87579] shadow-2xl sm:h-60 sm:w-60">
                                <div className="flex h-36 w-36 items-center justify-center rounded-full border border-white/20 bg-white/10 sm:h-44 sm:w-44">
                                    <Droplet size={100} strokeWidth={1.2} className="fill-[#E8B4B8] text-[#E8B4B8] sm:h-28 sm:w-28" />
                                </div>
                            </div>

                            <div className={`absolute left-5 top-8 rounded-2xl border ${borderColor} ${cardBg} p-3 shadow-lg sm:left-8`}>
                                <Heart size={22} className="fill-[#D58A9B] text-[#D58A9B]" />
                            </div>

                            <div className={`absolute bottom-8 right-5 rounded-2xl border ${borderColor} ${cardBg} p-3 shadow-lg sm:right-8`}>
                                <HeartHandshake size={24} className={accentColor} />
                            </div>
                        </div>

                        <div className={`absolute -bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border ${borderColor} ${cardBg} px-5 py-3 shadow-lg`}>
                            <span className="h-2 w-2 rounded-full bg-[#D58A9B]" />
                            <span className={`text-xs font-semibold ${headingColor}`}>
                                Connecting Hearts, Saving Lives
                            </span>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* ================= WHO WE ARE ================= */}
            <section className={`border-y ${borderColor} px-5 py-16 sm:px-8 md:py-20`}>
                <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">

                    <motion.div
                        initial={{ opacity: 0, y: 25 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        <span className={`text-xs font-bold uppercase tracking-[0.18em] ${accentColor}`}>
                            Who We Are
                        </span>

                        <h2 className={`mt-3 text-3xl font-extrabold leading-tight sm:text-4xl ${headingColor}`}>
                            A Community Built on{" "}
                            <span className={`bg-gradient-to-r ${gradientText} bg-clip-text text-transparent`}>
                                Humanity.
                            </span>
                        </h2>

                        <p className={`mt-5 text-sm leading-7 ${mutedColor}`}>
                            RedPulse is more than a blood donation platform. It is a
                            community where donors, volunteers, and people in need come
                            together with one shared purpose: saving lives.
                        </p>

                        <p className={`mt-4 text-sm leading-7 ${mutedColor}`}>
                            Our platform makes it easier to find blood donors, create
                            donation requests, and build meaningful connections. We aim
                            to make the process simpler, faster, and more accessible
                            for everyone.
                        </p>

                        <Link
                            href="/search"
                            className={`mt-6 inline-flex items-center gap-2 text-sm font-bold ${accentColor} transition-all hover:gap-3`}
                        >
                            Explore Our Platform
                            <ArrowRight size={16} />
                        </Link>
                    </motion.div>

                    <div className="grid grid-cols-2 gap-4">
                        {[
                            {
                                icon: Users,
                                title: "Community",
                                desc: "People united by kindness.",
                            },
                            {
                                icon: Heart,
                                title: "Compassion",
                                desc: "Care for those in need.",
                            },
                            {
                                icon: Droplet,
                                title: "Donation",
                                desc: "Making every drop count.",
                            },
                            {
                                icon: ShieldCheck,
                                title: "Trust",
                                desc: "Building reliable connections.",
                            },
                        ].map((item, index) => (
                            <motion.div
                                key={item.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: index * 0.1 }}
                                className={`rounded-2xl border ${borderColor} ${cardBg} p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg`}
                            >
                                <div className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl ${iconBg}`}>
                                    <item.icon size={22} className={accentColor} />
                                </div>

                                <h3 className={`text-sm font-bold ${headingColor}`}>
                                    {item.title}
                                </h3>

                                <p className={`mt-2 text-xs leading-6 ${mutedColor}`}>
                                    {item.desc}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ================= MISSION & VISION ================= */}
            <section className="px-5 py-16 sm:px-8 md:py-20">
                <div className="mx-auto max-w-7xl">

                    <div className="mx-auto mb-12 max-w-2xl text-center">
                        <span className={`text-xs font-bold uppercase tracking-[0.18em] ${accentColor}`}>
                            Our Purpose
                        </span>

                        <h2 className={`mt-3 text-3xl font-extrabold sm:text-4xl ${headingColor}`}>
                            Mission &{" "}
                            <span className={`bg-gradient-to-r ${gradientText} bg-clip-text text-transparent`}>
                                Vision
                            </span>
                        </h2>

                        <p className={`mt-4 text-sm leading-7 ${mutedColor}`}>
                            What drives us today and what inspires us to build a better tomorrow.
                        </p>
                    </div>

                    <div className="grid gap-6 md:grid-cols-2">

                        {/* Mission */}
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                            className={`rounded-3xl border ${borderColor} ${cardBg} p-7 sm:p-9`}
                        >
                            <div className={`mb-6 flex h-14 w-14 items-center justify-center rounded-2xl ${iconBg}`}>
                                <Target size={28} className={accentColor} />
                            </div>

                            <h3 className={`text-2xl font-extrabold ${headingColor}`}>
                                Our Mission
                            </h3>

                            <p className={`mt-4 text-sm leading-7 ${mutedColor}`}>
                                Our mission is to make blood donation accessible to everyone
                                by connecting donors with people in need. We strive to simplify
                                the donation process, encourage voluntary blood donation, and
                                build a supportive community where every person can make a difference.
                            </p>
                        </motion.div>

                        {/* Vision */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                            className={`rounded-3xl border ${borderColor} ${cardBg} p-7 sm:p-9`}
                        >
                            <div className={`mb-6 flex h-14 w-14 items-center justify-center rounded-2xl ${iconBg}`}>
                                <Eye size={28} className={accentColor} />
                            </div>

                            <h3 className={`text-2xl font-extrabold ${headingColor}`}>
                                Our Vision
                            </h3>

                            <p className={`mt-4 text-sm leading-7 ${mutedColor}`}>
                                We envision a world where no one loses a life because of a
                                shortage of blood. We aim to create a trusted and connected
                                community where finding a blood donor is easier, faster,
                                and possible whenever someone needs help.
                            </p>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* ================= MEET OUR TEAM ================= */}
            <section className={`border-t ${borderColor} px-5 py-16 sm:px-8 md:py-20`}>
                <div className="mx-auto max-w-7xl">

                    <div className="mx-auto mb-12 max-w-2xl text-center">
                        <div className={`mb-4 inline-flex items-center gap-2 rounded-full border ${borderColor} px-3.5 py-1.5`}>
                            <Users size={14} className={accentColor} />
                            <span className={`text-[11px] font-semibold uppercase tracking-[0.18em] ${accentColor}`}>
                                The People Behind RedPulse
                            </span>
                        </div>

                        <h2 className={`text-3xl font-extrabold sm:text-4xl md:text-5xl ${headingColor}`}>
                            Meet Our{" "}
                            <span className={`bg-gradient-to-r ${gradientText} bg-clip-text text-transparent`}>
                                Team
                            </span>
                        </h2>

                        <p className={`mt-4 text-sm leading-7 ${mutedColor}`}>
                            A passionate team working together to make blood donation
                            easier and bring hope to people in need.
                        </p>
                    </div>

                    <div className="mx-auto grid max-w-5xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {teamMembers.map((member, index) => (
                            <motion.div
                                key={`${member.name}-${index}`}
                                initial={{ opacity: 0, y: 25 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.12 }}
                                className={`group rounded-2xl border ${borderColor} ${cardBg} p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-xl`}
                            >
                                <div className="mx-auto mb-5 flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-[#493747] via-[#76566E] to-[#A87579] text-3xl font-extrabold text-white shadow-lg ring-4 ring-[#E8B4B8]/20 transition-transform duration-300 group-hover:scale-105">
                                    {member.initial}
                                </div>

                                <h3 className={`text-base font-bold ${headingColor}`}>
                                    {member.name}
                                </h3>

                                <p className={`mt-1 text-xs font-semibold ${accentColor}`}>
                                    {member.role}
                                </p>

                                <p className={`mt-4 text-xs leading-6 ${mutedColor}`}>
                                    {member.description}
                                </p>

                                <div className={`mx-auto mt-5 h-[3px] w-10 rounded-full bg-gradient-to-r ${gradientText} transition-all duration-300 group-hover:w-20`} />
                            </motion.div>
                        ))}
                    </div>

                    <div className="mt-10 text-center">
                        <p className={`text-sm ${mutedColor}`}>
                            Together, we can make a difference.{" "}
                            <Link
                                href="/register"
                                className={`font-bold ${accentColor} hover:underline`}
                            >
                                Join our community.
                            </Link>
                        </p>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default AboutPage;
