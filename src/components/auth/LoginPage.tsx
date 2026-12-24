"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CircleCheck,
  CircleX,
  KeyRound,
  LoaderCircle,
  Mail,
  Send,
  ShieldCheck,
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
import { FormField } from "@/components/auth/FormField";
import { PasswordInput } from "@/components/auth/PasswordInput";
import {
  authCardClass,
  ctaButtonClass,
  fieldClass,
} from "@/components/auth/field-styles";
import {
  authErrorMessage,
  validateLogin,
  type FieldErrors,
} from "@/lib/auth-validation";
import { useIsDark } from "@/hooks/useIsDark";
import { cn } from "cn";

const REMEMBERED_EMAIL_KEY = "redpulse.remembered-email";

/** Safe in-app redirect target (reads ?redirect= / ?callbackURL=). */
function getRedirectPath(): string {
  if (typeof window === "undefined") return "/";
  const params = new URLSearchParams(window.location.search);
  const redirect = params.get("redirect") ?? params.get("callbackURL");
  if (!redirect || !redirect.startsWith("/") || redirect.startsWith("//")) {
    return "/";
  }
  return redirect;
}

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-[18px]">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.51h6.47a5.56 5.56 0 0 1-2.4 3.65v3.03h3.88c2.27-2.09 3.54-5.17 3.54-8.92z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.03c-1.08.72-2.45 1.16-4.05 1.16-3.13 0-5.78-2.11-6.72-4.96H1.28v3.12A12 12 0 0 0 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.26A7.2 7.2 0 0 1 4.9 12c0-.79.14-1.55.38-2.26V6.62H1.28A12 12 0 0 0 0 12c0 1.94.46 3.77 1.28 5.38l4-3.12z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.45-3.45C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.28 6.62l4 3.12C6.22 6.86 8.87 4.75 12 4.75z"
      />
    </svg>
  );
}

export default function LoginPage() {
  const router = useRouter();
  const isDark = useIsDark();

  const [mode, setMode] = useState<"signin" | "forgot">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  const [forgotEmail, setForgotEmail] = useState("");
  const [forgotErrors, setForgotErrors] = useState<FieldErrors>({});
  const [sendingReset, setSendingReset] = useState(false);

  // Redirect visitors who are already signed in away from the login page.
  const { data: session } = authClient.useSession();

  useEffect(() => {
    const remembered = window.localStorage.getItem(REMEMBERED_EMAIL_KEY);
    if (!remembered) return;
    // Prefill after hydration so the first client render matches the server HTML.
    const frame = requestAnimationFrame(() => {
      setEmail(remembered);
      setRemember(true);
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (session?.user) router.replace(getRedirectPath());
  }, [session, router]);

  const clearError = (key: string) =>
    setErrors((prev) => ({ ...prev, [key]: "" }));

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const validation = validateLogin({ email, password });
    setErrors(validation);
    if (Object.keys(validation).length > 0) {
      toast.error("Please fix the highlighted fields.", {
        icon: <CircleX size={18} className="text-destructive" />,
      });
      return;
    }

    setSubmitting(true);
    try {
      const { data, error } = await authClient.signIn.email({
        email: email.trim().toLowerCase(),
        password,
        rememberMe: remember,
      });

      if (error) {
        toast.error(authErrorMessage(error), {
          icon: <CircleX size={18} className="text-destructive" />,
        });
        return;
      }

      if (data && "token" in data && typeof data.token === "string") {
        setStoredAuthToken(data.token);
      }

      await syncAuthSession();

      if (remember) {
        window.localStorage.setItem(REMEMBERED_EMAIL_KEY, email.trim());
      } else {
        window.localStorage.removeItem(REMEMBERED_EMAIL_KEY);
      }

      toast.success("Welcome back! You are signed in.", {
        icon: <CircleCheck size={18} className="text-primary" />,
      });

      router.push(getRedirectPath());
      router.refresh();
    } catch {
      toast.error("Something went wrong. Please try again.", {
        icon: <CircleX size={18} className="text-destructive" />,
      });
    } finally {
      setSubmitting(false);
    }
  }

  async function handleGoogleSignIn() {
    setGoogleLoading(true);
    try {
      const { error } = await authClient.signIn.social({
        provider: "google",
        callbackURL: getRedirectPath(),
        errorCallbackURL: window.location.pathname,
      });

      if (error) {
        toast.error(authErrorMessage(error), {
          icon: <CircleX size={18} className="text-destructive" />,
        });
      }
    } catch {
      toast.error("Could not start Google sign-in. Please try again.", {
        icon: <CircleX size={18} className="text-destructive" />,
      });
    } finally {
      setGoogleLoading(false);
    }
  }

  async function handleForgotPassword(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors: FieldErrors = {};
    const value = forgotEmail.trim();
    if (!value) nextErrors.email = "Email address is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      nextErrors.email = "Please enter a valid email address.";
    }
    setForgotErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSendingReset(true);
    try {
      const { data, error } = await authClient.requestPasswordReset({
        email: value.toLowerCase(),
      });

      if (error) {
        toast.error(authErrorMessage(error), {
          icon: <CircleX size={18} className="text-destructive" />,
        });
        return;
      }

      toast.success(
        data?.message ??
          "If an account exists for that email, a reset link has been sent.",
        { icon: <CircleCheck size={18} className="text-primary" /> },
      );
      setMode("signin");
      setForgotEmail("");
    } catch {
      toast.error("Could not send the reset link. Please try again.", {
        icon: <CircleX size={18} className="text-destructive" />,
      });
    } finally {
      setSendingReset(false);
    }
  }

  function startForgotPassword() {
    setForgotErrors({});
    setForgotEmail(email.trim());
    setMode("forgot");
  }

  return (
    <AuthShell
      badge="Welcome Back"
      title="Be Someone's"
      titleHighlight="Reason to Live."
      description="Sign in to find donors near you, respond to blood requests and keep every donation journey going — all in one place."
    >
      <div className={authCardClass(isDark)}>
        {mode === "signin" ? (
          <>
            {/* Header */}
            <div className="mb-7">
              <h1 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-[28px]">
                Welcome back
              </h1>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Sign in to continue saving lives with RedPulse.
              </p>
            </div>

            {/* Google sign-in */}
            <button
              type="button"
              onClick={handleGoogleSignIn}
              disabled={googleLoading || submitting}
              className="flex h-12 w-full items-center justify-center gap-3 rounded-xl border border-border bg-background text-sm font-semibold text-foreground transition-all duration-300 hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-60"
            >
              {googleLoading ? (
                <LoaderCircle size={18} className="animate-spin" aria-hidden="true" />
              ) : (
                <GoogleIcon />
              )}
              Continue with Google
            </button>

            {/* Divider */}
            <div className="my-6 flex items-center gap-4" aria-hidden="true">
              <span className="h-px flex-1 bg-border" />
              <span className="text-[11px] font-bold tracking-widest text-muted-foreground uppercase">
                or
              </span>
              <span className="h-px flex-1 bg-border" />
            </div>

            {/* Email & password */}
            <form noValidate onSubmit={handleSubmit} className="space-y-5">
              <FormField
                id="login-email"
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
                      id="login-email"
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
                id="login-password"
                label="Password"
                error={errors.password}
                required
                labelSuffix={
                  <button
                    type="button"
                    onClick={startForgotPassword}
                    className="text-xs font-semibold text-primary transition-colors hover:underline"
                  >
                    Forgot password?
                  </button>
                }
              >
                {(aria) => (
                  <PasswordInput
                    id="login-password"
                    autoComplete="current-password"
                    placeholder="Enter your password"
                    required
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      clearError("password");
                    }}
                    className={fieldClass(isDark, !!errors.password)}
                    {...aria}
                  />
                )}
              </FormField>

              {/* Remember me */}
              <div className="flex items-center justify-between gap-3">
                <label
                  htmlFor="login-remember"
                  className="flex cursor-pointer items-center gap-2.5 text-sm text-muted-foreground select-none"
                >
                  <Checkbox
                    id="login-remember"
                    checked={remember}
                    onChange={(e) => setRemember(e.target.checked)}
                    className={
                      isDark ? undefined : "checked:border-[#991B1B] checked:bg-[#991B1B]"
                    }
                  />
                  Remember me
                </label>

                <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <ShieldCheck size={13} aria-hidden="true" />
                  Secured login
                </span>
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
                    Signing in…
                  </>
                ) : (
                  <>
                    Sign In
                    <ArrowRight size={17} aria-hidden="true" />
                  </>
                )}
              </button>
            </form>

            {/* Register link */}
            <p className="mt-6 text-center text-sm text-muted-foreground">
              New to RedPulse?{" "}
              <Link
                href="/register"
                className="font-semibold text-primary transition-colors hover:underline"
              >
                Create an account
              </Link>
            </p>
          </>
        ) : (
          <>
            {/* Forgot password */}
            <button
              type="button"
              onClick={() => {
                setForgotErrors({});
                setMode("signin");
              }}
              className="mb-6 inline-flex items-center gap-1.5 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft size={16} aria-hidden="true" />
              Back to sign in
            </button>

            <div className="mb-7">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-primary/15 bg-primary/10 text-primary">
                <KeyRound size={24} aria-hidden="true" />
              </span>

              <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-foreground sm:text-[28px]">
                Forgot password?
              </h1>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Enter the email address linked to your account and we will email
                you a link to reset your password.
              </p>
            </div>

            <form
              noValidate
              onSubmit={handleForgotPassword}
              className="space-y-5"
            >
              <FormField
                id="forgot-email"
                label="Email address"
                error={forgotErrors.email}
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
                      id="forgot-email"
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      required
                      value={forgotEmail}
                      onChange={(e) => {
                        setForgotEmail(e.target.value);
                        setForgotErrors({});
                      }}
                      className={cn(
                        fieldClass(isDark, !!forgotErrors.email),
                        "pl-11",
                      )}
                      {...aria}
                    />
                  </div>
                )}
              </FormField>

              <button
                type="submit"
                disabled={sendingReset}
                className={cn(ctaButtonClass(isDark))}
              >
                {sendingReset ? (
                  <>
                    <LoaderCircle
                      size={18}
                      className="animate-spin"
                      aria-hidden="true"
                    />
                    Sending…
                  </>
                ) : (
                  <>
                    <Send size={17} aria-hidden="true" />
                    Send reset link
                  </>
                )}
              </button>
            </form>

            <p className="mt-6 text-center text-xs leading-5 text-muted-foreground">
              The reset link is valid for 1 hour. Didn&apos;t receive it? Check
              your spam folder or try again.
            </p>
          </>
        )}
      </div>
    </AuthShell>
  );
}
