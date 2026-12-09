"use client";

import React from "react";
import { ArrowRight, Download, Github, MapPin, GraduationCap, Code2 } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { MotionFadeIn } from "@/components/ui/MotionWrapper";

export function Hero() {
  return (
    <section className="relative pt-28 sm:pt-36 pb-20 md:pb-28">
      <Container size="default">
        <div className="max-w-4xl space-y-8">
          {/* Role Eyebrow */}
          <MotionFadeIn delay={0.05}>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-slate-800 text-xs text-slate-300 font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-sky-300" />
              <span>{PERSONAL_INFO.title} • {PERSONAL_INFO.location}</span>
            </div>
          </MotionFadeIn>

          {/* Heading */}
          <MotionFadeIn delay={0.12} className="space-y-4">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#f3f1ec] leading-[1.1]">
              Hi, I&apos;m{" "}
              <span className="text-[#a9bed5]">
                Srinivasa Rao.
              </span>
            </h1>
            <p className="text-xl sm:text-2xl md:text-3xl font-medium text-slate-300 leading-snug">
              {PERSONAL_INFO.tagline}
            </p>
          </MotionFadeIn>

          {/* Description */}
          <MotionFadeIn delay={0.18}>
            <p className="text-base sm:text-lg text-slate-400 max-w-2xl leading-relaxed font-normal">
              {PERSONAL_INFO.description}
            </p>
          </MotionFadeIn>

          {/* Action Buttons */}
          <MotionFadeIn delay={0.24} className="flex flex-wrap items-center gap-3 pt-2">
            <Button href="/projects" variant="primary" size="md">
              <span>Explore Projects</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
            <Button href="/resume" variant="secondary" size="md">
              <Download className="w-4 h-4 text-[#a9bed5]" />
              <span>Download Resume</span>
            </Button>
            <Button
              href={PERSONAL_INFO.github}
              external
              variant="outline"
              size="md"
            >
              <Github className="w-4 h-4" />
              <span>GitHub</span>
            </Button>
          </MotionFadeIn>

          {/* Metadata Cards / Key Specs */}
          <MotionFadeIn delay={0.5} className="pt-8 border-t border-slate-800/80">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm text-slate-400">
              <div className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-900/60 border border-slate-800/80">
                <div className="p-2 rounded-lg bg-sky-950/60 text-sky-400 border border-sky-800/40">
                  <GraduationCap className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-medium text-slate-300">Degree & CGPA</div>
                  <div className="text-xs text-slate-400 font-mono">B.Tech CSE • {PERSONAL_INFO.cgpa} CGPA</div>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-900/60 border border-slate-800/80">
                <div className="p-2 rounded-lg bg-sky-950/60 text-sky-400 border border-sky-800/40">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-medium text-slate-300">Location</div>
                  <div className="text-xs text-slate-400">{PERSONAL_INFO.location}</div>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-900/60 border border-slate-800/80">
                <div className="p-2 rounded-lg bg-sky-950/60 text-sky-400 border border-sky-800/40">
                  <Code2 className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-medium text-slate-300">Focus Areas</div>
                  <div className="text-xs text-slate-400">Full-Stack • Android • AI</div>
                </div>
              </div>
            </div>
          </MotionFadeIn>
        </div>
      </Container>
    </section>
  );
}
