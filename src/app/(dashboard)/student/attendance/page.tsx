"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Sparkles,
  Calendar as CalendarIcon,
  TrendingUp,
  ShieldCheck,
  Calculator,
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { StatCard } from "@/components/ui/StatCard";

export default function AttendancePage() {
  const [extraClassesToAttend, setExtraClassesToAttend] = useState(4);

  const SUBJECT_ATTENDANCE = [
    { code: "CS701", name: "Deep Learning & Neural Networks", attended: 18, total: 20, pct: 90.0, status: "EXCELLENT" },
    { code: "CS702", name: "Cloud Computing & Distributed Systems", attended: 17, total: 20, pct: 85.0, status: "GOOD" },
    { code: "CS703", name: "Cybersecurity & Applied Cryptography", attended: 19, total: 20, pct: 95.0, status: "OUTSTANDING" },
    { code: "CS704", name: "Compiler Design & Optimization", attended: 16, total: 20, pct: 80.0, status: "SAFE" },
  ];

  const totalAttended = SUBJECT_ATTENDANCE.reduce((a, b) => a + b.attended, 0);
  const totalClasses = SUBJECT_ATTENDANCE.reduce((a, b) => a + b.total, 0);
  const overallPct = ((totalAttended / totalClasses) * 100).toFixed(1);

  // AI Forecaster logic
  const simulatedAttended = totalAttended + extraClassesToAttend;
  const simulatedTotal = totalClasses + extraClassesToAttend;
  const simulatedPct = ((simulatedAttended / simulatedTotal) * 100).toFixed(1);

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* 1. Header Hero */}
      <div className="relative overflow-hidden rounded-3xl p-6 lg:p-8 bg-gradient-to-r from-emerald-950/80 via-teal-950/70 to-slate-950/90 border border-emerald-500/30 shadow-2xl backdrop-blur-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Badge variant="success" size="sm" dot>
              AICTE Threshold Compliant (75%)
            </Badge>
          </div>
          <h1 className="text-2xl lg:text-3xl font-extrabold text-white font-heading">
            Attendance Analytics & Shortage Forecaster
          </h1>
          <p className="text-xs text-slate-300">
            Real-time biometric & faculty class log synchronization. Current overall: <strong className="text-emerald-300 font-mono">{overallPct}%</strong>
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Badge variant="purple" size="lg" dot>
            <ShieldCheck className="h-4 w-4 mr-1.5" />
            Exam Eligibility: 100% Eligible
          </Badge>
        </div>
      </div>

      {/* 2. Top Summary KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Overall Attendance"
          value={`${overallPct}%`}
          subtitle="70 attended out of 80 lectures"
          trend={{ value: "+1.5%", positive: true }}
          icon={<CheckCircle2 className="h-5 w-5 text-emerald-500" />}
          badgeColor="from-emerald-500/15 to-teal-500/15 border-emerald-500/25 text-emerald-600 dark:text-emerald-400"
          glow
        />

        <StatCard
          title="Total Classes Held"
          value="80"
          subtitle="Across 4 active subjects"
          icon={<CalendarIcon className="h-5 w-5 text-indigo-500" />}
          badgeColor="from-indigo-500/15 to-purple-500/15 border-indigo-500/25 text-indigo-600 dark:text-indigo-400"
        />

        <StatCard
          title="Permissible Leaves Left"
          value="10 Classes"
          subtitle="Before dropping below 75%"
          icon={<ShieldCheck className="h-5 w-5 text-cyan-500" />}
          badgeColor="from-cyan-500/15 to-blue-500/15 border-cyan-500/25 text-cyan-600 dark:text-cyan-400"
        />

        <StatCard
          title="Defaulter Risk"
          value="0.0%"
          subtitle="Green Zone • No shortage notices"
          icon={<AlertTriangle className="h-5 w-5 text-emerald-500" />}
          badgeColor="from-emerald-500/15 to-teal-500/15 border-emerald-500/25 text-emerald-600 dark:text-emerald-400"
        />
      </div>

      {/* 3. Subject Breakdown & AI Forecaster */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Subject-Wise Table (2 Spans) */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Subject-Wise Attendance Records</CardTitle>
              <Badge variant="default" size="sm">
                Semester 7
              </Badge>
            </CardHeader>
            <CardContent className="space-y-4">
              {SUBJECT_ATTENDANCE.map((sub) => (
                <div
                  key={sub.code}
                  className="p-4 rounded-2xl bg-secondary/40 border border-border/80 space-y-3"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 font-mono">{sub.code}</span>
                        <h4 className="text-sm font-bold text-foreground font-heading">{sub.name}</h4>
                      </div>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {sub.attended} Present • {sub.total - sub.attended} Absent (Total {sub.total})
                      </p>
                    </div>
                    <Badge
                      variant={sub.pct >= 85 ? "success" : sub.pct >= 75 ? "warning" : "danger"}
                      size="sm"
                      dot
                    >
                      {sub.pct}%
                    </Badge>
                  </div>

                  <div className="w-full bg-secondary rounded-full h-2 overflow-hidden">
                    <div
                      className={
                        sub.pct >= 85
                          ? "bg-emerald-500 h-full rounded-full"
                          : sub.pct >= 75
                          ? "bg-amber-500 h-full rounded-full"
                          : "bg-rose-500 h-full rounded-full"
                      }
                      style={{ width: `${sub.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* AI Attendance Predictor & Simulation (1 Span) */}
        <div className="space-y-6">
          <Card glow className="bg-gradient-to-br from-indigo-500/10 via-purple-500/10 to-transparent border-indigo-500/30 p-6 space-y-4">
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-indigo-600 dark:text-indigo-400 animate-pulse" />
              <h3 className="text-sm font-bold text-foreground font-heading">
                AI Attendance Simulator
              </h3>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed font-normal">
              Calculate how your attendance percentage will change if you attend upcoming consecutive classes without missing.
            </p>

            <div className="space-y-2 pt-2">
              <label className="text-xs font-bold text-foreground flex items-center justify-between font-mono">
                <span>Attend next lectures:</span>
                <span className="text-indigo-600 dark:text-indigo-400 font-bold text-sm">+{extraClassesToAttend} Classes</span>
              </label>
              <input
                type="range"
                min={0}
                max={20}
                value={extraClassesToAttend}
                onChange={(e) => setExtraClassesToAttend(Number(e.target.value))}
                className="w-full accent-indigo-600 cursor-pointer"
              />
            </div>

            <div className="p-4 rounded-2xl bg-card border border-border text-center space-y-1 shadow-xs">
              <span className="text-xs text-muted-foreground font-medium">Forecasted Percentage</span>
              <p className="text-3xl font-extrabold text-emerald-600 dark:text-emerald-400 font-mono">{simulatedPct}%</p>
              <span className="text-[11px] text-indigo-600 dark:text-indigo-400 font-bold font-mono">
                +{((Number(simulatedPct) - Number(overallPct))).toFixed(1)}% growth
              </span>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
