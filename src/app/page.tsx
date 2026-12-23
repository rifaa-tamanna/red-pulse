import BloodDonationProcess from "@/components/home/BloodDonationProcess";
import ContactSection from "@/components/home/ContactSection";
import FeaturedDonationRequests from "@/components/home/FeaturedDonationRequests";
import HeroSection from "@/components/home/Hero";
import HowItWorks from "@/components/home/HowItWorks";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <HowItWorks />
      <FeaturedDonationRequests />
      <BloodDonationProcess />
      <ContactSection />
    </main>
  );
}