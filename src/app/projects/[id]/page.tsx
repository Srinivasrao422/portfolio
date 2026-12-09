import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  Github,
  ExternalLink,
  Clock,
  AlertTriangle,
  Cpu,
  ImageIcon,
} from "lucide-react";
import { PROJECTS, PERSONAL_INFO } from "@/data/portfolioData";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";

interface ProjectPageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return PROJECTS.map((project) => ({
    id: project.id,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const project = PROJECTS.find((p) => p.id === resolvedParams.id);
  if (!project) return { title: "Project Not Found" };

  return {
    title: project.name,
    description: project.shortDescription,
    openGraph: {
      title: `${project.name} | ${PERSONAL_INFO.name}`,
      description: project.shortDescription,
    },
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const resolvedParams = await params;
  const project = PROJECTS.find((p) => p.id === resolvedParams.id);

  if (!project) {
    notFound();
  }

  return (
    <div className="pt-28 pb-20">
      <Container size="default">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-[#a9bed5] transition-colors mb-8 py-1"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Projects</span>
        </Link>

        <div className="space-y-8">
          {/* Header */}
          <div className="space-y-4 max-w-4xl">
            <div className="flex flex-wrap items-center gap-3">
              <Badge variant="accent">{project.category}</Badge>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium text-slate-300 bg-slate-900/80 border border-slate-700/70 rounded-full">
                <Clock className="w-3.5 h-3.5 text-[#a9bed5]" />
                {project.status}
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-[#f3f1ec] tracking-tight">
              {project.name}
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              {project.description}
            </p>
          </div>

          {/* Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2 space-y-6">
              {/* Implemented Features */}
              <Card hoverable={false} className="space-y-4">
                <h2 className="text-lg font-semibold text-[#f3f1ec] flex items-center gap-2">
                  <Cpu className="w-5 h-5 text-[#a9bed5]" />
                  <span>Implemented Features</span>
                </h2>
                <ul className="space-y-2.5 text-sm text-slate-300">
                  {project.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#a9bed5] mt-2 shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </Card>

              {/* Known Limitations */}
              <Card
                hoverable={false}
                className="space-y-3 bg-[#151720] border-amber-900/40"
              >
                <h2 className="text-base font-semibold text-amber-300 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-amber-400" />
                  <span>Known Limitations & Scope</span>
                </h2>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {project.limitations}
                </p>
              </Card>

              {/* Screenshots (only rendered when real screenshots are available) */}
              {project.screenshots && project.screenshots.length > 0 && (
                <Card hoverable={false} className="space-y-4">
                  <h2 className="text-lg font-semibold text-[#f3f1ec] flex items-center gap-2">
                    <ImageIcon className="w-5 h-5 text-[#a9bed5]" />
                    <span>Screenshots</span>
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {project.screenshots.map((shot, idx) => (
                      <figure key={idx} className="space-y-2">
                        <div className="relative aspect-video rounded-lg overflow-hidden border border-slate-800 bg-slate-900">
                          <Image
                            src={shot.src}
                            alt={shot.alt}
                            fill
                            className="object-cover"
                          />
                        </div>
                        {shot.caption && (
                          <figcaption className="text-xs text-slate-400">
                            {shot.caption}
                          </figcaption>
                        )}
                      </figure>
                    ))}
                  </div>
                </Card>
              )}
            </div>

            {/* Sidebar Metadata */}
            <div className="space-y-6">
              <Card hoverable={false} className="space-y-4">
                <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
                  Technology Stack
                </h2>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 text-xs font-mono text-slate-200 bg-slate-900 border border-slate-800 rounded-md"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="pt-4 border-t border-slate-800 space-y-3">
                  <div>
                    <div className="text-xs uppercase tracking-wider text-slate-400 mb-1">
                      Development Status
                    </div>
                    <div className="text-sm font-medium text-[#f3f1ec]">
                      {project.status}
                    </div>
                  </div>

                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-200 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg transition-colors"
                    >
                      <Github className="w-4 h-4" />
                      <span>View Verified Repository</span>
                    </a>
                  ) : (
                    <p className="text-xs text-slate-400 leading-relaxed pt-2 border-t border-slate-800/70">
                      No standalone repository URL is published for this project yet. Visit my{" "}
                      <a
                        href={PERSONAL_INFO.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#a9bed5] hover:text-white underline underline-offset-2"
                      >
                        GitHub profile
                      </a>{" "}
                      for public repositories.
                    </p>
                  )}

                  {project.liveDemoUrl && (
                    <a
                      href={project.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-900 bg-slate-100 hover:bg-white rounded-lg transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>Open Live Demo</span>
                    </a>
                  )}
                </div>
              </Card>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
