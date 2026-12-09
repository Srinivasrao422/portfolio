import fs from "node:fs";
import path from "node:path";
import { Metadata } from "next";
import { Download, ExternalLink, AlertCircle, CheckCircle, Mail } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { PERSONAL_INFO, EDUCATION, EXPERIENCES, CERTIFICATIONS } from "@/data/portfolioData";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Resume",
  description: "View and download the resume of Kumbha Srinivasa Rao.",
  openGraph: {
    title: `Resume | ${PERSONAL_INFO.name}`,
    description:
      "Academic qualifications, internship experience, technical skills, and resume document.",
  },
};

export default function ResumePage() {
  const resumePath = path.join(process.cwd(), "public", "resume.pdf");
  const hasResumePdf = fs.existsSync(resumePath);

  return (
    <div className="pt-28 pb-20">
      <Container size="default">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <SectionHeader
            as="h1"
            badge="Curriculum Vitae"
            title="Resume"
            subtitle="Educational background, internships, certifications, and downloadable PDF resume."
            className="mb-0 max-w-2xl"
          />
          {hasResumePdf ? (
            <div className="flex flex-wrap items-center gap-3 self-start md:self-end">
              <Button href="/resume.pdf" external variant="outline" size="md">
                <ExternalLink className="w-4 h-4" />
                <span>View Resume</span>
              </Button>
              <a
                href="/resume.pdf"
                download="Kumbha_Srinivasa_Rao_Resume.pdf"
                className="inline-flex items-center justify-center font-medium rounded-lg transition-all duration-200 px-4 py-2.5 text-sm gap-2 bg-slate-100 text-slate-900 hover:bg-white border border-slate-200/20 shadow-sm"
              >
                <Download className="w-4 h-4" />
                <span>Download PDF</span>
              </a>
            </div>
          ) : (
            <div className="flex items-center gap-3 self-start md:self-end">
              <Button href={`mailto:${PERSONAL_INFO.email}?subject=Resume%20Request`} variant="secondary" size="md">
                <Mail className="w-4 h-4 text-[#a9bed5]" />
                <span>Request Resume via Email</span>
              </Button>
            </div>
          )}
        </div>

        {/* Resume PDF Status or Live PDF Preview */}
        {hasResumePdf ? (
          <Card hoverable={false} className="mb-8 p-4 sm:p-6 space-y-4 bg-[#101622] border-[#1e293b]">
            <div className="flex items-center justify-between gap-2 text-xs text-slate-300">
              <span className="font-mono text-[#a9bed5]">PDF Preview (/resume.pdf)</span>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#a9bed5] hover:text-white underline underline-offset-2"
              >
                <span>Open in full tab</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
            <div className="w-full h-[640px] rounded-lg overflow-hidden border border-slate-800 bg-slate-950">
              <iframe
                src="/resume.pdf"
                title="Kumbha Srinivasa Rao Resume PDF"
                className="w-full h-full"
              />
            </div>
          </Card>
        ) : (
          <Card hoverable={false} className="mb-8 bg-slate-900/80 border-slate-800 p-5">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-[#a9bed5] shrink-0 mt-0.5" />
              <div className="text-xs sm:text-sm text-slate-300 leading-relaxed space-y-1">
                <strong className="text-[#f3f1ec] block font-medium">
                  Resume PDF Pending Upload
                </strong>
                <p>
                  The official PDF file (<code className="px-1.5 py-0.5 bg-slate-800 text-[#a9bed5] rounded">public/resume.pdf</code>) has not been supplied in the workspace yet. Once you add your actual PDF at{" "}
                  <code className="px-1.5 py-0.5 bg-slate-800 text-[#a9bed5] rounded">web/public/resume.pdf</code>, this page automatically enables inline preview, browser view, and direct PDF download.
                </p>
              </div>
            </div>
          </Card>
        )}

        {/* Verified Resume Overview */}
        <Card hoverable={false} className="max-w-4xl mx-auto p-6 sm:p-10 space-y-8 bg-[#101622] border-[#1e293b]">
          {/* Header */}
          <div className="border-b border-slate-800 pb-6 space-y-2">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#f3f1ec]">
              {PERSONAL_INFO.name}
            </h2>
            <p className="text-[#a9bed5] font-medium">{PERSONAL_INFO.title}</p>
            <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-400 pt-2 font-mono">
              <span>{PERSONAL_INFO.location}</span>
              <span>{PERSONAL_INFO.email}</span>
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#a9bed5] hover:text-white underline underline-offset-2"
              >
                GitHub
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#a9bed5] hover:text-white underline underline-offset-2"
              >
                LinkedIn
              </a>
            </div>
          </div>

          {/* Education */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
              Education
            </h3>
            <div className="space-y-3">
              {EDUCATION.map((edu) => (
                <div
                  key={edu.id}
                  className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-1 text-sm"
                >
                  <div>
                    <div className="font-semibold text-[#f3f1ec]">{edu.degree}</div>
                    <div className="text-slate-400 text-xs">{edu.institution}</div>
                  </div>
                  <div className="sm:text-right font-mono text-xs text-[#a9bed5]">
                    <div>
                      {edu.scoreType}: {edu.score}
                    </div>
                    <div className="text-slate-400">{edu.year ?? edu.location}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Experience & Learning */}
          <div className="space-y-4 pt-4 border-t border-slate-800/80">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
              Internships & Learning
            </h3>
            <div className="space-y-4">
              {EXPERIENCES.map((exp) => (
                <div key={exp.id} className="space-y-1">
                  <div className="flex flex-wrap justify-between items-center gap-2 text-sm">
                    <span className="font-semibold text-[#f3f1ec]">
                      {exp.title} —{" "}
                      <span className="text-[#a9bed5] font-normal">
                        {exp.organization}
                      </span>
                    </span>
                    <span className="text-xs font-mono text-slate-400">
                      {exp.durationOrStatus}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400">{exp.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div className="space-y-4 pt-4 border-t border-slate-800/80">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
              Certifications
            </h3>
            <ul className="space-y-2 text-xs text-slate-300">
              {CERTIFICATIONS.map((cert) => (
                <li key={cert.id} className="flex items-center gap-2">
                  <CheckCircle className="w-3.5 h-3.5 text-[#a9bed5] shrink-0" />
                  <span>
                    <strong>{cert.issuer}</strong> — {cert.title}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Card>
      </Container>
    </div>
  );
}
