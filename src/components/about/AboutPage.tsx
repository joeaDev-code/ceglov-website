import type { Translation } from "@/locales/fr";
import { AboutHero } from "./AboutHero";
import { ChurchIdentity } from "./ChurchIdentity";
import { ChurchPresentation } from "./ChurchPresentation";
import { MissionSection } from "./MissionSection";
import { VisionSection } from "./VisionSection";
import { ValuesSection } from "./ValuesSection";
import { FaithSection } from "./FaithSection";
import { CommandmentsSection } from "./CommandmentsSection";
import { AboutCallToAction } from "./AboutCallToAction";

export function AboutPage({ t }: { t: Translation }) {
  const page = t.pages.about;

  return (
    <main id="main-content" className="min-h-screen bg-white text-neutral-900">
      <AboutHero page={page} churchLabel={t.pages.menu.label} />
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-16 px-4 py-12 sm:px-6 sm:py-16 lg:gap-24 lg:px-8 lg:py-20">
        <ChurchIdentity page={page} />
        <ChurchPresentation page={page} />
        <MissionSection page={page} />
        <VisionSection page={page} pillars={t.pillars} />
        <ValuesSection title={t.valuesTitle} description={t.valuesDescription} values={t.values} />
        <FaithSection title={t.faithTitle} description={t.faithDescription} faith={t.faith} />
        <CommandmentsSection page={page} commandments={t.commandments} />
        <AboutCallToAction page={page} />
      </div>
    </main>
  );
}
