"use client";

import Link from "next/link";
import { useRef, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Droplet,
  Heart,
  Search,
  Users,
  HandHeart,
  MapPin,
  Play,
  Pause,
} from "lucide-react";

const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

const districts = [
  "Bagerhat", "Bandarban", "Barguna", "Barishal", "Bhola",
  "Bogura", "Brahmanbaria", "Chandpur", "Chattogram", "Chuadanga",
  "Cox's Bazar", "Cumilla", "Dhaka", "Dinajpur", "Faridpur",
  "Feni", "Gaibandha", "Gazipur", "Gopalganj", "Habiganj",
  "Jamalpur", "Jashore", "Jhalokati", "Jhenaidah", "Joypurhat",
  "Khagrachhari", "Khulna", "Kishoreganj", "Kurigram", "Kushtia",
  "Lakshmipur", "Lalmonirhat", "Madaripur", "Magura", "Manikganj",
  "Meherpur", "Moulvibazar", "Munshiganj", "Mymensingh", "Naogaon",
  "Narail", "Narayanganj", "Narsingdi", "Natore", "Netrokona",
  "Nilphamari", "Noakhali", "Pabna", "Panchagarh", "Patuakhali",
  "Pirojpur", "Rajbari", "Rajshahi", "Rangamati", "Rangpur",
  "Satkhira", "Shariatpur", "Sherpur", "Sirajganj", "Sunamganj",
  "Sylhet", "Tangail", "Thakurgaon",
];

const stats = [
  { value: "8", label: "Blood Groups", icon: Users },
  { value: "64", label: "Districts", icon: HandHeart },
  { value: "1", label: "Shared Mission", icon: MapPin },
  { value: "∞", label: "Lives to Help", icon: Droplet },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" as const },
  },
};

export default function HeroSection() {
  const router = useRouter();
  const videoRef = useRef<HTMLVideoElement>(null);
  const { theme } = useTheme();

  const [bloodGroup, setBloodGroup] = useState("O+");
  const [district, setDistrict] = useState("");
  const [isPlaying, setIsPlaying] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = !mounted || theme === "dark";

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const params = new URLSearchParams();

    if (bloodGroup) params.set("bloodGroup", bloodGroup);
    if (district) params.set("district", district);

    router.push(`/search?${params.toString()}`);
  };

  const toggleVideo = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      void video.play();
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const selectStyle = isDark
    ? "border-white/10 bg-[#211820]/90 text-white focus:border-primary focus:ring-primary/15"
    : "border-[#991B1B]/20 bg-white text-[#30232D] hover:border-[#991B1B]/40 hover:bg-[#FCE8E8] focus:border-[#991B1B] focus:ring-[#991B1B]/15";

  return (
    <section
      className={`relative isolate min-h-screen overflow-hidden transition-colors duration-500 ${
        isDark ? "bg-[#21151d] text-white" : "bg-[#F8F1EF] text-[#30232D]"
      }`}
    >
      {/* Background Video */}
      <div className="absolute inset-0 -z-20">
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          className={`h-full w-full object-cover object-center transition-all duration-500 ${
            isDark ? "opacity-100" : "opacity-75 saturate-[0.85]"
          }`}
        >
          <source src="/videos/blood-donation.mp4" type="video/mp4" />
        </video>

        {isDark ? (
          <>
            <div className="absolute inset-0 bg-[#21151d]/55" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#21151d]/90 via-[#21151d]/55 to-[#21151d]/20" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#21151d] via-transparent to-[#21151d]/25" />
          </>
        ) : (
          <>
            <div className="absolute inset-0 bg-[#F8F1EF]/25" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#F8F1EF]/80 via-[#F8F1EF]/45 to-[#F8F1EF]/15" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#F8F1EF] via-transparent to-[#F8F1EF]/30" />
          </>
        )}
      </div>

      {/* Decorative Glow */}
      <div className="pointer-events-none absolute -left-40 top-40 -z-10 h-96 w-96 rounded-full bg-primary/15 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-20 -z-10 h-96 w-96 rounded-full bg-primary/10 blur-[120px]" />

      {/* Hero Content */}
      <div className="mx-auto flex min-h-screen max-w-[1400px] flex-col justify-between px-5 pb-8 pt-28 sm:px-8 lg:px-12">

        <div className="grid flex-1 items-center gap-12 py-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:py-16">

          {/* Left Content */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: { staggerChildren: 0.15 },
              },
            }}
            className="max-w-3xl"
          >
            {/* Badge */}
            <motion.div
              variants={fadeUp}
              className={`mb-7 inline-flex items-center gap-3 rounded-full border px-4 py-2.5 text-sm font-semibold backdrop-blur-md ${
                isDark
                  ? "border-[#E8B4B8]/25 bg-[#E8B4B8]/10 text-[#F0B6C5]"
                  : "border-[#991B1B]/20 bg-white/75 text-[#991B1B] shadow-sm"
              }`}
            >
              <Heart size={17} fill="currentColor" />
              Every Drop Counts
            </motion.div>

            {/* Heading */}
            <motion.h1
              variants={fadeUp}
              className={`max-w-3xl text-[40px] font-extrabold leading-[1.08] tracking-[-2px] sm:text-6xl lg:text-[70px] ${
                isDark ? "text-white" : "text-[#30232D]"
              }`}
            >
              Be Someone’s
              <span
                className={`mt-1 block bg-clip-text text-transparent ${
                  isDark
                    ? "bg-gradient-to-r from-[#B87586] via-[#D58A9B] to-[#E8A8B8]"
                    : "bg-gradient-to-r from-[#7F1D1D] via-[#991B1B] to-[#B91C1C]"
                }`}
              >
                Reason to Live.
              </span>
            </motion.h1>

            {/* Description */}
            <motion.p
              variants={fadeUp}
              className={`mt-7 max-w-[600px] text-base leading-8 sm:text-lg ${
                isDark ? "text-white/75" : "text-[#30202A]"
              }`}
            >
              A single blood donation can save a life. Find blood donors,
              request help when you need it, and become someone's lifesaver with
              RedPulse.
            </motion.p>

            {/* Hero Buttons */}
            <motion.div
              variants={fadeUp}
              className="mt-9 flex flex-wrap gap-4"
            >
              <motion.div whileHover={{ y: -4 }} whileTap={{ scale: 0.97 }}>
                <Link
                  href="/search"
                  className={`group inline-flex items-center gap-3 rounded-full px-7 py-4 text-sm font-bold shadow-xl transition-all duration-300 hover:-translate-y-1 ${
                    isDark
                      ? "bg-gradient-to-r from-[#D58A9B] to-[#F0B6C5] text-[#291923] shadow-primary/15 hover:shadow-primary/30"
                      : "bg-gradient-to-r from-[#7F1D1D] via-[#991B1B] to-[#B91C1C] text-white shadow-[#991B1B]/20 hover:shadow-[#991B1B]/30"
                  }`}
                >
                  <Search size={18} />
                  Find Blood Donors
                  <ArrowRight
                    size={18}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>
              </motion.div>

              <motion.div whileHover={{ y: -4 }} whileTap={{ scale: 0.97 }}>
                <Link
                  href="/register"
                  className={`inline-flex items-center gap-3 rounded-full border px-7 py-4 text-sm font-semibold backdrop-blur-md transition-all duration-300 hover:-translate-y-1 ${
                    isDark
                      ? "border-white/35 bg-white/5 text-white hover:border-[#E8B4B8] hover:bg-[#E8B4B8]/10 hover:text-[#F0B6C5]"
                      : "border-[#991B1B]/30 bg-white/70 text-[#7F1D1D] hover:border-[#991B1B]/40 hover:bg-[#FCE8E8] hover:text-[#7F1D1D]"
                  }`}
                >
                  <Heart size={19} />
                  Become a Donor
                </Link>
              </motion.div>
            </motion.div>

            {/* Video Control */}
            <motion.div
              variants={fadeUp}
              className="mt-9 flex items-center gap-4"
            >
              <motion.button
                type="button"
                onClick={toggleVideo}
                aria-label={
                  isPlaying ? "Pause background video" : "Play background video"
                }
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.94 }}
                className={`flex h-14 w-14 items-center justify-center rounded-full border shadow-lg backdrop-blur-md transition-all duration-300 hover:scale-105 ${
                  isDark
                    ? "border-white/30 bg-white/10 text-white hover:border-[#E8B4B8] hover:bg-[#E8B4B8]/20"
                    : "border-[#991B1B]/30 bg-white/70 text-[#991B1B] hover:border-[#991B1B] hover:bg-[#FCE8E8]"
                }`}
              >
                {isPlaying ? (
                  <Pause size={21} fill="currentColor" />
                ) : (
                  <Play size={21} fill="currentColor" />
                )}
              </motion.button>

              <div>
                <p
                  className={`text-sm font-semibold ${
                    isDark ? "text-white" : "text-[#30232D]"
                  }`}
                >
                  {isPlaying ? "Watch Our Mission" : "Video Paused"}
                </p>

                <p
                  className={`mt-1 text-xs ${
                    isDark ? "text-white/55" : "text-[#493747]/85"
                  }`}
                >
                  Every donation makes a difference.
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Search Card */}
          <motion.div
            initial={{ opacity: 0, x: 45, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{
              duration: 0.9,
              delay: 0.35,
              ease: "easeOut",
            }}
            className="relative mx-auto w-full max-w-[430px] lg:ml-auto"
          >
            <div className="absolute -inset-5 rounded-[35px] bg-primary/15 blur-3xl" />

            <motion.div
              whileHover={{ y: -5 }}
              transition={{ duration: 0.3 }}
              className={`relative rounded-[28px] border p-6 shadow-2xl backdrop-blur-2xl transition-all duration-500 sm:p-8 ${
                isDark
                  ? "border-white/15 bg-[#30232D]/80 shadow-black/20"
                  : "border-white/70 bg-white/85 shadow-[#493747]/10"
              }`}
            >
              {/* Card Header */}
              <div className="mb-8 flex items-center gap-4">
                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-2xl border ${
                    isDark
                      ? "border-primary/15 bg-primary/10 text-primary"
                      : "border-[#991B1B]/15 bg-[#991B1B]/10 text-[#991B1B]"
                  }`}
                >
                  <Droplet size={31} strokeWidth={2.1} />
                </div>

                <div>
                  <h2
                    className={`text-xl font-bold sm:text-2xl ${
                      isDark ? "text-white" : "text-[#30232D]"
                    }`}
                  >
                    Find Blood Donors
                  </h2>

                  <p
                    className={`mt-1 text-sm ${
                      isDark ? "text-white/60" : "text-[#493747]/85"
                    }`}
                  >
                    Search for donors near you
                  </p>
                </div>
              </div>

              <form onSubmit={handleSearch} className="space-y-6">
                {/* Blood Group */}
                <div>
                  <label
                    htmlFor="bloodGroup"
                    className={`mb-2.5 block text-sm font-semibold ${
                      isDark ? "text-white" : "text-[#30232D]"
                    }`}
                  >
                    Blood Group
                  </label>

                  <select
                    id="bloodGroup"
                    value={bloodGroup}
                    onChange={(e) => setBloodGroup(e.target.value)}
                    className={`h-[58px] w-full cursor-pointer rounded-2xl border px-4 text-sm outline-none transition-all duration-300 focus:ring-2 ${selectStyle}`}
                  >
                    <option value="">Select blood group</option>

                    {bloodGroups.map((group) => (
                      <option
                        key={group}
                        value={group}
                        className={isDark ? "bg-[#30232D]" : "bg-white"}
                      >
                        {group}
                      </option>
                    ))}
                  </select>
                </div>

                {/* District */}
                <div>
                  <label
                    htmlFor="district"
                    className={`mb-2.5 block text-sm font-semibold ${
                      isDark ? "text-white" : "text-[#30232D]"
                    }`}
                  >
                    District
                  </label>

                  <select
                    id="district"
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    className={`h-[58px] w-full cursor-pointer rounded-2xl border px-4 text-sm outline-none transition-all duration-300 focus:ring-2 ${selectStyle}`}
                  >
                    <option
                      value=""
                      className={isDark ? "bg-[#30232D]" : "bg-white"}
                    >
                      Select District
                    </option>

                    {districts.map((item) => (
                      <option
                        key={item}
                        value={item}
                        className={isDark ? "bg-[#30232D]" : "bg-white"}
                      >
                        {item}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Find Donors Button */}
                <motion.button
                  type="submit"
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.98 }}
                  className={`flex h-[58px] w-full items-center justify-center gap-3 rounded-2xl text-sm font-bold shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl ${
                    isDark
                      ? "bg-gradient-to-r from-[#C77D91] to-[#F0B6C5] text-[#291923] shadow-primary/15 hover:shadow-primary/25"
                      : "bg-gradient-to-r from-[#7F1D1D] via-[#991B1B] to-[#B91C1C] text-white shadow-[#991B1B]/20 hover:shadow-[#991B1B]/30"
                  }`}
                >
                  <Search size={19} />
                  Find Donors
                  <ArrowRight size={17} />
                </motion.button>
              </form>

              <div
                className={`mt-7 flex items-center justify-center gap-2 border-t pt-6 text-xs ${
                  isDark
                    ? "border-white/10 text-white/60"
                    : "border-[#A87579]/15 text-[#493747]/85"
                }`}
              >
                <Heart
                  size={15}
                  className={isDark ? "text-primary" : "text-[#991B1B]"}
                />
                Every donation can save a life.
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Statistics Strip */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0, y: 35 },
            visible: {
              opacity: 1,
              y: 0,
              transition: {
                duration: 0.8,
                delay: 0.8,
                staggerChildren: 0.12,
              },
            },
          }}
          className={`grid grid-cols-2 gap-5 rounded-[25px] border px-5 py-6 shadow-xl backdrop-blur-xl transition-all duration-500 sm:grid-cols-4 sm:px-8 lg:gap-0 lg:px-6 ${
            isDark
              ? "border-white/15 bg-[#30232D]/65 shadow-black/10"
              : "border-white/70 bg-white/65 shadow-[#493747]/5"
          }`}
        >
          {stats.map((stat, index) => {
            const Icon = stat.icon;

            return (
              <motion.div
                key={stat.label}
                variants={fadeUp}
                whileHover={{ y: -5, scale: 1.03 }}
                className={`flex items-center gap-4 ${
                  index !== 0
                    ? isDark
                      ? "lg:border-l lg:border-white/15 lg:pl-8"
                      : "lg:border-l lg:border-[#A87579]/20 lg:pl-8"
                    : ""
                }`}
              >
                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl sm:h-14 sm:w-14 ${
                    isDark
                      ? "bg-primary/10 text-primary"
                      : "bg-[#991B1B]/10 text-[#991B1B]"
                  }`}
                >
                  <Icon size={27} strokeWidth={2.2} />
                </div>

                <div>
                  <h3
                    className={`text-2xl font-extrabold tracking-tight sm:text-3xl ${
                      isDark ? "text-white" : "text-[#30232D]"
                    }`}
                  >
                    {stat.value}
                  </h3>

                  <p
                    className={`mt-1 text-xs sm:text-sm ${
                      isDark ? "text-white/60" : "text-[#493747]/85"
                    }`}
                  >
                    {stat.label}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
