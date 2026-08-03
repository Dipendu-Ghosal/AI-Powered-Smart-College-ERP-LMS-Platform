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
  badgeColor = "from-indigo-50 to-purple-50 border-indigo-100 text-indigo-600",
  className,
  glow = false,
}: StatCardProps) {
  return (
    <Card className={cn("p-5 relative overflow-hidden bg-white border border-slate-200/80 shadow-xs hover:shadow-md transition-all", className)} glow={glow}>
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            {title}
          </p>
          <div className="flex items-baseline gap-2">
            <h3 className="text-2xl font-bold tracking-tight text-slate-900">{value}</h3>
          </div>
          {subtitle && (
            <p className="text-xs text-slate-500">{subtitle}</p>
          )}
          {trend && (
            <div className="flex items-center gap-1 text-xs pt-1">
              {trend.positive ? (
                <TrendingUp className="h-3.5 w-3.5 text-emerald-600" />
              ) : (
                <TrendingDown className="h-3.5 w-3.5 text-rose-600" />
              )}
              <span
                className={cn(
                  "font-bold",
                  trend.positive ? "text-emerald-600" : "text-rose-600"
                )}
              >
                {trend.value}
              </span>
              <span className="text-slate-400 text-[11px]">vs last term</span>
            </div>
          )}
        </div>

        <div
          className={cn(
            "p-3 rounded-2xl border bg-gradient-to-br shadow-xs",
            badgeColor
          )}
        >
          {icon}
        </div>
      </div>
    </Card>
  );
}
