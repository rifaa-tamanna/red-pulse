import type { Metadata } from "next";
import LoginPage from "@/components/auth/LoginPage";

export const metadata: Metadata = {
  title: "Login | RedPulse",
  description:
    "Sign in to your RedPulse account to find donors, respond to blood requests and save lives.",
};

export default function Page() {
  return <LoginPage />;
}
