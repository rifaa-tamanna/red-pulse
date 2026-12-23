import BecomeDonorCTA from "@/components/home/BecomeDonorCTA";
import BloodDonationProcess from "@/components/home/BloodDonationProcess";
import DonorStories from "@/components/home/DonorStories";
import FAQ from "@/components/home/FAQ";
import FeaturedDonationRequests from "@/components/home/FeaturedDonationRequests";
import HeroSection from "@/components/home/Hero";
import HowItWorks from "@/components/home/HowItWorks";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <FeaturedDonationRequests />
      <HowItWorks />
      <BloodDonationProcess />
      <DonorStories />
      <FAQ />
      <BecomeDonorCTA />
    </main>
  );
}