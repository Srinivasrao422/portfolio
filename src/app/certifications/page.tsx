"use client";

import React, { useState, useEffect } from "react";
import { Award, Calendar, Clock, CheckCircle2, Eye, X, ShieldCheck } from "lucide-react";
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
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeCert]);

  return (
    <div className="pt-28 pb-20">
      <Container size="default">
        <SectionHeader
          as="h1"
          badge="Credentials & Certifications"
          title="Verified Certifications"
          subtitle="Official course completions, skill development programs, and virtual internship credentials."
        />

        <MotionStaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl">
          {CERTIFICATIONS.map((cert) => (
            <MotionStaggerItem key={cert.id}>
              <Card
                hoverable={false}
                className="p-6 sm:p-7 space-y-5 bg-[#121824] border-[#1e293b] flex flex-col justify-between h-full"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <div className="p-3 rounded-xl bg-sky-950/60 text-sky-400 border border-sky-800/40">
                      <Award className="w-6 h-6" />
                    </div>
                    <Badge variant="accent">{cert.issuer}</Badge>
                  </div>

                  <div className="space-y-1.5">
                    <h2 className="text-xl font-bold text-[#f3f1ec] leading-snug">
                      {cert.title}
                    </h2>
                    <p className="text-xs font-mono text-slate-300">
                      Issuing Entity: {cert.issuer}
                    </p>
                  </div>

                  {cert.description && (
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {cert.description}
                    </p>
                  )}
                </div>

                <div className="space-y-4 pt-4 border-t border-slate-800/80">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono text-slate-300">
                    {cert.period || cert.completionDate ? (
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-4 h-4 text-sky-400 shrink-0" />
                        <span>{cert.period || cert.completionDate}</span>
                      </div>
                    ) : null}

                    {cert.duration ? (
                      <div className="flex items-center gap-1.5">
                        <Clock className="w-4 h-4 text-slate-400 shrink-0" />
                        <span>{cert.duration}</span>
                      </div>
                    ) : null}

                    {cert.score ? (
                      <div className="flex items-center gap-1.5 text-sky-300 font-semibold sm:col-span-2">
                        <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0" />
                        <span>{cert.score}</span>
                      </div>
                    ) : null}
                  </div>

                  <div className="pt-2 flex items-center justify-between gap-3 flex-wrap">
                    <button
                      type="button"
                      onClick={() => setActiveCert(cert)}
                      className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] text-xs font-semibold text-slate-200 hover:text-white bg-slate-900 border border-slate-700/80 rounded-lg transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                    >
                      <Eye className="w-4 h-4 text-sky-400" />
                      <span>View Credential Details</span>
                    </button>

                    <div className="inline-flex items-center gap-1 text-[11px] font-mono text-slate-400">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Verified Record</span>
                    </div>
                  </div>
                </div>
              </Card>
            </MotionStaggerItem>
          ))}
        </MotionStaggerContainer>

        {/* Certificate Modal Preview */}
        {activeCert && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200"
            onClick={() => setActiveCert(null)}
          >
            <div
              className="relative w-full max-w-2xl bg-[#121824] border border-[#1e293b] rounded-2xl p-6 sm:p-8 space-y-6 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-4">
                <div className="space-y-1">
                  <span className="text-xs font-mono uppercase tracking-wider text-sky-400">
                    Credential Preview
                  </span>
                  <h3 id="modal-title" className="text-xl sm:text-2xl font-bold text-[#f3f1ec]">
                    {activeCert.title}
                  </h3>
                  <p className="text-xs font-mono text-slate-400">
                    Issuer: {activeCert.issuer}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveCert(null)}
                  aria-label="Close modal preview"
                  className="p-2 text-slate-400 hover:text-white bg-slate-900 border border-slate-800 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Body / Privacy Safe Verification Card */}
              <div className="p-6 rounded-xl bg-slate-900/90 border border-slate-800 space-y-4 text-sm text-slate-300">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-xl bg-sky-950/60 text-sky-400 border border-sky-800/40">
                    <Award className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="font-semibold text-[#f3f1ec] text-base">{activeCert.title}</div>
                    <div className="text-xs font-mono text-slate-400">{activeCert.issuer}</div>
                  </div>
                </div>

                <p className="text-sm leading-relaxed">{activeCert.description}</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-slate-800 font-mono text-xs">
                  {activeCert.period && <div><strong>Period:</strong> {activeCert.period}</div>}
                  {activeCert.completionDate && <div><strong>Completion Date:</strong> {activeCert.completionDate}</div>}
                  {activeCert.duration && <div><strong>Duration:</strong> {activeCert.duration}</div>}
                  {activeCert.score && <div><strong>Score:</strong> {activeCert.score}</div>}
                </div>

                <div className="pt-3 border-t border-slate-800/80 text-xs text-slate-400 leading-relaxed">
                  🔒 <em>Privacy Notice: Sensitive student registration identifiers and hall-ticket numbers are protected. Original high-resolution certificate images can be stored in <code>public/certificates/</code> upon explicit user authorization.</em>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => setActiveCert(null)}
                  className="px-5 py-2.5 text-sm font-semibold text-slate-900 bg-slate-100 hover:bg-white rounded-lg transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  Close Preview
                </button>
              </div>
            </div>
          </div>
        )}
      </Container>
    </div>
  );
}
