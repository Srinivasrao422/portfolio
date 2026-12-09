import { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ProjectsCatalog } from "@/components/projects/ProjectsCatalog";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore eight verified software projects by Kumbha Srinivasa Rao across Full Stack Web, Android, Machine Learning, and Python Applications.",
  openGraph: {
    title: "Projects | Kumbha Srinivasa Rao",
    description:
      "Eight software engineering projects spanning Full Stack, Android, Machine Learning, and Python Applications.",
  },
};

export default function ProjectsPage() {
  return (
    <div className="pt-28 pb-20">
      <Container size="default">
        <SectionHeader
          as="h1"
          badge="Portfolio Archive"
          title="Projects"
          subtitle="All eight projects spanning full-stack web systems, Android applications, machine learning, and Python tooling."
        />

        <ProjectsCatalog />
      </Container>
    </div>
  );
}
