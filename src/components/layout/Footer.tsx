import React from "react";
import Link from "next/link";
import { Github, Linkedin, Mail } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { Container } from "@/components/ui/Container";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#080b11] border-t border-[#1a2333] pt-12 pb-8 text-slate-400 text-sm">
      <Container size="large">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-slate-800/60">
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-3">
            <h3 className="text-lg font-semibold text-gray-100">
              {PERSONAL_INFO.name}
            </h3>
            <p className="text-slate-400 max-w-md text-sm leading-relaxed">
              {PERSONAL_INFO.description}
            </p>
            <p className="text-xs text-slate-400">
              {PERSONAL_INFO.college} • Class of {PERSONAL_INFO.expectedGraduation}
            </p>
          </div>

          {/* Quick Nav Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-300">
              Navigation
            </h4>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              <li>
                <Link href="/" className="hover:text-sky-300 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-sky-300 transition-colors">
                  About Me
                </Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-sky-300 transition-colors">
                  Projects
                </Link>
              </li>
              <li>
                <Link href="/experience" className="hover:text-sky-300 transition-colors">
                  Experience
                </Link>
              </li>
              <li>
                <Link href="/education" className="hover:text-sky-300 transition-colors">
                  Education
                </Link>
              </li>
              <li>
                <Link href="/certifications" className="hover:text-sky-300 transition-colors">
                  Certifications
                </Link>
              </li>
              <li>
                <Link href="/resume" className="hover:text-sky-300 transition-colors">
                  Resume
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-sky-300 transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-300">
              Connect
            </h4>
            <div className="flex flex-col space-y-2.5 text-sm">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-sky-300 transition-colors"
              >
                <Github className="w-4 h-4 text-slate-400" />
                <span>GitHub</span>
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-sky-300 transition-colors"
              >
                <Linkedin className="w-4 h-4 text-slate-400" />
                <span>LinkedIn</span>
              </a>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="inline-flex items-center gap-2 hover:text-sky-300 transition-colors"
              >
                <Mail className="w-4 h-4 text-slate-400" />
                <span>Email Me</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <p>© {currentYear} {PERSONAL_INFO.name}. All rights reserved.</p>
          <p className="inline-flex items-center gap-1">
            Handcrafted with Next.js & Tailwind CSS
          </p>
        </div>
      </Container>
    </footer>
  );
}
