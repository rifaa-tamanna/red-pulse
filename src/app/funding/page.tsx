"use client";

import { Suspense, useCallback, useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  ChevronLeft,
  ChevronRight,
  Coins,
  CreditCard,
  HeartHandshake,
  LoaderCircle,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { authClient, getAuthHeaders } from "@/lib/auth-client";
import useRole from "@/hooks/useRole";
import { useIsDark } from "@/hooks/useIsDark";

interface PaymentItem {
  _id: string;
  userName: string;
  userEmail: string;
  amount: number;
  currency: string;
  transactionId: string;
  status: string;
  fundingDate?: string;
  createdAt: string;
}

const PRESETS = [100, 500, 1000, 2500];

function FundingInner() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const isDark = useIsDark();
  const { data: session, isPending } = authClient.useSession();
  const { user } = useRole();

  const [items, setItems] = useState<PaymentItem[]>([]);
  const [totalFunding, setTotalFunding] = useState(0);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [amount, setAmount] = useState("500");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!isPending && !session?.user) {
      router.replace(
        `/login?redirect=${encodeURIComponent(pathname || "/funding")}`,
      );
    }
  }, [isPending, session, router, pathname]);

  const loadPayments = useCallback(async () => {
    if (!session?.user) return;
    setLoading(true);
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/v1/payments?page=${page}&limit=10`,
        { credentials: "include", headers: getAuthHeaders() },
      );
      const result = await res.json();
      if (!res.ok || !result.success) {
        throw new Error(result.message || "Failed to load funding history");
      }
      setItems(result.data.items || []);
      setTotalFunding(result.data.totalFunding || 0);
      setTotalPages(result.data.totalPages || 1);
      setTotal(result.data.total || 0);
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to load funding records",
      );
    } finally {
      setLoading(false);
    }
  }, [session, page]);

  useEffect(() => {
    void loadPayments();
  }, [loadPayments]);

  useEffect(() => {
    const status = searchParams.get("payment");
    if (status === "success") {
      toast.success("Payment successful! Thank you for supporting RedPulse.", {
        id: "payment-status",
      });
    } else if (status === "failed") {
      toast.error("Payment failed. Please try again.", { id: "payment-status" });
    } else if (status === "cancelled") {
      toast.info("Payment was cancelled.", { id: "payment-status" });
    }
  }, [searchParams]);

  const handleGiveFund = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const numericAmount = Number(amount);
    if (!numericAmount || numericAmount < 10) {
      toast.error("Please enter at least 10 BDT.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/v1/payments/init`,
        {
          method: "POST",
          credentials: "include",
          headers: { "Content-Type": "application/json", ...getAuthHeaders() },
          body: JSON.stringify({ amount: numericAmount }),
        },
      );
      const result = await res.json();
      if (!res.ok || !result.success || !result.data?.gatewayUrl) {
        throw new Error(
          result.message || "Unable to initialize SSLCommerz payment",
        );
      }

      window.location.href = result.data.gatewayUrl;
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Something went wrong",
      );
    } finally {
      setSubmitting(false);
    }
  };

  const accentClass = isDark ? "text-[#E8B4B8]" : "text-[#991B1B]";

  if (isPending || !session?.user) {
    return (
      <div className="flex min-h-[75vh] items-center justify-center pt-20">
        <LoaderCircle className={`animate-spin ${accentClass}`} size={36} />
      </div>
    );
  }

  return (
    <main className="mx-auto min-h-[75vh] max-w-7xl px-5 pb-20 pt-28 sm:px-8 lg:px-12">
      <div className="flex flex-col justify-between gap-6 border-b border-border pb-8 md:flex-row md:items-center">
        <div>
          <p className={`text-sm font-bold uppercase tracking-[3px] ${accentClass}`}>
            Community Funding
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Support RedPulse Operations
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground sm:text-base">
            Contributions help fund emergency blood drives, screening kits, and
            rapid donor coordination across Bangladesh.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-3 rounded-2xl border border-border bg-card px-5 py-3 shadow-sm">
            <Coins className={accentClass} size={24} />
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                Total Funds
              </p>
              <p className="text-xl font-extrabold text-foreground">
                ৳{totalFunding.toLocaleString("en-BD")}
              </p>
            </div>
          </div>

          <button
            type="button"
            disabled={user?.status === "blocked"}
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#991B1B] to-[#6B1010] px-6 py-3.5 text-sm font-bold text-white shadow-md transition hover:brightness-110 disabled:opacity-60 dark:from-[#D58A9B] dark:to-[#F0B6C5] dark:text-[#493747]"
          >
            <HeartHandshake size={18} />
            Give Fund
          </button>
        </div>
      </div>

      {loading ? (
        <div className="flex min-h-[35vh] items-center justify-center">
          <LoaderCircle className={`animate-spin ${accentClass}`} size={34} />
        </div>
      ) : items.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-border bg-card p-12 text-center">
          <Coins className={`mx-auto mb-3 ${accentClass}`} size={38} />
          <h2 className="text-lg font-bold text-foreground">
            No Funding Records Yet
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Be the first to support RedPulse through SSLCommerz.
          </p>
        </div>
      ) : (
        <>
          <div className="mt-8 overflow-x-auto rounded-2xl border border-border bg-card">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="border-b border-border bg-muted/50 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                <tr>
                  <th className="px-5 py-4">#</th>
                  <th className="px-5 py-4">User Name</th>
                  <th className="px-5 py-4">Fund Amount</th>
                  <th className="px-5 py-4">Funding Date</th>
                  <th className="px-5 py-4">Transaction ID</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {items.map((item, idx) => (
                  <tr
                    key={item._id}
                    className="transition-colors hover:bg-muted/30"
                  >
                    <td className="px-5 py-4 text-muted-foreground">
                      {(page - 1) * 10 + idx + 1}
                    </td>
                    <td className="px-5 py-4 font-semibold text-foreground">
                      {item.userName}
                    </td>
                    <td className={`px-5 py-4 font-bold ${accentClass}`}>
                      ৳{Number(item.amount).toLocaleString("en-BD")} {item.currency}
                    </td>
                    <td className="px-5 py-4 text-muted-foreground">
                      {new Date(
                        item.fundingDate || item.createdAt,
                      ).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                    </td>
                    <td className="px-5 py-4 font-mono text-xs text-muted-foreground">
                      {item.transactionId}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {totalPages > 1 && (
            <div className="mt-6 flex flex-col items-center justify-between gap-3 sm:flex-row">
              <p className="text-sm text-muted-foreground">
                Page <span className="font-bold text-foreground">{page}</span> of{" "}
                <span className="font-bold text-foreground">{totalPages}</span> ({total}{" "}
                records)
              </p>
              <div className="flex gap-2">
                <button
                  type="button"
                  disabled={page <= 1}
                  onClick={() => setPage((p) => p - 1)}
                  className="inline-flex items-center gap-1 rounded-xl border border-border bg-card px-4 py-2 text-sm font-semibold disabled:opacity-50"
                >
                  <ChevronLeft size={16} />
                  Previous
                </button>
                <button
                  type="button"
                  disabled={page >= totalPages}
                  onClick={() => setPage((p) => p + 1)}
                  className="inline-flex items-center gap-1 rounded-xl border border-border bg-card px-4 py-2 text-sm font-semibold disabled:opacity-50"
                >
                  Next
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          )}
        </>
      )}

      {/* SSLCommerz Give Fund Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-md rounded-2xl border border-border bg-card p-6 text-card-foreground shadow-2xl">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold">Give Fund to RedPulse</h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Complete your contribution securely through SSLCommerz.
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

            <form onSubmit={handleGiveFund} className="mt-5 space-y-4">
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Quick Amount (BDT)
                </p>
                <div className="grid grid-cols-4 gap-2">
                  {PRESETS.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setAmount(String(preset))}
                      className={`rounded-xl border py-2 text-xs font-bold transition ${
                        Number(amount) === preset
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border bg-background hover:bg-muted"
                      }`}
                    >
                      ৳{preset}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-semibold">
                  Amount (BDT)
                </label>
                <input
                  type="number"
                  min={10}
                  max={500000}
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary"
                  required
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  disabled={submitting}
                  onClick={() => setModalOpen(false)}
                  className="rounded-xl border border-border px-4 py-2.5 text-sm font-semibold hover:bg-muted"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#991B1B] to-[#6B1010] px-5 py-2.5 text-sm font-bold text-white shadow-md hover:brightness-110 disabled:opacity-60 dark:from-[#D58A9B] dark:to-[#F0B6C5] dark:text-[#493747]"
                >
                  {submitting ? (
                    <LoaderCircle size={16} className="animate-spin" />
                  ) : (
                    <CreditCard size={16} />
                  )}
                  Pay with SSLCommerz
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}

export default function FundingPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[75vh] items-center justify-center pt-20">
          <LoaderCircle className="animate-spin text-primary" size={34} />
        </div>
      }
    >
      <FundingInner />
    </Suspense>
  );
}