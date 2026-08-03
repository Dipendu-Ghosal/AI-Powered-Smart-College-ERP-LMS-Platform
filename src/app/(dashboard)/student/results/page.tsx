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
      {/* 1. Header */}
      <div className="p-6 rounded-3xl glass-panel border border-indigo-500/20 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Badge variant="purple" size="sm">
              Academic Transcript
            </Badge>
          </div>
          <h1 className="text-2xl font-extrabold text-white mt-1">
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
          icon={<GraduationCap className="h-5 w-5 text-indigo-400" />}
          glow
        />
        <StatCard
          title="Total Earned Credits"
          value="116 Credits"
          subtitle="Out of 160 required"
          icon={<Award className="h-5 w-5 text-emerald-400" />}
          badgeColor="from-emerald-500/20 to-teal-500/20 border-emerald-500/30 text-emerald-400"
        />
        <StatCard
          title="Backlogs / Arrears"
          value="0"
          subtitle="Clean academic record"
          icon={<CheckCircle2 className="h-5 w-5 text-cyan-400" />}
          badgeColor="from-cyan-500/20 to-blue-500/20 border-cyan-500/30 text-cyan-400"
        />
      </div>

      {/* 3. Semester Selector & Marksheet Table */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <CardTitle>Semester-Wise Marksheet Breakdown</CardTitle>
          </div>
          <div className="flex items-center gap-1.5 overflow-x-auto">
            {SEMESTER_RESULTS.map((r) => (
              <button
                key={r.sem}
                onClick={() => setSelectedSem(r.sem)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  selectedSem === r.sem
                    ? "bg-indigo-600 text-white shadow-xs"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900"
                }`}
              >
                Sem {r.sem} ({r.sgpa})
              </button>
            ))}
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left border border-slate-200 rounded-xl overflow-hidden">
              <thead className="bg-slate-50 text-slate-700 font-bold border-b border-slate-200">
                <tr>
                  <th className="p-3">Course Code</th>
                  <th className="p-3">Subject Name</th>
                  <th className="p-3 text-center">Internal (30/50)</th>
                  <th className="p-3 text-center">End Sem (70/50)</th>
                  <th className="p-3 text-center">Total (100)</th>
                  <th className="p-3 text-center">Letter Grade</th>
                  <th className="p-3 text-center">Grade Points</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {SEM_6_SUBJECTS.map((sub) => (
                  <tr key={sub.code} className="hover:bg-slate-50/80 transition-colors">
                    <td className="p-3 font-bold text-indigo-600">{sub.code}</td>
                    <td className="p-3 font-semibold text-slate-900">{sub.name}</td>
                    <td className="p-3 text-center text-slate-600 font-medium">{sub.internal}</td>
                    <td className="p-3 text-center text-slate-600 font-medium">{sub.endSem}</td>
                    <td className="p-3 text-center font-bold text-slate-900">{sub.total}</td>
                    <td className="p-3 text-center">
                      <Badge variant={sub.grade === "O" ? "success" : "purple"} size="sm">
                        {sub.grade}
                      </Badge>
                    </td>
                    <td className="p-3 text-center font-bold text-indigo-600">{sub.points}</td>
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
