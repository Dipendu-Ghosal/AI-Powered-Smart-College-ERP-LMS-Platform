"use client";

import React, { useState } from "react";
import { GraduationCap, Award, Download, TrendingUp, CheckCircle2 } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { StatCard } from "@/components/ui/StatCard";

export default function ResultsPage() {
  const [selectedSem, setSelectedSem] = useState(6);

  const SEMESTER_RESULTS = [
    { sem: 1, sgpa: 8.40, credits: 20, status: "PASSED" },
    { sem: 2, sgpa: 8.60, credits: 20, status: "PASSED" },
    { sem: 3, sgpa: 8.80, credits: 22, status: "PASSED" },
    { sem: 4, sgpa: 8.75, credits: 22, status: "PASSED" },
    { sem: 5, sgpa: 8.95, credits: 24, status: "PASSED" },
    { sem: 6, sgpa: 9.14, credits: 24, status: "PASSED" },
  ];

  const SEM_6_SUBJECTS = [
    { code: "CS601", name: "Machine Learning Foundations", internal: 28, endSem: 64, total: 92, grade: "O", points: 10 },
    { code: "CS602", name: "Distributed Database Systems", internal: 27, endSem: 60, total: 87, grade: "A+", points: 9 },
    { code: "CS603", name: "Software Engineering & Agile", internal: 29, endSem: 65, total: 94, grade: "O", points: 10 },
    { code: "CS604", name: "Computer Networks & Sockets", internal: 26, endSem: 58, total: 84, grade: "A+", points: 9 },
    { code: "CS605-P", name: "Machine Learning GPU Lab", internal: 48, endSem: 47, total: 95, grade: "O", points: 10 },
  ];

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* 1. Header Hero */}
      <div className="relative overflow-hidden rounded-3xl p-6 lg:p-8 bg-gradient-to-r from-indigo-950/80 via-purple-950/70 to-slate-950/90 border border-indigo-500/30 shadow-2xl backdrop-blur-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Badge variant="purple" size="sm" dot>
              Academic Transcript
            </Badge>
          </div>
          <h1 className="text-2xl lg:text-3xl font-extrabold text-white font-heading">
            Grade Cards & CGPA Transcript
          </h1>
          <p className="text-xs text-slate-300">
            Official university-authenticated semester marksheets and cumulative grade calculations.
          </p>
        </div>

        <Button variant="gradient" size="md" leftIcon={<Download className="h-4 w-4" />}>
          Download Official Transcript
        </Button>
      </div>

      {/* 2. Top Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard
          title="Cumulative CGPA"
          value="8.92"
          subtitle="First Class with Distinction"
          icon={<GraduationCap className="h-5 w-5 text-indigo-500" />}
          badgeColor="from-indigo-500/15 to-purple-500/15 border-indigo-500/25 text-indigo-600 dark:text-indigo-400"
          glow
        />
        <StatCard
          title="Total Earned Credits"
          value="116 Credits"
          subtitle="Out of 160 required"
          icon={<Award className="h-5 w-5 text-emerald-500" />}
          badgeColor="from-emerald-500/15 to-teal-500/15 border-emerald-500/25 text-emerald-600 dark:text-emerald-400"
        />
        <StatCard
          title="Backlogs / Arrears"
          value="0"
          subtitle="Clean academic record"
          icon={<CheckCircle2 className="h-5 w-5 text-cyan-500" />}
          badgeColor="from-cyan-500/15 to-blue-500/15 border-cyan-500/25 text-cyan-600 dark:text-cyan-400"
        />
      </div>

      {/* 3. Semester Selector & Marksheet Table */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <CardTitle>Semester-Wise Marksheet Breakdown</CardTitle>
          </div>
          <div className="flex items-center gap-2 overflow-x-auto">
            {SEMESTER_RESULTS.map((r) => (
              <button
                key={r.sem}
                onClick={() => setSelectedSem(r.sem)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold font-mono transition-all cursor-pointer ${
                  selectedSem === r.sem
                    ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/20"
                    : "bg-secondary/60 text-muted-foreground hover:bg-secondary hover:text-foreground border border-border/60"
                }`}
              >
                Sem {r.sem} ({r.sgpa})
              </button>
            ))}
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left border border-border/80 rounded-2xl overflow-hidden">
              <thead className="bg-secondary text-foreground font-bold border-b border-border">
                <tr>
                  <th className="p-3 font-heading">Course Code</th>
                  <th className="p-3 font-heading">Subject Name</th>
                  <th className="p-3 text-center font-heading">Internal (30/50)</th>
                  <th className="p-3 text-center font-heading">End Sem (70/50)</th>
                  <th className="p-3 text-center font-heading">Total (100)</th>
                  <th className="p-3 text-center font-heading">Letter Grade</th>
                  <th className="p-3 text-center font-heading">Grade Points</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/60 font-mono">
                {SEM_6_SUBJECTS.map((sub) => (
                  <tr key={sub.code} className="hover:bg-secondary/30 transition-colors">
                    <td className="p-3 font-bold text-indigo-600 dark:text-indigo-400">{sub.code}</td>
                    <td className="p-3 font-semibold text-foreground font-sans">{sub.name}</td>
                    <td className="p-3 text-center text-muted-foreground font-medium">{sub.internal}</td>
                    <td className="p-3 text-center text-muted-foreground font-medium">{sub.endSem}</td>
                    <td className="p-3 text-center font-bold text-foreground">{sub.total}</td>
                    <td className="p-3 text-center font-sans">
                      <Badge variant={sub.grade === "O" ? "success" : "purple"} size="sm" dot>
                        {sub.grade}
                      </Badge>
                    </td>
                    <td className="p-3 text-center font-bold text-indigo-600 dark:text-indigo-400">{sub.points}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
