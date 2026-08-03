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
      {/* 1. Header */}
      <div className="p-6 rounded-3xl glass-panel border border-purple-500/20 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Badge variant="purple" size="sm">
              Department Governance • HOD Dr. Amitav Roy
            </Badge>
          </div>
          <h1 className="text-2xl font-extrabold text-white mt-1">
            Computer Science & Engineering Analytics
          </h1>
          <p className="text-xs text-slate-300">
            Overall Department Strength: <strong>480 Students</strong> across 4 Batches • 28 Faculty Members
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Badge variant="success" size="lg">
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
          icon={<TrendingUp className="h-5 w-5 text-emerald-400" />}
          badgeColor="from-emerald-500/20 to-teal-500/20 border-emerald-500/30 text-emerald-400"
          glow
        />
        <StatCard
          title="Active Research Papers"
          value="18"
          subtitle="Published in IEEE & Scopus"
          icon={<BookOpen className="h-5 w-5 text-indigo-400" />}
        />
        <StatCard
          title="Defaulter Risk Students"
          value="3 Students"
          subtitle="Alerted (<75% attendance)"
          icon={<AlertTriangle className="h-5 w-5 text-amber-400" />}
          badgeColor="from-amber-500/20 to-orange-500/20 border-amber-500/30 text-amber-400"
        />
        <StatCard
          title="Placement Conversion"
          value="87.4%"
          subtitle="Tier-1 Offers in Progress"
          icon={<Award className="h-5 w-5 text-purple-400" />}
          badgeColor="from-purple-500/20 to-pink-500/20 border-purple-500/30 text-purple-400"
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
              className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
            >
              <div>
                <h4 className="text-sm font-bold text-slate-900">{f.name}</h4>
                <p className="text-xs text-slate-500">{f.subject}</p>
              </div>

              <div className="flex items-center gap-6 text-xs">
                <div>
                  <span className="text-slate-500 font-medium">Syllabus Progress</span>
                  <p className="font-bold text-indigo-600">{f.completion}</p>
                </div>
                <div>
                  <span className="text-slate-500 font-medium">Student Rating</span>
                  <p className="font-bold text-emerald-600">{f.rating}</p>
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
