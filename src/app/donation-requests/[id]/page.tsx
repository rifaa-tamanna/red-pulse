"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, usePathname, useRouter } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  CalendarDays,
  Clock,
  Droplet,
  HeartHandshake,
  Hospital,
  LoaderCircle,
  Mail,
  MapPin,
  MessageSquareText,
  UserRound,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { authClient, getAuthHeaders } from "@/lib/auth-client";
import useRole from "@/hooks/useRole";
import { useIsDark } from "@/hooks/useIsDark";

interface DonationDetail {
  _id: string;
  requesterName: string;
  requesterEmail: string;
  recipientName: string;
  recipientDistrict: string;
  recipientUpazila: string;
  hospitalName: string;
  fullAddress: string;
  bloodGroup: string;
  donationDate: string;
  donationTime: string;
  requestMessage: string;
  status: "pending" | "inprogress" | "done" | "canceled";
  donorName?: string;
  donorEmail?: string;
}

export default function DonationRequestDetailsPage() {
  const params = useParams<{ id: string }>();
  const pathname = usePathname();
  const router = useRouter();
  const isDark = useIsDark();
  const { data: session, isPending } = authClient.useSession();
  const { user } = useRole();

  const [donation, setDonation] = useState<DonationDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [confirming, setConfirming] = useState(false);

  useEffect(() => {
    if (!isPending && !session?.user) {
      router.replace(
        `/login?redirect=${encodeURIComponent(pathname || "/donation-requests")}`,
      );
    }
  }, [isPending, session, router, pathname]);

  useEffect(() => {
    if (!session?.user || !params?.id) return;
    let active = true;
    setLoading(true);

    fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/v1/donation-requests/${params.id}`,
      { credentials: "include", headers: getAuthHeaders() },
    )
      .then((res) => res.json())
      .then((result) => {
        if (!active) return;
        if (!result.success) {
          throw new Error(result.message || "Donation request not found");
        }
        setDonation(result.data);
      })
      .catch((error) => {
        if (active) {
          toast.error(
            error instanceof Error
              ? error.message
              : "Failed to load donation request",
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [session, params?.id]);

  const handleConfirmDonate = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!donation) return;

    setConfirming(true);
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/v1/donation-requests/${donation._id}/donate`,
        {
          method: "POST",
          credentials: "include",
          headers: getAuthHeaders(),
        },
      );
      const result = await res.json();

      if (!res.ok || !result.success) {
        throw new Error(result.message || "Failed to confirm donation");
      }

      setDonation(result.data);
      setModalOpen(false);
      toast.success(
        result.message || "Donation confirmed! Status changed to in progress.",
      );
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Something went wrong",
      );
    } finally {
      setConfirming(false);
    }
  };

  const accentClass = isDark ? "text-[#E8B4B8]" : "text-[#991B1B]";

  if (isPending || !session?.user || loading) {
    return (
      <div className="flex min-h-[75vh] items-center justify-center pt-20">
        <LoaderCircle className={`animate-spin ${accentClass}`} size={36} />
      </div>
    );
  }

  if (!donation) {
    return (
      <main className="mx-auto max-w-3xl px-5 pb-20 pt-32 text-center">
        <Droplet className={`mx-auto mb-3 ${accentClass}`} size={40} />
        <h1 className="text-2xl font-bold text-foreground">
          Donation Request Not Found
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          This request may have been deleted or is unavailable.
        </p>
        <Link
          href="/donation-requests"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground"
        >
          <ArrowLeft size={16} />
          Back to Donation Requests
        </Link>
      </main>
    );
  }

  const statusColor =
    donation.status === "done"
      ? "bg-emerald-500/15 text-emerald-500"
      : donation.status === "inprogress"
        ? "bg-sky-500/15 text-sky-500"
        : donation.status === "canceled"
          ? "bg-red-500/15 text-red-500"
          : "bg-amber-500/15 text-amber-500";

  const canDonate =
    donation.status === "pending" && user?.status !== "blocked";

  return (
    <main className="mx-auto min-h-[75vh] max-w-4xl px-5 pb-20 pt-28 sm:px-8">
      <Link
        href="/donation-requests"
        className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground transition hover:text-foreground"
      >
        <ArrowLeft size={16} />
        Back to Donation Requests
      </Link>

      <div className="rounded-2xl border border-border bg-card p-6 text-card-foreground shadow-lg sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border pb-6">
          <div>
            <p className={`text-xs font-bold uppercase tracking-[3px] ${accentClass}`}>
              Blood Donation Details
            </p>
            <h1 className="mt-2 text-2xl font-extrabold sm:text-3xl">
              Recipient: {donation.recipientName}
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Requested by {donation.requesterName} ({donation.requesterEmail})
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <span
              className={`rounded-xl px-3.5 py-1.5 text-sm font-extrabold ${
                isDark
                  ? "bg-[#E8B4B8]/15 text-[#E8B4B8]"
                  : "bg-[#FCE8E8] text-[#991B1B]"
              }`}
            >
              {donation.bloodGroup}
            </span>
            <span
              className={`rounded-full px-3 py-1 text-xs font-bold capitalize ${statusColor}`}
            >
              {donation.status}
            </span>
          </div>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-border bg-muted/30 p-4">
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              <Hospital size={15} className={accentClass} />
              Hospital Name
            </p>
            <p className="mt-1.5 font-semibold text-foreground">
              {donation.hospitalName}
            </p>
          </div>

          <div className="rounded-xl border border-border bg-muted/30 p-4">
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              <MapPin size={15} className={accentClass} />
              Location (District &amp; Upazila)
            </p>
            <p className="mt-1.5 font-semibold text-foreground">
              {donation.recipientDistrict}, {donation.recipientUpazila}
            </p>
          </div>

          <div className="rounded-xl border border-border bg-muted/30 p-4">
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              <CalendarDays size={15} className={accentClass} />
              Donation Date
            </p>
            <p className="mt-1.5 font-semibold text-foreground">
              {donation.donationDate}
            </p>
          </div>

          <div className="rounded-xl border border-border bg-muted/30 p-4">
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              <Clock size={15} className={accentClass} />
              Donation Time
            </p>
            <p className="mt-1.5 font-semibold text-foreground">
              {donation.donationTime}
            </p>
          </div>
        </div>

        <div className="mt-4 rounded-xl border border-border bg-muted/30 p-4">
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            <MapPin size={15} className={accentClass} />
            Full Address Line
          </p>
          <p className="mt-1.5 text-sm font-medium text-foreground">
            {donation.fullAddress}
          </p>
        </div>

        <div className="mt-4 rounded-xl border border-border bg-muted/30 p-4">
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            <MessageSquareText size={15} className={accentClass} />
            Request Message
          </p>
          <p className="mt-1.5 whitespace-pre-line text-sm leading-relaxed text-foreground">
            {donation.requestMessage}
          </p>
        </div>

        {donation.donorName && (
          <div className="mt-4 rounded-xl border border-sky-500/30 bg-sky-500/10 p-4">
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sky-500">
              <HeartHandshake size={15} />
              Committed Donor Information
            </p>
            <p className="mt-1.5 font-semibold text-foreground">
              {donation.donorName}
            </p>
            <p className="text-xs text-muted-foreground">{donation.donorEmail}</p>
          </div>
        )}

        {user?.status === "blocked" && (
          <div className="mt-5 flex items-center gap-2 rounded-xl border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive">
            <AlertTriangle size={18} />
            <span>Your account is blocked and cannot confirm donations.</span>
          </div>
        )}

        {canDonate && (
          <div className="mt-8 flex justify-end border-t border-border pt-6">
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#991B1B] to-[#6B1010] px-7 py-3.5 text-sm font-bold text-white shadow-md transition hover:brightness-110 dark:from-[#D58A9B] dark:to-[#F0B6C5] dark:text-[#493747]"
            >
              <HeartHandshake size={18} />
              Donate
            </button>
          </div>
        )}
      </div>

      {/* Donate Confirmation Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-md rounded-2xl border border-border bg-card p-6 text-card-foreground shadow-2xl">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold">Confirm Blood Donation</h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Confirming will change the request status from{" "}
                  <strong>pending</strong> to <strong>inprogress</strong>.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-1 text-muted-foreground hover:bg-muted"
                aria-label="Close modal"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleConfirmDonate} className="mt-5 space-y-4">
              <div>
                <label className="mb-1.5 block text-sm font-semibold">
                  Donor Name (Read-Only)
                </label>
                <div className="relative">
                  <UserRound
                    size={16}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                  />
                  <input
                    className="w-full rounded-xl border border-border bg-muted/50 py-2.5 pl-10 pr-4 text-sm opacity-80"
                    value={user?.name || session.user.name}
                    readOnly
                    disabled
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-semibold">
                  Donor Email (Read-Only)
                </label>
                <div className="relative">
                  <Mail
                    size={16}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                  />
                  <input
                    className="w-full rounded-xl border border-border bg-muted/50 py-2.5 pl-10 pr-4 text-sm opacity-80"
                    value={session.user.email}
                    readOnly
                    disabled
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  disabled={confirming}
                  onClick={() => setModalOpen(false)}
                  className="rounded-xl border border-border px-4 py-2.5 text-sm font-semibold hover:bg-muted"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={confirming}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#991B1B] to-[#6B1010] px-5 py-2.5 text-sm font-bold text-white shadow-md hover:brightness-110 disabled:opacity-60 dark:from-[#D58A9B] dark:to-[#F0B6C5] dark:text-[#493747]"
                >
                  {confirming && (
                    <LoaderCircle size={15} className="animate-spin" />
                  )}
                  Confirm
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}