"use client";

import React, { useState } from "react";
import {
  GraduationCap,
  Users,
  CheckCircle2,
  FileText,
  Sparkles,
  Award,
  Clock,
  Send,
  Check,
  Zap,
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { StatCard } from "@/components/ui/StatCard";

export default function FacultyDashboardPage() {
  const [attendanceList, setAttendanceList] = useState([
    { roll: "STU-2023-CSE-001", name: "Student 01", present: true },
    { roll: "STU-2023-CSE-002", name: "Student 02", present: true },
    { roll: "STU-2023-CSE-003", name: "Student 03", present: false },
    { roll: "STU-2023-CSE-004", name: "Student 04", present: true },
    { roll: "STU-2023-CSE-005", name: "Student 05", present: true },
  ]);
  const [markedSaved, setMarkedSaved] = useState(false);

  const toggleStudent = (roll: string) => {
    setAttendanceList((prev) =>
      prev.map((s) => (s.roll === roll ? { ...s, present: !s.present } : s))
    );
  };

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* 1. Header Hero */}
      <div className="relative overflow-hidden rounded-3xl p-6 lg:p-8 bg-gradient-to-r from-emerald-950/80 via-teal-950/70 to-slate-950/90 border border-emerald-500/30 shadow-2xl backdrop-blur-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Badge variant="success" size="sm" dot>
              Faculty Portal • Dr. Radhika Sen
            </Badge>
          </div>
          <h1 className="text-2xl lg:text-3xl font-extrabold text-white font-heading">
            Faculty Academic Workspace & Class Manager
          </h1>
          <p className="text-xs text-slate-300">
            Teaching: <strong className="text-emerald-300">CS701 (Deep Learning)</strong> & <strong className="text-emerald-300">CS601 (Machine Learning)</strong> • Smart Lab 401
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Badge variant="ai" size="lg">
            <Sparkles className="h-4 w-4 mr-1.5 text-pink-400" />
            AI Question Paper Assistant Ready
          </Badge>
        </div>
      </div>

      {/* 2. Top Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <StatCard
          title="Students Enrolled"
          value="124"
          subtitle="Across 2 active batches"
          icon={<Users className="h-5 w-5 text-indigo-500" />}
          badgeColor="from-indigo-500/15 to-blue-500/15 border-indigo-500/25 text-indigo-600 dark:text-indigo-400"
        />
        <StatCard
          title="Class Avg Attendance"
          value="88.4%"
          subtitle="Top in CSE Department"
          icon={<CheckCircle2 className="h-5 w-5 text-emerald-500" />}
          badgeColor="from-emerald-500/15 to-teal-500/15 border-emerald-500/25 text-emerald-600 dark:text-emerald-400"
        />
        <StatCard
          title="Pending Evaluations"
          value="12"
          subtitle="Assignment 2 submissions"
          icon={<FileText className="h-5 w-5 text-amber-500" />}
          badgeColor="from-amber-500/15 to-orange-500/15 border-amber-500/25 text-amber-600 dark:text-amber-400"
        />
        <StatCard
          title="Syllabus Completion"
          value="78%"
          subtitle="On track with curriculum"
          icon={<Award className="h-5 w-5 text-purple-500" />}
          badgeColor="from-purple-500/15 to-pink-500/15 border-purple-500/25 text-purple-600 dark:text-purple-400"
        />
      </div>

      {/* 3. Live 1-Click Attendance Marker & AI Paper Generator */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 p-6 space-y-4">
          <div className="flex items-center justify-between pb-4 border-b border-border/60">
            <div>
              <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 font-mono">Live Class Marker</span>
              <h3 className="text-base font-bold text-foreground font-heading">
                CS701: Deep Learning • Lecture #21 (Today)
              </h3>
            </div>
            <Button
              variant="gradient"
              size="sm"
              onClick={() => {
                setMarkedSaved(true);
                setTimeout(() => setMarkedSaved(false), 2000);
              }}
            >
              {markedSaved ? "Saved to University ERP!" : "Submit Biometric Sync"}
            </Button>
          </div>

          <div className="space-y-2">
            {attendanceList.map((st) => (
              <div
                key={st.roll}
                onClick={() => toggleStudent(st.roll)}
                className="flex items-center justify-between p-3.5 rounded-2xl bg-secondary/40 border border-border/80 hover:border-indigo-500/40 cursor-pointer transition-all"
              >
                <div>
                  <h4 className="text-xs font-bold text-foreground font-heading">{st.name}</h4>
                  <p className="text-[10px] text-muted-foreground font-mono">{st.roll}</p>
                </div>

                <Badge variant={st.present ? "success" : "danger"} size="sm" dot>
                  {st.present ? "PRESENT" : "ABSENT"}
                </Badge>
              </div>
            ))}
          </div>
        </Card>

        {/* AI Lecture Planner & Exam Generator Widget */}
        <Card glow className="p-6 bg-gradient-to-br from-indigo-500/10 via-purple-500/10 to-transparent border-indigo-500/30 space-y-4">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-indigo-600 dark:text-indigo-400 animate-pulse" />
            <h3 className="text-sm font-bold text-foreground font-heading">AI Question Paper Gen</h3>
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed font-normal">
            Generate balanced university mid-term question sets conforming to Bloom&apos;s Taxonomy in seconds.
          </p>

          <Button variant="primary" size="md" className="w-full" leftIcon={<Zap className="h-4 w-4" />}>
            Generate CS701 Mid-Sem Paper
          </Button>
        </Card>
      </div>
    </div>
  );
}
