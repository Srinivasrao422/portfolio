"use client";

import React from "react";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card } from "@/components/ui/Card";
import { MotionStaggerContainer, MotionStaggerItem } from "@/components/ui/MotionWrapper";
import { Layout, Smartphone, Cpu, Database } from "lucide-react";

const ICONS = [Layout, Smartphone, Cpu, Database];

export function SkillsOverview() {
  return (
    <section className="py-16 md:py-24">
      <Container size="default">
        <SectionHeader
          badge="Technical Competencies"
          title="Skills & Core Stack"
          subtitle="Proficient across web frontend frameworks, modern Android SDKs, machine learning tooling, and database systems."
        />

        <MotionStaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PERSONAL_INFO.skills.map((skillGroup, idx) => {
            const IconComponent = ICONS[idx % ICONS.length];
            return (
              <MotionStaggerItem key={skillGroup.name}>
                <Card className="h-full bg-[#121824] border-[#1e293b] p-6 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-lg bg-sky-950/60 text-sky-400 border border-sky-800/40">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-semibold text-gray-100">
                      {skillGroup.name}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {skillGroup.items.map((item) => (
                      <span
                        key={item}
                        className="px-2.5 py-1 text-xs font-mono text-slate-300 bg-slate-900/80 border border-slate-800 rounded-md"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </Card>
              </MotionStaggerItem>
            );
          })}
        </MotionStaggerContainer>
      </Container>
    </section>
  );
}
