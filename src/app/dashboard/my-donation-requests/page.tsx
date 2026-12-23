"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  Droplet,
  LoaderCircle,
  PlusCircle,
} from "lucide-react";
import { toast } from "sonner";
import { getAuthHeaders } from "@/lib/auth-client";
import DonationRequestsTable, {
  type DonationRequestItem,
} from "@/components/dashboard/DonationRequestsTable";
import { useIsDark } from "@/hooks/useIsDark";

export default function MyDonationRequestsPage() {
  const isDark = useIsDark();
  const [items, setItems] = useState<DonationRequestItem[]>([]);
  const [statusFilter, setStatusFilter] = useState("all");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);

  const loadRequests = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: String(page),
        limit: "8",
        status: statusFilter,
      });
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/v1/donation-requests/my-requests?${params.toString()}`,
        { credentials: "include", headers: getAuthHeaders() },
      );
      const result = await res.json();
      if (!res.ok || !result.success) {
        throw new Error(result.message || "Failed to load donation requests");
      }
      setItems(result.data.items || []);
      setTotalPages(result.data.totalPages || 1);
      setTotal(result.data.total || 0);
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to load requests",
      );
    } finally {
      setLoading(false);
    }
  }, [statusFilter, page]);

  useEffect(() => {
    void loadRequests();
  }, [loadRequests]);

  const accentClass = isDark ? "text-[#E8B4B8]" : "text-[#991B1B]";

  return (
    <div className="mx-auto max-w-7xl space-y-6 pb-10">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className={`text-xs font-bold uppercase tracking-[3px] ${accentClass}`}>
            My Requests
          </p>
          <h1 className="mt-1 text-2xl font-extrabold text-foreground sm:text-3xl">
            My Donation Requests
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Filter, edit, delete, or update your blood donation requests.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setPage(1);
            }}
            className="rounded-xl border border-border bg-card px-4 py-2.5 text-sm outline-none focus:border-primary"
          >
            <option value="all">All Statuses</option>
            <option value="pending">Pending</option>
            <option value="inprogress">In Progress</option>
            <option value="done">Done</option>
            <option value="canceled">Canceled</option>
          </select>

          <Link
            href="/dashboard/create-donation-request"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#991B1B] to-[#6B1010] px-4 py-2.5 text-sm font-bold text-white shadow-md hover:brightness-110 dark:from-[#D58A9B] dark:to-[#F0B6C5] dark:text-[#493747]"
          >
            <PlusCircle size={16} />
            New Request
          </Link>
        </div>
      </div>

      {loading ? (
        <div className="flex min-h-[35vh] items-center justify-center">
          <LoaderCircle className={`animate-spin ${accentClass}`} size={32} />
        </div>
      ) : items.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border bg-card p-12 text-center">
          <Droplet className={`mx-auto mb-3 ${accentClass}`} size={36} />
          <h2 className="text-lg font-bold text-foreground">
            No Donation Requests Found
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {statusFilter === "all"
              ? "You haven't created any donation requests yet."
              : `No requests found with status "${statusFilter}".`}
          </p>
        </div>
      ) : (
        <>
          <DonationRequestsTable
            items={items}
            canEditDelete
            onUpdated={() => void loadRequests()}
          />

          {totalPages > 1 && (
            <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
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
    </div>
  );
}