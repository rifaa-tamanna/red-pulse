"use client";

import Link from "next/link";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  UserRoundPlus,
  Search,
  HeartHandshake,
  ArrowRight,
  CheckCircle2,
  Droplet,
} from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Register as a Donor",
    description:
      "Create your RedPulse account and complete your profile with your blood group and location.",
    icon: UserRoundPlus,
    link: "/register",
    linkText: "Join as a Donor",
  },
  {
    number: "02",
    title: "Find or Request Blood",
    description:
      "Search for available blood donors by blood group and district, or create a blood request when you need help.",
    icon: Search,
    link: "/search",
    linkText: "Find Donors",
  },
  {
    number: "03",
    title: "Connect & Save Lives",
    description:
      "Connect with donors, respond to urgent requests, and become someone's reason to smile again.",
    icon: HeartHandshake,
    link: "/donation-requests",
    linkText: "View Requests",
  },
];

const headingVariants = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" as const },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 45 },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      delay: index * 0.2,
      ease: "easeOut" as const,
    },
  }),
};

export default function HowItWorks() {
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = !mounted || theme === "dark";

  return (
    <section
      id="how-it-works"
      className={`relative overflow-hidden py-20 transition-colors duration-500 md:py-28 ${
        isDark ? "bg-[#211B22]" : "bg-[#F8F1EF]"
      }`}
    >
      {/* Background Decorations */}
      <motion.div
        initial={{ opacity: 0, scale: 0.7 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2 }}
        className={`pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full blur-3xl ${
          isDark ? "bg-[#E8B4B8]/15" : "bg-[#991B1B]/10"
        }`}
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.7 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, delay: 0.2 }}
        className={`pointer-events-none absolute -right-40 bottom-0 h-80 w-80 rounded-full blur-3xl ${
          isDark ? "bg-[#A87579]/10" : "bg-[#7F1D1D]/10"
        }`}
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          variants={headingVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="mx-auto mb-16 max-w-2xl text-center"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className={`mb-5 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold uppercase tracking-[0.15em] transition-colors duration-300 ${
              isDark
                ? "border-[#E8B4B8]/40 bg-[#E8B4B8]/10 text-[#E8B4B8]"
                : "border-[#991B1B]/20 bg-[#FCE8E8] text-[#991B1B]"
            }`}
          >
            <Droplet
              size={15}
              className={isDark ? "text-[#E8B4B8]" : "text-[#B91C1C]"}
            />
            Simple & Meaningful
          </motion.div>

          {/* Heading */}
          <h2
            className={`text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl ${
              isDark ? "text-[#F8F1EF]" : "text-[#30232D]"
            }`}
          >
            How{" "}
            <span
              className={`bg-clip-text text-transparent ${
                isDark
                  ? "bg-gradient-to-r from-[#B87586] via-[#D58A9B] to-[#E8A8B8]"
                  : "bg-gradient-to-r from-[#7F1D1D] via-[#991B1B] to-[#B91C1C]"
              }`}
            >
              RedPulse
            </span>{" "}
            Works
          </h2>

          {/* Description */}
          <p
            className={`mt-5 text-sm leading-7 sm:text-base ${
              isDark ? "text-[#BBAAB5]" : "text-[#30202A]"
            }`}
          >
            Saving lives doesn't have to be complicated. Follow three simple
            steps and become part of a life-saving community.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-7">
          {/* Connecting Line */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            whileInView={{ scaleX: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeInOut", delay: 0.3 }}
            style={{ transformOrigin: "left" }}
            className={`absolute left-[16%] right-[16%] top-[54px] hidden border-t-2 border-dashed md:block ${
              isDark ? "border-[#E8B4B8]/50" : "border-[#991B1B]/25"
            }`}
          />

          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.div
                key={step.number}
                custom={index}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                whileHover={{ y: -8 }}
                className={`group relative rounded-2xl border p-7 shadow-sm transition-all duration-300 md:p-8 ${
                  isDark
                    ? "border-[#E8B4B8]/25 bg-[#302832] hover:border-[#A87579]/50 hover:shadow-xl hover:shadow-[#493747]/10"
                    : "border-[#991B1B]/15 bg-white shadow-[0_4px_25px_rgba(127,29,29,0.04)] hover:border-[#991B1B]/40 hover:shadow-[0_15px_35px_rgba(127,29,29,0.10)]"
                }`}
              >
                {/* Step Number */}
                <div className="mb-7 flex items-center justify-between">
                  <span
                    className={`text-sm font-extrabold tracking-widest ${
                      isDark ? "text-[#E8B4B8]" : "text-[#991B1B]"
                    }`}
                  >
                    STEP {step.number}
                  </span>

                  <span
                    className={`text-3xl font-extrabold ${
                      isDark ? "text-[#E8B4B8]/25" : "text-[#991B1B]/20"
                    }`}
                  >
                    {step.number}
                  </span>
                </div>

                {/* Icon */}
                <motion.div
                  whileHover={{ scale: 1.12, rotate: 5 }}
                  transition={{ duration: 0.3 }}
                  className={`relative mb-7 flex h-20 w-20 items-center justify-center rounded-2xl text-white shadow-lg transition-all duration-300 ${
                    isDark
                      ? "bg-gradient-to-br from-[#493747] via-[#76566E] to-[#A87579] shadow-[#493747]/20"
                      : "border border-[#991B1B]/10 bg-gradient-to-br from-[#FCE8E8] via-[#FBDDDD] to-[#F8D0D0] text-[#991B1B] shadow-[#991B1B]/10"
                  }`}
                >
                  <Icon size={34} strokeWidth={1.8} />
                </motion.div>

                {/* Content */}
                <h3
                  className={`text-xl font-bold ${
                    isDark ? "text-[#F8F1EF]" : "text-[#30202A]"
                  }`}
                >
                  {step.title}
                </h3>

                <p
                  className={`mt-4 min-h-[84px] text-sm leading-7 ${
                    isDark ? "text-[#BBAAB5]" : "text-[#493747]/80"
                  }`}
                >
                  {step.description}
                </p>

                {/* Link */}
                <Link
                  href={step.link}
                  className={`mt-6 inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-bold transition-all duration-300 hover:gap-3 ${
                    isDark
                      ? "text-[#E8B4B8] hover:bg-[#E8B4B8]/10 hover:text-[#F0B6C5]"
                      : "text-[#991B1B] hover:bg-[#FCE8E8] hover:text-[#7F1D1D]"
                  }`}
                >
                  {step.linkText}

                  <motion.span whileHover={{ x: 5 }} className="flex">
                    <ArrowRight size={16} />
                  </motion.span>
                </Link>

                {/* Bottom Accent */}
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  style={{ transformOrigin: "left" }}
                  className={`absolute bottom-0 left-7 right-7 h-1 rounded-full ${
                    isDark
                      ? "bg-gradient-to-r from-[#493747] via-[#D58A9B] to-[#F0B6C5]"
                      : "bg-gradient-to-r from-[#7F1D1D] via-[#991B1B] to-[#B91C1C]"
                  }`}
                />
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
          whileHover={{ y: -3 }}
          className={`mt-14 flex flex-col items-center justify-between gap-5 rounded-2xl border p-7 text-center shadow-lg transition-all duration-500 sm:flex-row sm:p-9 sm:text-left ${
            isDark
              ? "border-[#E8B4B8]/20 bg-gradient-to-r from-[#493747] via-[#76566E] to-[#A87579] shadow-[#493747]/15"
              : "border-[#991B1B]/10 bg-gradient-to-r from-[#7F1D1D] via-[#991B1B] to-[#B91C1C] shadow-[#991B1B]/15"
          }`}
        >
          <div>
            <div
              className={`flex items-center justify-center gap-2 sm:justify-start ${
                isDark ? "text-[#F0B6C5]" : "text-[#FCE8E8]"
              }`}
            >
              <CheckCircle2 size={18} />

              <span className="text-xs font-bold uppercase tracking-widest">
                Be a Lifesaver
              </span>
            </div>

            <h3 className="mt-3 text-xl font-bold text-white sm:text-2xl">
              Ready to make a difference?
            </h3>

            <p className="mt-2 text-sm leading-6 text-white/75">
              Join RedPulse and become part of something meaningful.
            </p>
          </div>

          {/* CTA Button */}
          <Link
            href="/register"
            className={`inline-flex shrink-0 items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
              isDark
                ? "bg-gradient-to-r from-[#D58A9B] to-[#F0B6C5] text-[#493747]"
                : "bg-gradient-to-r from-[#FCE8E8] to-[#FBD5D5] text-[#7F1D1D] hover:from-white hover:to-[#FCE8E8]"
            }`}
          >
            Get Started
            <ArrowRight size={18} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
