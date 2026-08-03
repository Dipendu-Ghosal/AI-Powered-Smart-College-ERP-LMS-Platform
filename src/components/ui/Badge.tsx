import React from "react";
import { cn } from "@/lib/utils";

interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "secondary" | "success" | "warning" | "danger" | "purple" | "cyan" | "outline" | "ai";
  size?: "sm" | "md" | "lg";
  dot?: boolean;
}

export function Badge({
  className,
  variant = "default",
  size = "md",
  dot = false,
  children,
  ...props
}: BadgeProps) {
  const variants = {
    default:
      "bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border-indigo-500/25",
    secondary:
      "bg-secondary text-secondary-foreground border-border/80",
    success:
      "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/25",
    warning:
      "bg-amber-500/10 text-amber-800 dark:text-amber-300 border-amber-500/25",
    danger:
      "bg-rose-500/10 text-rose-700 dark:text-rose-300 border-rose-500/25",
    purple:
      "bg-purple-500/10 text-purple-700 dark:text-purple-300 border-purple-500/25",
    cyan:
      "bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 border-cyan-500/25",
    ai:
      "bg-gradient-to-r from-indigo-500/15 via-purple-500/15 to-pink-500/15 text-indigo-700 dark:text-indigo-300 border-purple-500/30",
    outline:
      "border-border text-muted-foreground bg-card/50",
  };

  const sizes = {
    sm: "px-2 py-0.5 text-[10px] font-bold tracking-wide",
    md: "px-2.5 py-0.5 text-xs font-semibold",
    lg: "px-3 py-1 text-xs font-bold",
  };

  return (
    <div
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border backdrop-blur-xs transition-colors select-none",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {dot && (
        <span
          className={cn(
            "h-1.5 w-1.5 rounded-full shrink-0",
            variant === "success" && "bg-emerald-500 animate-pulse",
            variant === "warning" && "bg-amber-500",
            variant === "danger" && "bg-rose-500 animate-pulse",
            variant === "purple" && "bg-purple-500 animate-pulse",
            variant === "cyan" && "bg-cyan-500",
            variant === "ai" && "bg-pink-500 animate-pulse",
            variant === "default" && "bg-indigo-500",
            variant === "secondary" && "bg-muted-foreground"
          )}
        />
      )}
      {children}
    </div>
  );
}
