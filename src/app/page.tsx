import { Hero } from "@/components/home/Hero";
import { FeaturedProjects } from "@/components/home/FeaturedProjects";
import { SkillsOverview } from "@/components/home/SkillsOverview";
import { CertificationsPreview } from "@/components/home/CertificationsPreview";
import { QuickContact } from "@/components/home/QuickContact";

export default function Home() {
  return (
    <div className="space-y-0">
      <Hero />
      <FeaturedProjects />
      <SkillsOverview />
      <CertificationsPreview />
      <QuickContact />
    </div>
  );
}
