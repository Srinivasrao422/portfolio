import React from "react";
import Link from "next/link";
import { Github, Linkedin, Mail } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { Container } from "@/components/ui/Container";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#080b11] border-t border-[#1a2333] pt-14 pb-10 text-slate-300 text-sm">
      <Container size="large">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 pb-12 border-b border-slate-800/80">
          {/* Brand Info */}
          <div className="sm:col-span-2 space-y-3.5">
            <h3 className="text-lg font-bold text-[#f3f1ec]">
              {PERSONAL_INFO.name}
            </h3>
            <p className="text-slate-300 max-w-md text-sm leading-relaxed">
              {PERSONAL_INFO.description}
            </p>
            <p className="text-xs text-slate-400 font-mono">
              {PERSONAL_INFO.college} • Class of {PERSONAL_INFO.expectedGraduation}
            </p>
          </div>

          {/* Quick Nav Links */}
          <div className="space-y-3.5">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-200">
              Navigation
            </h4>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
              <li>
                <Link
                  href="/"
                  className="text-slate-300 hover:text-sky-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-sm"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-slate-300 hover:text-sky-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-sm"
                >
                  About Me
                </Link>
              </li>
              <li>
                <Link
                  href="/projects"
                  className="text-slate-300 hover:text-sky-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-sm"
                >
                  Projects
                </Link>
              </li>
              <li>
                <Link
                  href="/experience"
                  className="text-slate-300 hover:text-sky-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-sm"
                >
                  Experience
                </Link>
              </li>
              <li>
                <Link
                  href="/education"
                  className="text-slate-300 hover:text-sky-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-sm"
                >
                  Education
                </Link>
              </li>
              <li>
                <Link
                  href="/certifications"
                  className="text-slate-300 hover:text-sky-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-sm"
                >
                  Certifications
                </Link>
              </li>
              <li>
                <Link
                  href="/documents"
                  className="text-slate-300 hover:text-sky-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-sm"
                >
                  Documents
                </Link>
              </li>
              <li>
                <Link
                  href="/resume"
                  className="text-slate-300 hover:text-sky-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-sm"
                >
                  Resume
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-slate-300 hover:text-sky-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-sm"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div className="space-y-3.5">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-200">
              Connect
            </h4>
            <div className="flex flex-col space-y-3 text-sm">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-slate-300 hover:text-sky-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-sm"
              >
                <Github className="w-4 h-4 text-slate-400" />
                <span>GitHub Profile</span>
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-slate-300 hover:text-sky-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-sm"
              >
                <Linkedin className="w-4 h-4 text-slate-400" />
                <span>LinkedIn Profile</span>
              </a>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="inline-flex items-center gap-2 text-slate-300 hover:text-sky-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-sm"
              >
                <Mail className="w-4 h-4 text-slate-400" />
                <span>Send Direct Email</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <p>© {currentYear} {PERSONAL_INFO.name}. All rights reserved.</p>
          <p className="inline-flex items-center gap-1 font-mono">
            Handcrafted with Next.js & Tailwind CSS
          </p>
        </div>
      </Container>
    </footer>
  );
}
