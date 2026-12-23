
"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Quote, Star, Heart, Droplet } from "lucide-react";
import { useIsDark } from "@/hooks/useIsDark";

const stories = [
    {
        name: "Sarah Ahmed",
        role: "Blood Recipient",
        bloodGroup: "A+",
        location: "Dhaka, Bangladesh",
        story:
            "During a difficult time, I urgently needed blood for my treatment. A kind donor came forward and gave me a second chance at life. I will always be grateful.",
        initial: "S",
    },
    {
        name: "Rahim Hasan",
        role: "Regular Donor",
        bloodGroup: "O+",
        location: "Chattogram, Bangladesh",
        story:
            "Donating blood is one of the simplest ways to make a meaningful difference. Knowing that my donation can save someone's life inspires me to donate regularly.",
        initial: "R",
    },
    {
        name: "Nusrat Jahan",
        role: "Blood Recipient",
        bloodGroup: "B+",
        location: "Rajshahi, Bangladesh",
        story:
            "When my family needed blood urgently, RedPulse helped us connect with a donor. That experience showed me how powerful kindness and humanity can be.",
        initial: "N",
    },
];

const DonorStories = () => {
    const isDark = useIsDark();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    const sectionBg = isDark ? "bg-[#211B22]" : "bg-[#F8F1EF]";
    const cardBg = isDark ? "bg-[#302832]" : "bg-white";
    const headingColor = isDark ? "text-white" : "text-[#302832]";
    const mutedColor = isDark ? "text-white/60" : "text-[#302832]/70";
    const borderColor = isDark ? "border-white/10" : "border-[#493747]/10";
    const accentColor = isDark ? "text-[#E8B4B8]" : "text-[#991B1B]";

    const quoteBg = isDark ? "bg-[#493747]" : "bg-[#FCE7E7]";
    const quoteColor = isDark ? "text-[#E8B4B8]" : "text-[#991B1B]";

    const badgeStyle = isDark
        ? "bg-[#493747] text-[#E8B4B8]"
        : "bg-[#FCE7E7] text-[#991B1B]";

    const avatarStyle = isDark
        ? "bg-gradient-to-br from-[#493747] to-[#A87579] text-white"
        : "bg-[#FCE7E7] text-[#991B1B]";

    const bottomGradient = isDark
        ? "from-[#B87586] via-[#D58A9B] to-[#E8B4B8]"
        : "from-[#7F1D1D] via-[#991B1B] to-[#B91C1C]";

    const testimonialGradient = isDark
        ? "from-[#B87586] via-[#D58A9B] to-[#E8B4B8]"
        : "from-[#7F1D1D] via-[#991B1B] to-[#B91C1C]";

    return (
        <section
            className={`${sectionBg} py-16 md:py-20 transition-colors duration-300`}
        >
            <div className="mx-auto max-w-7xl px-5 sm:px-8">

                {/* Section Heading */}
                <div className="mx-auto mb-12 max-w-2xl text-center">
                    <div
                        className={`mb-4 inline-flex items-center gap-2 rounded-full border ${borderColor} px-3.5 py-1.5`}
                    >
                        <Heart size={14} className={accentColor} />
                        <span
                            className={`text-[11px] font-semibold uppercase tracking-[0.18em] ${accentColor}`}
                        >
                            Stories of Hope
                        </span>
                    </div>

                    <h2
                        className={`text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl ${headingColor}`}
                    >
                        Donor Stories &{" "}
                        <span
                            className={`bg-gradient-to-r ${testimonialGradient} bg-clip-text text-transparent`}
                        >
                            Testimonials
                        </span>
                    </h2>

                    <p className={`mt-4 text-sm leading-7 sm:text-base ${mutedColor}`}>
                        Every donation carries a story of kindness, hope, and humanity.
                        Discover the impact of blood donation.
                    </p>
                </div>

                {/* Testimonial Cards */}
                <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                    {stories.map((story, index) => (
                        <motion.div
                            key={story.name}
                            initial={{ opacity: 0, y: 25 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{ duration: 0.5, delay: index * 0.12 }}
                            className={`group relative overflow-hidden rounded-2xl border ${borderColor} ${cardBg} p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl`}
                        >
                            {/* Quote Icon & Blood Group */}
                            <div className="mb-5 flex items-center justify-between">
                                <div
                                    className={`flex h-11 w-11 items-center justify-center rounded-xl ${quoteBg}`}
                                >
                                    <Quote size={21} className={quoteColor} />
                                </div>

                                <span
                                    className={`rounded-full px-3 py-1 text-xs font-semibold ${badgeStyle}`}
                                >
                                    {story.bloodGroup}
                                </span>
                            </div>

                            {/* Rating */}
                            <div className="mb-3 flex gap-1">
                                {[1, 2, 3, 4, 5].map((star) => (
                                    <Star
                                        key={star}
                                        size={13}
                                        className="fill-[#D58A9B] text-[#D58A9B]"
                                    />
                                ))}
                            </div>

                            {/* Story */}
                            <p
                                className={`min-h-[120px] text-[13px] leading-6 ${isDark ? "text-white/70" : "text-[#302832]"
                                    }`}
                            >
                                &ldquo;{story.story}&rdquo;
                            </p>

                            {/* Divider */}
                            <div className={`my-5 border-t ${borderColor}`} />

                            {/* User Info */}
                            <div className="flex items-center gap-3">
                                <div
                                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-lg font-bold ${avatarStyle}`}
                                >
                                    {story.initial}
                                </div>

                                <div className="min-w-0 flex-1">
                                    <h3 className={`truncate text-sm font-bold ${headingColor}`}>
                                        {story.name}
                                    </h3>

                                    <p className={`mt-0.5 text-xs ${mutedColor}`}>
                                        {story.role}
                                    </p>

                                    <p className={`mt-1 text-[11px] ${mutedColor}`}>
                                        {story.location}
                                    </p>
                                </div>

                                <Droplet size={19} className={accentColor} />
                            </div>

                            {/* Hover Bottom Accent */}
                            <div
                                className={`absolute bottom-0 left-6 right-6 h-[3px] rounded-t-full bg-gradient-to-r ${bottomGradient} opacity-0 transition-opacity duration-300 group-hover:opacity-100`}
                            />
                        </motion.div>
                    ))}
                </div>

                {/* Bottom Message */}
                <div className="mt-10 text-center">
                    <p className={`text-sm ${mutedColor}`}>
                        Be someone's reason to smile.{" "}
                        <span
                            className={`bg-gradient-to-r ${testimonialGradient} bg-clip-text font-bold text-transparent`}
                        >
                            Donate blood, save lives.
                        </span>
                    </p>
                </div>
            </div>
        </section>
    );
};

export default DonorStories;
