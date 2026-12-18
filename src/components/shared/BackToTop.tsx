"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <button
      onClick={scrollToTop}
      aria-label="Back to top"
      title="Back to top"
      className={`fixed bottom-6 right-6 z-50 flex h-12 w-12 items-center justify-center rounded-full
        bg-gradient-to-br from-[#493747] via-[#76566E] to-[#A87579]
        text-white shadow-lg shadow-[#493747]/30
        transition-all duration-300
        hover:-translate-y-1 hover:shadow-xl hover:shadow-[#A87579]/30
        focus:outline-none focus:ring-2 focus:ring-[#E8B4B8] focus:ring-offset-2
        focus:ring-offset-background
        ${
          visible
            ? "translate-y-0 scale-100 opacity-100"
            : "pointer-events-none translate-y-4 scale-90 opacity-0"
        }`}
    >
      <ArrowUp size={21} strokeWidth={2.5} />
    </button>
  );
}
