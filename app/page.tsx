import { AudienceSection } from "@/components/AudienceSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { InstitutionsSection } from "@/components/InstitutionsSection";
import { Navbar } from "@/components/Navbar";
import { ProblemSection } from "@/components/ProblemSection";
import { ServicesSection } from "@/components/ServicesSection";
import { TeamSection } from "@/components/TeamSection";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ProblemSection />
        <ServicesSection />
        <AudienceSection />
        <TeamSection />
        <InstitutionsSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
