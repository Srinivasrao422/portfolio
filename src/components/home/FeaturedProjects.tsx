"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ExternalLink, Github, Clock, Sparkles, Grid, SlidersHorizontal, BookOpen } from "lucide-react";
import { PROJECTS, Project } from "@/data/portfolioData";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { MotionScrollReveal, MotionStaggerContainer, MotionStaggerItem } from "@/components/ui/MotionWrapper";
import { ProjectSlider } from "@/components/projects/ProjectSlider";

export function FeaturedProjects() {
  const [viewMode, setViewMode] = useState<"grid" | "slider">("slider");
  const featuredProjects = PROJECTS.filter((p) => p.featured).slice(0, 4);

  return (
    <section className="py-16 md:py-24 bg-[#090d14]/60 border-y border-[#182030]/80">
      <Container size="default">
        <MotionScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <SectionHeader
              badge="Selected Works"
              title="Featured Projects"
              subtitle="Handcrafted web apps, Android applications, and machine learning models built for real-world impact."
              className="mb-0 max-w-2xl"
            />

            <div className="flex items-center gap-3 self-start md:self-end flex-wrap">
              {/* Layout Switcher */}
              <div
                role="group"
                aria-label="Select projects layout view"
                className="inline-flex items-center p-1 rounded-lg bg-[#121824] border border-[#1e293b]"
              >
                <button
                  type="button"
                  aria-label="Switch to Interactive Slider view"
                  aria-pressed={viewMode === "slider"}
                  onClick={() => setViewMode("slider")}
                  className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                    viewMode === "slider"
                      ? "bg-sky-950/60 text-sky-300 border border-sky-800/50 font-semibold"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  <span>Spotlight Slider</span>
                </button>
                <button
                  type="button"
                  aria-label="Switch to Editorial Grid view"
                  aria-pressed={viewMode === "grid"}
                  onClick={() => setViewMode("grid")}
                  className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                    viewMode === "grid"
                      ? "bg-sky-950/60 text-sky-300 border border-sky-800/50 font-semibold"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  <Grid className="w-3.5 h-3.5" />
                  <span>Editorial Grid</span>
                </button>
              </div>

              <Link
                href="/projects"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-400 hover:text-sky-300 transition-colors group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-md py-1"
              >
                <span>View All 11 Projects</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>
            </div>
          </div>
        </MotionScrollReveal>

        {/* View Mode Rendering */}
        {viewMode === "slider" ? (
          <MotionScrollReveal delay={0.1}>
            <ProjectSlider />
          </MotionScrollReveal>
        ) : (
          <MotionStaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {featuredProjects.map((project, index) => (
              <MotionStaggerItem key={project.id}>
                <EditorialProjectCard project={project} isPrimarySpotlight={index === 0} />
              </MotionStaggerItem>
            ))}
          </MotionStaggerContainer>
        )}

        <MotionScrollReveal delay={0.25} className="mt-12 text-center">
          <Button href="/projects" variant="outline" size="lg" className="min-h-[44px]">
            <span>Explore Complete Projects Archive (11)</span>
            <ArrowUpRight className="w-4 h-4" />
          </Button>
        </MotionScrollReveal>
      </Container>
    </section>
  );
}

function EditorialProjectCard({
  project,
  isPrimarySpotlight = false,
}: {
  project: Project;
  isPrimarySpotlight?: boolean;
}) {
  const hasLiveDemo = Boolean(project.liveDemoUrl);

  return (
    <Card
      className={`flex flex-col justify-between h-full group transition-all duration-200 hover:-translate-y-1 p-6 sm:p-7 bg-[#121824] ${
        isPrimarySpotlight
          ? "border-sky-800/60 hover:border-sky-500/80 hover:shadow-xl hover:shadow-sky-950/40 md:col-span-2"
          : "border-[#1e293b] hover:border-[#334155] hover:shadow-lg hover:shadow-slate-950/50"
      }`}
    >
      <div className="space-y-4">
        {/* Header Badges */}
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-2">
            <Badge variant="accent">{project.category}</Badge>
            {isPrimarySpotlight && (
              <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-0.5 rounded-full bg-sky-950/70 border border-sky-800/60 text-sky-300">
                <Sparkles className="w-3 h-3 text-sky-400" />
                Top Featured
              </span>
            )}
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full border text-slate-200 bg-slate-900/90 border-slate-700/80">
            <Clock className="w-3.5 h-3.5 text-sky-400" />
            {project.status}
          </span>
        </div>

        {/* Title */}
        <div className="space-y-2">
          <h3 className={`font-bold text-[#f3f1ec] group-hover:text-sky-300 transition-colors leading-snug ${isPrimarySpotlight ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl'}`}>
            {hasLiveDemo ? (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-md"
                aria-label={`Open live demo for ${project.name} in a new tab`}
              >
                <span>{project.name}</span>
                <ExternalLink className="w-4 h-4 text-sky-400 shrink-0 opacity-80 group-hover:opacity-100" />
              </a>
            ) : (
              <Link
                href={`/projects/${project.id}`}
                className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-md"
              >
                {project.name}
              </Link>
            )}
          </h3>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
            {project.shortDescription}
          </p>
        </div>

        {/* Top 3-4 Tech Stack Pills */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {project.techStack.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 text-xs font-mono text-slate-200 bg-slate-900/90 border border-slate-700/80 rounded-md"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Footer Links & Primary Action */}
      <div className="pt-5 mt-6 border-t border-slate-800/80 flex items-center justify-between gap-3 text-xs sm:text-sm flex-wrap">
        <div className="flex items-center gap-3">
          <Link
            href={`/projects/${project.id}`}
            className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-md py-1"
          >
            <BookOpen className="w-4 h-4 text-slate-400" />
            <span>Case Study</span>
          </Link>

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-md py-1"
            >
              <Github className="w-4 h-4 text-slate-400" />
              <span>Repository</span>
            </a>
          )}
        </div>

        {hasLiveDemo ? (
          <a
            href={project.liveDemoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold text-slate-900 bg-slate-100 hover:bg-white rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 min-h-[40px]"
            aria-label={`Open live demo for ${project.name} in a new tab`}
          >
            <span>Live Application</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        ) : (
          <Link
            href={`/projects/${project.id}`}
            className="inline-flex items-center gap-1 text-sky-400 hover:text-sky-300 font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-md py-1 group/btn"
          >
            <span>View Details</span>
            <ArrowUpRight className="w-4 h-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
          </Link>
        )}
      </div>
    </Card>
  );
}
