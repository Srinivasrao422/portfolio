import { Metadata } from "next";
import { GraduationCap, MapPin } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { EDUCATION, PERSONAL_INFO } from "@/data/portfolioData";

export const metadata: Metadata = {
  title: "Education",
  description:
    "Academic records for Kumbha Srinivasa Rao: B.Tech Computer Science Engineering, Intermediate, and SSC.",
  openGraph: {
    title: `Education | ${PERSONAL_INFO.name}`,
    description:
      "Seshadri Rao Gudlavalleru Engineering College, Oxfords VIT Junior College, and Government School.",
  },
};

export default function EducationPage() {
  return (
    <div className="pt-28 pb-20">
      <Container size="default">
        <SectionHeader
          as="h1"
          badge="Academic Qualifications"
          title="Education"
          subtitle="Academic background from secondary schooling through Bachelor of Technology in Computer Science Engineering."
        />

        <div className="space-y-6 max-w-4xl">
          {EDUCATION.map((edu) => (
            <Card
              key={edu.id}
              hoverable={false}
              className={`p-6 sm:p-8 space-y-4 ${
                edu.isPrimary
                  ? "border-[#334155] bg-[#141b28]"
                  : "border-[#1e293b] bg-[#121824]"
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-lg bg-sky-950/50 text-[#a9bed5] border border-sky-800/40 shrink-0 mt-0.5">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-xl font-semibold text-[#f3f1ec]">
                        {edu.institution}
                      </h2>
                      {edu.isPrimary && (
                        <Badge variant="accent">Current Degree</Badge>
                      )}
                    </div>
                    <div className="text-sm sm:text-base font-medium text-slate-300">
                      {edu.degree}
                    </div>
                    <div className="inline-flex items-center gap-1.5 text-xs text-slate-400">
                      <MapPin className="w-3.5 h-3.5 text-[#a9bed5]" />
                      <span>{edu.location}</span>
                    </div>
                  </div>
                </div>

                <div className="sm:text-right shrink-0 flex sm:flex-col items-baseline sm:items-end justify-between gap-2 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-800/70">
                  <span className="text-base font-semibold text-[#a9bed5] font-mono">
                    {edu.scoreType}: {edu.score}
                  </span>
                  {edu.year && (
                    <span className="text-xs font-mono text-slate-400">
                      {edu.year}
                    </span>
                  )}
                </div>
              </div>

              <p className="text-sm text-slate-400 pt-3 border-t border-slate-800/60">
                {edu.detail}
              </p>
            </Card>
          ))}
        </div>
      </Container>
    </div>
  );
}
