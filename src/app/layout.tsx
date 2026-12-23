import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import ConditionalNavbar from "@/components/shared/ConditionalNavbar";
import ThemeProvider from "@/components/providers/ThemeProvider";
import ToasterProvider from "@/components/providers/ToasterProvider";
import BackToTop from "@/components/shared/BackToTop";
import ChatbotWidget from "@/components/shared/ChatbotWidget";
import Providers from "./providers";
import ConditionalFooter from "@/components/shared/ConditionalFooter";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "RedPulse | Blood Donation",
  description: "Donate blood, save lives. Find blood donors with RedPulse.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn("h-full", "antialiased", jakarta.variable, "font-sans")}
    >
      <body className="min-h-full flex flex-col font-sans">
        <Providers>
          <ThemeProvider>
            <ConditionalNavbar />
            {children}
            <ConditionalFooter />
            <ToasterProvider />
            <ChatbotWidget />
            <BackToTop />
          </ThemeProvider>
        </Providers>
      </body>
    </html>
  );
}
