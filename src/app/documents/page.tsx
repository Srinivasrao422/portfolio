import { Metadata } from "next";
import { FileText, Download, ExternalLink, Award, ShieldCheck, FolderGit2 } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { CERTIFICATIONS, PERSONAL_INFO } from "@/data/portfolioData";

export const metadata: Metadata = {
  title: "Documents Library",
  description:
    "Official documents, resume PDF, and verified credentials for Kumbha Srinivasa Rao.",
  openGraph: {
    title: `Documents Library | ${PERSONAL_INFO.name}`,
    description:
      "Public documents library featuring resume PDF, certified credentials, and project document records.",
  },
};

export default function DocumentsPage() {
  return (
    <div className="pt-28 pb-20">
      <Container size="default">
        <SectionHeader
          as="h1"
          badge="Documents & Artifacts"
          title="Documents Library"
          subtitle="Verified public document records, resume PDF, and certified academic credentials."
        />

        <div className="space-y-10 max-w-4xl">
          {/* Category 1: Resume */}
          <section aria-labelledby="doc-resume-heading" className="space-y-4">
            <div className="flex items-center gap-2 text-base font-semibold text-[#f3f1ec]">
              <FileText className="w-5 h-5 text-sky-400" />
              <h2 id="doc-resume-heading">Curriculum Vitae / Resume</h2>
            </div>

            <Card hoverable={false} className="p-6 space-y-4 bg-[#121824] border-[#1e293b]">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg font-bold text-[#f3f1ec]">
                      Kumbha Srinivasa Rao — Official Resume PDF
                    </h3>
                    <Badge variant="accent">PDF Document</Badge>
                  </div>
                  <p className="text-xs font-mono text-slate-300">
                    Filename: Kumbha_Srinivasa_Rao_Resume.pdf • Updated 2026
                  </p>
                  <p className="text-sm text-slate-300 pt-1">
                    Contains verified academic qualifications, project technical descriptions, and internship records.
                  </p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <a
                    href="/resume"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-slate-200 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                  >
                    <ExternalLink className="w-4 h-4 text-sky-400" />
                    <span>View Page</span>
                  </a>
                  <a
                    href="/resume.pdf"
                    download="Kumbha_Srinivasa_Rao_Resume.pdf"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-slate-900 bg-slate-100 hover:bg-white rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download PDF</span>
                  </a>
                </div>
              </div>
            </Card>
          </section>

          {/* Category 2: Certifications Document Records */}
          <section aria-labelledby="doc-cert-heading" className="space-y-4">
            <div className="flex items-center gap-2 text-base font-semibold text-[#f3f1ec]">
              <Award className="w-5 h-5 text-sky-400" />
              <h2 id="doc-cert-heading">Verified Credentials & Course Records ({CERTIFICATIONS.length})</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {CERTIFICATIONS.map((cert) => (
                <Card key={cert.id} hoverable={false} className="p-5 space-y-3 bg-[#121824] border-[#1e293b]">
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="accent">{cert.issuer}</Badge>
                    <div className="inline-flex items-center gap-1 text-[11px] font-mono text-emerald-400">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>Verified</span>
                    </div>
                  </div>

                  <h3 className="text-base font-semibold text-[#f3f1ec] leading-snug">
                    {cert.title}
                  </h3>

                  <p className="text-xs text-slate-300 font-mono">
                    {cert.period || cert.completionDate} • {cert.duration || "Course Record"}
                  </p>
                </Card>
              ))}
            </div>
          </section>

          {/* Category 3: Project Technical Documentation */}
          <section aria-labelledby="doc-proj-heading" className="space-y-4">
            <div className="flex items-center gap-2 text-base font-semibold text-[#f3f1ec]">
              <FolderGit2 className="w-5 h-5 text-sky-400" />
              <h2 id="doc-proj-heading">Project Source Repositories & Specifications</h2>
            </div>

            <Card hoverable={false} className="p-6 space-y-3 bg-[#121824] border-[#1e293b]">
              <p className="text-sm text-slate-300 leading-relaxed">
                All 11 project specifications, technical feature lists, and verified deployment links are documented in the{" "}
                <Link href="/projects" className="text-sky-400 hover:text-sky-300 underline font-semibold">
                  Projects Catalog
                </Link>. Public source code repositories are linked directly on their respective case study pages.
              </p>
            </Card>
          </section>
        </div>
      </Container>
    </div>
  );
}
