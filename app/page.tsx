import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Footer } from "@/components/Footer";
import { ServicesOverview } from "@/components/ServicesOverview";
import { ManagedWork } from "@/components/ManagedWork";
import { Testimonials } from "@/components/Testimonials";
import { CTABanner } from "@/components/CTABanner";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <ServicesOverview />
      <ManagedWork />
      <Testimonials />
      <CTABanner />
      <Footer />
    </>
  );
}