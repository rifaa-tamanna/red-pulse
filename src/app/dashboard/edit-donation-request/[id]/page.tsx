"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, LoaderCircle, Save } from "lucide-react";
import { toast } from "sonner";
import { getAuthHeaders } from "@/lib/auth-client";
import useRole from "@/hooks/useRole";
import { useIsDark } from "@/hooks/useIsDark";
import { BLOOD_GROUPS } from "@/lib/auth-validation";
import { districts, getUpazilas } from "@/lib/bd-locations";

export default function EditDonationRequestPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { role, isLoading: roleLoading } = useRole();
  const isDark = useIsDark();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [requester, setRequester] = useState({ name: "", email: "" });

  const [formData, setFormData] = useState({
    recipientName: "",
    recipientDistrict: "",
    recipientUpazila: "",
    hospitalName: "",
    fullAddress: "",
    bloodGroup: "",
    donationDate: "",
    donationTime: "",
    requestMessage: "",
  });

  useEffect(() => {
    if (!roleLoading && role === "volunteer") {
      toast.error("Volunteers are not allowed to edit donation requests.");
      router.replace("/dashboard/all-blood-donation-request");
    }
  }, [roleLoading, role, router]);

  useEffect(() => {
    if (!params?.id) return;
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
          throw new Error(result.message || "Request not found");
        }
        const d = result.data;
        setRequester({ name: d.requesterName, email: d.requesterEmail });
        setFormData({
          recipientName: d.recipientName || "",
          recipientDistrict: d.recipientDistrict || "",
          recipientUpazila: d.recipientUpazila || "",
          hospitalName: d.hospitalName || "",
          fullAddress: d.fullAddress || "",
          bloodGroup: d.bloodGroup || "",
          donationDate: d.donationDate || "",
          donationTime: d.donationTime || "",
          requestMessage: d.requestMessage || "",
        });
      })
      .catch((error) => {
        if (active) {
          toast.error(
            error instanceof Error ? error.message : "Failed to load request",
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [params?.id]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!params?.id) return;

    setSaving(true);
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/v1/donation-requests/${params.id}`,
        {
          method: "PATCH",
          credentials: "include",
          headers: { "Content-Type": "application/json", ...getAuthHeaders() },
          body: JSON.stringify(formData),
        },
      );
      const result = await res.json();
      if (!res.ok || !result.success) {
        throw new Error(result.message || "Failed to update request");
      }
      toast.success("Donation request updated successfully!");
      router.push(
        role === "admin"
          ? "/dashboard/all-blood-donation-request"
          : "/dashboard/my-donation-requests",
      );
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Something went wrong",
      );
    } finally {
      setSaving(false);
    }
  };

  const inputClass = `w-full rounded-xl border px-4 py-3 text-sm outline-none transition focus:ring-2 ${
    isDark
      ? "border-white/10 bg-[#211B22] text-white focus:border-[#E8B4B8] focus:ring-[#E8B4B8]/20"
      : "border-[#991B1B]/15 bg-white text-[#302832] focus:border-[#991B1B] focus:ring-[#991B1B]/10"
  }`;

  const accentClass = isDark ? "text-[#E8B4B8]" : "text-[#991B1B]";

  if (loading || roleLoading) {
    return (
      <div className="flex min-h-[55vh] items-center justify-center">
        <LoaderCircle className={`animate-spin ${accentClass}`} size={34} />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6 pb-10">
      <Link
        href={
          role === "admin"
            ? "/dashboard/all-blood-donation-request"
            : "/dashboard/my-donation-requests"
        }
        className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft size={16} />
        Back
      </Link>

      <div>
        <h1 className="text-2xl font-extrabold text-foreground sm:text-3xl">
          Edit Donation Request
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Update the blood donation request details below.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-5 rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-7"
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-semibold">
              Requester Name
            </label>
            <input
              className={`${inputClass} opacity-70`}
              value={requester.name}
              readOnly
              disabled
            />
          </div>
          <div>
            <label className="mb-2 block text-sm font-semibold">
              Requester Email
            </label>
            <input
              className={`${inputClass} opacity-70`}
              value={requester.email}
              readOnly
              disabled
            />
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-semibold">
              Recipient Name *
            </label>
            <input
              className={inputClass}
              value={formData.recipientName}
              onChange={(e) =>
                setFormData((p) => ({ ...p, recipientName: e.target.value }))
              }
              required
            />
          </div>
          <div>
            <label className="mb-2 block text-sm font-semibold">
              Blood Group *
            </label>
            <select
              className={inputClass}
              value={formData.bloodGroup}
              onChange={(e) =>
                setFormData((p) => ({ ...p, bloodGroup: e.target.value }))
              }
              required
            >
              <option value="">Select blood group</option>
              {BLOOD_GROUPS.map((bg) => (
                <option key={bg} value={bg}>
                  {bg}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-semibold">
              Recipient District *
            </label>
            <select
              className={inputClass}
              value={formData.recipientDistrict}
              onChange={(e) =>
                setFormData((p) => ({
                  ...p,
                  recipientDistrict: e.target.value,
                  recipientUpazila: "",
                }))
              }
              required
            >
              <option value="">Select district</option>
              {districts.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold">
              Recipient Upazila *
            </label>
            <select
              className={inputClass}
              value={formData.recipientUpazila}
              disabled={!formData.recipientDistrict}
              onChange={(e) =>
                setFormData((p) => ({ ...p, recipientUpazila: e.target.value }))
              }
              required
            >
              <option value="">Select upazila</option>
              {getUpazilas(formData.recipientDistrict).map((u) => (
                <option key={u} value={u}>
                  {u}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-semibold">
              Hospital Name *
            </label>
            <input
              className={inputClass}
              value={formData.hospitalName}
              onChange={(e) =>
                setFormData((p) => ({ ...p, hospitalName: e.target.value }))
              }
              required
            />
          </div>
          <div>
            <label className="mb-2 block text-sm font-semibold">
              Full Address *
            </label>
            <input
              className={inputClass}
              value={formData.fullAddress}
              onChange={(e) =>
                setFormData((p) => ({ ...p, fullAddress: e.target.value }))
              }
              required
            />
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-semibold">
              Donation Date *
            </label>
            <input
              type="date"
              className={inputClass}
              value={formData.donationDate}
              onChange={(e) =>
                setFormData((p) => ({ ...p, donationDate: e.target.value }))
              }
              required
            />
          </div>
          <div>
            <label className="mb-2 block text-sm font-semibold">
              Donation Time *
            </label>
            <input
              type="time"
              className={inputClass}
              value={formData.donationTime}
              onChange={(e) =>
                setFormData((p) => ({ ...p, donationTime: e.target.value }))
              }
              required
            />
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold">
            Request Message *
          </label>
          <textarea
            className={`${inputClass} min-h-32 resize-y`}
            value={formData.requestMessage}
            onChange={(e) =>
              setFormData((p) => ({ ...p, requestMessage: e.target.value }))
            }
            required
          />
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#991B1B] to-[#6B1010] px-6 py-3 text-sm font-bold text-white shadow-md hover:brightness-110 disabled:opacity-60 dark:from-[#D58A9B] dark:to-[#F0B6C5] dark:text-[#493747]"
          >
            {saving ? (
              <LoaderCircle size={17} className="animate-spin" />
            ) : (
              <Save size={17} />
            )}
            {saving ? "Updating..." : "Update Donation Request"}
          </button>
        </div>
      </form>
    </div>
  );
}