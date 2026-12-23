"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  LoaderCircle,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { toast } from "sonner";
import { useIsDark } from "@/hooks/useIsDark";

export default function ContactSection() {
  const isDark = useIsDark();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (
      formData.name.trim().length < 2 ||
      !formData.email.trim() ||
      formData.subject.trim().length < 3 ||
      formData.message.trim().length < 10
    ) {
      toast.error("Please fill in all required fields with valid details.");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/v1/contacts`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        },
      );

      const result = await res.json();
      if (!res.ok || !result.success) {
        throw new Error(result.message || "Failed to send message.");
      }

      toast.success(
        result.message || "Message sent! Our team will respond shortly.",
      );
      setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Something went wrong.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass = `w-full rounded-xl border px-4 py-3 text-sm outline-none transition focus:ring-2 ${
    isDark
      ? "border-white/10 bg-[#211B22] text-white placeholder:text-white/35 focus:border-[#E8B4B8] focus:ring-[#E8B4B8]/20"
      : "border-[#991B1B]/15 bg-white text-[#302832] placeholder:text-[#857982] focus:border-[#991B1B] focus:ring-[#991B1B]/10"
  }`;

  const cardClass = `rounded-2xl border p-6 sm:p-8 ${
    isDark
      ? "border-white/10 bg-[#302832]"
      : "border-[#991B1B]/10 bg-white shadow-sm"
  }`;

  const accentClass = isDark ? "text-[#E8B4B8]" : "text-[#991B1B]";

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-border bg-background py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="space-y-6 lg:col-span-5"
          >
            <p className={`text-sm font-bold uppercase tracking-[3px] ${accentClass}`}>
              Contact Us
            </p>
            <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              Need Urgent Blood Coordination?
            </h2>
            <p className="text-sm leading-7 text-muted-foreground sm:text-base">
              Reach out to the RedPulse team for emergency blood requests,
              donor drives, or volunteer collaboration. Every message goes
              directly to our coordination desk.
            </p>

            <div className="space-y-4 pt-2">
              <div className={`${cardClass} flex items-center gap-4 p-4 sm:p-5`}>
                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${
                    isDark
                      ? "bg-[#E8B4B8]/15 text-[#E8B4B8]"
                      : "bg-[#FCE8E8] text-[#991B1B]"
                  }`}
                >
                  <Phone size={20} />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Emergency Helpline
                  </p>
                  <a
                    href="tel:+8801700000000"
                    className="mt-0.5 block text-base font-bold text-foreground hover:text-primary"
                  >
                    +880 1700-000000
                  </a>
                </div>
              </div>

              <div className={`${cardClass} flex items-center gap-4 p-4 sm:p-5`}>
                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${
                    isDark
                      ? "bg-[#E8B4B8]/15 text-[#E8B4B8]"
                      : "bg-[#FCE8E8] text-[#991B1B]"
                  }`}
                >
                  <Mail size={20} />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Email Support
                  </p>
                  <a
                    href="mailto:rifa.tamanna8853@gmail.com"
                    className="mt-0.5 block truncate text-sm font-bold text-foreground hover:text-primary"
                  >
                    rifa.tamanna8853@gmail.com
                  </a>
                </div>
              </div>

              <div className={`${cardClass} flex items-center gap-4 p-4 sm:p-5`}>
                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${
                    isDark
                      ? "bg-[#E8B4B8]/15 text-[#E8B4B8]"
                      : "bg-[#FCE8E8] text-[#991B1B]"
                  }`}
                >
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Location
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-foreground">
                    Dhaka, Bangladesh
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <form onSubmit={handleSubmit} className={`${cardClass} space-y-5`}>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-foreground">
                    Full Name *
                  </label>
                  <input
                    className={inputClass}
                    placeholder="Your full name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData((p) => ({ ...p, name: e.target.value }))
                    }
                    required
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-semibold text-foreground">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    className={inputClass}
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData((p) => ({ ...p, email: e.target.value }))
                    }
                    required
                  />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-foreground">
                    Phone Number
                  </label>
                  <input
                    className={inputClass}
                    placeholder="+880 1XXX-XXXXXX"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData((p) => ({ ...p, phone: e.target.value }))
                    }
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-semibold text-foreground">
                    Subject *
                  </label>
                  <input
                    className={inputClass}
                    placeholder="How can we help?"
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData((p) => ({ ...p, subject: e.target.value }))
                    }
                    required
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-foreground">
                  Message *
                </label>
                <textarea
                  className={`${inputClass} min-h-32 resize-y`}
                  placeholder="Write your message here (at least 10 characters)..."
                  value={formData.message}
                  onChange={(e) =>
                    setFormData((p) => ({ ...p, message: e.target.value }))
                  }
                  required
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#991B1B] to-[#6B1010] px-7 py-3.5 text-sm font-bold text-white shadow-md transition hover:brightness-110 disabled:opacity-60 dark:from-[#D58A9B] dark:to-[#F0B6C5] dark:text-[#493747]"
              >
                {isSubmitting ? (
                  <LoaderCircle size={17} className="animate-spin" />
                ) : (
                  <Send size={17} />
                )}
                {isSubmitting ? "Sending..." : "Send Message"}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}