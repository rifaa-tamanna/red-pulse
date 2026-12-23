
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, HelpCircle } from "lucide-react";
import { useIsDark } from "@/hooks/useIsDark";

const faqs = [
    {
        question: "Who can donate blood?",
        answer:
            "Generally, healthy adults aged 18–60 who meet the required health criteria can donate blood. A medical screening is recommended before donation.",
    },
    {
        question: "How often can I donate blood?",
        answer:
            "For whole blood donation, a common recommendation is to wait at least 3 months between donations. Always follow the advice of the blood donation center.",
    },
    {
        question: "Is blood donation safe?",
        answer:
            "Yes. Blood donation is generally safe when performed by trained professionals using sterile, single-use equipment.",
    },
    {
        question: "How can I request blood through RedPulse?",
        answer:
            "Create an account, go to the Create Donation Request page, fill in the recipient's information, blood group, location, and required date, then submit your request.",
    },
];

const FAQ = () => {
    const isDark = useIsDark();
    const [activeIndex, setActiveIndex] = useState<number | null>(0);

    const sectionBg = isDark ? "bg-[#211B22]" : "bg-[#F8F1EF]";
    const cardBg = isDark ? "bg-[#302832]" : "bg-white";
    const headingColor = isDark ? "text-white" : "text-[#302832]";
    const mutedColor = isDark ? "text-white/60" : "text-[#302832]/70";
    const borderColor = isDark ? "border-white/10" : "border-[#493747]/10";
    const accentColor = isDark ? "text-[#E8B4B8]" : "text-[#991B1B]";

    return (
        <section className={`${sectionBg} py-14 md:py-16 transition-colors duration-300`}>
            <div className="mx-auto max-w-3xl px-5 sm:px-8">

                {/* Heading */}
                <div className="mb-8 text-center">
                    <div className={`mb-3 inline-flex items-center gap-2 rounded-full border ${borderColor} px-3 py-1.5`}>
                        <HelpCircle size={14} className={accentColor} />
                        <span className={`text-[11px] font-semibold uppercase tracking-[0.16em] ${accentColor}`}>
                            FAQs
                        </span>
                    </div>

                    <h2 className={`text-3xl font-extrabold sm:text-4xl ${headingColor}`}>
                        Frequently Asked{" "}
                        <span className="bg-gradient-to-r from-[#7F1D1D] via-[#991B1B] to-[#B91C1C] bg-clip-text text-transparent dark:from-[#B87586] dark:via-[#D58A9B] dark:to-[#E8B4B8]">
                            Questions
                        </span>
                    </h2>

                    <p className={`mt-3 text-sm ${mutedColor}`}>
                        Find quick answers to common blood donation questions.
                    </p>
                </div>

                {/* FAQ Accordion */}
                <div className="space-y-3">
                    {faqs.map((faq, index) => {
                        const isOpen = activeIndex === index;

                        return (
                            <motion.div
                                key={faq.question}
                                initial={{ opacity: 0, y: 12 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.3, delay: index * 0.06 }}
                                className={`overflow-hidden rounded-xl border ${borderColor} ${cardBg}`}
                            >
                                <button
                                    type="button"
                                    onClick={() => setActiveIndex(isOpen ? null : index)}
                                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                                    aria-expanded={isOpen}
                                >
                                    <span className={`text-sm font-semibold ${headingColor}`}>
                                        {faq.question}
                                    </span>

                                    <ChevronDown
                                        size={18}
                                        className={`shrink-0 transition-transform duration-300 ${accentColor} ${isOpen ? "rotate-180" : ""
                                            }`}
                                    />
                                </button>

                                <AnimatePresence initial={false}>
                                    {isOpen && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.25 }}
                                        >
                                            <div className={`border-t ${borderColor} px-5 py-4`}>
                                                <p className={`text-[13px] leading-6 ${mutedColor}`}>
                                                    {faq.answer}
                                                </p>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default FAQ;
