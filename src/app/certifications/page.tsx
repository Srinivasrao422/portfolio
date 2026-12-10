"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Calendar, Clock, CheckCircle2, Eye, X, Download, ShieldCheck, Award } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { CERTIFICATIONS, CertificationItem } from "@/data/portfolioData";
import { MotionStaggerContainer, MotionStaggerItem } from "@/components/ui/MotionWrapper";

export default function CertificationsPage() {
  const [activeCert, setActiveCert] = useState<CertificationItem | null>(null);

  // Close modal on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveCert(null);
      }
    };
    if (activeCert) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [activeCert]);

  return (
    <div className="pt-28 pb-20">
      <Container size="default">
        <SectionHeader
          as="h1"
          badge="Credentials & Training"
          title="Courses & Certifications"
          subtitle="Official course completions, technical training, and virtual internship credentials."
        />

        {/* 2-Column Responsive Certificate Gallery */}
        <MotionStaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl">
          {CERTIFICATIONS.map((cert) => (
            <MotionStaggerItem key={cert.id}>
              <Card
                hoverable={false}
                className="p-5 sm:p-6 space-y-4 bg-[#121824] border-[#1e293b] flex flex-col justify-between h-full hover:border-[#334155] transition-all duration-200"
              >
                <div className="space-y-3.5">
                  {/* Certificate Image Thumbnail Box */}
                  <div
                    onClick={() => setActiveCert(cert)}
                    className="relative w-full aspect-[16/10] rounded-xl overflow-hidden bg-slate-900 border border-slate-800 cursor-pointer group/img"
                  >
                    {cert.imageSrc ? (
                      <Image
                        src={cert.imageSrc}
                        alt={`Official certificate for ${cert.title}`}
                        fill
                        className="object-contain p-1 group-hover/img:scale-105 transition-transform duration-300"
                        unoptimized
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-slate-500">
                        <Award className="w-10 h-10" />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center gap-2">
                      <span className="px-3 py-1.5 rounded-lg bg-sky-950/90 text-sky-300 border border-sky-800/80 text-xs font-semibold inline-flex items-center gap-1.5 shadow-lg">
                        <Eye className="w-3.5 h-3.5" />
                        Preview Document
                      </span>
                    </div>
                  </div>

                  {/* Header Title & Issuer */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <Badge variant="accent">{cert.issuer}</Badge>
                      <span className="text-[11px] font-mono text-emerald-400 inline-flex items-center gap-1">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        Verified Asset
                      </span>
                    </div>
                    <h2 className="text-lg sm:text-xl font-bold text-[#f3f1ec] leading-snug">
                      {cert.title}
                    </h2>
                  </div>

                  {cert.description && (
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {cert.description}
                    </p>
                  )}
                </div>

                {/* Footer Metadata & Actions */}
                <div className="space-y-3 pt-3 border-t border-slate-800/80">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono text-slate-300">
                    {cert.period || cert.completionDate ? (
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                        <span>{cert.period || cert.completionDate}</span>
                      </div>
                    ) : null}

                    {cert.duration ? (
                      <div className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span>{cert.duration}</span>
                      </div>
                    ) : null}

                    {cert.score ? (
                      <div className="flex items-center gap-1.5 text-sky-300 font-semibold sm:col-span-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                        <span>{cert.score}</span>
                      </div>
                    ) : null}
                  </div>

                  <div className="pt-2 flex items-center justify-between gap-2 flex-wrap">
                    <button
                      type="button"
                      onClick={() => setActiveCert(cert)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[38px] text-xs font-semibold text-slate-100 hover:text-white bg-slate-900 border border-slate-700/80 rounded-lg transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                    >
                      <Eye className="w-3.5 h-3.5 text-sky-400" />
                      <span>View Full Certificate</span>
                    </button>

                    {cert.imageSrc && (
                      <a
                        href={cert.imageSrc}
                        download={`Srinivasa_Certificate_${cert.id}.svg`}
                        className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[38px] text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800/60 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                        title="Download official certificate asset"
                      >
                        <Download className="w-3.5 h-3.5 text-slate-400" />
                        <span>Download</span>
                      </a>
                    )}
                  </div>
                </div>
              </Card>
            </MotionStaggerItem>
          ))}
        </MotionStaggerContainer>

        {/* Full-Size Interactive Certificate Modal Preview */}
        {activeCert && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-cert-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md animate-in fade-in duration-200"
            onClick={() => setActiveCert(null)}
          >
            <div
              className="relative w-full max-w-4xl max-h-[92vh] bg-[#121824] border border-[#1e293b] rounded-2xl p-4 sm:p-6 space-y-4 shadow-2xl overflow-y-auto flex flex-col justify-between"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-3">
                <div className="space-y-1">
                  <span className="text-xs font-mono uppercase tracking-wider text-sky-400">
                    Original Certificate Document
                  </span>
                  <h3 id="modal-cert-title" className="text-lg sm:text-2xl font-bold text-[#f3f1ec]">
                    {activeCert.title}
                  </h3>
                  <p className="text-xs font-mono text-slate-300">
                    Issuer: {activeCert.issuer}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveCert(null)}
                  aria-label="Close certificate preview modal"
                  className="p-2 text-slate-400 hover:text-white bg-slate-900 border border-slate-800 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 cursor-pointer shrink-0"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Full-Size Document Display Area */}
              <div className="relative w-full min-h-[320px] sm:min-h-[460px] bg-white rounded-xl overflow-hidden border border-slate-700 shadow-inner flex items-center justify-center">
                {activeCert.imageSrc ? (
                  <Image
                    src={activeCert.imageSrc}
                    alt={`Full size original certificate for ${activeCert.title}`}
                    fill
                    className="object-contain p-2"
                    unoptimized
                  />
                ) : (
                  <div className="text-slate-500 font-mono text-sm">Certificate Image Preview</div>
                )}
              </div>

              {/* Modal Footer Controls */}
              <div className="pt-2 border-t border-slate-800 flex items-center justify-between gap-3 flex-wrap text-xs font-mono text-slate-300">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>Verified Official Record</span>
                </div>

                <div className="flex items-center gap-3">
                  {activeCert.imageSrc && (
                    <a
                      href={activeCert.imageSrc}
                      download={`Srinivasa_Certificate_${activeCert.id}.svg`}
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-slate-100 bg-slate-900 border border-slate-700 hover:bg-slate-800 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                    >
                      <Download className="w-4 h-4 text-sky-400" />
                      <span>Download File</span>
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setActiveCert(null)}
                    className="px-5 py-2 text-xs font-semibold text-slate-900 bg-slate-100 hover:bg-white rounded-lg transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </Container>
    </div>
  );
}
