import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ServicesHero } from "@/components/ServicesHero";
import { PricingTiers } from "@/components/PricingTiers";
import { FAQ } from "@/components/FAQ";

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <ServicesHero />
      <PricingTiers />
      <FAQ />
      <Footer />
    </>
  );
}