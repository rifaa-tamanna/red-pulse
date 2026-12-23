"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Coins,
  Droplet,
  LoaderCircle,
  PlusCircle,
  Users,
} from "lucide-react";
import { toast } from "sonner";
import { getAuthHeaders } from "@/lib/auth-client";
import useRole from "@/hooks/useRole";
import { useIsDark } from "@/hooks/useIsDark";
import DonationRequestsTable, {
  type DonationRequestItem,
} from "@/components/dashboard/DonationRequestsTable";
import AdminCharts, {
  type DashboardStatsData,
} from "@/components/dashboard/AdminCharts";

export default function DashboardPage() {
  const { user, role, isLoading } = useRole();
  const isDark = useIsDark();

  const [recentRequests, setRecentRequests] = useState<DonationRequestItem[]>([]);
  const [loadingRequests, setLoadingRequests] = useState(true);
  const [stats, setStats] = useState<DashboardStatsData | null>(null);
  const [loadingStats, setLoadingStats] = useState(true);

  const isStaff = role === "admin" || role === "volunteer";

  const fetchDonorRecent = useCallback(async () => {
    if (!user || isStaff) {
      setLoadingRequests(false);
      return;
    }
    setLoadingRequests(true);
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/v1/donation-requests/my-requests?page=1&limit=3`,
        { credentials: "include", headers: getAuthHeaders() },
      );
      const result = await res.json();
      if (!res.ok || !result.success) {
        throw new Error(result.message || "Failed to load recent requests");
      }
      setRecentRequests(result.data.items || []);
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to load recent donation requests",
      );
    } finally {
      setLoadingRequests(false);
    }
  }, [user, isStaff]);

  const fetchStaffStats = useCallback(async () => {
    if (!user || !isStaff) {
      setLoadingStats(false);
      return;
    }
    setLoadingStats(true);
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/v1/statistics/dashboard`,
        { credentials: "include", headers: getAuthHeaders() },
      );
      const result = await res.json();
      if (!res.ok || !result.success) {
        throw new Error(result.message || "Failed to load statistics");
      }
      setStats(result.data);
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to load dashboard statistics",
      );
    } finally {
      setLoadingStats(false);
    }
  }, [user, isStaff]);

  useEffect(() => {
    if (!isLoading) {
      void fetchDonorRecent();
      void fetchStaffStats();
    }
  }, [isLoading, fetchDonorRecent, fetchStaffStats]);

  const accentClass = isDark ? "text-[#E8B4B8]" : "text-[#991B1B]";

  if (isLoading) {
    return (
      <div className="flex min-h-[55vh] items-center justify-center">
        <LoaderCircle className={`animate-spin ${accentClass}`} size={34} />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl space-y-8 pb-10">
      {/* Welcome Banner */}
      <section className="flex flex-col justify-between gap-4 rounded-2xl border border-border bg-card p-6 shadow-sm sm:flex-row sm:items-center sm:p-7">
        <div>
          <p className={`text-xs font-bold uppercase tracking-[3px] ${accentClass}`}>
            {role ? `${role} Dashboard` : "Dashboard"}
          </p>
          <h2 className="mt-2 text-2xl font-extrabold text-foreground sm:text-3xl">
            Welcome back, {user?.name || "Donor"}!
          </h2>
          <p className="mt-1.5 text-sm text-muted-foreground">
            {isStaff
              ? "Monitor registered donors, total funding, and blood donation requests across RedPulse."
              : "Track your recent blood donation requests and keep your donor profile updated."}
          </p>
        </div>

        <Link
          href="/dashboard/create-donation-request"
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#991B1B] to-[#6B1010] px-5 py-3 text-sm font-bold text-white shadow-md transition hover:brightness-110 dark:from-[#D58A9B] dark:to-[#F0B6C5] dark:text-[#493747]"
        >
          <PlusCircle size={17} />
          Create Donation Request
        </Link>
      </section>

      {/* Admin & Volunteer Stats + Charts */}
      {isStaff && (
        <div className="space-y-6">
          {loadingStats ? (
            <div className="flex min-h-[30vh] items-center justify-center">
              <LoaderCircle className={`animate-spin ${accentClass}`} size={32} />
            </div>
          ) : stats ? (
            <>
              <div className="grid gap-5 md:grid-cols-3">
                <div className="flex items-center justify-between rounded-2xl border border-border bg-card p-6 shadow-sm">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">
                      Total Users (Donors)
                    </p>
                    <p className="mt-2 text-3xl font-extrabold text-foreground">
                      {stats.totalDonors}
                    </p>
                  </div>
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl ${
                      isDark
                        ? "bg-[#E8B4B8]/15 text-[#E8B4B8]"
                        : "bg-[#FCE8E8] text-[#991B1B]"
                    }`}
                  >
                    <Users size={24} />
                  </div>
                </div>

                <div className="flex items-center justify-between rounded-2xl border border-border bg-card p-6 shadow-sm">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">
                      Total Funding
                    </p>
                    <p className={`mt-2 text-3xl font-extrabold ${accentClass}`}>
                      ৳{stats.totalFunding.toLocaleString("en-BD")}
                    </p>
                  </div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-500">
                    <Coins size={24} />
                  </div>
                </div>

                <div className="flex items-center justify-between rounded-2xl border border-border bg-card p-6 shadow-sm">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">
                      Total Blood Requests
                    </p>
                    <p className="mt-2 text-3xl font-extrabold text-foreground">
                      {stats.totalDonationRequests}
                    </p>
                  </div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-500/15 text-sky-500">
                    <Droplet size={24} />
                  </div>
                </div>
              </div>

              <AdminCharts stats={stats} />
            </>
          ) : null}
        </div>
      )}

      {/* Donor View: Max 3 recent donation requests (hidden if user has 0 requests) */}
      {!isStaff && (
        <>
          {loadingRequests ? (
            <div className="flex min-h-[25vh] items-center justify-center">
              <LoaderCircle className={`animate-spin ${accentClass}`} size={30} />
            </div>
          ) : recentRequests.length > 0 ? (
            <section className="space-y-4">
              <div>
                <h3 className="text-xl font-bold text-foreground">
                  Recent Donation Requests
                </h3>
                <p className="text-sm text-muted-foreground">
                  Showing your 3 most recent blood donation requests.
                </p>
              </div>

              <DonationRequestsTable
                items={recentRequests}
                canEditDelete
                onUpdated={() => void fetchDonorRecent()}
              />

              <div className="flex justify-end">
                <Link
                  href="/dashboard/my-donation-requests"
                  className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-5 py-2.5 text-sm font-bold text-foreground transition hover:bg-muted"
                >
                  View My All Request
                  <ArrowRight size={16} />
                </Link>
              </div>
            </section>
          ) : null}
        </>
      )}
    </div>
  );
}