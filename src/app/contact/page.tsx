
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
    Mail,
    Phone,
    MapPin,
    Send,
    MessageCircle,
    Heart,
    Clock,
} from "lucide-react";
import { useIsDark } from "@/hooks/useIsDark";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa6";

const ContactPage = () => {
    const isDark = useIsDark();
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: "",
    });

    const sectionBg = isDark ? "bg-[#211B22]" : "bg-[#F8F1EF]";
    const cardBg = isDark ? "bg-[#302832]" : "bg-white";
    const headingColor = isDark ? "text-white" : "text-[#302832]";
    const mutedColor = isDark ? "text-white/60" : "text-[#302832]/65";
    const borderColor = isDark ? "border-white/10" : "border-[#493747]/10";
    const accentColor = isDark ? "text-[#E8B4B8]" : "text-[#991B1B]";

    const gradientText = isDark
        ? "from-[#B87586] via-[#D58A9B] to-[#E8B4B8]"
        : "from-[#7F1D1D] via-[#991B1B] to-[#B91C1C]";

    const inputStyle = `w-full rounded-xl border ${borderColor} ${isDark
        ? "bg-[#211B22] text-white placeholder:text-white/30"
        : "bg-[#F8F1EF] text-[#302832] placeholder:text-[#302832]/40"
        } px-4 py-3 text-sm outline-none transition-all duration-200 focus:border-[#A87579] focus:ring-2 focus:ring-[#A87579]/15`;

    const contactInfo = [
        {
            icon: Mail,
            title: "Email Us",
            value: "support@redpulse.com",
            href: "mailto:support@redpulse.com",
            description: "Send us your questions anytime.",
        },
        {
            icon: Phone,
            title: "Call Us",
            value: "+880 1XXXXXXXXX",
            href: "tel:+8801XXXXXXXXX",
            description: "Available during support hours.",
        },
        {
            icon: MapPin,
            title: "Our Office",
            value: "Your Office Address, Bangladesh",
            href: null,
            description: "Visit us at our office location.",
        },
    ];

    const socialLinks = [
        {
            icon: FaFacebookF,
            name: "Facebook",
            href: "https://facebook.com/",
        },
        {
            icon: FaInstagram,
            name: "Instagram",
            href: "https://instagram.com/",
        },
        {
            icon: FaLinkedinIn,
            name: "LinkedIn",
            href: "https://linkedin.com/",
        },
    ];
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        // Connect this form to your backend contact API to send messages.
        alert("Contact form UI is ready. Connect the backend API to send messages.");
    };

    return (
        <main className={`${sectionBg} min-h-screen overflow-hidden transition-colors duration-300`}>

            {/* ================= CONTACT HERO ================= */}
            <section className="relative px-5 pb-12 pt-28 sm:px-8 md:pt-36">
                <div className="pointer-events-none absolute -right-32 top-10 h-80 w-80 rounded-full bg-[#D58A9B]/10 blur-3xl" />

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="relative mx-auto max-w-3xl text-center"
                >
                    <div className={`mb-5 inline-flex items-center gap-2 rounded-full border ${borderColor} px-4 py-2`}>
                        <MessageCircle size={15} className={accentColor} />
                        <span className={`text-xs font-semibold uppercase tracking-[0.16em] ${accentColor}`}>
                            Contact RedPulse
                        </span>
                    </div>

                    <h1 className={`text-4xl font-extrabold leading-tight sm:text-5xl md:text-6xl ${headingColor}`}>
                        Let's Start a{" "}
                        <span className={`bg-gradient-to-r ${gradientText} bg-clip-text text-transparent`}>
                            Conversation.
                        </span>
                    </h1>

                    <p className={`mx-auto mt-5 max-w-2xl text-sm leading-7 sm:text-base ${mutedColor}`}>
                        Have a question, suggestion, or need assistance? We are here to
                        help. Reach out to us and let's make a difference together.
                    </p>
                </motion.div>
            </section>

            {/* ================= GET IN TOUCH ================= */}
            <section className="px-5 py-10 sm:px-8 md:py-14">
                <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-5">

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: -25 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className={`rounded-3xl border ${borderColor} ${cardBg} p-6 shadow-sm sm:p-8 lg:col-span-3`}
                    >
                        <div className="mb-7">
                            <span className={`text-xs font-bold uppercase tracking-[0.16em] ${accentColor}`}>
                                Get in Touch
                            </span>

                            <h2 className={`mt-2 text-2xl font-extrabold sm:text-3xl ${headingColor}`}>
                                Send Us a Message
                            </h2>

                            <p className={`mt-2 text-sm ${mutedColor}`}>
                                Fill out the form below and let us know how we can help.
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-5">

                            {/* Name & Email */}
                            <div className="grid gap-5 sm:grid-cols-2">
                                <div>
                                    <label className={`mb-2 block text-sm font-semibold ${headingColor}`}>
                                        Your Name
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        placeholder="Enter your name"
                                        value={formData.name}
                                        onChange={(e) =>
                                            setFormData({ ...formData, name: e.target.value })
                                        }
                                        className={inputStyle}
                                    />
                                </div>

                                <div>
                                    <label className={`mb-2 block text-sm font-semibold ${headingColor}`}>
                                        Email Address
                                    </label>
                                    <input
                                        type="email"
                                        required
                                        placeholder="Enter your email"
                                        value={formData.email}
                                        onChange={(e) =>
                                            setFormData({ ...formData, email: e.target.value })
                                        }
                                        className={inputStyle}
                                    />
                                </div>
                            </div>

                            {/* Subject */}
                            <div>
                                <label className={`mb-2 block text-sm font-semibold ${headingColor}`}>
                                    Subject
                                </label>
                                <input
                                    type="text"
                                    required
                                    placeholder="What is this about?"
                                    value={formData.subject}
                                    onChange={(e) =>
                                        setFormData({ ...formData, subject: e.target.value })
                                    }
                                    className={inputStyle}
                                />
                            </div>

                            {/* Message */}
                            <div>
                                <label className={`mb-2 block text-sm font-semibold ${headingColor}`}>
                                    Your Message
                                </label>
                                <textarea
                                    required
                                    rows={5}
                                    placeholder="Write your message here..."
                                    value={formData.message}
                                    onChange={(e) =>
                                        setFormData({ ...formData, message: e.target.value })
                                    }
                                    className={`${inputStyle} resize-none`}
                                />
                            </div>

                            {/* Submit Button */}
                            <button
                                type="submit"
                                className={`group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r ${gradientText} px-6 py-3.5 text-sm font-bold text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl`}
                            >
                                Send Message
                                <Send size={16} className="transition-transform group-hover:translate-x-1" />
                            </button>
                        </form>
                    </motion.div>

                    {/* Contact Information */}
                    <motion.div
                        initial={{ opacity: 0, x: 25 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="space-y-5 lg:col-span-2"
                    >
                        <div className={`rounded-3xl border ${borderColor} ${cardBg} p-6 sm:p-7`}>
                            <span className={`text-xs font-bold uppercase tracking-[0.16em] ${accentColor}`}>
                                Contact Information
                            </span>

                            <h2 className={`mt-2 text-2xl font-extrabold ${headingColor}`}>
                                We'd Love to Hear From You
                            </h2>

                            <p className={`mt-3 text-sm leading-6 ${mutedColor}`}>
                                Get in touch with our team through any of the following channels.
                            </p>

                            <div className="mt-7 space-y-6">
                                {contactInfo.map((item) => (
                                    <div key={item.title} className="flex items-start gap-4">
                                        <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${isDark ? "bg-[#493747]" : "bg-[#FCE7E7]"}`}>
                                            <item.icon size={20} className={accentColor} />
                                        </div>

                                        <div className="min-w-0">
                                            <h3 className={`text-sm font-bold ${headingColor}`}>
                                                {item.title}
                                            </h3>

                                            {item.href ? (
                                                <a
                                                    href={item.href}
                                                    className={`mt-1 block break-all text-sm font-semibold ${accentColor} hover:underline`}
                                                >
                                                    {item.value}
                                                </a>
                                            ) : (
                                                <p className={`mt-1 text-sm font-semibold ${headingColor}`}>
                                                    {item.value}
                                                </p>
                                            )}

                                            <p className={`mt-1 text-xs ${mutedColor}`}>
                                                {item.description}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className={`my-7 border-t ${borderColor}`} />

                            {/* Support Hours */}
                            <div className="flex items-center gap-3">
                                <Clock size={19} className={accentColor} />
                                <div>
                                    <h3 className={`text-sm font-bold ${headingColor}`}>
                                        Support Hours
                                    </h3>
                                    <p className={`mt-1 text-xs ${mutedColor}`}>
                                        Add your support availability here.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Social Media */}
                        <div className={`rounded-3xl border ${borderColor} ${cardBg} p-6 sm:p-7`}>
                            <h3 className={`text-base font-bold ${headingColor}`}>
                                Follow Us
                            </h3>

                            <p className={`mt-2 text-xs ${mutedColor}`}>
                                Stay connected with the RedPulse community.
                            </p>

                            <div className="mt-5 flex gap-3">
                                {socialLinks.map((social) => (
                                    <a
                                        key={social.name}
                                        href={social.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={social.name}
                                        className={`flex h-11 w-11 items-center justify-center rounded-xl border ${borderColor} ${mutedColor} transition-all duration-300 hover:-translate-y-1 hover:border-[#A87579] hover:text-[#D58A9B]`}
                                    >
                                        <social.icon size={19} />
                                    </a>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* ================= BOTTOM MESSAGE ================= */}
            <section className="px-5 pb-16 pt-5 sm:px-8">
                <div className="mx-auto max-w-7xl">
                    <div className={`rounded-2xl border ${borderColor} p-6 text-center sm:p-8`}>
                        <Heart size={25} className={`mx-auto mb-3 ${accentColor}`} />

                        <h3 className={`text-xl font-extrabold ${headingColor}`}>
                            Together, We Can Save More Lives.
                        </h3>

                        <p className={`mt-2 text-sm ${mutedColor}`}>
                            Every connection brings hope. Every donation makes a difference.
                        </p>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default ContactPage;
