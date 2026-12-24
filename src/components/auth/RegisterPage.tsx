"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  ArrowRight,
  CircleCheck,
  CircleX,
  LoaderCircle,
  Lock,
  Mail,
  Phone,
  ShieldCheck,
  User,
  ImagePlus,
  Upload,
  X,
  Camera,
} from "lucide-react";
import { toast } from "sonner";
import {
  authClient,
  setStoredAuthToken,
  syncAuthSession,
} from "@/lib/auth-client";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { AuthShell } from "@/components/auth/AuthShell";
import { FieldError, FormField } from "@/components/auth/FormField";
import { PasswordInput } from "@/components/auth/PasswordInput";
import { SelectControl } from "@/components/auth/SelectControl";
import {
  authCardClass,
  ctaButtonClass,
  fieldClass,
} from "@/components/auth/field-styles";
import {
  BLOOD_GROUPS,
  authErrorMessage,
  validateRegister,
  type FieldErrors,
} from "@/lib/auth-validation";
import { districts, getUpazilas } from "@/lib/bd-locations";
import { useIsDark } from "@/hooks/useIsDark";
import { cn } from "cn";

export default function RegisterPage() {
  const router = useRouter();
  const isDark = useIsDark();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [bloodGroup, setBloodGroup] = useState("");
  const [district, setDistrict] = useState("");
  const [upazila, setUpazila] = useState("");
  const [agreeToTerms, setAgreeToTerms] = useState(false);

  // Avatar states
  const [avatar, setAvatar] = useState<File | null>(null);
  const [avatarPreview, setAvatarPreview] = useState("");

  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);

  const upazilaOptions = getUpazilas(district);

  const clearError = (key: string) =>
    setErrors((prev) => ({ ...prev, [key]: "" }));

  function handleAvatarChange(event: React.ChangeEvent<HTMLInputElement>) {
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
  }

  function removeAvatar() {
    setAvatar(null);
    setAvatarPreview("");

    const input = document.getElementById(
      "register-avatar",
    ) as HTMLInputElement | null;

    if (input) input.value = "";
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const values = {
      fullName,
      email,
      phone,
      password,
      confirmPassword,
      bloodGroup,
      district,
      upazila,
      role: "donor",
      agreeToTerms,
    };

    const validation = validateRegister(values);
    setErrors(validation);

    if (Object.keys(validation).length > 0) {
      toast.error("Please fix the highlighted fields.", {
        icon: <CircleX size={18} className="text-destructive" />,
      });
      return;
    }

    if (!avatar) {
      toast.error("Please upload your profile picture.");
      return;
    }

    setSubmitting(true);

    try {
      // Upload avatar to ImageBB
      const formData = new FormData();
      formData.append("image", avatar);

      const uploadResponse = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const uploadResult = await uploadResponse.json();

      if (!uploadResponse.ok || !uploadResult.success) {
        toast.error(uploadResult.message || "Image upload failed.");
        return;
      }

      const imageUrl = uploadResult.imageUrl;

      // Registration payload
      const payload = {
        name: fullName.trim(),
        email: email.trim().toLowerCase(),
        password,
        phone: phone.trim().replace(/\s+/g, ""),
        bloodGroup,
        district,
        upazila,
        image: imageUrl,
      };

      const { password: _, ...safePayload } = payload;

      console.log("Register Payload:", safePayload);

      // Better Auth registration
      const { data, error } = await authClient.signUp.email(payload);

      if (error) {
        console.error("Better Auth Registration Error:", error);

        toast.error(authErrorMessage(error), {
          icon: <CircleX size={18} className="text-destructive" />,
        });
        return;
      }

      if (data && "token" in data && typeof data.token === "string") {
        setStoredAuthToken(data.token);
      }

      await syncAuthSession();

      toast.success("Account created! Welcome to RedPulse.", {
        icon: <CircleCheck size={18} className="text-primary" />,
      });

      router.push("/");
      router.refresh();
    } catch (error) {
      console.error("Registration Failed:", error);

      toast.error("Something went wrong. Please try again.", {
        icon: <CircleX size={18} className="text-destructive" />,
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthShell
      wide
      badge="Join the Movement"
      title="Donate Blood,"
      titleHighlight="Save Lives."
      description="Create your account to become a donor and be the reason someone gets a second chance."
    >
      <div className={authCardClass(isDark)}>
        {/* Header */}
        <div className="mb-7">
          <h1 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-[28px]">
            Create your account
          </h1>

          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            It takes less than a minute — then you can start saving lives.
          </p>
        </div>

        <form noValidate onSubmit={handleSubmit} className="space-y-5">
          {/* Full name */}
          <FormField
            id="register-name"
            label="Full name"
            error={errors.fullName}
            required
          >
            {(aria) => (
              <div className="relative">
                <User
                  size={17}
                  aria-hidden="true"
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"
                />

                <Input
                  id="register-name"
                  type="text"
                  autoComplete="name"
                  placeholder="e.g. Rahim Uddin"
                  required
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    clearError("fullName");
                  }}
                  className={cn(fieldClass(isDark, !!errors.fullName), "pl-11")}
                  {...aria}
                />
              </div>
            )}
          </FormField>

          {/* Email & phone */}
          <div className="grid gap-5 sm:grid-cols-2">
            <FormField
              id="register-email"
              label="Email address"
              error={errors.email}
              required
            >
              {(aria) => (
                <div className="relative">
                  <Mail
                    size={17}
                    aria-hidden="true"
                    className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"
                  />

                  <Input
                    id="register-email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      clearError("email");
                    }}
                    className={cn(fieldClass(isDark, !!errors.email), "pl-11")}
                    {...aria}
                  />
                </div>
              )}
            </FormField>

            <FormField
              id="register-phone"
              label="Phone number"
              error={errors.phone}
              required
            >
              {(aria) => (
                <div className="relative">
                  <Phone
                    size={17}
                    aria-hidden="true"
                    className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"
                  />

                  <Input
                    id="register-phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder="01712345678"
                    required
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      clearError("phone");
                    }}
                    className={cn(fieldClass(isDark, !!errors.phone), "pl-11")}
                    {...aria}
                  />
                </div>
              )}
            </FormField>
          </div>

          {/* Passwords */}
          <div className="grid gap-5 sm:grid-cols-2">
            <FormField
              id="register-password"
              label="Password"
              error={errors.password}
              hint="Min. 8 characters with a letter & a number"
              required
            >
              {(aria) => (
                <PasswordInput
                  id="register-password"
                  autoComplete="new-password"
                  placeholder="Create a password"
                  required
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    clearError("password");
                  }}
                  icon={<Lock size={17} />}
                  className={fieldClass(isDark, !!errors.password)}
                  {...aria}
                />
              )}
            </FormField>

            <FormField
              id="register-confirm"
              label="Confirm password"
              error={errors.confirmPassword}
              required
            >
              {(aria) => (
                <PasswordInput
                  id="register-confirm"
                  autoComplete="new-password"
                  placeholder="Repeat your password"
                  required
                  value={confirmPassword}
                  onChange={(e) => {
                    setConfirmPassword(e.target.value);
                    clearError("confirmPassword");
                  }}
                  icon={<Lock size={17} />}
                  className={fieldClass(isDark, !!errors.confirmPassword)}
                  {...aria}
                />
              )}
            </FormField>
          </div>

          {/* Blood group */}
          <FormField
            id="register-blood"
            label="Blood group"
            error={errors.bloodGroup}
            required
          >
            {(aria) => (
              <fieldset
                aria-describedby={aria["aria-describedby"]}
                aria-invalid={aria["aria-invalid"]}
                className="grid grid-cols-4 gap-2 sm:gap-2.5"
              >
                <legend className="sr-only">Blood group</legend>

                {BLOOD_GROUPS.map((group) => {
                  const selected = bloodGroup === group;

                  return (
                    <label
                      key={group}
                      className={cn(
                        "relative cursor-pointer rounded-xl border py-2.5 text-center text-sm font-bold transition-all duration-200",
                        "has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring/50",
                        selected
                          ? isDark
                            ? "border-primary/60 bg-primary/15 text-primary"
                            : "border-[#991B1B] bg-[#FCE8E8] text-[#991B1B]"
                          : isDark
                            ? "border-white/10 bg-[#211820]/60 text-white/70 hover:border-primary/40 hover:text-foreground"
                            : "border-[#991B1B]/15 bg-white text-[#493747]/80 hover:border-[#991B1B]/40 hover:bg-[#FCE8E8]/70 hover:text-[#991B1B]",
                      )}
                    >
                      <input
                        type="radio"
                        name="bloodGroup"
                        value={group}
                        checked={selected}
                        onChange={() => {
                          setBloodGroup(group);
                          clearError("bloodGroup");
                        }}
                        className="sr-only"
                      />

                      {group}
                    </label>
                  );
                })}
              </fieldset>
            )}
          </FormField>

          {/* Location */}
          <div className="grid gap-5 sm:grid-cols-2">
            <FormField
              id="register-district"
              label="District"
              error={errors.district}
              required
            >
              {(aria) => (
                <SelectControl
                  id="register-district"
                  value={district}
                  placeholder="Select district"
                  options={districts}
                  isDark={isDark}
                  hasError={!!errors.district}
                  aria={aria}
                  onChange={(value) => {
                    setDistrict(value);
                    setUpazila("");
                    clearError("district");
                    clearError("upazila");
                  }}
                />
              )}
            </FormField>

            <FormField
              id="register-upazila"
              label="Upazila"
              error={errors.upazila}
              required
            >
              {(aria) => (
                <SelectControl
                  id="register-upazila"
                  value={upazila}
                  placeholder={
                    district ? "Select upazila" : "Select district first"
                  }
                  options={upazilaOptions}
                  isDark={isDark}
                  hasError={!!errors.upazila}
                  disabled={!district}
                  aria={aria}
                  onChange={(value) => {
                    setUpazila(value);
                    clearError("upazila");
                  }}
                />
              )}
            </FormField>
          </div>

          {/* Avatar Upload - After Location */}
          <FormField id="register-avatar" label="Profile picture" required>
            {() => (
              <div
                className={cn(
                  "relative overflow-hidden rounded-2xl border-2 border-dashed p-5 transition-all duration-300",
                  isDark
                    ? "border-[#E8B4B8]/40 bg-[#493747]/20 hover:border-[#E8B4B8] hover:bg-[#493747]/35"
                    : "border-[#A87579]/40 bg-[#F8F1EF] hover:border-[#A87579] hover:bg-[#F0B6C5]/15",
                )}
              >
                <input
                  id="register-avatar"
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handleAvatarChange}
                  className="sr-only"
                />

                {avatarPreview ? (
                  <div className="flex flex-col items-center gap-4 sm:flex-row">
                    <div className="relative size-24 shrink-0">
                      <img
                        src={avatarPreview}
                        alt="Profile preview"
                        className="size-24 rounded-2xl border-2 border-[#E8B4B8] object-cover shadow-md"
                      />

                      <span className="absolute -right-2 -top-2 flex size-7 items-center justify-center rounded-full bg-[#493747] text-white">
                        <Camera size={14} />
                      </span>
                    </div>

                    <div className="min-w-0 flex-1 text-center sm:text-left">
                      <p className="font-bold text-foreground">
                        Image selected successfully
                      </p>

                      <p className="mt-1 truncate text-xs text-muted-foreground">
                        {avatar?.name}
                      </p>

                      <p className="mt-1 text-xs text-muted-foreground">
                        {avatar ? (avatar.size / 1024).toFixed(1) + " KB" : ""}
                      </p>

                      <div className="mt-3 flex flex-wrap justify-center gap-2 sm:justify-start">
                        <label
                          htmlFor="register-avatar"
                          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#493747] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#76566E]"
                        >
                          <Upload size={13} />
                          Change photo
                        </label>

                        <button
                          type="button"
                          onClick={removeAvatar}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-destructive/30 px-3 py-2 text-xs font-semibold text-destructive transition hover:bg-destructive/10"
                        >
                          <X size={13} />
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <label
                    htmlFor="register-avatar"
                    className="flex cursor-pointer flex-col items-center text-center"
                  >
                    <div
                      className={cn(
                        "mb-3 flex size-14 items-center justify-center rounded-2xl shadow-sm",
                        isDark
                          ? "bg-[#E8B4B8]/15 text-[#E8B4B8]"
                          : "bg-[#493747] text-[#F0B6C5]",
                      )}
                    >
                      <ImagePlus size={27} />
                    </div>

                    <p className="text-sm font-bold text-foreground">
                      Upload your profile picture
                    </p>

                    <p className="mt-1 text-xs text-muted-foreground">
                      Click here to browse and select your photo
                    </p>

                    <span className="mt-4 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#D58A9B] to-[#F0B6C5] px-5 py-2.5 text-sm font-bold text-[#493747] shadow-md transition hover:brightness-105">
                      <Upload size={16} />
                      Choose Image
                    </span>

                    <p className="mt-3 text-[11px] text-muted-foreground">
                      JPG, PNG or WEBP · Maximum file size 5MB
                    </p>
                  </label>
                )}
              </div>
            )}
          </FormField>

          {/* Terms */}
          <div className="space-y-2">
            <label
              htmlFor="register-terms"
              className="flex cursor-pointer items-start gap-3 select-none"
            >
              <Checkbox
                id="register-terms"
                checked={agreeToTerms}
                onChange={(e) => {
                  setAgreeToTerms(e.target.checked);
                  clearError("agreeToTerms");
                }}
                aria-describedby={
                  errors.agreeToTerms ? "register-terms-error" : undefined
                }
                aria-invalid={errors.agreeToTerms ? true : undefined}
                wrapperClassName="mt-0.5"
                className={
                  isDark
                    ? undefined
                    : "checked:border-[#991B1B] checked:bg-[#991B1B]"
                }
              />

              <span className="text-xs leading-relaxed text-muted-foreground">
                I agree to the{" "}
                <span className="font-semibold text-foreground">
                  Terms & Conditions
                </span>{" "}
                and{" "}
                <span className="font-semibold text-foreground">
                  Privacy Policy
                </span>{" "}
                of RedPulse, including the donor eligibility guidelines.
              </span>
            </label>

            {errors.agreeToTerms && (
              <FieldError
                id="register-terms-error"
                message={errors.agreeToTerms}
              />
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={submitting}
            className={cn(ctaButtonClass(isDark))}
          >
            {submitting ? (
              <>
                <LoaderCircle
                  size={18}
                  className="animate-spin"
                  aria-hidden="true"
                />
                Creating account…
              </>
            ) : (
              <>
                Create Account
                <ArrowRight size={17} aria-hidden="true" />
              </>
            )}
          </button>

          {/* Security note */}
          <p className="flex items-center justify-center gap-1.5 text-center text-xs text-muted-foreground">
            <ShieldCheck size={13} aria-hidden="true" />
            Your information is encrypted and never shared.
          </p>
        </form>

        {/* Login link */}
        <p className="mt-6 border-t border-border pt-6 text-center text-sm text-muted-foreground">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-semibold text-primary transition-colors hover:underline"
          >
            Sign in
          </Link>
        </p>
      </div>
    </AuthShell>
  );
}
