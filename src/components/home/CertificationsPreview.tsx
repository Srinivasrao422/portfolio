"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Calendar, Clock, CheckCircle2, Award, ShieldCheck } from "lucide-react";
import { CERTIFICATIONS } from "@/data/portfolioData";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { MotionScrollReveal, MotionStaggerContainer, MotionStaggerItem } from "@/components/ui/MotionWrapper";

export function CertificationsPreview() {
  const topCertifications = CERTIFICATIONS.slice(0, 4);

  return (
    <section className="py-16 md:py-24 bg-[#090d14]/60 border-t border-[#182030]/80">
      <Container size="default">
        <MotionScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <SectionHeader
              badge="Credentials & Training"
              title="Courses & Certifications"
              subtitle="Selected coursework, technical training, and virtual internship experience."
              className="mb-0 max-w-2xl"
            />
            <Link
              href="/certifications"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-400 hover:text-sky-300 transition-colors group self-start md:self-end focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-md py-1"
            >
              <span>View All 4 Certificates</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
          </div>
        </MotionScrollReveal>

        <MotionStaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {topCertifications.map((cert) => (
            <MotionStaggerItem key={cert.id}>
              <Card className="p-5 sm:p-6 space-y-4 bg-[#121824] border-[#1e293b] hover:border-[#334155] transition-all duration-200 hover:-translate-y-0.5 h-full flex flex-col justify-between">
                <div className="space-y-3.5">
                  {/* Certificate Thumbnail Preview */}
                  <Link
                    href="/certifications"
                    className="relative block w-full aspect-[16/10] rounded-xl overflow-hidden bg-slate-900 border border-slate-800 group/img focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                  >
                    {cert.imageSrc ? (
                      <Image
                        src={cert.imageSrc}
                        alt={`Official certificate thumbnail for ${cert.title}`}
                        fill
                        className="object-contain p-1 group-hover/img:scale-105 transition-transform duration-300"
                        unoptimized
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-slate-500">
                        <Award className="w-10 h-10" />
                      </div>
                    )}
                  </Link>

                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <Badge variant="accent">{cert.issuer}</Badge>
                      <span className="text-[11px] font-mono text-emerald-400 inline-flex items-center gap-1">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        Verified Asset
                      </span>
                    </div>

                    <h3 className="text-base sm:text-lg font-bold text-[#f3f1ec] leading-snug">
                      <Link
                        href="/certifications"
                        className="hover:text-sky-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-md"
                      >
                        {cert.title}
                      </Link>
                    </h3>
                  </div>

                  {cert.description && (
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {cert.description}
                    </p>
                  )}
                </div>

                <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between gap-3 text-xs font-mono text-slate-400 flex-wrap">
                  <div className="flex items-center gap-3">
                    {cert.period || cert.completionDate ? (
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-sky-400" />
                        {cert.period || cert.completionDate}
                      </span>
                    ) : null}

                    {cert.duration ? (
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-slate-400" />
                        {cert.duration}
                      </span>
                    ) : null}
                  </div>

                  {cert.score ? (
                    <span className="inline-flex items-center gap-1 text-sky-300 font-semibold">
                      <CheckCircle2 className="w-3.5 h-3.5 text-sky-400" />
                      {cert.score}
                    </span>
                  ) : null}
                </div>
              </Card>
            </MotionStaggerItem>
          ))}
        </MotionStaggerContainer>
      </Container>
    </section>
  );
}
