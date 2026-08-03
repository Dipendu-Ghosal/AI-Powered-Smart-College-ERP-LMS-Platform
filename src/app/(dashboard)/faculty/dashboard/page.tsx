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
      {/* 1. Header */}
      <div className="p-6 rounded-3xl glass-panel border border-emerald-500/20 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Badge variant="success" size="sm">
              Faculty Portal • Dr. Radhika Sen
            </Badge>
          </div>
          <h1 className="text-2xl font-extrabold text-white mt-1">
            Faculty Academic Workspace & Class Manager
          </h1>
          <p className="text-xs text-slate-300">
            Teaching: <strong>CS701 (Deep Learning)</strong> & <strong>CS601 (Machine Learning)</strong> • Smart Lab 401
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Badge variant="purple" size="lg">
            <Sparkles className="h-4 w-4 mr-1.5" />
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
          icon={<Users className="h-5 w-5 text-indigo-400" />}
        />
        <StatCard
          title="Class Avg Attendance"
          value="88.4%"
          subtitle="Top in CSE Department"
          icon={<CheckCircle2 className="h-5 w-5 text-emerald-400" />}
          badgeColor="from-emerald-500/20 to-teal-500/20 border-emerald-500/30 text-emerald-400"
        />
        <StatCard
          title="Pending Evaluations"
          value="12"
          subtitle="Assignment 2 submissions"
          icon={<FileText className="h-5 w-5 text-amber-400" />}
          badgeColor="from-amber-500/20 to-orange-500/20 border-amber-500/30 text-amber-400"
        />
        <StatCard
          title="Syllabus Completion"
          value="78%"
          subtitle="On track with curriculum"
          icon={<Award className="h-5 w-5 text-purple-400" />}
          badgeColor="from-purple-500/20 to-pink-500/20 border-purple-500/30 text-purple-400"
        />
      </div>

      {/* 3. Live 1-Click Attendance Marker */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 p-6 space-y-4">
          <div className="flex items-center justify-between pb-4 border-b border-border/50">
            <div>
              <span className="text-xs font-bold text-indigo-400">Live Class Marker</span>
              <h3 className="text-base font-bold text-foreground">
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
                className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200 hover:border-indigo-300 cursor-pointer transition-all"
              >
                <div>
                  <h4 className="text-xs font-bold text-slate-900">{st.name}</h4>
                  <p className="text-[10px] text-slate-500 font-mono">{st.roll}</p>
                </div>

                <Badge variant={st.present ? "success" : "danger"} size="sm">
                  {st.present ? "PRESENT" : "ABSENT"}
                </Badge>
              </div>
            ))}
          </div>
        </Card>

        {/* AI Lecture Planner & Exam Generator Widget */}
        <Card className="p-6 bg-gradient-to-br from-indigo-50 to-purple-50 border border-indigo-200/80 space-y-4 shadow-xs">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-indigo-600 animate-pulse" />
            <h3 className="text-sm font-bold text-slate-900">AI Question Paper Gen</h3>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed font-normal">
            Generate balanced university mid-term question sets conforming to Bloom&apos;s Taxonomy in seconds.
          </p>

          <Button variant="primary" size="md" className="w-full">
            Generate CS701 Mid-Sem Paper
          </Button>
        </Card>
      </div>
    </div>
  );
}
