"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  AlertCircle,
  ArrowRight,
  CalendarDays,
  Clock,
  Droplet,
  Hospital,
  MapPin,
  RefreshCw,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { useIsDark } from "@/hooks/useIsDark";

interface FeaturedDonationRequest {
  _id: string;
  recipientName: string;
  recipientDistrict: string;
  recipientUpazila: string;
  hospitalName: string;
  bloodGroup: string;
  donationDate: string;
  donationTime: string;
  status: string;
  createdAt: string;
}

const cardVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      delay: index * 0.07,
      ease: "easeOut" as const,
    },
  }),
};

export default function FeaturedDonationRequests() {
  const router = useRouter();
  const isDark = useIsDark();
  const { data: session } = authClient.useSession();

  const [requests, setRequests] = useState<FeaturedDonationRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchFeatured = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/v1/donation-requests/featured`,
      );
      const result = await res.json();

      if (!res.ok || !result.success) {
        throw new Error(
          result.message || "Failed to load featured donation requests.",
        );
      }

      setRequests(Array.isArray(result.data) ? result.data : []);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to load pending donation requests right now.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchFeatured();
  }, [fetchFeatured]);

  const handleViewDetails = (id: string) => {
    if (!session?.user) {
      router.push(
        `/login?redirect=${encodeURIComponent(`/donation-requests/${id}`)}`,
      );
      return;
    }
    router.push(`/donation-requests/${id}`);
  };

  const formatDate = (value: string) => {
    if (!value) return "—";
    const parsed = new Date(value);
    if (Number.isNaN(parsed.getTime())) return value;
    return parsed.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const accentText = isDark ? "text-[#F0B6C5]" : "text-[#493747]";
  const cardSurface = isDark
    ? "border-[#493747] bg-[#302832] text-[#F8F1EF] hover:border-[#A87579]"
    : "border-[#E8DADC] bg-white text-[#302832] hover:border-[#A87579]";
  const badgeStyle = isDark
    ? "bg-[#E8B4B8]/15 text-[#F0B6C5] ring-1 ring-[#E8B4B8]/30"
    : "bg-[#493747] text-[#F8F1EF]";
  const iconColor = isDark ? "text-[#E8B4B8]" : "text-[#A87579]";

  return (
    <section
      id="featured-requests"
      className={`relative overflow-hidden border-t border-border py-20 transition-colors duration-300 sm:py-24 ${
        isDark ? "bg-[#211B22]" : "bg-[#F8F1EF]"
      }`}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p
            className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[3px] ${accentText}`}
          >
            <Droplet size={14} className={iconColor} />
            Urgent Blood Needs
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Featured Donation Requests
          </h2>
          <p className="mt-3 text-sm leading-7 text-muted-foreground sm:text-base">
            Latest pending blood donation requests from patients who need a
            donor right now. Your response can save a life.
          </p>
        </motion.div>

        {/* Loading Skeletons */}
        {loading && (
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className={`flex h-full flex-col justify-between rounded-2xl border p-6 ${cardSurface}`}
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="w-2/3 space-y-2">
                      <div className="h-3 w-16 animate-pulse rounded bg-muted" />
                      <div className="h-5 w-full animate-pulse rounded bg-muted" />
                    </div>
                    <div className="h-10 w-12 animate-pulse rounded-xl bg-muted" />
                  </div>
                  <div className="space-y-2.5 pt-2">
                    <div className="h-4 w-4/5 animate-pulse rounded bg-muted" />
                    <div className="h-4 w-5/6 animate-pulse rounded bg-muted" />
                    <div className="h-4 w-1/2 animate-pulse rounded bg-muted" />
                    <div className="h-4 w-2/5 animate-pulse rounded bg-muted" />
                  </div>
                </div>
                <div className="mt-6 h-11 w-full animate-pulse rounded-xl bg-muted" />
              </div>
            ))}
          </div>
        )}

        {/* Error State */}
        {!loading && error && (
          <div
            className={`mx-auto mt-12 max-w-xl rounded-2xl border p-8 text-center ${cardSurface}`}
          >
            <AlertCircle className="mx-auto mb-3 text-[#D96A75]" size={36} />
            <h3 className="text-lg font-bold">Could Not Load Requests</h3>
            <p className="mt-2 text-sm text-muted-foreground">{error}</p>
            <button
              type="button"
              onClick={() => void fetchFeatured()}
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#493747] px-5 py-2.5 text-sm font-semibold text-[#F8F1EF] transition hover:opacity-90"
            >
              <RefreshCw size={15} />
              Try Again
            </button>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && requests.length === 0 && (
          <div
            className={`mx-auto mt-12 max-w-xl rounded-2xl border border-dashed p-10 text-center ${cardSurface}`}
          >
            <Droplet className={`mx-auto mb-3 ${iconColor}`} size={36} />
            <h3 className="text-lg font-bold">
              No Pending Donation Requests Right Now
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">
              All recent requests have been fulfilled or are currently in
              progress. Check back soon or explore the full requests page.
            </p>
          </div>
        )}

        {/* Cards Grid */}
        {!loading && !error && requests.length > 0 && (
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {requests.map((req, index) => (
              <motion.article
                key={req._id}
                custom={index}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                className={`group flex h-full flex-col justify-between rounded-2xl border p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${cardSurface}`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                        Recipient
                      </p>
                      <h3 className="mt-1 truncate text-lg font-bold text-foreground">
                        {req.recipientName}
                      </h3>
                    </div>

                    <span
                      className={`inline-flex shrink-0 items-center justify-center rounded-xl px-3 py-1.5 text-sm font-extrabold tracking-wide ${badgeStyle}`}
                    >
                      {req.bloodGroup}
                    </span>
                  </div>

                  <div className="mt-5 space-y-2.5 border-t border-border pt-4 text-sm text-muted-foreground">
                    <p className="flex items-center gap-2.5">
                      <MapPin size={16} className={`shrink-0 ${iconColor}`} />
                      <span className="truncate">
                        {req.recipientDistrict}, {req.recipientUpazila}
                      </span>
                    </p>
                    <p className="flex items-center gap-2.5">
                      <Hospital size={16} className={`shrink-0 ${iconColor}`} />
                      <span className="truncate">{req.hospitalName}</span>
                    </p>
                    <p className="flex items-center gap-2.5">
                      <CalendarDays
                        size={16}
                        className={`shrink-0 ${iconColor}`}
                      />
                      <span>{formatDate(req.donationDate)}</span>
                    </p>
                    <p className="flex items-center gap-2.5">
                      <Clock size={16} className={`shrink-0 ${iconColor}`} />
                      <span>{req.donationTime}</span>
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleViewDetails(req._id)}
                  className={`mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition-all duration-200 ${
                    isDark
                      ? "bg-[#E8B4B8] text-[#302832] hover:bg-[#F0B6C5]"
                      : "bg-[#493747] text-white hover:bg-[#A87579]"
                  }`}
                >
                  View Details
                  <ArrowRight
                    size={16}
                    className="transition-transform duration-200 group-hover:translate-x-0.5"
                  />
                </button>
              </motion.article>
            ))}
          </div>
        )}

        {/* View All Requests CTA */}
        <div className="mt-12 text-center">
          <Link
            href="/donation-requests"
            className={`inline-flex items-center gap-2 rounded-full border px-7 py-3.5 text-sm font-bold transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${
              isDark
                ? "border-[#E8B4B8]/40 bg-[#302832] text-[#F0B6C5] hover:border-[#F0B6C5] hover:bg-[#493747]"
                : "border-[#493747]/25 bg-white text-[#493747] hover:border-[#493747] hover:bg-[#493747] hover:text-white"
            }`}
          >
            View All Requests
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}