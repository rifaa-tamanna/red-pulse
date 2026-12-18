/**
 * Shared client-side validation helpers for the RedPulse auth forms.
 * Messages are written to be shown inline (accessible via aria-describedby).
 */

export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Bangladeshi mobile numbers: 01XXXXXXXXX or +8801XXXXXXXXX */
export const PHONE_REGEX = /^(?:\+?880|0)1[3-9]\d{8}$/;

export const BLOOD_GROUPS = [
  "A+",
  "A-",
  "B+",
  "B-",
  "AB+",
  "AB-",
  "O+",
  "O-",
] as const;

/**
 * Roles a user can pick during public registration.
 * Admin is intentionally excluded — admin accounts are created
 * securely by the RedPulse team only.
 */
export const PUBLIC_ROLES = ["donor", "volunteer"] as const;

export type BloodGroup = (typeof BLOOD_GROUPS)[number];
export type PublicRole = (typeof PUBLIC_ROLES)[number];
export type FieldErrors = Record<string, string>;

export interface LoginValues {
  email: string;
  password: string;
}

export interface RegisterValues {
  fullName: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
  bloodGroup: string;
  district: string;
  upazila: string;
  role: string;
  agreeToTerms: boolean;
}

export function validateLogin(values: LoginValues): FieldErrors {
  const errors: FieldErrors = {};
  const email = values.email.trim();

  if (!email) {
    errors.email = "Email address is required.";
  } else if (!EMAIL_REGEX.test(email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!values.password) {
    errors.password = "Password is required.";
  }

  return errors;
}

export function validateRegister(values: RegisterValues): FieldErrors {
  const errors: FieldErrors = {};
  const email = values.email.trim();
  const phone = values.phone.trim().replace(/\s+/g, "");
  const password = values.password;

  if (!values.fullName.trim()) {
    errors.fullName = "Please enter your full name.";
  } else if (values.fullName.trim().length < 2) {
    errors.fullName = "Full name is too short.";
  }

  if (!email) {
    errors.email = "Email address is required.";
  } else if (!EMAIL_REGEX.test(email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!phone) {
    errors.phone = "Phone number is required.";
  } else if (!PHONE_REGEX.test(phone)) {
    errors.phone = "Enter a valid Bangladeshi mobile number (e.g. 01712345678).";
  }

  if (!password) {
    errors.password = "Password is required.";
  } else if (password.length < 8) {
    errors.password = "Password must be at least 8 characters.";
  } else if (!/[A-Za-z]/.test(password) || !/\d/.test(password)) {
    errors.password = "Password must contain at least one letter and one number.";
  }

  if (!values.confirmPassword) {
    errors.confirmPassword = "Please confirm your password.";
  } else if (values.confirmPassword !== values.password) {
    errors.confirmPassword = "Passwords do not match.";
  }

  if (!BLOOD_GROUPS.includes(values.bloodGroup as BloodGroup)) {
    errors.bloodGroup = "Please select your blood group.";
  }

  if (!values.district) {
    errors.district = "Please select your district.";
  }

  if (!values.upazila) {
    errors.upazila = "Please select your upazila.";
  }

  if (!PUBLIC_ROLES.includes(values.role as PublicRole)) {
    errors.role = "Please choose how you want to join RedPulse.";
  }

  if (!values.agreeToTerms) {
    errors.agreeToTerms = "You must agree to the Terms & Conditions to continue.";
  }

  return errors;
}

/** Maps better-auth error codes to friendly, human-readable messages. */
export function authErrorMessage(
  error: { code?: string; message?: string } | null | undefined,
): string {
  if (!error) return "Something went wrong. Please try again.";

  switch (error.code) {
    case "INVALID_EMAIL":
      return "Please enter a valid email address.";
    case "INVALID_PASSWORD":
    case "INVALID_EMAIL_OR_PASSWORD":
    case "INVALID_CREDENTIALS":
      return "Incorrect email or password. Please try again.";
    case "USER_NOT_FOUND":
      return "No account found with this email address.";
    case "USER_ALREADY_EXISTS":
      return "An account with this email already exists. Try signing in instead.";
    case "EMAIL_NOT_VERIFIED":
      return "Please verify your email address before signing in.";
    case "TOO_MANY_ATTEMPTS":
      return "Too many attempts. Please wait a moment and try again.";
    case "RESET_PASSWORD_DISABLED":
      return "Password reset is not enabled yet. Please contact RedPulse support.";
    default:
      return error.message || "Something went wrong. Please try again.";
  }
}
