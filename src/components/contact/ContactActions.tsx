"use client";

import React, { useState } from "react";
import { Mail, Github, Linkedin, MapPin, Copy, Check, AlertCircle, ArrowUpRight } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export function ContactActions() {
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "error">("idle");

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

    setTimeout(() => {
      setCopyStatus("idle");
    }, 3000);
  };

  return (
    <div className="space-y-6">
      <Card hoverable={false} className="p-6 sm:p-8 space-y-6 bg-[#121824] border-[#1e293b]">
        {/* Direct Email + Copy Action */}
        <div className="p-4 sm:p-5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-4">
          <div className="flex items-start sm:items-center justify-between gap-4 flex-col sm:flex-row">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-lg bg-sky-950/50 text-[#a9bed5] border border-sky-800/40 shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="text-xs font-medium text-slate-400 uppercase tracking-wider">
                  Email Address
                </div>
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="text-sm sm:text-base font-semibold text-[#f3f1ec] hover:text-[#a9bed5] transition-colors break-all"
                >
                  {PERSONAL_INFO.email}
                </a>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
              <Button
                href={`mailto:${PERSONAL_INFO.email}`}
                variant="primary"
                size="sm"
                className="min-h-[40px]"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Send Email</span>
              </Button>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center justify-center gap-2 px-3.5 py-2 min-h-[40px] text-xs font-medium text-slate-200 hover:text-white bg-slate-800/90 hover:bg-slate-700/90 border border-slate-700/70 rounded-lg transition-colors cursor-pointer"
                aria-label={`Copy email address ${PERSONAL_INFO.email}`}
              >
                {copyStatus === "copied" ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Copied</span>
                  </>
                ) : copyStatus === "error" ? (
                  <>
                    <AlertCircle className="w-3.5 h-3.5 text-amber-400" />
                    <span>Copy Failed</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-[#a9bed5]" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div
            role="status"
            aria-live="polite"
            className="text-xs min-h-[1rem]"
          >
            {copyStatus === "copied" && (
              <span className="text-emerald-400">
                Email address copied to clipboard: {PERSONAL_INFO.email}
              </span>
            )}
            {copyStatus === "error" && (
              <span className="text-amber-300">
                Clipboard access was unavailable in this browser. You can use the Send Email link or copy {PERSONAL_INFO.email} manually.
              </span>
            )}
          </div>
        </div>

        {/* GitHub */}
        <a
          href={PERSONAL_INFO.github}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between gap-4 p-4 sm:p-5 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-[#334155] transition-colors group"
        >
          <div className="flex items-center gap-4 min-w-0">
            <div className="p-3 rounded-lg bg-sky-950/50 text-[#a9bed5] border border-sky-800/40 shrink-0">
              <Github className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="text-xs font-medium text-slate-400 uppercase tracking-wider">
                GitHub Profile
              </div>
              <div className="text-sm sm:text-base font-semibold text-[#f3f1ec] group-hover:text-[#a9bed5] transition-colors truncate">
                {PERSONAL_INFO.github}
              </div>
            </div>
          </div>
          <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-[#a9bed5] shrink-0" />
        </a>

        {/* LinkedIn */}
        <a
          href={PERSONAL_INFO.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between gap-4 p-4 sm:p-5 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-[#334155] transition-colors group"
        >
          <div className="flex items-center gap-4 min-w-0">
            <div className="p-3 rounded-lg bg-sky-950/50 text-[#a9bed5] border border-sky-800/40 shrink-0">
              <Linkedin className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="text-xs font-medium text-slate-400 uppercase tracking-wider">
                LinkedIn Profile
              </div>
              <div className="text-sm sm:text-base font-semibold text-[#f3f1ec] group-hover:text-[#a9bed5] transition-colors truncate">
                {PERSONAL_INFO.linkedin}
              </div>
            </div>
          </div>
          <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-[#a9bed5] shrink-0" />
        </a>

        {/* Location */}
        <div className="flex items-center gap-4 p-4 sm:p-5 rounded-xl bg-slate-900/80 border border-slate-800">
          <div className="p-3 rounded-lg bg-sky-950/50 text-[#a9bed5] border border-sky-800/40 shrink-0">
            <MapPin className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-medium text-slate-400 uppercase tracking-wider">
              Location
            </div>
            <div className="text-sm sm:text-base font-semibold text-[#f3f1ec]">
              {PERSONAL_INFO.location}
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
