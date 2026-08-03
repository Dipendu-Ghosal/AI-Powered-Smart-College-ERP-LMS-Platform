import React from "react";
import { Card } from "./Card";
import { cn } from "@/lib/utils";
import { TrendingUp, TrendingDown } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: React.ReactNode;
  trend?: {
    value: string;
    positive: boolean;
  };
  badgeColor?: string;
  className?: string;
  glow?: boolean;
}

export function StatCard({
  title,
  value,
  subtitle,
  icon,
  trend,
  badgeColor = "from-indigo-500/15 to-purple-500/15 border-indigo-500/25 text-indigo-600 dark:text-indigo-400",
  className,
  glow = false,
}: StatCardProps) {
  return (
    <Card
      className={cn(
        "p-5 relative overflow-hidden transition-all duration-200 group hover:-translate-y-1",
        className
      )}
      glow={glow}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-1.5 flex-1 min-w-0">
          <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground truncate">
            {title}
          </p>
          <div className="flex items-baseline gap-2">
            <h3 className="text-2xl lg:text-3xl font-extrabold tracking-tight text-foreground font-heading">
              {value}
            </h3>
          </div>
          {subtitle && (
            <p className="text-xs text-muted-foreground truncate">{subtitle}</p>
          )}
          {trend && (
            <div className="flex items-center gap-1.5 text-xs pt-1">
              <span
                className={cn(
                  "inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold border",
                  trend.positive
                    ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20"
                    : "bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20"
                )}
              >
                {trend.positive ? (
                  <TrendingUp className="h-3 w-3" />
                ) : (
                  <TrendingDown className="h-3 w-3" />
                )}
                {trend.value}
              </span>
              <span className="text-muted-foreground text-[11px]">vs last term</span>
            </div>
          )}
        </div>

        <div
          className={cn(
            "p-3 rounded-2xl border bg-gradient-to-br shadow-xs shrink-0 transition-transform group-hover:scale-105",
            badgeColor
          )}
        >
          {icon}
        </div>
      </div>
    </Card>
  );
}
