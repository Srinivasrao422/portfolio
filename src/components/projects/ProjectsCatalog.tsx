"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { ArrowUpRight, Github, Code2, Clock } from "lucide-react";
import {
  PROJECTS,
  PROJECT_CATEGORIES,
  ProjectCategory,
} from "@/data/portfolioData";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

type FilterValue = "All" | ProjectCategory;

export function ProjectsCatalog() {
  const [selectedCategory, setSelectedCategory] = useState<FilterValue>("All");

  const counts = useMemo(() => {
    const map: Record<FilterValue, number> = {
      All: PROJECTS.length,
      "Full Stack": 0,
      Android: 0,
      "Machine Learning": 0,
      "Python Applications": 0,
    };
    for (const project of PROJECTS) {
      map[project.category] += 1;
    }
    return map;
  }, []);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "All") return PROJECTS;
    return PROJECTS.filter((project) => project.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div className="space-y-8">
      {/* Category Filter Bar */}
      <div
        role="group"
        aria-label="Filter projects by category"
        className="flex flex-wrap items-center gap-2"
      >
        {PROJECT_CATEGORIES.map((category) => {
          const isActive = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              aria-pressed={isActive}
              onClick={() => setSelectedCategory(category)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg text-sm font-medium border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                isActive
                  ? "bg-slate-100 text-slate-900 border-slate-100 font-semibold"
                  : "bg-[#121824] text-slate-200 border-[#1e293b] hover:border-[#334155] hover:text-white"
              }`}
            >
              <span>{category}</span>
              <span
                className={`text-xs font-mono px-1.5 py-0.5 rounded ${
                  isActive
                    ? "bg-slate-900/15 text-slate-900 font-bold"
                    : "bg-slate-900 text-slate-300 border border-slate-800"
                }`}
              >
                {counts[category]}
              </span>
            </button>
          );
        })}
      </div>

      {/* Live Result Summary */}
      <p className="text-xs sm:text-sm font-mono text-slate-300" aria-live="polite">
        Showing {filteredProjects.length} of {PROJECTS.length} projects
        {selectedCategory !== "All" ? ` in ${selectedCategory}` : ""}
      </p>

      {/* Projects Grid */}
      {filteredProjects.length === 0 ? (
        <Card hoverable={false} className="p-8 text-center space-y-2">
          <p className="text-base text-slate-200 font-medium">
            No projects matched this category.
          </p>
          <button
            type="button"
            onClick={() => setSelectedCategory("All")}
            className="text-sm font-medium text-sky-400 hover:text-sky-300 underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded"
          >
            Reset to All Projects
          </button>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {filteredProjects.map((project) => (
            <Card
              key={project.id}
              className="flex flex-col justify-between h-full group border-[#1e293b] hover:border-[#334155] bg-[#121824] p-6 sm:p-7"
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge variant="accent">{project.category}</Badge>
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full border text-slate-200 bg-slate-900/90 border-slate-700/80">
                    <Clock className="w-3.5 h-3.5 text-sky-400" />
                    {project.status}
                  </span>
                </div>

                <div className="space-y-2">
                  <h2 className="text-xl sm:text-2xl font-bold text-[#f3f1ec] group-hover:text-sky-300 transition-colors leading-snug">
                    <Link
                      href={`/projects/${project.id}`}
                      className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-md"
                    >
                      {project.name}
                    </Link>
                  </h2>
                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
                    {project.shortDescription}
                  </p>
                </div>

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

                <div className="pt-3 space-y-2 border-t border-slate-800/80 text-xs sm:text-sm text-slate-300">
                  <div className="font-semibold text-slate-200 flex items-center gap-1.5 uppercase tracking-wider text-xs">
                    <Code2 className="w-4 h-4 text-sky-400" />
                    <span>Key Implemented Areas:</span>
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

              <div className="pt-5 mt-6 border-t border-slate-800/80 flex items-center justify-between gap-3 text-xs sm:text-sm">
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
                    {project.status}
                  </span>
                )}

                <Link
                  href={`/projects/${project.id}`}
                  className="inline-flex items-center gap-1 text-sky-400 hover:text-sky-300 font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-md py-1"
                >
                  <span>View Details</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
