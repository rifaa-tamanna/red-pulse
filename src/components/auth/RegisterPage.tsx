"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  ArrowRight,
  CircleCheck,
  CircleX,
  Droplet,
  HandHeart,
  LoaderCircle,
  Lock,
  Mail,
  Phone,
  ShieldCheck,
  User,
} from "lucide-react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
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
  type PublicRole,
} from "@/lib/auth-validation";
import { districts, getUpazilas } from "@/lib/bd-locations";
import { useIsDark } from "@/hooks/useIsDark";
import { cn } from "cn";

const roleOptions: {
  value: PublicRole | "admin";
  label: string;
  description: string;
  icon: typeof Droplet;
  disabled?: boolean;
}[] = [
  {
    value: "donor",
    label: "Donor",
    description: "Donate blood and respond to nearby requests",
    icon: Droplet,
  },
  {
    value: "volunteer",
    label: "Volunteer",
    description: "Organize camps and support campaigns",
    icon: HandHeart,
  },
  {
    value: "admin",
    label: "Admin",
    description: "Assigned securely by the RedPulse team",
    icon: Lock,
    disabled: true,
  },
];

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
  const [role, setRole] = useState<PublicRole | "admin">("donor");
  const [agreeToTerms, setAgreeToTerms] = useState(false);

  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);

  const upazilaOptions = getUpazilas(district);

  const clearError = (key: string) =>
    setErrors((prev) => ({ ...prev, [key]: "" }));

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
      role,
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

    setSubmitting(true);
    try {
      // Extra profile fields are defined in `user.additionalFields` (src/lib/auth.ts)
      // and validated server-side; they are passed through here.
      const payload = {
        name: fullName.trim(),
        email: email.trim().toLowerCase(),
        password,
        phone: phone.trim().replace(/\s+/g, ""),
        bloodGroup,
        district,
        upazila,
        role: role === "admin" ? "donor" : role,
      };

      const { error } = await authClient.signUp.email(payload);

      if (error) {
        toast.error(authErrorMessage(error), {
          icon: <CircleX size={18} className="text-destructive" />,
        });
        return;
      }

      toast.success("Account created! Welcome to RedPulse.", {
        icon: <CircleCheck size={18} className="text-primary" />,
      });

      router.push("/");
      router.refresh();
    } catch {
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
      description="Create your account to become a donor or volunteer, and be the reason someone gets a second chance."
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
                    className={cn(
                      fieldClass(isDark, !!errors.email),
                      "pl-11",
                    )}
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
                    className={cn(
                      fieldClass(isDark, !!errors.phone),
                      "pl-11",
                    )}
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

          {/* Role */}
          <FormField
            id="register-role"
            label="I want to join as"
            error={errors.role}
            hint="Admin accounts are created and assigned securely by the RedPulse team."
            required
          >
            {(aria) => (
              <fieldset
                aria-describedby={aria["aria-describedby"]}
                aria-invalid={aria["aria-invalid"]}
                className="grid gap-3 sm:grid-cols-3"
              >
                <legend className="sr-only">Role</legend>

                {roleOptions.map((option) => {
                  const selected = role === option.value;
                  const Icon = option.icon;

                  return (
                    <label
                      key={option.value}
                      className={cn(
                        "relative cursor-pointer rounded-xl border p-3.5 transition-all duration-200",
                        "has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring/50",
                        option.disabled &&
                          "cursor-not-allowed opacity-60",
                        selected
                          ? isDark
                            ? "border-[#E8B4B8]/60 bg-[#E8B4B8]/10"
                            : "border-[#991B1B]/60 bg-[#FCE8E8]"
                          : isDark
                            ? "border-white/10 bg-[#211820]/60 hover:border-white/25"
                            : "border-[#991B1B]/15 bg-white hover:border-[#991B1B]/35 hover:bg-[#FCE8E8]/60",
                      )}
                    >
                      <input
                        type="radio"
                        name="role"
                        value={option.value}
                        checked={selected}
                        disabled={option.disabled}
                        onChange={() => {
                          setRole(option.value as PublicRole);
                          clearError("role");
                        }}
                        className="sr-only"
                      />

                      <span className="flex items-center gap-2 text-sm font-bold text-foreground">
                        <Icon
                          size={16}
                          aria-hidden="true"
                          className={cn(
                            selected
                              ? isDark
                                ? "text-primary"
                                : "text-[#991B1B]"
                              : "text-muted-foreground",
                          )}
                        />
                        {option.label}
                      </span>

                      <span className="mt-1.5 block text-xs leading-snug text-muted-foreground">
                        {option.description}
                      </span>
                    </label>
                  );
                })}
              </fieldset>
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
                  Terms &amp; Conditions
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
