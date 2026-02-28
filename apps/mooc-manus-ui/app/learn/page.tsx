import { LearnHero } from "./_components/LearnHero";
import { ArchOverview } from "./_components/ArchOverview";
import { ModuleCards } from "./_components/ModuleCards";
import { LearningPath } from "./_components/LearningPath";
import { KeyConcepts } from "./_components/KeyConcepts";
import { LearnFooter } from "./_components/LearnFooter";

export default function LearnPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#ededed] font-sans">
      <LearnHero />
      <ArchOverview />
      <ModuleCards />
      <LearningPath />
      <KeyConcepts />
      <LearnFooter />
    </div>
  );
}
