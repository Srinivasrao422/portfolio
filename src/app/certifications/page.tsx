import { Metadata } from "next";
import { Award, ExternalLink } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card } from "@/components/ui/Card";
import { CERTIFICATIONS, PERSONAL_INFO } from "@/data/portfolioData";

export const metadata: Metadata = {
  title: "Certifications",
  description:
    "Verified certifications and coursework credentials of Kumbha Srinivasa Rao.",
  openGraph: {
    title: `Certifications | ${PERSONAL_INFO.name}`,
    description:
      "NPTEL Human Computer Interaction and Skill Wallet Skill Development.",
  },
};

export default function CertificationsPage() {
  return (
    <div className="pt-28 pb-20">
      <Container size="default">
        <SectionHeader
          as="h1"
          badge="Credentials"
          title="Certifications"
          subtitle="Verified course and skill-development credentials."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
          {CERTIFICATIONS.map((cert) => (
            <Card
              key={cert.id}
              hoverable={false}
              className="p-6 space-y-4 bg-[#121824] border-[#1e293b]"
            >
              <div className="flex items-start gap-3.5">
                <div className="p-2.5 rounded-lg bg-sky-950/50 text-[#a9bed5] border border-sky-800/40 shrink-0">
                  <Award className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h2 className="text-lg font-semibold text-[#f3f1ec]">
                    {cert.title}
                  </h2>
                  <div className="text-xs text-[#a9bed5] font-mono">
                    Provider: {cert.issuer}
                  </div>
                </div>
              </div>

              {cert.description && (
                <p className="text-sm text-slate-400 leading-relaxed pt-3 border-t border-slate-800/60">
                  {cert.description}
                </p>
              )}

              {cert.certificateUrl && (
                <div className="pt-3 border-t border-slate-800/60">
                  <a
                    href={cert.certificateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#a9bed5] hover:text-white transition-colors"
                  >
                    <span>View Certificate</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
            </Card>
          ))}
        </div>
      </Container>
    </div>
  );
}
