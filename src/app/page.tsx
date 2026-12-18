import BloodDonationProcess from "@/components/home/BloodDonationProcess";
import HeroSection from "@/components/home/Hero";
import HowItWorks from "@/components/home/HowItWorks";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <HowItWorks />
      <BloodDonationProcess />
    </main>
  );
}
