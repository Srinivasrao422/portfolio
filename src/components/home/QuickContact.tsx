"use client";

import React from "react";
import { Mail, Github, Linkedin, Copy, Check, AlertCircle } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { MotionScrollReveal } from "@/components/ui/MotionWrapper";

export function QuickContact() {
  const [copyStatus, setCopyStatus] = React.useState<"idle" | "copied" | "error">("idle");

  const handleCopyEmail = async () => {
    const fallbackCopy = () => {
      const textarea = document.createElement("textarea");
      textarea.value = PERSONAL_INFO.email;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(textarea);
      return ok;
    };

    try {
      if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(PERSONAL_INFO.email);
        setCopyStatus("copied");
      } else {
        setCopyStatus(fallbackCopy() ? "copied" : "error");
      }
    } catch {
      try {
        setCopyStatus(fallbackCopy() ? "copied" : "error");
      } catch {
        setCopyStatus("error");
      }
    }

    setTimeout(() => setCopyStatus("idle"), 2500);
  };

  return (
    <section className="py-16 md:py-24 bg-[#090d14]/70 border-t border-[#182030]/80">
      <Container size="default">
        <MotionScrollReveal>
          <Card hoverable={false} className="relative overflow-hidden p-8 sm:p-12 bg-[#121824] border-[#1e293b]">
            <div className="max-w-3xl space-y-6">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold text-sky-300 bg-sky-950/40 border border-sky-800/50 rounded-full">
                Let&apos;s Connect
              </span>

              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#f3f1ec]">
                Interested in collaborating or discussing opportunities?
              </h2>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
                Open to software engineering, full-stack web, and Android development opportunities. Reach out directly via email or connect on GitHub and LinkedIn.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-4">
                <Button href={`mailto:${PERSONAL_INFO.email}`} variant="primary" size="md" className="min-h-[44px]">
                  <Mail className="w-4 h-4 text-slate-900" />
                  <span>Send Email</span>
                </Button>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label={`Copy email address ${PERSONAL_INFO.email}`}
                  className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] text-sm font-semibold text-slate-200 hover:text-white bg-slate-800/90 hover:bg-slate-700/90 border border-slate-700/80 rounded-lg transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  {copyStatus === "copied" ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : copyStatus === "error" ? (
                    <AlertCircle className="w-4 h-4 text-amber-400" />
                  ) : (
                    <Copy className="w-4 h-4 text-slate-400" />
                  )}
                  <span>
                    {copyStatus === "copied"
                      ? "Email Copied!"
                      : copyStatus === "error"
                      ? "Copy unavailable"
                      : PERSONAL_INFO.email}
                  </span>
                </button>
              </div>

              <div role="status" aria-live="polite" className="sr-only">
                {copyStatus === "copied" && "Email address copied to clipboard"}
                {copyStatus === "error" && "Unable to copy email address automatically"}
              </div>

              <div className="flex items-center gap-4 pt-6 border-t border-slate-800/80 text-sm text-slate-300">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-sky-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-sm"
                >
                  <Github className="w-4 h-4 text-slate-400" />
                  <span>GitHub</span>
                </a>
                <span className="text-slate-600">•</span>
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-sky-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-sm"
                >
                  <Linkedin className="w-4 h-4 text-slate-400" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </Card>
        </MotionScrollReveal>
      </Container>
    </section>
  );
}
