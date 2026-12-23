"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Clock,
  Droplet,
  LoaderCircle,
  MapPin,
} from "lucide-react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { useIsDark } from "@/hooks/useIsDark";
import { BLOOD_GROUPS } from "@/lib/auth-validation";
import { districts } from "@/lib/bd-locations";

interface PendingRequest {
  _id: string;
  recipientName: string;
  recipientDistrict: string;
  recipientUpazila: string;
  bloodGroup: string;
  donationDate: string;
  donationTime: string;
}

export default function DonationRequestsPage() {
  const router = useRouter();
  const isDark = useIsDark();
  const { data: session } = authClient.useSession();

  const [requests, setRequests] = useState<PendingRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [bloodGroup, setBloodGroup] = useState("all");
  const [district, setDistrict] = useState("all");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    let active = true;
    setLoading(true);

    const params = new URLSearchParams({ page: String(page), limit: "9" });
    if (bloodGroup !== "all") params.set("bloodGroup", bloodGroup);
    if (district !== "all") params.set("district", district);

    fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/v1/donation-requests/public?${params.toString()}`,
    )
      .then((res) => res.json())
      .then((result) => {
        if (!active) return;
        if (!result.success) {
          throw new Error(result.message || "Failed to load requests");
        }
        setRequests(result.data.items || []);
        setTotalPages(result.data.totalPages || 1);
        setTotal(result.data.total || 0);
      })
      .catch((err) => {
        if (active) {
          toast.error(
            err instanceof Error
              ? err.message
              : "Failed to load pending donation requests",
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [bloodGroup, district, page]);

  const handleView = (id: string) => {
    if (!session?.user) {
      router.push(`/login?redirect=${encodeURIComponent(`/donation-requests/${id}`)}`);
      return;
    }
    router.push(`/donation-requests/${id}`);
  };

  const selectClass = `rounded-xl border px-4 py-2.5 text-sm outline-none transition focus:ring-2 ${
    isDark
      ? "border-white/10 bg-[#302832] text-white focus:border-[#E8B4B8] focus:ring-[#E8B4B8]/20"
      : "border-[#991B1B]/15 bg-white text-[#302832] focus:border-[#991B1B] focus:ring-[#991B1B]/10"
  }`;

  const accentClass = isDark ? "text-[#E8B4B8]" : "text-[#991B1B]";

  return (
    <main className="mx-auto min-h-[75vh] max-w-7xl px-5 pb-20 pt-28 sm:px-8 lg:px-12">
      <div className="flex flex-col justify-between gap-6 border-b border-border pb-8 md:flex-row md:items-end">
        <div>
          <p className={`text-sm font-bold uppercase tracking-[3px] ${accentClass}`}>
            Urgent Needs
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Pending Blood Donation Requests
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground sm:text-base">
            These patients are currently awaiting a voluntary blood donor. Click
            View to inspect hospital details and commit to donate.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <select
            className={selectClass}
            value={bloodGroup}
            onChange={(e) => {
              setBloodGroup(e.target.value);
              setPage(1);
            }}
          >
            <option value="all">All Blood Groups</option>
            {BLOOD_GROUPS.map((bg) => (
              <option key={bg} value={bg}>
                {bg}
              </option>
            ))}
          </select>

          <select
            className={selectClass}
            value={district}
            onChange={(e) => {
              setDistrict(e.target.value);
              setPage(1);
            }}
          >
            <option value="all">All Districts</option>
            {districts.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </div>
      </div>

      {loading ? (
        <div className="flex min-h-[40vh] items-center justify-center">
          <LoaderCircle className={`animate-spin ${accentClass}`} size={34} />
        </div>
      ) : requests.length === 0 ? (
        <div className="mt-12 rounded-2xl border border-dashed border-border bg-card p-12 text-center">
          <Droplet className={`mx-auto mb-3 ${accentClass}`} size={38} />
          <h2 className="text-lg font-bold text-foreground">
            No Pending Requests Found
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Try changing your blood group or district filters, or check back
            shortly.
          </p>
        </div>
      ) : (
        <>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {requests.map((req) => (
              <article
                key={req._id}
                className="flex h-full flex-col justify-between rounded-2xl border border-border bg-card p-6 text-card-foreground shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        Recipient
                      </p>
                      <h2 className="mt-1 text-lg font-bold text-foreground">
                        {req.recipientName}
                      </h2>
                    </div>
                    <span
                      className={`rounded-xl px-3 py-1 text-sm font-extrabold ${
                        isDark
                          ? "bg-[#E8B4B8]/15 text-[#E8B4B8]"
                          : "bg-[#FCE8E8] text-[#991B1B]"
                      }`}
                    >
                      {req.bloodGroup}
                    </span>
                  </div>

                  <div className="mt-5 space-y-2.5 text-sm text-muted-foreground">
                    <p className="flex items-center gap-2">
                      <MapPin size={16} className={`shrink-0 ${accentClass}`} />
                      <span>
                        {req.recipientDistrict}, {req.recipientUpazila}
                      </span>
                    </p>
                    <p className="flex items-center gap-2">
                      <CalendarDays size={16} className={`shrink-0 ${accentClass}`} />
                      <span>{req.donationDate}</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <Clock size={16} className={`shrink-0 ${accentClass}`} />
                      <span>{req.donationTime}</span>
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleView(req._id)}
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#991B1B] to-[#6B1010] px-5 py-3 text-sm font-bold text-white shadow-md transition hover:brightness-110 dark:from-[#D58A9B] dark:to-[#F0B6C5] dark:text-[#493747]"
                >
                  View
                  <ArrowRight size={16} />
                </button>
              </article>
            ))}
          </div>

          {totalPages > 1 && (
            <div className="mt-10 flex flex-col items-center justify-between gap-3 sm:flex-row">
              <p className="text-sm text-muted-foreground">
                Page <span className="font-bold text-foreground">{page}</span> of{" "}
                <span className="font-bold text-foreground">{totalPages}</span> ({total}{" "}
                requests)
              </p>
              <div className="flex gap-2">
                <button
                  type="button"
                  disabled={page <= 1}
                  onClick={() => setPage((p) => p - 1)}
                  className="inline-flex items-center gap-1 rounded-xl border border-border bg-card px-4 py-2 text-sm font-semibold transition hover:bg-muted disabled:opacity-50"
                >
                  <ChevronLeft size={16} />
                  Previous
                </button>
                <button
                  type="button"
                  disabled={page >= totalPages}
                  onClick={() => setPage((p) => p + 1)}
                  className="inline-flex items-center gap-1 rounded-xl border border-border bg-card px-4 py-2 text-sm font-semibold transition hover:bg-muted disabled:opacity-50"
                >
                  Next
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </main>
  );
}