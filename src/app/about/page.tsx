import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, GraduationCap, Layers, Compass, Code2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { PERSONAL_INFO, SKILL_CATEGORIES, EDUCATION } from "@/data/portfolioData";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Kumbha Srinivasa Rao — Computer Science Engineering student building full-stack web apps, Android applications, and machine learning projects.",
  openGraph: {
    title: "About | Kumbha Srinivasa Rao",
    description: PERSONAL_INFO.aboutDescription,
  },
};

export default function AboutPage() {
  const primaryEducation = EDUCATION[0];

  return (
    <div className="pt-28 pb-20">
      <Container size="default">
        <SectionHeader
          as="h1"
          badge="About Me"
          title="A little about me."
          subtitle={PERSONAL_INFO.aboutDescription}
        />

        <div className="space-y-12">
          {/* Introduction + Focus */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card hoverable={false} className="lg:col-span-2 space-y-5 p-6 sm:p-8">
              <div className="space-y-2">
                <p className="text-xs font-mono uppercase tracking-wider text-[#a9bed5]">
                  Introduction
                </p>
                <h2 className="text-2xl font-semibold text-[#f3f1ec]">
                  {PERSONAL_INFO.name}
                </h2>
                <p className="text-sm text-slate-400">
                  {PERSONAL_INFO.title} • {PERSONAL_INFO.location}
                </p>
              </div>

              <div className="space-y-4 text-sm sm:text-base text-slate-300 leading-relaxed">
                <p>
                  I&apos;m a Computer Science Engineering student at{" "}
                  <span className="text-[#f3f1ec] font-medium">
                    {PERSONAL_INFO.college}
                  </span>
                  , graduating in {PERSONAL_INFO.expectedGraduation}.
                </p>
                <p className="text-slate-400">
                  I enjoy building applications that solve practical problems—from full-stack web platforms and management systems to native Android apps and machine learning workflows. I like understanding how systems connect end-to-end, from user interfaces and state management to backend APIs and databases.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-800/80">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#f3f1ec]">
                    <Layers className="w-4 h-4 text-[#a9bed5]" />
                    <span>What I Work On</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                    Full-stack web apps with React, Next.js, Node.js, and NestJS; native Android apps in Kotlin and Jetpack Compose; and Python / YOLOv8 ML projects.
                  </p>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#f3f1ec]">
                    <Compass className="w-4 h-4 text-[#a9bed5]" />
                    <span>Current Learning Focus</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                    Strengthening full-stack system architecture, clean MVVM Android patterns, and practical AI integration through hands-on project development and Skill Wallet activities.
                  </p>
                </div>
              </div>
            </Card>

            {/* Education Preview */}
            <Card hoverable={false} className="flex flex-col justify-between p-6 sm:p-8 space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="p-2.5 rounded-lg bg-sky-950/50 text-[#a9bed5] border border-sky-800/40">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <Badge variant="accent">Education Preview</Badge>
                </div>

                <div className="space-y-2">
                  <h2 className="text-lg font-semibold text-[#f3f1ec]">
                    {primaryEducation.degree}
                  </h2>
                  <p className="text-sm text-slate-300">
                    {primaryEducation.institution}
                  </p>
                  <p className="text-xs text-slate-400">
                    {primaryEducation.location}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs font-mono">
                  <span className="text-[#a9bed5]">
                    {primaryEducation.scoreType}: {primaryEducation.score}
                  </span>
                  <span className="text-slate-400">
                    {primaryEducation.year}
                  </span>
                </div>
              </div>

              <div className="space-y-3 pt-2">
                <Link
                  href="/education"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#a9bed5] hover:text-white transition-colors"
                >
                  <span>View full academic record</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </Card>
          </div>

          {/* Complete Technical Skills Section */}
          <section aria-labelledby="skills-heading" className="space-y-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#a9bed5]">
                <Code2 className="w-4 h-4" />
                <span>Technical Skills</span>
              </div>
              <h2
                id="skills-heading"
                className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#f3f1ec]"
              >
                Technologies & Tools
              </h2>
              <p className="text-sm sm:text-base text-slate-400 max-w-2xl">
                Languages, frameworks, databases, and developer tools used across my academic and personal projects.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {SKILL_CATEGORIES.map((category) => (
                <Card
                  key={category.id}
                  hoverable={false}
                  className="p-5 sm:p-6 space-y-3.5 bg-[#121824] border-[#1e293b]"
                >
                  <h3 className="text-base font-semibold text-[#f3f1ec]">
                    {category.name}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {category.items.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 text-xs font-mono text-slate-300 bg-slate-900/90 border border-slate-800 rounded-md"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </Card>
              ))}
            </div>
          </section>

          {/* View Projects CTA */}
          <Card hoverable={false} className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#121824] border-[#1e293b]">
            <div className="space-y-1">
              <h2 className="text-xl font-semibold text-[#f3f1ec]">
                Want to see what I&apos;ve built?
              </h2>
              <p className="text-sm text-slate-400">
                Browse all eight verified software projects with implemented features, tech stacks, and scope notes.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Button href="/projects" variant="primary" size="md">
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
              <Button href="/contact" variant="outline" size="md">
                <span>Contact Me</span>
              </Button>
            </div>
          </Card>
        </div>
      </Container>
    </div>
  );
}
