"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Github, Code2, Clock } from "lucide-react";
import { PROJECTS, Project } from "@/data/portfolioData";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { MotionStaggerContainer, MotionStaggerItem } from "@/components/ui/MotionWrapper";

export function FeaturedProjects() {
  const featuredProjects = PROJECTS.filter((p) => p.featured).slice(0, 4);

  return (
    <section className="py-16 md:py-24 bg-[#090d14]/60 border-y border-[#182030]/80">
      <Container size="default">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <SectionHeader
            badge="Selected Works"
            title="Featured Projects"
            subtitle="Handcrafted web apps, Android applications, and machine learning models built for real-world impact."
            className="mb-0 max-w-2xl"
          />
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 text-sm sm:text-base font-semibold text-sky-400 hover:text-sky-300 transition-colors group self-start md:self-end focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-md py-1"
          >
            <span>View All 8 Projects</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
        </div>

        <MotionStaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {featuredProjects.map((project) => (
            <MotionStaggerItem key={project.id}>
              <ProjectCard project={project} />
            </MotionStaggerItem>
          ))}
        </MotionStaggerContainer>

        <div className="mt-12 text-center">
          <Button href="/projects" variant="outline" size="lg" className="min-h-[44px]">
            <span>Explore Complete Projects Archive (8)</span>
            <ArrowUpRight className="w-4 h-4" />
          </Button>
        </div>
      </Container>
    </section>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <Card className="flex flex-col justify-between h-full group border-[#1e293b] hover:border-[#334155] bg-[#121824] p-6 sm:p-7">
      <div className="space-y-4">
        {/* Header Badges */}
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <Badge variant="accent">{project.category}</Badge>
          <span className="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full border text-slate-200 bg-slate-900/90 border-slate-700/80">
            <Clock className="w-3.5 h-3.5 text-sky-400" />
            {project.status}
          </span>
        </div>

        {/* Title */}
        <div className="space-y-2">
          <h3 className="text-xl sm:text-2xl font-bold text-[#f3f1ec] group-hover:text-sky-300 transition-colors leading-snug">
            <Link
              href={`/projects/${project.id}`}
              className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-md"
            >
              {project.name}
            </Link>
          </h3>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
            {project.shortDescription}
          </p>
        </div>

        {/* Tech Stack Pills */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 text-xs font-mono text-slate-200 bg-slate-900/90 border border-slate-700/80 rounded-md"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Highlights */}
        <div className="pt-3 space-y-2 border-t border-slate-800/80 text-xs sm:text-sm text-slate-300">
          <div className="font-semibold text-slate-200 flex items-center gap-1.5 uppercase tracking-wider text-xs">
            <Code2 className="w-4 h-4 text-sky-400" />
            <span>Key Features:</span>
          </div>
          <ul className="space-y-1 text-slate-300 pl-1">
            {project.features.slice(0, 2).map((feat, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-sky-400 mt-1.5 shrink-0" />
                <span className="truncate">{feat}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Footer Links */}
      <div className="pt-5 mt-6 border-t border-slate-800/80 flex items-center justify-between gap-3 text-xs sm:text-sm">
        <div className="flex items-center gap-3">
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-md py-1"
            >
              <Github className="w-4 h-4 text-slate-400" />
              <span>Repository</span>
            </a>
          ) : (
            <span className="text-slate-400 font-mono text-xs">
              Local / Verified Scope
            </span>
          )}
        </div>

        <Link
          href={`/projects/${project.id}`}
          className="inline-flex items-center gap-1 text-sky-400 hover:text-sky-300 font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-md py-1"
        >
          <span>View Details</span>
          <ArrowUpRight className="w-4 h-4" />
        </Link>
      </div>
    </Card>
  );
}
