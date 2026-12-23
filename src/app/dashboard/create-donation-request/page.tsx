"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  UserRound,
  Mail,
  MapPin,
  Droplet,
  CalendarDays,
  Clock,
  Hospital,
  FileText,
  LoaderCircle,
  Send,
} from "lucide-react";
import { toast } from "sonner";

import { getAuthHeaders } from "@/lib/auth-client";
import useRole from "@/hooks/useRole";
import { useIsDark } from "@/hooks/useIsDark";
import { BLOOD_GROUPS } from "@/lib/auth-validation";
import { districts, getUpazilas } from "@/lib/bd-locations";

export default function CreateDonationRequestPage() {
  const { user, isLoading, hasSession } = useRole();
  const isDark = useIsDark();
  const router = useRouter();

  const [isSubmitting, setIsSubmitting] = useState(false);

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

  const updateField = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
      ...(field === "recipientDistrict" ? { recipientUpazila: "" } : {}),
    }));
  };

  const inputClass = `w-full rounded-xl border px-4 py-3 text-sm outline-none transition focus:ring-2 ${
    isDark
      ? "border-white/10 bg-[#211B22] text-white focus:border-[#E8B4B8] focus:ring-[#E8B4B8]/20"
      : "border-[#991B1B]/15 bg-white text-[#302832] focus:border-[#991B1B] focus:ring-[#991B1B]/10"
  }`;

  const labelClass = `mb-2 block text-sm font-semibold ${
    isDark ? "text-white/80" : "text-[#493747]"
  }`;

  const cardClass = `rounded-2xl border p-5 sm:p-7 ${
    isDark
      ? "border-white/10 bg-[#302832]"
      : "border-[#991B1B]/10 bg-white shadow-sm"
  }`;

  const accentClass = isDark ? "text-[#E8B4B8]" : "text-[#991B1B]";

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (user?.status !== "active") {
      toast.error("Only active users can create donation requests.");
      return;
    }

    if (
      !formData.recipientName.trim() ||
      !formData.recipientDistrict ||
      !formData.recipientUpazila ||
      !formData.hospitalName.trim() ||
      !formData.fullAddress.trim() ||
      !formData.bloodGroup ||
      !formData.donationDate ||
      !formData.donationTime ||
      !formData.requestMessage.trim()
    ) {
      toast.error("Please fill in all required fields.");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/v1/donation-requests`,
        {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
            ...getAuthHeaders(),
          },
          body: JSON.stringify(formData),
        },
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to create donation request.");
      }

      toast.success("Donation request created successfully!");

      setFormData({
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

      router.push("/dashboard/my-donation-requests");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Something went wrong.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <LoaderCircle className={`animate-spin ${accentClass}`} size={32} />
      </div>
    );
  }

  if (!hasSession || !user) {
    return (
      <div className="py-20 text-center">
        <UserRound className="mx-auto mb-4" size={40} />
        <h2 className="text-xl font-bold">Please Login</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Login to create a donation request.
        </p>
      </div>
    );
  }

  if (user.status === "blocked") {
    return (
      <div className="py-20 text-center">
        <h2 className="text-xl font-bold text-red-500">Account Blocked</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Your account is blocked. You cannot create donation requests.
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6 pb-10">
      {/* Heading */}
      <div>
        <p className={`text-sm font-semibold ${accentClass}`}>
          DONATION REQUEST
        </p>
        <h1 className="mt-2 text-2xl font-extrabold sm:text-3xl">
          Create Donation Request
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Provide the details below to request blood from donors.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Requester Information */}
        <section className={cardClass}>
          <div className="mb-6">
            <h2 className="text-lg font-bold">Requester Information</h2>
            <p className="mt-1 text-xs text-muted-foreground">
              Your account information is automatically added.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className={labelClass}>Requester Name</label>
              <div className="relative">
                <UserRound
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                  size={17}
                />
                <input
                  className={`${inputClass} pl-10 opacity-70`}
                  value={user.name || ""}
                  readOnly
                  disabled
                />
              </div>
            </div>

            <div>
              <label className={labelClass}>Requester Email</label>
              <div className="relative">
                <Mail
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                  size={17}
                />
                <input
                  className={`${inputClass} pl-10 opacity-70`}
                  value={user.email || ""}
                  readOnly
                  disabled
                />
              </div>
            </div>
          </div>
        </section>

        {/* Recipient Information */}
        <section className={cardClass}>
          <div className="mb-6">
            <h2 className="text-lg font-bold">Recipient Information</h2>
            <p className="mt-1 text-xs text-muted-foreground">
              Enter the information of the person who needs blood.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className={labelClass}>Recipient Name *</label>
              <input
                className={inputClass}
                placeholder="Enter recipient name"
                value={formData.recipientName}
                onChange={(e) => updateField("recipientName", e.target.value)}
                required
              />
            </div>

            <div>
              <label className={labelClass}>Blood Group *</label>
              <div className="relative">
                <Droplet
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                  size={17}
                />
                <select
                  className={`${inputClass} pl-10`}
                  value={formData.bloodGroup}
                  onChange={(e) => updateField("bloodGroup", e.target.value)}
                  required
                >
                  <option value="">Select blood group</option>
                  {BLOOD_GROUPS.map((group) => (
                    <option key={group} value={group}>
                      {group}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className={labelClass}>Recipient District *</label>
              <div className="relative">
                <MapPin
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                  size={17}
                />
                <select
                  className={`${inputClass} pl-10`}
                  value={formData.recipientDistrict}
                  onChange={(e) =>
                    updateField("recipientDistrict", e.target.value)
                  }
                  required
                >
                  <option value="">Select district</option>
                  {districts.map((district) => (
                    <option key={district} value={district}>
                      {district}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className={labelClass}>Recipient Upazila *</label>
              <select
                className={inputClass}
                value={formData.recipientUpazila}
                onChange={(e) =>
                  updateField("recipientUpazila", e.target.value)
                }
                disabled={!formData.recipientDistrict}
                required
              >
                <option value="">Select upazila</option>
                {getUpazilas(formData.recipientDistrict).map((upazila) => (
                  <option key={upazila} value={upazila}>
                    {upazila}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className={labelClass}>Hospital Name *</label>
              <div className="relative">
                <Hospital
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                  size={17}
                />
                <input
                  className={`${inputClass} pl-10`}
                  placeholder="Enter hospital name"
                  value={formData.hospitalName}
                  onChange={(e) => updateField("hospitalName", e.target.value)}
                  required
                />
              </div>
            </div>

            <div>
              <label className={labelClass}>Full Address *</label>
              <input
                className={inputClass}
                placeholder="Enter full address"
                value={formData.fullAddress}
                onChange={(e) => updateField("fullAddress", e.target.value)}
                required
              />
            </div>
          </div>
        </section>

        {/* Donation Details */}
        <section className={cardClass}>
          <div className="mb-6">
            <h2 className="text-lg font-bold">Donation Details</h2>
            <p className="mt-1 text-xs text-muted-foreground">
              When and why is blood needed?
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className={labelClass}>Donation Date *</label>
              <div className="relative">
                <CalendarDays
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                  size={17}
                />
                <input
                  type="date"
                  className={`${inputClass} pl-10`}
                  min={new Date().toLocaleDateString("en-CA")}
                  value={formData.donationDate}
                  onChange={(e) => updateField("donationDate", e.target.value)}
                  required
                />
              </div>
            </div>

            <div>
              <label className={labelClass}>Donation Time *</label>
              <div className="relative">
                <Clock
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                  size={17}
                />
                <input
                  type="time"
                  className={`${inputClass} pl-10`}
                  value={formData.donationTime}
                  onChange={(e) => updateField("donationTime", e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="sm:col-span-2">
              <label className={labelClass}>Request Message *</label>
              <div className="relative">
                <FileText
                  className="absolute left-3 top-4 text-muted-foreground"
                  size={17}
                />
                <textarea
                  className={`${inputClass} min-h-32 resize-y pl-10`}
                  placeholder="Explain why blood is needed and provide any additional details..."
                  value={formData.requestMessage}
                  onChange={(e) =>
                    updateField("requestMessage", e.target.value)
                  }
                  required
                />
              </div>
            </div>
          </div>
        </section>

        {/* Submit */}
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={isSubmitting}
            className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#991B1B] to-[#6B1010] px-7 py-3.5 text-sm font-bold text-white shadow-md transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60 dark:from-[#D58A9B] dark:to-[#F0B6C5] dark:text-[#493747]"
          >
            {isSubmitting ? (
              <LoaderCircle size={18} className="animate-spin" />
            ) : (
              <Send size={17} />
            )}
            {isSubmitting ? "Submitting..." : "Create Donation Request"}
          </button>
        </div>
      </form>
    </div>
  );
}
