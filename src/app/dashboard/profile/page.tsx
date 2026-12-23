"use client";

import { useEffect, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import {
  Camera,
  UserRound,
  Mail,
  Phone,
  MapPin,
  Droplet,
  Pencil,
  X,
  Save,
  LoaderCircle,
  ShieldCheck,
} from "lucide-react";
import { toast } from "sonner";

import { getAuthHeaders } from "@/lib/auth-client";
import useRole from "@/hooks/useRole";
import { useIsDark } from "@/hooks/useIsDark";
import { BLOOD_GROUPS } from "@/lib/auth-validation";
import { districts, getUpazilas } from "@/lib/bd-locations";

interface Profile {
  name: string;
  email: string;
  image?: string;
  phone: string;
  bloodGroup: string;
  district: string;
  upazila: string;
  role: string;
  status: string;
}

export default function ProfilePage() {
  const { user, isLoading, hasSession } = useRole();
  const isDark = useIsDark();
  const queryClient = useQueryClient();

  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    bloodGroup: "",
    district: "",
    upazila: "",
  });

  const [avatar, setAvatar] = useState<File | null>(null);
  const [avatarPreview, setAvatarPreview] = useState("");

  useEffect(() => {
    if (user && !isEditing) {
      setFormData({
        name: user.name || "",
        phone: user.phone || "",
        bloodGroup: user.bloodGroup || "",
        district: user.district || "",
        upazila: user.upazila || "",
      });
    }
  }, [user, isEditing]);

  const updateField = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
      ...(field === "district" ? { upazila: "" } : {}),
    }));
  };

  const handleAvatarChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      toast.error("Please select a JPG, PNG or WEBP image.");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image size must be less than 5MB.");
      event.target.value = "";
      return;
    }

    setAvatar(file);
    setAvatarPreview(URL.createObjectURL(file));
  };

  const handleCancel = () => {
    if (!user) return;

    setFormData({
      name: user.name || "",
      phone: user.phone || "",
      bloodGroup: user.bloodGroup || "",
      district: user.district || "",
      upazila: user.upazila || "",
    });

    setAvatar(null);
    setAvatarPreview("");
    setIsEditing(false);
  };

  const handleUpdate = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!formData.name.trim() || !formData.phone.trim()) {
      toast.error("Please fill in all required fields.");
      return;
    }

    setIsSaving(true);

    try {
      let imageUrl = user?.image || "";

      // Upload new image to ImageBB
      if (avatar) {
        const formDataUpload = new FormData();
        formDataUpload.append("image", avatar);

        const uploadResponse = await fetch("/api/upload", {
          method: "POST",
          body: formDataUpload,
        });

        const uploadResult = await uploadResponse.json();

        if (!uploadResponse.ok || !uploadResult.success) {
          throw new Error(uploadResult.message || "Image upload failed.");
        }

        imageUrl = uploadResult.imageUrl;
      }

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/v1/users/me`,
        {
          method: "PATCH",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
            ...getAuthHeaders(),
          },
          body: JSON.stringify({
            ...formData,
            image: imageUrl,
          }),
        },
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Profile update failed.");
      }

      queryClient.setQueryData(["dbUser", user?.email], result.data);

      await queryClient.invalidateQueries({
        queryKey: ["dbUser", user?.email],
      });

      setAvatar(null);
      setAvatarPreview("");
      setIsEditing(false);

      toast.success("Profile updated successfully!");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Something went wrong.",
      );
    } finally {
      setIsSaving(false);
    }
  };

  const inputClass = `w-full rounded-xl border px-4 py-3 text-sm outline-none transition focus:ring-2 ${
    isDark
      ? "border-white/10 bg-[#211B22] text-white focus:border-[#E8B4B8] focus:ring-[#E8B4B8]/20"
      : "border-[#991B1B]/15 bg-white text-[#302832] focus:border-[#991B1B] focus:ring-[#991B1B]/10"
  }`;

  const cardClass = `rounded-2xl border p-5 sm:p-7 ${
    isDark
      ? "border-white/10 bg-[#302832]"
      : "border-[#991B1B]/10 bg-white shadow-sm"
  }`;

  const labelClass = `mb-2 block text-sm font-semibold ${
    isDark ? "text-white/80" : "text-[#493747]"
  }`;

  const accentClass = isDark ? "text-[#E8B4B8]" : "text-[#991B1B]";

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
        <h2 className="text-xl font-bold">Profile unavailable</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Please login to view your profile.
        </p>
      </div>
    );
  }

  const profile = user as Profile;
  const avatarUrl = avatarPreview || profile.image;

  return (
    <div className="mx-auto max-w-5xl space-y-6 pb-10">
      {/* Page Heading */}
      <div>
        <p className={`text-sm font-semibold ${accentClass}`}>
          ACCOUNT SETTINGS
        </p>
        <h1 className="mt-2 text-2xl font-extrabold sm:text-3xl">My Profile</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Manage your personal information and profile details.
        </p>
      </div>

      {/* Profile Overview */}
      <section className={cardClass}>
        <div className="flex flex-col items-center gap-5 sm:flex-row">
          <div className="relative">
            {avatarUrl ? (
              <img
                src={avatarUrl}
                alt={profile.name}
                className="size-28 rounded-2xl border-2 border-[#E8B4B8] object-cover"
              />
            ) : (
              <div className="flex size-28 items-center justify-center rounded-2xl bg-[#493747] text-4xl font-bold text-white">
                {profile.name?.charAt(0)?.toUpperCase() || "U"}
              </div>
            )}

            {isEditing && (
              <label
                htmlFor="profile-avatar"
                className="absolute -bottom-2 -right-2 flex size-9 cursor-pointer items-center justify-center rounded-full bg-[#493747] text-white shadow-lg hover:bg-[#76566E]"
              >
                <Camera size={17} />
                <input
                  id="profile-avatar"
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  className="hidden"
                  onChange={handleAvatarChange}
                />
              </label>
            )}
          </div>

          <div className="flex-1 text-center sm:text-left">
            <h2 className="text-xl font-bold">{profile.name}</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {profile.email}
            </p>

            <div className="mt-3 flex flex-wrap justify-center gap-2 sm:justify-start">
              <span
                className={`rounded-full px-3 py-1 text-xs font-bold capitalize ${
                  isDark
                    ? "bg-[#E8B4B8]/15 text-[#E8B4B8]"
                    : "bg-[#FCE8E8] text-[#991B1B]"
                }`}
              >
                {profile.role}
              </span>

              <span
                className={`flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold capitalize ${
                  profile.status === "active"
                    ? "bg-emerald-500/10 text-emerald-500"
                    : "bg-red-500/10 text-red-500"
                }`}
              >
                <ShieldCheck size={13} />
                {profile.status}
              </span>
            </div>
          </div>

          {!isEditing && (
            <button
              type="button"
              onClick={() => setIsEditing(true)}
              className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#991B1B] to-[#6B1010] px-5 py-3 text-sm font-bold text-white shadow-md transition hover:brightness-110 dark:from-[#D58A9B] dark:to-[#F0B6C5] dark:text-[#493747]"
            >
              <Pencil size={16} />
              Edit Profile
            </button>
          )}
        </div>
      </section>

      {/* Personal Information */}
      <section className={cardClass}>
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold">Personal Information</h2>
            <p className="mt-1 text-xs text-muted-foreground">
              Your personal and donation-related information.
            </p>
          </div>

          <UserRound className={accentClass} size={23} />
        </div>

        <form onSubmit={handleUpdate}>
          <div className="grid gap-5 sm:grid-cols-2">
            {/* Name */}
            <div>
              <label className={labelClass}>Full Name</label>
              <div className="relative">
                <UserRound
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                  size={17}
                />
                <input
                  className={`${inputClass} pl-10`}
                  value={formData.name}
                  disabled={!isEditing}
                  onChange={(e) => updateField("name", e.target.value)}
                  required
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className={labelClass}>Email Address</label>
              <div className="relative">
                <Mail
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                  size={17}
                />
                <input
                  className={`${inputClass} pl-10 opacity-70`}
                  value={profile.email}
                  disabled
                  readOnly
                />
              </div>
              <p className="mt-1 text-[11px] text-muted-foreground">
                Email address cannot be changed.
              </p>
            </div>

            {/* Phone */}
            <div>
              <label className={labelClass}>Phone Number</label>
              <div className="relative">
                <Phone
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                  size={17}
                />
                <input
                  className={`${inputClass} pl-10`}
                  value={formData.phone}
                  disabled={!isEditing}
                  onChange={(e) => updateField("phone", e.target.value)}
                  required
                />
              </div>
            </div>

            {/* Blood Group */}
            <div>
              <label className={labelClass}>Blood Group</label>
              <div className="relative">
                <Droplet
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                  size={17}
                />
                <select
                  className={`${inputClass} pl-10`}
                  value={formData.bloodGroup}
                  disabled={!isEditing}
                  onChange={(e) => updateField("bloodGroup", e.target.value)}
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

            {/* District */}
            <div>
              <label className={labelClass}>District</label>
              <div className="relative">
                <MapPin
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                  size={17}
                />
                <select
                  className={`${inputClass} pl-10`}
                  value={formData.district}
                  disabled={!isEditing}
                  onChange={(e) => updateField("district", e.target.value)}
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

            {/* Upazila */}
            <div>
              <label className={labelClass}>Upazila</label>
              <select
                className={inputClass}
                value={formData.upazila}
                disabled={!isEditing || !formData.district}
                onChange={(e) => updateField("upazila", e.target.value)}
              >
                <option value="">Select upazila</option>
                {getUpazilas(formData.district).map((upazila) => (
                  <option key={upazila} value={upazila}>
                    {upazila}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Action Buttons */}
          {isEditing && (
            <div className="mt-7 flex flex-wrap justify-end gap-3 border-t border-border pt-5">
              <button
                type="button"
                onClick={handleCancel}
                disabled={isSaving}
                className={`flex items-center gap-2 rounded-xl border px-5 py-3 text-sm font-bold transition ${
                  isDark
                    ? "border-white/10 hover:bg-white/5"
                    : "border-[#991B1B]/20 text-[#493747] hover:bg-[#FCE8E8]"
                }`}
              >
                <X size={16} />
                Cancel
              </button>

              <button
                type="submit"
                disabled={isSaving}
                className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#991B1B] to-[#6B1010] px-6 py-3 text-sm font-bold text-white shadow-md transition hover:brightness-110 disabled:opacity-60 dark:from-[#D58A9B] dark:to-[#F0B6C5] dark:text-[#493747]"
              >
                {isSaving ? (
                  <LoaderCircle size={17} className="animate-spin" />
                ) : (
                  <Save size={17} />
                )}
                {isSaving ? "Updating..." : "Update Profile"}
              </button>
            </div>
          )}
        </form>
      </section>
    </div>
  );
}
