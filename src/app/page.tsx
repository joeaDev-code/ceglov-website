import { Header, Footer } from "@/components/ChurchLayout";
import { HeroSection, ChurchIntroduction, VisionSection, VerseQuoteSection, ServiceScheduleSection, MinistriesSection, VisitSection } from "@/sections/ChurchSections";
import { LanguageInitializer } from "@/components/LanguageInitializer";

export default function HomePage() {
  return (
    <>
      
      <main id="main">
        <HeroSection />
        <ChurchIntroduction />
        <VisionSection />
        <VerseQuoteSection />
        <ServiceScheduleSection />
        <MinistriesSection />
        <VisitSection />
      </main>
      <Footer />
    </>
  );
}
