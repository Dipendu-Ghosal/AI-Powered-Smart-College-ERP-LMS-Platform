"use client";

import React from "react";
import {
  Briefcase,
  Award,
  Users,
  TrendingUp,
  Building2,
  Calendar,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { StatCard } from "@/components/ui/StatCard";

export default function PlacementOfficerDashboardPage() {
  const ACTIVE_DRIVES = [
    { company: "Google India", role: "Software Engineer (SDE-1)", ctc: "₹38.5 LPA", eligible: 142, deadline: "Tomorrow, 11:59 PM", status: "Active" },
    { company: "Microsoft", role: "Cloud Solutions Architect", ctc: "₹44.0 LPA", eligible: 98, deadline: "In 4 Days", status: "Active" },
    { company: "CRED", role: "Backend Engineer (Go/Rust)", ctc: "₹32.0 LPA", eligible: 110, deadline: "In 1 Week", status: "Upcoming" },
  ];

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* 1. Header Hero */}
      <div className="relative overflow-hidden rounded-3xl p-6 lg:p-8 bg-gradient-to-r from-rose-950/80 via-pink-950/70 to-slate-950/90 border border-rose-500/30 shadow-2xl backdrop-blur-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Badge variant="danger" size="sm" dot>
              TPO Officer Desk • Prof. Priya Verma
            </Badge>
          </div>
          <h1 className="text-2xl lg:text-3xl font-extrabold text-white font-heading">
            Training & Placement Drive Command Center
          </h1>
          <p className="text-xs text-slate-300">
            Managing Tier-1 On-Campus & Off-Campus Hiring, SDE Mock Assessments & Corporate Partnerships.
          </p>
        </div>

        <Button variant="gradient" size="md" leftIcon={<Briefcase className="h-4 w-4" />}>
          Schedule New Company Drive
        </Button>
      </div>

      {/* 2. Top Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <StatCard
          title="Highest CTC Offered"
          value="₹44.0 LPA"
          subtitle="Microsoft Azure Core"
          icon={<Award className="h-5 w-5 text-emerald-500" />}
          badgeColor="from-emerald-500/15 to-teal-500/15 border-emerald-500/25 text-emerald-600 dark:text-emerald-400"
          glow
        />
        <StatCard
          title="Average CTC"
          value="₹9.82 LPA"
          subtitle="+18% vs previous batch"
          icon={<TrendingUp className="h-5 w-5 text-indigo-500" />}
          badgeColor="from-indigo-500/15 to-purple-500/15 border-indigo-500/25 text-indigo-600 dark:text-indigo-400"
        />
        <StatCard
          title="Placed Students %"
          value="87.4%"
          subtitle="418 of 480 Students"
          icon={<Users className="h-5 w-5 text-purple-500" />}
          badgeColor="from-purple-500/15 to-pink-500/15 border-purple-500/25 text-purple-600 dark:text-purple-400"
        />
        <StatCard
          title="Active Drives"
          value="3 Companies"
          subtitle="Google, Microsoft, CRED"
          icon={<Building2 className="h-5 w-5 text-rose-500" />}
          badgeColor="from-rose-500/15 to-pink-500/15 border-rose-500/25 text-rose-600 dark:text-rose-400"
        />
      </div>

      {/* 3. Active Drives List */}
      <Card className="p-6 space-y-4">
        <CardHeader className="p-0 pb-4">
          <CardTitle>Active Tier-1 Campus Placement Drives</CardTitle>
        </CardHeader>
        <CardContent className="p-0 space-y-3">
          {ACTIVE_DRIVES.map((d, idx) => (
            <div
              key={idx}
              className="p-4 rounded-2xl bg-secondary/40 border border-border/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 hover:border-indigo-500/40 transition-all"
            >
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="text-sm font-bold text-foreground font-heading">{d.company}</h4>
                  <Badge variant="default" size="sm">{d.role}</Badge>
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  Eligible Students: <strong className="text-foreground">{d.eligible}</strong> • Deadline: <strong className="text-foreground">{d.deadline}</strong>
                </p>
              </div>

              <div className="flex items-center gap-4">
                <span className="text-sm font-extrabold text-emerald-600 dark:text-emerald-400 font-mono">{d.ctc}</span>
                <Badge variant={d.status === "Active" ? "success" : "purple"} size="sm" dot>
                  {d.status}
                </Badge>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
