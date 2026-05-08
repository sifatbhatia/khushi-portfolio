import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { AboutHero } from "@/components/AboutHero";
import { Expertise } from "@/components/Expertise";
import { Philosophy } from "@/components/Philosophy";

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <AboutHero />
      <Expertise />
      <Philosophy />
      <Footer />
    </>
  );
}