import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  href?: string;
  external?: boolean;
  children: React.ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  href,
  external,
  children,
  className,
  ...props
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center font-semibold rounded-lg transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 disabled:opacity-50 disabled:pointer-events-none cursor-pointer";

  const variantStyles = {
    primary:
      "bg-slate-100 text-slate-900 hover:bg-white border border-slate-200/20 shadow-sm",
    secondary:
      "bg-slate-800/90 text-slate-100 hover:bg-slate-700/90 border border-slate-700/80",
    outline:
      "bg-transparent text-slate-200 hover:text-white border border-slate-700 hover:border-slate-500 hover:bg-slate-800/50",
    ghost:
      "bg-transparent text-slate-300 hover:text-slate-100 hover:bg-slate-800/50",
  };

  const sizeStyles = {
    sm: "px-3.5 py-2 text-xs min-h-[38px] gap-1.5",
    md: "px-4.5 py-2.5 text-sm min-h-[44px] gap-2",
    lg: "px-6 py-3 text-base min-h-[48px] gap-2.5",
  };

  const combinedClasses = cn(baseStyles, variantStyles[variant], sizeStyles[size], className);

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={combinedClasses}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={combinedClasses}>
        {children}
      </Link>
    );
  }

  return (
    <button className={combinedClasses} {...props}>
      {children}
    </button>
  );
}
