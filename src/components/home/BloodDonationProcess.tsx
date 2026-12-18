"use client";

import {
  ClipboardList,
  Stethoscope,
  Droplet,
  Coffee,
  Heart,
} from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Registration",
    description:
      "Register with your personal details and complete your donor profile.",
    icon: ClipboardList,
  },
  {
    number: "02",
    title: "Health Screening",
    description:
      "A healthcare professional checks your health to ensure you are eligible to donate.",
    icon: Stethoscope,
  },
  {
    number: "03",
    title: "Blood Donation",
    description:
      "Donate blood safely under the supervision of trained healthcare professionals.",
    icon: Droplet,
  },
  {
    number: "04",
    title: "Rest & Refreshment",
    description:
      "Take some rest, enjoy refreshments and follow the aftercare instructions.",
    icon: Coffee,
  },
];

export default function BloodDonationProcess() {
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Website dark = Section light
  // Website light = Section dark
  const isSectionDark = mounted && theme === "light";

  const colors = {
    background: isSectionDark ? "#211B22" : "#F8F1EF",
    text: isSectionDark ? "#FFFFFF" : "#302832",
    muted: isSectionDark ? "#BBAAB5" : "#857982",
    border: isSectionDark ? "#E8B4B8" : "#991B1B",
    accent: isSectionDark ? "#E8B4B8" : "#991B1B",
    gradient: isSectionDark
      ? "bg-gradient-to-r from-[#B87586] via-[#D58A9B] to-[#E8A8B8]"
      : "bg-gradient-to-r from-[#7F1D1D] via-[#991B1B] to-[#B91C1C]",
    iconGradient: isSectionDark
      ? "bg-gradient-to-br from-[#493747] via-[#76566E] to-[#A87579]"
      : "bg-gradient-to-br from-[#7F1D1D] via-[#991B1B] to-[#B91C1C]",
    line: isSectionDark ? "#D58A9B" : "#991B1B",
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: "easeOut" as const },
    },
  };

  return (
    <section
      id="blood-donation-process"
      style={{
        backgroundColor: colors.background,
        color: colors.text,
      }}
      className="relative overflow-hidden py-12 transition-colors duration-500 md:py-16"
    >
      {/* Background Decoration */}
      <div
        className="pointer-events-none absolute -left-40 top-10 h-80 w-80 rounded-full blur-3xl"
        style={{
          backgroundColor: isSectionDark ? "#A87579" : "#E8B4B8",
          opacity: 0.12,
        }}
      />

      <div
        className="pointer-events-none absolute -right-40 bottom-0 h-80 w-80 rounded-full blur-3xl"
        style={{
          backgroundColor: isSectionDark ? "#493747" : "#A87579",
          opacity: 0.12,
        }}
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="mb-12"
        >
          <div
            className="mb-4 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.15em]"
            style={{ color: colors.accent }}
          >
            <Heart size={16} />
            Give Blood, Give Life
          </div>

          <h2
            className="text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl"
            style={{ color: colors.text }}
          >
            Blood Donation{" "}
            <span
              className={`bg-clip-text text-transparent ${colors.gradient}`}
            >
              Process
            </span>
          </h2>

          <p
            className="mt-4 max-w-xl text-sm leading-7"
            style={{ color: colors.muted }}
          >
            Understand the journey of blood donation and how a simple act can
            help save someone's life.
          </p>
        </motion.div>

        {/* Desktop Timeline */}
        <div className="relative hidden min-h-[340px] lg:block">
          {/* Connecting Arrows */}
          <svg
            className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
            viewBox="0 0 1000 340"
            preserveAspectRatio="none"
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient
                id="timelineGradient"
                x1="0"
                y1="0"
                x2="1000"
                y2="0"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor={isSectionDark ? "#493747" : "#7F1D1D"} />
                <stop
                  offset="0.5"
                  stopColor={isSectionDark ? "#D58A9B" : "#991B1B"}
                />
                <stop
                  offset="1"
                  stopColor={isSectionDark ? "#E8B4B8" : "#B91C1C"}
                />
              </linearGradient>

              <marker
                id="timelineArrow"
                markerWidth="7"
                markerHeight="7"
                refX="5"
                refY="3"
                orient="auto"
              >
                <path
                  d="M0 0 L6 3 L0 6"
                  stroke={colors.line}
                  strokeWidth="1"
                  fill="none"
                />
              </marker>
            </defs>

            {[
              "M125 42 H245 V122 H365",
              "M375 122 H495 V42 H615",
              "M625 42 H745 V122 H865",
            ].map((path, index) => (
              <motion.path
                key={index}
                d={path}
                stroke="url(#timelineGradient)"
                strokeWidth="1.6"
                markerEnd="url(#timelineArrow)"
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{
                  duration: 1.2,
                  delay: index * 0.3,
                  ease: "easeInOut",
                }}
              />
            ))}
          </svg>

          <div className="relative grid grid-cols-4">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isLower = index % 2 !== 0;

              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: isLower ? 35 : -25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    duration: 0.7,
                    delay: index * 0.18,
                    ease: "easeOut",
                  }}
                  className={`relative px-3 ${isLower ? "pt-20" : "pt-0"}`}
                >
                  {/* Icon */}
                  <div className="relative z-10 flex h-[84px] w-full items-center justify-center">
                    <motion.div
                      whileHover={{ scale: 1.12, rotate: 5 }}
                      transition={{ duration: 0.25 }}
                      className="flex h-[68px] w-[68px] items-center justify-center rounded-full border bg-background shadow-sm"
                      style={{ borderColor: `${colors.border}66` }}
                    >
                      <div
                        className={`flex h-[54px] w-[54px] items-center justify-center rounded-full text-white ${colors.iconGradient}`}
                      >
                        <Icon size={27} strokeWidth={1.8} />
                      </div>
                    </motion.div>
                  </div>

                  {/* Text */}
                  <div className="mt-3 max-w-[215px]">
                    <span
                      className="text-xs font-extrabold tracking-widest"
                      style={{ color: colors.accent }}
                    >
                      {step.number}.
                    </span>

                    <h3
                      className="mt-1 text-xl font-extrabold"
                      style={{ color: colors.text }}
                    >
                      {step.title}
                    </h3>

                    <p
                      className="mt-3 text-sm leading-7"
                      style={{ color: colors.muted }}
                    >
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Mobile & Tablet Timeline */}
        <div className="relative space-y-9 lg:hidden">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, x: -25 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                }}
                className="relative flex gap-5"
              >
                {/* Timeline Line */}
                {index !== steps.length - 1 && (
                  <div
                    className="absolute bottom-[-36px] left-[27px] top-[58px] border-l-2 border-dashed"
                    style={{ borderColor: `${colors.line}80` }}
                  />
                )}

                {/* Icon */}
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border bg-background shadow-sm"
                  style={{ borderColor: `${colors.border}66` }}
                >
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-full text-white ${colors.iconGradient}`}
                  >
                    <Icon size={22} strokeWidth={1.8} />
                  </div>
                </motion.div>

                {/* Content */}
                <div className="pt-1">
                  <span
                    className="text-xs font-extrabold tracking-widest"
                    style={{ color: colors.accent }}
                  >
                    {step.number}.
                  </span>

                  <h3
                    className="mt-1 text-lg font-bold"
                    style={{ color: colors.text }}
                  >
                    {step.title}
                  </h3>

                  <p
                    className="mt-2 max-w-lg text-sm leading-7"
                    style={{ color: colors.muted }}
                  >
                    {step.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-12 flex items-start gap-3 border-t pt-6 md:mt-14"
          style={{ borderColor: `${colors.border}55` }}
        >
          <Heart
            size={20}
            className="mt-0.5 shrink-0"
            style={{ color: colors.accent }}
          />

          <p className="text-sm leading-7" style={{ color: colors.muted }}>
            Your safety matters. Always follow the guidance of qualified
            healthcare professionals throughout the donation process.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
