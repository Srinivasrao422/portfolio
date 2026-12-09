import React from "react";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  badge?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  as?: "h1" | "h2";
  className?: string;
}

export function SectionHeader({
  badge,
  title,
  subtitle,
  align = "left",
  as = "h2",
  className,
}: SectionHeaderProps) {
  const HeadingTag = as;

  return (
    <div
      className={cn(
        "mb-12 space-y-3",
        align === "center" ? "text-center mx-auto max-w-2xl" : "max-w-3xl",
        className
      )}
    >
      {badge && (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium tracking-wide text-sky-300 bg-sky-950/30 border border-sky-800/40 rounded-full">
          <span className="w-1.5 h-1.5 rounded-full bg-sky-300" />
          {badge}
        </span>
      )}
      <HeadingTag
        className={cn(
          "font-semibold tracking-tight text-[#f3f1ec]",
          as === "h1"
            ? "text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.12]"
            : "text-2xl sm:text-3xl md:text-4xl"
        )}
      >
        {title}
      </HeadingTag>
      {subtitle && (
        <p className="text-base sm:text-lg text-slate-400 font-normal leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
