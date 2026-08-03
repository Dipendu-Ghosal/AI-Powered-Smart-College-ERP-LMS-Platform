"use client";

import React from "react";
import {
  Layers,
  Users,
  Award,
  TrendingUp,
  AlertTriangle,
  BookOpen,
  Sparkles,
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { StatCard } from "@/components/ui/StatCard";

export default function HODDashboardPage() {
  const FACULTY = [
    { name: "Dr. Radhika Sen", subject: "Deep Learning (CS701)", completion: "78%", rating: "4.9 / 5.0" },
    { name: "Prof. Rajesh Ghosh", subject: "Cloud Computing (CS702)", completion: "60%", rating: "4.7 / 5.0" },
    { name: "Dr. Ananya Banerjee", subject: "Cybersecurity (CS703)", completion: "85%", rating: "4.8 / 5.0" },
  ];

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* 1. Header Hero */}
      <div className="relative overflow-hidden rounded-3xl p-6 lg:p-8 bg-gradient-to-r from-purple-950/80 via-indigo-950/70 to-slate-950/90 border border-purple-500/30 shadow-2xl backdrop-blur-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Badge variant="purple" size="sm" dot>
              Department Governance • HOD Dr. Amitav Roy
            </Badge>
          </div>
          <h1 className="text-2xl lg:text-3xl font-extrabold text-white font-heading">
            Computer Science & Engineering Analytics
          </h1>
          <p className="text-xs text-slate-300">
            Overall Department Strength: <strong className="text-purple-300">480 Students</strong> across 4 Batches • 28 Faculty Members
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Badge variant="success" size="lg" dot>
            Department Pass Rate: 94.2% (Tier-1)
          </Badge>
        </div>
      </div>

      {/* 2. Top Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <StatCard
          title="Department Pass Rate"
          value="94.2%"
          subtitle="+2.4% vs last academic year"
          icon={<TrendingUp className="h-5 w-5 text-emerald-500" />}
          badgeColor="from-emerald-500/15 to-teal-500/15 border-emerald-500/25 text-emerald-600 dark:text-emerald-400"
          glow
        />
        <StatCard
          title="Active Research Papers"
          value="18"
          subtitle="Published in IEEE & Scopus"
          icon={<BookOpen className="h-5 w-5 text-indigo-500" />}
          badgeColor="from-indigo-500/15 to-purple-500/15 border-indigo-500/25 text-indigo-600 dark:text-indigo-400"
        />
        <StatCard
          title="Defaulter Risk Students"
          value="3 Students"
          subtitle="Alerted (<75% attendance)"
          icon={<AlertTriangle className="h-5 w-5 text-amber-500" />}
          badgeColor="from-amber-500/15 to-orange-500/15 border-amber-500/25 text-amber-600 dark:text-amber-400"
        />
        <StatCard
          title="Placement Conversion"
          value="87.4%"
          subtitle="Tier-1 Offers in Progress"
          icon={<Award className="h-5 w-5 text-purple-500" />}
          badgeColor="from-purple-500/15 to-pink-500/15 border-purple-500/25 text-purple-600 dark:text-purple-400"
        />
      </div>

      {/* 3. Faculty Workload & Course Completion */}
      <Card className="p-6 space-y-4">
        <CardHeader className="p-0 pb-4">
          <CardTitle>Department Faculty Workload & Course Velocity</CardTitle>
        </CardHeader>
        <CardContent className="p-0 space-y-3">
          {FACULTY.map((f, idx) => (
            <div
              key={idx}
              className="p-4 rounded-2xl bg-secondary/40 border border-border/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 hover:border-indigo-500/40 transition-all"
            >
              <div>
                <h4 className="text-sm font-bold text-foreground font-heading">{f.name}</h4>
                <p className="text-xs text-muted-foreground">{f.subject}</p>
              </div>

              <div className="flex items-center gap-6 text-xs font-mono">
                <div>
                  <span className="text-muted-foreground font-medium">Syllabus Progress</span>
                  <p className="font-bold text-indigo-600 dark:text-indigo-400">{f.completion}</p>
                </div>
                <div>
                  <span className="text-muted-foreground font-medium">Student Rating</span>
                  <p className="font-bold text-emerald-600 dark:text-emerald-400">{f.rating}</p>
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
