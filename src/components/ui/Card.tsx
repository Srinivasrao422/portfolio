import React from "react";
import { cn } from "@/lib/utils";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  hoverable?: boolean;
}

export function Card({ children, className, hoverable = true, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "bg-[#121824] border border-[#1e293b] rounded-xl p-6 transition-colors duration-200",
        hoverable &&
          "hover:border-[#334155] hover:bg-[#161e2e]",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
