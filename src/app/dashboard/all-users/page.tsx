"use client";

import { Suspense, useCallback, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ChevronLeft,
  ChevronRight,
  LoaderCircle,
  MoreVertical,
  Shield,
  ShieldAlert,
  ShieldCheck,
  UserCheck,
  Users,
} from "lucide-react";
import { toast } from "sonner";
import { getAuthHeaders } from "@/lib/auth-client";
import useRole from "@/hooks/useRole";
import { useIsDark } from "@/hooks/useIsDark";

interface UserRow {
  _id: string;
  name: string;
  email: string;
  image?: string;
  bloodGroup?: string;
  role: "donor" | "volunteer" | "admin";
  status: "active" | "blocked";
}

function AllUsersInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const isDark = useIsDark();
  const { user: currentUser, role, isLoading: roleLoading } = useRole();

  const [users, setUsers] = useState<UserRow[]>([]);
  const [statusFilter, setStatusFilter] = useState("all");
  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [actingId, setActingId] = useState<string | null>(null);

  useEffect(() => {
    if (!roleLoading && role && role !== "admin") {
      router.replace("/dashboard");
    }
  }, [roleLoading, role, router]);

  const loadUsers = useCallback(async () => {
    if (role !== "admin") return;
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: String(page),
        limit: "10",
        status: statusFilter,
      });
      if (search.trim()) params.set("search", search.trim());

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/v1/users?${params.toString()}`,
        { credentials: "include", headers: getAuthHeaders() },
      );
      const result = await res.json();
      if (!res.ok || !result.success) {
        throw new Error(result.message || "Failed to fetch users");
      }
      setUsers(result.data.items || []);
      setTotalPages(result.data.totalPages || 1);
      setTotal(result.data.total || 0);
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to load users",
      );
    } finally {
      setLoading(false);
    }
  }, [role, statusFilter, search, page]);

  useEffect(() => {
    void loadUsers();
  }, [loadUsers]);

  const handleStatusUpdate = async (id: string, status: "active" | "blocked") => {
    setActingId(id);
    setOpenMenuId(null);
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/v1/users/${id}/status`,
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
      toast.success(result.message || `User ${status} successfully`);
      void loadUsers();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to update status",
      );
    } finally {
      setActingId(null);
    }
  };

  const handleRoleUpdate = async (
    id: string,
    nextRole: "volunteer" | "admin",
  ) => {
    setActingId(id);
    setOpenMenuId(null);
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/v1/users/${id}/role`,
        {
          method: "PATCH",
          credentials: "include",
          headers: { "Content-Type": "application/json", ...getAuthHeaders() },
          body: JSON.stringify({ role: nextRole }),
        },
      );
      const result = await res.json();
      if (!res.ok || !result.success) {
        throw new Error(result.message || "Failed to update role");
      }
      toast.success(result.message || `Role updated to ${nextRole}`);
      void loadUsers();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to update role",
      );
    } finally {
      setActingId(null);
    }
  };

  const accentClass = isDark ? "text-[#E8B4B8]" : "text-[#991B1B]";

  if (roleLoading || role !== "admin") {
    return (
      <div className="flex min-h-[55vh] items-center justify-center">
        <LoaderCircle className={`animate-spin ${accentClass}`} size={34} />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl space-y-6 pb-10">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className={`text-xs font-bold uppercase tracking-[3px] ${accentClass}`}>
            Admin Management
          </p>
          <h1 className="mt-1 text-2xl font-extrabold text-foreground sm:text-3xl">
            All Users
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Filter users by status, block or unblock accounts, and assign roles.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <input
            type="search"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Search name or email..."
            className="rounded-xl border border-border bg-card px-4 py-2.5 text-sm outline-none focus:border-primary"
          />

          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setPage(1);
            }}
            className="rounded-xl border border-border bg-card px-4 py-2.5 text-sm outline-none focus:border-primary"
          >
            <option value="all">All Statuses</option>
            <option value="active">Active</option>
            <option value="blocked">Blocked</option>
          </select>
        </div>
      </div>

      {loading ? (
        <div className="flex min-h-[35vh] items-center justify-center">
          <LoaderCircle className={`animate-spin ${accentClass}`} size={32} />
        </div>
      ) : users.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border bg-card p-12 text-center">
          <Users className={`mx-auto mb-3 ${accentClass}`} size={36} />
          <h2 className="text-lg font-bold">No Users Found</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            No users match your current filter.
          </p>
        </div>
      ) : (
        <>
          <div className="overflow-x-auto rounded-2xl border border-border bg-card">
            <table className="w-full min-w-[700px] text-left text-sm">
              <thead className="border-b border-border bg-muted/50 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                <tr>
                  <th className="px-5 py-4">User</th>
                  <th className="px-5 py-4">Email</th>
                  <th className="px-5 py-4">Role</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {users.map((u) => {
                  const isSelf = currentUser?._id === u._id;
                  return (
                    <tr key={u._id} className="transition-colors hover:bg-muted/30">
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          {u.image ? (
                            <img
                              src={u.image}
                              alt={u.name}
                              className="h-10 w-10 rounded-full border border-border object-cover"
                            />
                          ) : (
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#493747] font-bold text-white">
                              {u.name.charAt(0).toUpperCase()}
                            </div>
                          )}
                          <div>
                            <p className="font-semibold text-foreground">
                              {u.name}
                            </p>
                            {u.bloodGroup && (
                              <span className={`text-xs font-bold ${accentClass}`}>
                                {u.bloodGroup}
                              </span>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-4 text-muted-foreground">
                        {u.email}
                      </td>
                      <td className="px-5 py-4">
                        <span className="rounded-full bg-primary/15 px-3 py-1 text-xs font-bold capitalize text-primary">
                          {u.role}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-bold capitalize ${
                            u.status === "active"
                              ? "bg-emerald-500/15 text-emerald-500"
                              : "bg-red-500/15 text-red-500"
                          }`}
                        >
                          {u.status}
                        </span>
                      </td>
                      <td className="relative px-5 py-4 text-right">
                        <button
                          type="button"
                          disabled={actingId === u._id}
                          onClick={() =>
                            setOpenMenuId((prev) =>
                              prev === u._id ? null : u._id,
                            )
                          }
                          className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-background hover:bg-muted disabled:opacity-50"
                          aria-label={`Actions for ${u.name}`}
                        >
                          {actingId === u._id ? (
                            <LoaderCircle size={15} className="animate-spin" />
                          ) : (
                            <MoreVertical size={16} />
                          )}
                        </button>

                        {openMenuId === u._id && (
                          <div className="absolute right-5 top-14 z-30 w-48 rounded-xl border border-border bg-popover p-1.5 text-left shadow-xl">
                            {u.status === "active" ? (
                              <button
                                type="button"
                                disabled={isSelf}
                                onClick={() =>
                                  void handleStatusUpdate(u._id, "blocked")
                                }
                                className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold text-destructive hover:bg-destructive/10 disabled:opacity-40"
                              >
                                <ShieldAlert size={14} />
                                Block
                              </button>
                            ) : (
                              <button
                                type="button"
                                onClick={() =>
                                  void handleStatusUpdate(u._id, "active")
                                }
                                className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold text-emerald-500 hover:bg-emerald-500/10"
                              >
                                <ShieldCheck size={14} />
                                Unblock
                              </button>
                            )}

                            {u.role === "donor" && (
                              <button
                                type="button"
                                onClick={() =>
                                  void handleRoleUpdate(u._id, "volunteer")
                                }
                                className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold text-foreground hover:bg-muted"
                              >
                                <UserCheck size={14} className="text-sky-500" />
                                Make Volunteer
                              </button>
                            )}

                            {u.role !== "admin" && (
                              <button
                                type="button"
                                onClick={() =>
                                  void handleRoleUpdate(u._id, "admin")
                                }
                                className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold text-foreground hover:bg-muted"
                              >
                                <Shield size={14} className={accentClass} />
                                Make Admin
                              </button>
                            )}
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {totalPages > 1 && (
            <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
              <p className="text-sm text-muted-foreground">
                Page <span className="font-bold text-foreground">{page}</span> of{" "}
                <span className="font-bold text-foreground">{totalPages}</span> ({total}{" "}
                users)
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

export default function AllUsersPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[55vh] items-center justify-center">
          <LoaderCircle className="animate-spin text-primary" size={32} />
        </div>
      }
    >
      <AllUsersInner />
    </Suspense>
  );
}