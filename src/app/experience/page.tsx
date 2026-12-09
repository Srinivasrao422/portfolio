import { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { EXPERIENCES, PERSONAL_INFO } from "@/data/portfolioData";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Virtual internship, full-stack coursework, and skill development activities of Kumbha Srinivasa Rao.",
  openGraph: {
    title: `Experience & Learning | ${PERSONAL_INFO.name}`,
    description:
      "SmartBridge virtual internship, Unified full-stack development course, and Skill Wallet skill development.",
  },
};

export default function ExperiencePage() {
  return (
    <div className="pt-28 pb-20">
      <Container size="default">
        <SectionHeader
          as="h1"
          badge="Internships & Learning"
          title="Internships & Development"
          subtitle="Verified virtual internship experience, coursework, and ongoing skill-development activities."
        />

        {/* Vertical Timeline */}
        <ol
          aria-label="Experience and learning timeline"
          className="relative max-w-4xl border-l border-slate-800 ml-3 sm:ml-4 space-y-8"
        >
          {EXPERIENCES.map((exp) => (
            <li key={exp.id} className="relative pl-7 sm:pl-10">
              {/* Timeline Accent Dot */}
              <span
                aria-hidden="true"
                className="absolute -left-[7px] top-6 w-3.5 h-3.5 rounded-full bg-[#0b0f17] border-2 border-[#a9bed5]"
              />

              <Card hoverable={false} className="space-y-3 p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1">
                    <h2 className="text-xl font-semibold text-[#f3f1ec]">
                      {exp.organization}
                    </h2>
                    <div className="text-sm text-[#a9bed5] font-medium">
                      {exp.title}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="accent">{exp.type}</Badge>
                    <span className="text-xs text-slate-300 font-mono px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800">
                      {exp.durationOrStatus}
                    </span>
                  </div>
                </div>

                <p className="text-sm text-slate-300 leading-relaxed pt-1">
                  {exp.description}
                </p>
              </Card>
            </li>
          ))}
        </ol>
      </Container>
    </div>
  );
}
