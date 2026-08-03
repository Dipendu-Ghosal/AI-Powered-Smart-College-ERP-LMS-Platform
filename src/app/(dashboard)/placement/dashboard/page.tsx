"use client";

import React from "react";
import {
  Briefcase,
  Award,
  Users,
  TrendingUp,
  Building2,
  Calendar,
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { StatCard } from "@/components/ui/StatCard";

export default function PlacementOfficerDashboardPage() {
  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* 1. Header */}
      <div className="p-6 rounded-3xl glass-panel border border-rose-500/20 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Badge variant="danger" size="sm">
              TPO Officer Desk • Prof. Priya Verma
            </Badge>
          </div>
          <h1 className="text-2xl font-extrabold text-white mt-1">
            Training & Placement Drive Command Center
          </h1>
          <p className="text-xs text-slate-300">
            Managing Tier-1 On-Campus & Off-Campus Hiring, SDE Mock Assessments & Corporate Partnerships.
          </p>
        </div>

        <Button variant="gradient" size="md">
          Schedule New Company Drive
        </Button>
      </div>

      {/* 2. Top Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <StatCard
          title="Highest CTC Offered"
          value="₹44.0 LPA"
          subtitle="Microsoft Azure Core"
          icon={<Award className="h-5 w-5 text-emerald-400" />}
          badgeColor="from-emerald-500/20 to-teal-500/20 border-emerald-500/30 text-emerald-400"
          glow
        />
        <StatCard
          title="Average CTC"
          value="₹9.82 LPA"
          subtitle="+18% vs previous batch"
          icon={<TrendingUp className="h-5 w-5 text-indigo-400" />}
        />
        <StatCard
          title="Placed Students %"
          value="87.4%"
          subtitle="418 of 480 Students"
          icon={<Users className="h-5 w-5 text-purple-400" />}
          badgeColor="from-purple-500/20 to-pink-500/20 border-purple-500/30 text-purple-400"
        />
        <StatCard
          title="Active Drives"
          value="3 Companies"
          subtitle="Google, Microsoft, CRED"
          icon={<Building2 className="h-5 w-5 text-rose-400" />}
          badgeColor="from-rose-500/20 to-pink-500/20 border-rose-500/30 text-rose-400"
        />
      </div>
    </div>
  );
}
