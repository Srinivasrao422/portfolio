import React from "react";
import { cn } from "@/lib/utils";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  children: React.ReactNode;
  variant?: "default" | "secondary" | "accent" | "outline";
  className?: string;
}

export function Badge({ children, variant = "default", className, ...props }: BadgeProps) {
  const variants = {
    default: "bg-slate-800/80 text-slate-300 border-slate-700/60",
    secondary: "bg-gray-800/50 text-gray-400 border-gray-700/40",
    accent: "bg-sky-950/50 text-sky-300 border-sky-800/50",
    outline: "bg-transparent text-slate-400 border-slate-700/80",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-1 text-xs font-medium border rounded-md transition-colors duration-200",
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
