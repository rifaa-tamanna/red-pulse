"use client";

import Link from "next/link";
import { Droplet, Mail, Phone, Globe, ArrowUpRight } from "lucide-react";

import { FaGithub, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";

import { motion } from "framer-motion";

const socialLinks = [
  {
    name: "GitHub",
    icon: FaGithub,
    href: "https://github.com/rifaa-tamanna",
  },
  {
    name: "LinkedIn",
    icon: FaLinkedinIn,
    href: "https://www.linkedin.com/in/rifaa-tamanna",
  },
  {
    name: "Twitter",
    icon: FaXTwitter,
    href: "https://x.com/rifaa_tamanna",
  },
  {
    name: "Portfolio",
    icon: Globe,
    href: "https://rifaa-tamanna-portfolio.vercel.app/",
  },
];

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "Find Donor", href: "/search" },
  { name: "Donation Requests", href: "/donation-requests" },
  { name: "About Us", href: "/#about" },
  { name: "Contact", href: "/#contact" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

const Footer = () => {
  return (
    <footer className="relative isolate overflow-hidden bg-[#211B22] text-white">
      {/* Background Image */}
      <div
        className="absolute inset-0 -z-20 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1615461066841-6116e61058f4?q=80&w=2000&auto=format&fit=crop')",
        }}
      />

      {/* Image Overlay */}
      <div className="absolute inset-0 -z-10 bg-[#211B22]/90 dark:bg-[#211B22]/90" />

      {/* Decorative Gradient */}
      <div className="pointer-events-none absolute -left-32 top-20 -z-10 h-72 w-72 rounded-full bg-[#A87579]/20 blur-[100px]" />
      <div className="pointer-events-none absolute -right-32 bottom-0 -z-10 h-72 w-72 rounded-full bg-[#E8B4B8]/10 blur-[100px]" />

      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10 lg:py-20">
        {/* Main Footer Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4"
        >
          {/* Brand Section */}
          <motion.div
            variants={itemVariants}
            className="sm:col-span-2 lg:col-span-2"
          >
            <Link
              href="/"
              className="group/logo inline-flex items-center gap-3"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#E8B4B8] text-[#493747] transition-transform duration-300 group-hover/logo:rotate-12">
                <Droplet size={23} strokeWidth={2.3} />
              </span>

              <span className="flex flex-col">
                <span className="text-[23px] font-extrabold leading-none tracking-tight text-white">
                  Red<span className="text-[#E8B4B8]">Pulse</span>.
                </span>

                <span className="mt-1.5 text-[8px] font-semibold uppercase tracking-[2.6px] text-white/60">
                  Donate. Save. Repeat.
                </span>
              </span>
            </Link>

            <p className="mt-6 max-w-md text-sm leading-7 text-white/70">
              Every drop counts. RedPulse connects blood donors with people in
              need, making blood donation easier, faster, and more accessible.
              Together, we can save lives.
            </p>

            {/* Social Links */}
            <div className="mt-7 flex items-center gap-3">
              {socialLinks.map(({ name, icon: Icon, href }, index) => (
                <motion.div
                  key={name}
                  variants={itemVariants}
                  whileHover={{ y: -5, scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Link
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={name}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white/70 transition-colors duration-300 hover:border-[#E8B4B8] hover:bg-[#E8B4B8] hover:text-[#493747]"
                  >
                    <Icon size={17} />
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={itemVariants}>
            <h3 className="mb-6 text-sm font-bold uppercase tracking-widest text-[#E8B4B8]">
              Quick Links
            </h3>

            <ul className="space-y-4 text-sm text-white/70">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center transition-all duration-300 hover:translate-x-1 hover:text-[#E8B4B8]"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Section */}
          <motion.div variants={itemVariants}>
            <h3 className="mb-6 text-sm font-bold uppercase tracking-widest text-[#E8B4B8]">
              Get In Touch
            </h3>

            <ul className="space-y-5 text-sm text-white/70">
              {/* Email */}
              <li className="flex items-start gap-3">
                <Mail size={18} className="mt-0.5 shrink-0 text-[#E8B4B8]" />

                <a
                  href="mailto:rifa.tamanna8853@gmail.com"
                  className="break-all transition-colors hover:text-[#E8B4B8]"
                >
                  rifa.tamanna8853@gmail.com
                </a>
              </li>

              {/* Phone */}
              <li className="flex items-center gap-3">
                <Phone size={18} className="shrink-0 text-[#E8B4B8]" />

                <a
                  href="tel:+8801700000000"
                  className="transition-colors hover:text-[#E8B4B8]"
                >
                  +880 1700-000000
                </a>
              </li>
            </ul>

            {/* CTA */}
            <motion.div
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.97 }}
              className="mt-7 inline-block"
            >
              <Link
                href="/search"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#D58A9B] to-[#F0B6C5] px-5 py-3 text-xs font-bold text-[#493747] shadow-lg shadow-[#D58A9B]/10 transition-shadow hover:shadow-[#D58A9B]/30"
              >
                Become a Donor
                <ArrowUpRight size={15} />
              </Link>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Bottom Footer */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/15 pt-7 text-center text-xs text-white/50 sm:flex-row sm:text-left"
        >
          <p>© {new Date().getFullYear()} RedPulse. All rights reserved.</p>

          <p>
            Made with <span className="text-[#E8B4B8]">♥</span> to save lives.
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
