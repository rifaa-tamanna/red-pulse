"use client";

import { useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Eye,
  Pencil,
  Trash2,
  XCircle,
} from "lucide-react";
import { toast } from "sonner";
import { getAuthHeaders } from "@/lib/auth-client";
import ConfirmModal from "@/components/shared/ConfirmModal";
import { useIsDark } from "@/hooks/useIsDark";

export type DonationStatus = "pending" | "inprogress" | "done" | "canceled";

export interface DonationRequestItem {
  _id: string;
  recipientName: string;
  recipientDistrict: string;
  recipientUpazila: string;
  donationDate: string;
  donationTime: string;
  bloodGroup: string;
  status: DonationStatus;
  donorName?: string;
  donorEmail?: string;
}

interface DonationRequestsTableProps {
  items: DonationRequestItem[];
  canEditDelete?: boolean;
  isStaffView?: boolean;
  onUpdated: () => void;
}

export default function DonationRequestsTable({
  items,
  canEditDelete = true,
  isStaffView = false,
  onUpdated,
}: DonationRequestsTableProps) {
  const isDark = useIsDark();
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<DonationRequestItem | null>(
    null,
  );
  const [deleting, setDeleting] = useState(false);

  const handleStatusChange = async (id: string, status: DonationStatus) => {
    setUpdatingId(id);
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/v1/donation-requests/${id}/status`,
        {
          method: "PATCH",
          credentials: "include",
          headers: { "Content-Type": "application/json", ...getAuthHeaders() },
          body: JSON.stringify({ status }),
        },
      );
      const result = await res.json();
      if (!res.ok || !result.success) {
        throw new Error(result.message || "Failed to update status");
      }
      toast.success(result.message || `Status updated to ${status}`);
      onUpdated();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to update status",
      );
    } finally {
      setUpdatingId(null);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/v1/donation-requests/${deleteTarget._id}`,
        {
          method: "DELETE",
          credentials: "include",
          headers: getAuthHeaders(),
        },
      );
      const result = await res.json();
      if (!res.ok || !result.success) {
        throw new Error(result.message || "Failed to delete donation request");
      }
      toast.success(result.message || "Donation request deleted!");
      setDeleteTarget(null);
      onUpdated();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to delete request",
      );
    } finally {
      setDeleting(false);
    }
  };

  const statusBadge = (status: DonationStatus) => {
    const cls =
      status === "done"
        ? "bg-emerald-500/15 text-emerald-500"
        : status === "inprogress"
          ? "bg-sky-500/15 text-sky-500"
          : status === "canceled"
            ? "bg-red-500/15 text-red-500"
            : "bg-amber-500/15 text-amber-500";
    return (
      <span
        className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-bold capitalize ${cls}`}
      >
        {status}
      </span>
    );
  };

  return (
    <>
      <div className="overflow-x-auto rounded-2xl border border-border bg-card">
        <table className="w-full min-w-[820px] text-left text-sm">
          <thead className="border-b border-border bg-muted/50 text-xs font-bold uppercase tracking-wider text-muted-foreground">
            <tr>
              <th className="px-4 py-3.5">Recipient</th>
              <th className="px-4 py-3.5">Location</th>
              <th className="px-4 py-3.5">Date &amp; Time</th>
              <th className="px-4 py-3.5">Blood Group</th>
              <th className="px-4 py-3.5">Status</th>
              <th className="px-4 py-3.5">Donor Info</th>
              <th className="px-4 py-3.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {items.map((req) => (
              <tr key={req._id} className="transition-colors hover:bg-muted/30">
                <td className="px-4 py-3.5 font-semibold text-foreground">
                  {req.recipientName}
                </td>
                <td className="px-4 py-3.5 text-muted-foreground">
                  {req.recipientDistrict}, {req.recipientUpazila}
                </td>
                <td className="px-4 py-3.5">
                  <div className="text-xs">
                    <p className="font-semibold text-foreground">
                      {req.donationDate}
                    </p>
                    <p className="text-muted-foreground">{req.donationTime}</p>
                  </div>
                </td>
                <td className="px-4 py-3.5">
                  <span
                    className={`inline-flex rounded-lg px-2.5 py-0.5 text-xs font-extrabold ${
                      isDark
                        ? "bg-[#E8B4B8]/15 text-[#E8B4B8]"
                        : "bg-[#FCE8E8] text-[#991B1B]"
                    }`}
                  >
                    {req.bloodGroup}
                  </span>
                </td>
                <td className="px-4 py-3.5">
                  <div className="flex flex-wrap items-center gap-2">
                    {statusBadge(req.status)}

                    {/* Donor buttons shown ONLY while status is inprogress */}
                    {!isStaffView && req.status === "inprogress" && (
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          disabled={updatingId === req._id}
                          onClick={() => void handleStatusChange(req._id, "done")}
                          className="inline-flex items-center gap-1 rounded-lg border border-emerald-500/40 px-2 py-1 text-xs font-semibold text-emerald-500 hover:bg-emerald-500/10 disabled:opacity-50"
                        >
                          <CheckCircle2 size={13} />
                          Done
                        </button>
                        <button
                          type="button"
                          disabled={updatingId === req._id}
                          onClick={() =>
                            void handleStatusChange(req._id, "canceled")
                          }
                          className="inline-flex items-center gap-1 rounded-lg border border-red-500/40 px-2 py-1 text-xs font-semibold text-red-500 hover:bg-red-500/10 disabled:opacity-50"
                        >
                          <XCircle size={13} />
                          Cancel
                        </button>
                      </div>
                    )}

                    {/* Admin & Volunteer status selector */}
                    {isStaffView && (
                      <select
                        value={req.status}
                        disabled={updatingId === req._id}
                        onChange={(e) =>
                          void handleStatusChange(
                            req._id,
                            e.target.value as DonationStatus,
                          )
                        }
                        className="rounded-lg border border-border bg-background px-2 py-1 text-xs outline-none focus:border-primary"
                      >
                        <option value="pending">Pending</option>
                        <option value="inprogress">In Progress</option>
                        <option value="done">Done</option>
                        <option value="canceled">Canceled</option>
                      </select>
                    )}
                  </div>
                </td>
                <td className="px-4 py-3.5 text-xs">
                  {req.status === "inprogress" || req.donorName ? (
                    <div>
                      <p className="font-semibold text-foreground">
                        {req.donorName || "—"}
                      </p>
                      <p className="text-muted-foreground">
                        {req.donorEmail || ""}
                      </p>
                    </div>
                  ) : (
                    <span className="text-muted-foreground">Awaiting donor</span>
                  )}
                </td>
                <td className="px-4 py-3.5 text-right">
                  <div className="inline-flex items-center gap-1.5">
                    <Link
                      href={`/donation-requests/${req._id}`}
                      className="inline-flex items-center gap-1 rounded-lg border border-border px-2.5 py-1.5 text-xs font-semibold text-foreground hover:bg-muted"
                    >
                      <Eye size={13} />
                      View
                    </Link>

                    {canEditDelete && (
                      <>
                        <Link
                          href={`/dashboard/edit-donation-request/${req._id}`}
                          className="inline-flex items-center gap-1 rounded-lg border border-border px-2.5 py-1.5 text-xs font-semibold text-foreground hover:bg-muted"
                        >
                          <Pencil size={13} />
                          Edit
                        </Link>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(req)}
                          className="inline-flex items-center gap-1 rounded-lg bg-destructive/15 px-2.5 py-1.5 text-xs font-semibold text-destructive hover:bg-destructive hover:text-white"
                        >
                          <Trash2 size={13} />
                          Delete
                        </button>
                      </>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Delete Donation Request?"
        description={`Are you sure you want to delete the donation request for "${deleteTarget?.recipientName || ""}"? This action cannot be undone.`}
        isLoading={deleting}
        onConfirm={handleConfirmDelete}
        onClose={() => setDeleteTarget(null)}
      />
    </>
  );
}