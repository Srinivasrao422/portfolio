"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { ArrowUpRight, Layers } from "lucide-react";
import { TECHNOLOGIES, TechnologyItem } from "@/data/portfolioData";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { TechIcon } from "@/components/ui/TechIcons";
import { MotionScrollReveal, MotionStaggerContainer, MotionStaggerItem } from "@/components/ui/MotionWrapper";

type TechCategoryFilter = "All" | "Frontend" | "Backend" | "Databases" | "Android" | "AI/ML" | "Tools";

const TECH_CATEGORIES: readonly TechCategoryFilter[] = [
  "All",
  "Frontend",
  "Backend",
  "Databases",
  "Android",
  "AI/ML",
  "Tools",
] as const;

export function SkillsOverview() {
  const [selectedCategory, setSelectedCategory] = useState<TechCategoryFilter>("All");

  const filteredTechnologies = useMemo(() => {
    if (selectedCategory === "All") return TECHNOLOGIES;
    return TECHNOLOGIES.filter((t) => t.category === selectedCategory);
  }, [selectedCategory]);

  const categoryCounts = useMemo(() => {
    const map: Record<TechCategoryFilter, number> = {
      All: TECHNOLOGIES.length,
      Frontend: 0,
      Backend: 0,
      Databases: 0,
      Android: 0,
      "AI/ML": 0,
      Tools: 0,
    };
    for (const tech of TECHNOLOGIES) {
      if (map[tech.category] !== undefined) {
        map[tech.category] += 1;
      }
    }
    return map;
  }, []);

  return (
    <section className="py-16 md:py-24">
      <Container size="default">
        <MotionScrollReveal>
          {/* Header matching requested preview specification */}
          <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
            <span className="text-xs font-semibold uppercase tracking-widest text-sky-400 block">
              TOOLS & TECHNOLOGIES
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#f3f1ec]">
              Technologies I Work With
            </h2>
            <p className="text-[#a9bed5] text-sm sm:text-base leading-relaxed">
              The languages, frameworks, and tools I use to build web applications, Android apps, and practical software.
            </p>
          </div>

          {/* Category Filter Bar */}
          <div
            role="group"
            aria-label="Filter technologies by category"
            className="flex flex-wrap items-center justify-center gap-2 mb-10"
          >
            {TECH_CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-xl text-xs sm:text-sm font-medium border transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                    isActive
                      ? "bg-slate-100 text-slate-900 border-slate-100 font-bold shadow-md shadow-slate-100/10"
                      : "bg-[#121824] text-slate-300 border-[#1e293b] hover:border-[#334155] hover:text-white"
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`text-[11px] font-mono px-1.5 py-0.5 rounded-md ${
                      isActive
                        ? "bg-slate-900/15 text-slate-900 font-bold"
                        : "bg-slate-900 text-slate-400 border border-slate-800"
                    }`}
                  >
                    {categoryCounts[category]}
                  </span>
                </button>
              );
            })}
          </div>
        </MotionScrollReveal>

        {/* Technologies Grid matching requested card design */}
        <MotionStaggerContainer className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 sm:gap-6">
          {filteredTechnologies.map((tech) => (
            <MotionStaggerItem key={tech.name}>
              <TechCard tech={tech} />
            </MotionStaggerItem>
          ))}
        </MotionStaggerContainer>
      </Container>
    </section>
  );
}

function TechCard({ tech }: { tech: TechnologyItem }) {
  const hasProjects = tech.relatedProjectIds && tech.relatedProjectIds.length > 0;

  return (
    <Card
      className={`bg-[#121824] border border-[#1e293b] rounded-2xl p-6 sm:p-7 text-center flex flex-col items-center justify-between h-full space-y-4 transition-all duration-200 hover:border-sky-500/60 hover:-translate-y-1 hover:shadow-xl hover:shadow-sky-950/30 group cursor-pointer`}
    >
      <div className="flex flex-col items-center space-y-3 w-full">
        {/* Centered Icon Container */}
        <div className="w-12 h-12 rounded-xl bg-slate-900/90 text-sky-400 border border-slate-800 flex items-center justify-center group-hover:border-sky-800/60 group-hover:scale-110 transition-all duration-200 shadow-inner">
          <TechIcon name={tech.name} className="w-6 h-6" />
        </div>

        {/* Tech Title & Role Sub-label */}
        <div className="space-y-1 text-center">
          <h3 className="text-base sm:text-lg font-bold text-[#f3f1ec] group-hover:text-sky-300 transition-colors leading-tight">
            {tech.name}
          </h3>
          <p className="text-xs text-slate-400 font-medium">
            {tech.roleLabel}
          </p>
        </div>
      </div>

      {hasProjects && (
        <div className="pt-2 border-t border-slate-800/60 w-full flex items-center justify-between text-[11px] font-mono text-slate-400">
          <span className="inline-flex items-center gap-1 text-sky-400 font-medium">
            <Layers className="w-3 h-3" />
            {tech.relatedProjectIds!.length} {tech.relatedProjectIds!.length === 1 ? "project" : "projects"}
          </span>
          <Link
            href="/projects"
            className="text-slate-400 group-hover:text-sky-300 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-sky-400 rounded"
            aria-label={`View projects built with ${tech.name}`}
          >
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      )}
    </Card>
  );
}
