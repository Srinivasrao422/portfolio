"use client";

import React from "react";
import { ArrowRight, Download, Github, MapPin, GraduationCap, Code2 } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { MotionFadeIn } from "@/components/ui/MotionWrapper";

export function Hero() {
  return (
    <section className="relative pt-28 sm:pt-36 pb-16 md:pb-24">
      <Container size="default">
        <div className="max-w-4xl space-y-8">
          {/* Role Eyebrow */}
          <MotionFadeIn delay={0.05}>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-slate-700/80 text-xs sm:text-sm text-slate-200 font-medium shadow-sm">
              <span className="w-2 h-2 rounded-full bg-sky-400 animate-pulse" />
              <span>{PERSONAL_INFO.title} • {PERSONAL_INFO.location}</span>
            </div>
          </MotionFadeIn>

          {/* Heading */}
          <MotionFadeIn delay={0.12} className="space-y-4">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#f3f1ec] leading-[1.12]">
              Hi, I&apos;m{" "}
              <span className="text-sky-300">
                Srinivasa Rao.
              </span>
            </h1>
            <p className="text-xl sm:text-2xl md:text-3xl font-semibold text-slate-200 leading-snug">
              {PERSONAL_INFO.tagline}
            </p>
          </MotionFadeIn>

          {/* Description & Verified Proof Point */}
          <MotionFadeIn delay={0.18} className="space-y-3">
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed font-normal">
              {PERSONAL_INFO.description}
            </p>
            <p className="text-xs sm:text-sm font-mono text-slate-400 border-l-2 border-sky-400 pl-3.5 py-0.5">
              CSE Student at {PERSONAL_INFO.college} (Class of {PERSONAL_INFO.expectedGraduation}) • 8 verified projects across Full Stack, Android, and Machine Learning.
            </p>
          </MotionFadeIn>

          {/* Action Buttons */}
          <MotionFadeIn delay={0.24} className="flex flex-wrap items-center gap-3 pt-2">
            <Button href="/projects" variant="primary" size="md" className="min-h-[44px]">
              <span>Explore Projects</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
            <Button href="/resume" variant="secondary" size="md" className="min-h-[44px]">
              <Download className="w-4 h-4 text-sky-300" />
              <span>Download Resume</span>
            </Button>
            <Button
              href={PERSONAL_INFO.github}
              external
              variant="outline"
              size="md"
              className="min-h-[44px]"
            >
              <Github className="w-4 h-4 text-slate-300" />
              <span>GitHub</span>
            </Button>
          </MotionFadeIn>

          {/* Metadata Cards / Key Specs */}
          <MotionFadeIn delay={0.32} className="pt-8 border-t border-slate-800/80">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm text-slate-300">
              <div className="flex items-center gap-3 p-4 rounded-xl bg-[#121824] border border-[#1e293b]">
                <div className="p-2.5 rounded-lg bg-sky-950/60 text-sky-300 border border-sky-800/40 shrink-0">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-slate-200">Degree & Score</div>
                  <div className="text-xs text-slate-300 font-mono">B.Tech CSE • {PERSONAL_INFO.cgpa} CGPA</div>
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 rounded-xl bg-[#121824] border border-[#1e293b]">
                <div className="p-2.5 rounded-lg bg-sky-950/60 text-sky-300 border border-sky-800/40 shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-slate-200">Location</div>
                  <div className="text-xs text-slate-300">{PERSONAL_INFO.location}</div>
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 rounded-xl bg-[#121824] border border-[#1e293b]">
                <div className="p-2.5 rounded-lg bg-sky-950/60 text-sky-300 border border-sky-800/40 shrink-0">
                  <Code2 className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-slate-200">Focus Areas</div>
                  <div className="text-xs text-slate-300">Full-Stack • Android • AI</div>
                </div>
              </div>
            </div>
          </MotionFadeIn>
        </div>
      </Container>
    </section>
  );
}
