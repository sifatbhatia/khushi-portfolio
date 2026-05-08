import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PortfolioHero } from "@/components/PortfolioHero";
import { ManagedWork } from "@/components/ManagedWork";
import { CaseStudies } from "@/components/CaseStudies";
import { ResultsDashboard } from "@/components/ResultsDashboard";

export default function PortfolioPage() {
  return (
    <>
      <Navbar />
      <PortfolioHero />
      <ManagedWork />
      <ResultsDashboard />
      <CaseStudies />
      <Footer />
    </>
  );
}