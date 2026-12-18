import type { Metadata } from "next";
import RegisterPage from "@/components/auth/RegisterPage";

export const metadata: Metadata = {
  title: "Register | RedPulse",
  description:
    "Join RedPulse as a donor or volunteer and help save lives by donating blood.",
};

export default function Page() {
  return <RegisterPage />;
}
