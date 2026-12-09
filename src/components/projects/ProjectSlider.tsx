"use client";

import React, { useState, useRef, useCallback } from "react";
import Link from "next/link";
import { motion, useReducedMotion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, ArrowUpRight, Github, Code2, Clock, Layers } from "lucide-react";
import { PROJECTS } from "@/data/portfolioData";
import { Badge } from "@/components/ui/Badge";

export function ProjectSlider() {
  const featuredProjects = PROJECTS.filter((p) => p.featured);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const sliderRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const totalSlides = featuredProjects.length;

  const handleNext = useCallback(() => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const handlePrev = useCallback(() => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      handleNext();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      handlePrev();
    }
  };

  const currentProject = featuredProjects[currentIndex];

  // Slide transition variants
  const slideVariants = {
    enter: (dir: number) => ({
      x: prefersReducedMotion ? 0 : dir > 0 ? 60 : -60,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      x: prefersReducedMotion ? 0 : dir > 0 ? -60 : 60,
      opacity: 0,
    }),
  };

  return (
    <div
      ref={sliderRef}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured projects carousel"
      className="relative space-y-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-xl"
    >
      {/* Slider Header Controls Bar */}
      <div className="flex items-center justify-between gap-4 flex-wrap pb-2 border-b border-slate-800/80">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold text-sky-300 bg-sky-950/40 border border-sky-800/50 rounded-full">
            <Layers className="w-3.5 h-3.5" />
            Spotlight Showcase
          </span>
          <span className="text-xs font-mono text-slate-300">
            Project {currentIndex + 1} of {totalSlides}
          </span>
        </div>

        {/* Carousel Navigation Buttons */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous project slide"
            className="p-2.5 min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-lg bg-slate-800/90 text-slate-200 hover:text-white hover:bg-slate-700/90 border border-slate-700/80 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Slide Indicator Dots */}
          <div className="flex items-center gap-1.5 px-2" role="tablist" aria-label="Select slide">
            {featuredProjects.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                role="tab"
                aria-selected={currentIndex === idx}
                aria-label={`Go to slide ${idx + 1}: ${p.name}`}
                onClick={() => {
                  setDirection(idx > currentIndex ? 1 : -1);
                  setCurrentIndex(idx);
                }}
                className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                  currentIndex === idx
                    ? "w-7 bg-sky-400"
                    : "w-2.5 bg-slate-700 hover:bg-slate-500"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next project slide"
            className="p-2.5 min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-lg bg-slate-800/90 text-slate-200 hover:text-white hover:bg-slate-700/90 border border-slate-700/80 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Screen Reader Live Status Announcement */}
      <div role="status" aria-live="polite" className="sr-only">
        Project {currentIndex + 1} of {totalSlides}: {currentProject.name} — {currentProject.category}
      </div>

      {/* Slide Container */}
      <div className="relative overflow-hidden min-h-[360px] sm:min-h-[320px] rounded-xl bg-[#121824] border border-[#1e293b] p-6 sm:p-8">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={currentProject.id}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              duration: prefersReducedMotion ? 0 : 0.35,
              ease: [0.215, 0.61, 0.355, 1],
            }}
            className="space-y-6"
          >
            {/* Badges Bar */}
            <div className="flex items-center justify-between gap-3 flex-wrap">
              <div className="flex items-center gap-2.5">
                <Badge variant="accent">{currentProject.category}</Badge>
                <span className="text-xs font-mono text-slate-400">
                  ID: #{currentProject.id}
                </span>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1 rounded-full border text-slate-200 bg-slate-900/90 border-slate-700/80">
                <Clock className="w-3.5 h-3.5 text-sky-400" />
                {currentProject.status}
              </span>
            </div>

            {/* Title & Description */}
            <div className="space-y-3">
              <h3 className="text-2xl sm:text-3xl font-bold text-[#f3f1ec] leading-snug">
                <Link
                  href={`/projects/${currentProject.id}`}
                  className="hover:text-sky-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-md"
                >
                  {currentProject.name}
                </Link>
              </h3>
              <p className="text-base text-slate-300 leading-relaxed max-w-3xl">
                {currentProject.description}
              </p>
            </div>

            {/* Tech Stack Chips */}
            <div className="space-y-2">
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 font-mono">
                Technology Stack:
              </div>
              <div className="flex flex-wrap gap-2">
                {currentProject.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 text-xs font-mono text-slate-200 bg-slate-900/90 border border-slate-700/80 rounded-md"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Implemented Features Preview */}
            <div className="pt-4 border-t border-slate-800/80 space-y-2">
              <div className="text-xs font-semibold text-slate-300 flex items-center gap-1.5 uppercase tracking-wider">
                <Code2 className="w-4 h-4 text-sky-400" />
                <span>Verified Capabilities:</span>
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-slate-300">
                {currentProject.features.slice(0, 4).map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-sky-400 mt-1.5 shrink-0" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Slide Action Buttons */}
            <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between gap-4 flex-wrap">
              <div className="flex items-center gap-3">
                {currentProject.githubUrl ? (
                  <a
                    href={currentProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-medium text-slate-200 hover:text-white bg-slate-900 border border-slate-700/80 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 min-h-[40px]"
                  >
                    <Github className="w-4 h-4 text-slate-400" />
                    <span>GitHub Repository</span>
                  </a>
                ) : (
                  <span className="text-xs text-slate-400 font-mono">
                    Local Development / Verified Scope
                  </span>
                )}
              </div>

              <Link
                href={`/projects/${currentProject.id}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-900 bg-slate-100 hover:bg-white rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 min-h-[44px]"
              >
                <span>View Full Case Study</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
