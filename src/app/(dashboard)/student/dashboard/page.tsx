"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Sparkles,
  BookOpen,
  CheckCircle2,
  FileText,
  Calendar,
  Award,
  GraduationCap,
  Briefcase,
  Library,
  DollarSign,
  TrendingUp,
  Clock,
  PlayCircle,
  AlertTriangle,
  ArrowRight,
  Flame,
  Bookmark,
  MessageSquare,
  Search,
  ExternalLink,
  ChevronRight,
  BarChart3,
  Bot,
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { StatCard } from "@/components/ui/StatCard";
import { useAuth } from "@/context/AuthContext";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";

const WEEKLY_HOURS_DATA = [
  { day: "Mon", hours: 4.5, quizzes: 2 },
  { day: "Tue", hours: 6.0, quizzes: 3 },
  { day: "Wed", hours: 5.2, quizzes: 1 },
  { day: "Thu", hours: 7.5, quizzes: 4 },
  { day: "Fri", hours: 5.8, quizzes: 2 },
  { day: "Sat", hours: 8.2, quizzes: 5 },
  { day: "Sun", hours: 6.5, quizzes: 3 },
];

const CGPA_TREND_DATA = [
  { sem: "Sem 1", sgpa: 8.4 },
  { sem: "Sem 2", sgpa: 8.6 },
  { sem: "Sem 3", sgpa: 8.8 },
  { sem: "Sem 4", sgpa: 8.75 },
  { sem: "Sem 5", sgpa: 8.95 },
  { sem: "Sem 6", sgpa: 9.14 },
];

export default function StudentDashboardPage() {
  const { user } = useAuth();
  const [activeCourseFilter, setActiveCourseFilter] = useState("all");

  return (
    <div className="space-y-6 pb-12 animate-fade-in">
      {/* 1. Welcome & Personalized AI Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl p-6 lg:p-8 bg-gradient-to-r from-indigo-900/70 via-purple-900/60 to-slate-900/80 border border-indigo-500/30 shadow-2xl backdrop-blur-xl">
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 flex items-center gap-1.5">
                <Sparkles className="h-3 w-3 text-pink-400" />
                AI Smart Campus Active
              </span>
              <Badge variant="success" size="sm" dot>
                Batch 2023-27
              </Badge>
            </div>
            <h1 className="text-2xl lg:text-3xl font-extrabold tracking-tight text-white">
              Welcome back, {user.name} 👋
            </h1>
            <p className="text-sm text-slate-300 max-w-2xl">
              You have <span className="text-indigo-300 font-semibold">2 classes today</span>, 1 assignment due in 4 days, and your overall attendance is in the top 10% bracket (88%).
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link href="/student/ai-tutor">
              <Button variant="gradient" size="md" leftIcon={<Bot className="h-4 w-4" />}>
                Launch AI Tutor
              </Button>
            </Link>
            <Link href="/student/timetable">
              <Button variant="outline" size="md" leftIcon={<Calendar className="h-4 w-4" />}>
                View Timetable
              </Button>
            </Link>
          </div>
        </div>

        {/* Ambient Decorative Glow */}
        <div className="absolute -right-10 -bottom-10 h-64 w-64 rounded-full bg-indigo-500/20 blur-3xl pointer-events-none" />
        <div className="absolute left-1/2 -top-10 h-48 w-48 rounded-full bg-purple-500/20 blur-3xl pointer-events-none" />
      </div>

      {/* 2. Top Metric KPI Row (4 Key Widgets) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Widget 2: Attendance */}
        <StatCard
          title="Overall Attendance"
          value="88.4%"
          subtitle="Safe from 75% defaulter threshold"
          trend={{ value: "+2.1%", positive: true }}
          icon={<CheckCircle2 className="h-5 w-5 text-emerald-400" />}
          badgeColor="from-emerald-500/20 to-teal-500/20 border-emerald-500/30 text-emerald-400"
          glow
        />

        {/* Widget 9: Cumulative CGPA */}
        <StatCard
          title="Cumulative CGPA"
          value="8.92"
          subtitle="Rank #4 in CSE Department"
          trend={{ value: "+0.18 SGPA", positive: true }}
          icon={<GraduationCap className="h-5 w-5 text-indigo-400" />}
          badgeColor="from-indigo-500/20 to-purple-500/20 border-indigo-500/30 text-indigo-400"
        />

        {/* Widget 10: Credits Completed */}
        <StatCard
          title="Credits Earned"
          value="116 / 160"
          subtitle="72.5% degree requirement met"
          icon={<Award className="h-5 w-5 text-purple-400" />}
          badgeColor="from-purple-500/20 to-pink-500/20 border-purple-500/30 text-purple-400"
        />

        {/* Widget 13: Learning Streak */}
        <StatCard
          title="Active Study Streak"
          value="12 Days"
          subtitle="Daily goals completed consistently"
          icon={<Flame className="h-5 w-5 text-amber-400 animate-pulse" />}
          badgeColor="from-amber-500/20 to-orange-500/20 border-amber-500/30 text-amber-400"
        />
      </div>

      {/* 3. Main Dashboard Grid (Middle Section) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column (2 spans) */}
        <div className="lg:col-span-2 space-y-6">
          {/* Widget 1: Today's Classes */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-indigo-400" />
                <CardTitle>Today&apos;s Lecture Schedule</CardTitle>
              </div>
              <Badge variant="default" size="sm">
                Monday • 3 Sessions
              </Badge>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between p-3.5 rounded-xl bg-indigo-500/10 border border-indigo-500/30 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-indigo-500 animate-pulse" />
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-indigo-50 text-indigo-700 font-bold text-xs border border-indigo-100">
                    09:30 AM
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-foreground">
                      Deep Learning & Neural Networks (CS701)
                    </h4>
                    <p className="text-xs text-muted-foreground">
                      Dr. Radhika Sen • Smart Lab 401
                    </p>
                  </div>
                </div>
                <Badge variant="success" size="sm" dot>
                  Live in 15m
                </Badge>
              </div>

              <div className="flex items-center justify-between p-3.5 rounded-xl bg-secondary/70 border border-border/70">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-muted text-foreground font-bold text-xs">
                    10:45 AM
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-foreground">
                      Cloud Computing & Distributed Systems (CS702)
                    </h4>
                    <p className="text-xs text-muted-foreground">
                      Prof. Rajesh Ghosh • Lecture Hall B2
                    </p>
                  </div>
                </div>
                <span className="text-xs text-muted-foreground">Upcoming</span>
              </div>

              <div className="flex items-center justify-between p-3.5 rounded-xl bg-secondary/70 border border-border/70">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-muted text-foreground font-bold text-xs">
                    01:30 PM
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-foreground">
                      AI Supercomputing Lab Practical
                    </h4>
                    <p className="text-xs text-muted-foreground">
                      GPU Cluster • High Performance Lab
                    </p>
                  </div>
                </div>
                <span className="text-xs text-muted-foreground">Lab Session</span>
              </div>
            </CardContent>
          </Card>

          {/* Widget 16: Continue Learning & Courses */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-indigo-400" />
                <CardTitle>Continue Learning</CardTitle>
              </div>
              <Link href="/student/courses" className="text-xs font-bold text-indigo-600 hover:underline flex items-center gap-1">
                All Courses <ChevronRight className="h-3 w-3" />
              </Link>
            </CardHeader>
            <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 hover:border-indigo-400 hover:shadow-xs transition-all group">
                <div className="flex items-start justify-between">
                  <span className="text-[10px] uppercase font-bold text-indigo-600 tracking-wider">
                    CS701 • Unit 2
                  </span>
                  <Badge variant="purple" size="sm">
                    78% Done
                  </Badge>
                </div>
                <h4 className="text-sm font-bold text-slate-900 mt-2 group-hover:text-indigo-600 transition-colors">
                  Convolutional Neural Networks & ResNet
                </h4>
                <div className="w-full bg-slate-200 rounded-full h-1.5 mt-3 overflow-hidden">
                  <div className="bg-gradient-to-r from-indigo-500 to-purple-500 h-full rounded-full" style={{ width: "78%" }} />
                </div>
                <div className="flex items-center justify-between mt-3 text-xs text-slate-500">
                  <span>Topic 3 of 4</span>
                  <Link href="/student/courses" className="text-indigo-600 font-bold group-hover:translate-x-0.5 transition-transform flex items-center gap-1">
                    Resume <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 hover:border-indigo-400 hover:shadow-xs transition-all group">
                <div className="flex items-start justify-between">
                  <span className="text-[10px] uppercase font-bold text-cyan-700 tracking-wider">
                    CS702 • Unit 1
                  </span>
                  <Badge variant="default" size="sm">
                    60% Done
                  </Badge>
                </div>
                <h4 className="text-sm font-bold text-slate-900 mt-2 group-hover:text-indigo-600 transition-colors">
                  Kubernetes Pods & Distributed Consensus
                </h4>
                <div className="w-full bg-slate-200 rounded-full h-1.5 mt-3 overflow-hidden">
                  <div className="bg-gradient-to-r from-cyan-500 to-blue-500 h-full rounded-full" style={{ width: "60%" }} />
                </div>
                <div className="flex items-center justify-between mt-3 text-xs text-slate-500">
                  <span>Topic 2 of 5</span>
                  <Link href="/student/courses" className="text-indigo-600 font-bold group-hover:translate-x-0.5 transition-transform flex items-center gap-1">
                    Resume <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Widget 19 & 20: Weekly Performance Graph & CGPA Analytics */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <BarChart3 className="h-4 w-4 text-emerald-400" />
                  <CardTitle>Study Hours (This Week)</CardTitle>
                </div>
                <span className="text-xs text-emerald-400 font-bold">43.8h Total</span>
              </CardHeader>
              <CardContent className="h-48 pt-2">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={WEEKLY_HOURS_DATA}>
                    <XAxis dataKey="day" stroke="#64748b" fontSize={11} tickLine={false} />
                    <YAxis stroke="#64748b" fontSize={11} tickLine={false} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#0f172a",
                        borderColor: "#334155",
                        borderRadius: "0.75rem",
                        fontSize: "12px",
                      }}
                    />
                    <Bar dataKey="hours" fill="#6366f1" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-indigo-400" />
                  <CardTitle>Semester SGPA Trend</CardTitle>
                </div>
                <span className="text-xs text-indigo-400 font-bold">Current: 9.14</span>
              </CardHeader>
              <CardContent className="h-48 pt-2">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={CGPA_TREND_DATA}>
                    <defs>
                      <linearGradient id="sgpaGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#818cf8" stopOpacity={0.4} />
                        <stop offset="95%" stopColor="#818cf8" stopOpacity={0.0} />
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="sem" stroke="#64748b" fontSize={11} tickLine={false} />
                    <YAxis domain={[7.5, 10]} stroke="#64748b" fontSize={11} tickLine={false} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#0f172a",
                        borderColor: "#334155",
                        borderRadius: "0.75rem",
                        fontSize: "12px",
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="sgpa"
                      stroke="#6366f1"
                      strokeWidth={2}
                      fillOpacity={1}
                      fill="url(#sgpaGrad)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Widget 6: Netflix-style Video Portal Preview */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <PlayCircle className="h-4 w-4 text-rose-400" />
                <CardTitle>Recently Watched Lecture Videos</CardTitle>
              </div>
              <Badge variant="purple" size="sm">
                Recorded Lectures
              </Badge>
            </CardHeader>
            <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="relative rounded-2xl overflow-hidden group border border-border/60 hover:border-indigo-500/50 transition-all">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=500&auto=format&fit=crop&q=80"
                  alt="Video thumbnail"
                  className="h-32 w-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent p-3 flex flex-col justify-end">
                  <div className="flex items-center gap-1.5 text-xs text-white font-bold">
                    <PlayCircle className="h-4 w-4 text-indigo-400" />
                    <span>Backpropagation & Chain Rule Explained</span>
                  </div>
                  <p className="text-[11px] text-slate-300">Dr. Radhika Sen • 32 mins</p>
                  <div className="w-full bg-slate-700/80 rounded-full h-1 mt-2">
                    <div className="bg-indigo-500 h-1 rounded-full w-2/3" />
                  </div>
                </div>
              </div>

              <div className="relative rounded-2xl overflow-hidden group border border-border/60 hover:border-indigo-500/50 transition-all">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=500&auto=format&fit=crop&q=80"
                  alt="Video thumbnail"
                  className="h-32 w-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent p-3 flex flex-col justify-end">
                  <div className="flex items-center gap-1.5 text-xs text-white font-bold">
                    <PlayCircle className="h-4 w-4 text-indigo-400" />
                    <span>Kubernetes StatefulSets & Ingress Controller</span>
                  </div>
                  <p className="text-[11px] text-slate-300">Prof. Rajesh Ghosh • 45 mins</p>
                  <div className="w-full bg-slate-700/80 rounded-full h-1 mt-2">
                    <div className="bg-cyan-500 h-1 rounded-full w-1/3" />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column (1 span) - Quick Actions & Alerts */}
        <div className="space-y-6">
          {/* Widget 12: AI Study Recommendation */}
          <Card glow className="bg-gradient-to-br from-indigo-500/10 via-purple-500/10 to-transparent border-indigo-500/30">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-pink-500 animate-pulse" />
                <CardTitle>AI Study Advisor</CardTitle>
              </div>
              <Badge variant="purple" size="sm">
                Gemini
              </Badge>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-xs text-slate-700 leading-relaxed font-normal">
                Based on your last quiz in <span className="text-indigo-600 font-bold">Compiler Design</span>, we recommend spending 25 minutes reviewing <span className="text-indigo-600 font-bold">LR(1) Parsing Tables & Lookaheads</span> before Friday.
              </p>
              <Link href="/student/ai-tutor">
                <Button variant="primary" size="sm" className="w-full" leftIcon={<Bot className="h-3.5 w-3.5" />}>
                  Generate 5-min Summary
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Widget 3: Upcoming Assignments */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <FileText className="h-4 w-4 text-amber-500" />
                <CardTitle>Pending Assignments</CardTitle>
              </div>
              <Badge variant="warning" size="sm">
                1 Urgent
              </Badge>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="flex items-start justify-between">
                  <h4 className="text-xs font-bold text-slate-900">
                    Transformer Attention Mechanism
                  </h4>
                  <span className="text-[10px] font-bold text-amber-700 bg-amber-100 px-2 py-0.5 rounded-md border border-amber-200">
                    4 Days Left
                  </span>
                </div>
                <p className="text-[11px] text-slate-500">
                  CS701 • PyTorch Self-Attention Implementation
                </p>
                <Link href="/student/assignments">
                  <Button variant="outline" size="sm" className="w-full mt-1">
                    Upload Solution
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>

          {/* Widget 7 & 11: Library Alert & Pending Fees */}
          <div className="space-y-3">
            {/* Library Due */}
            <div className="flex items-center justify-between p-3.5 rounded-2xl bg-cyan-50 border border-cyan-200/80 shadow-xs">
              <div className="flex items-center gap-3">
                <Library className="h-5 w-5 text-cyan-600 shrink-0" />
                <div>
                  <h5 className="text-xs font-bold text-slate-900">
                    Deep Learning (Goodfellow)
                  </h5>
                  <p className="text-[11px] text-cyan-700 font-medium">Due in 8 days • Rack AI-04</p>
                </div>
              </div>
              <Link href="/student/library">
                <Button variant="ghost" size="sm" className="text-cyan-700 hover:text-cyan-800 hover:bg-cyan-100/60 font-semibold">
                  Renew
                </Button>
              </Link>
            </div>

            {/* Fees */}
            <div className="flex items-center justify-between p-3.5 rounded-2xl bg-white border border-slate-200 shadow-xs">
              <div className="flex items-center gap-3">
                <DollarSign className="h-5 w-5 text-emerald-600 shrink-0" />
                <div>
                  <h5 className="text-xs font-bold text-slate-900">Semester 7 Tuition</h5>
                  <p className="text-[11px] text-slate-500">₹62,500 due in 18 days</p>
                </div>
              </div>
              <Link href="/student/fees">
                <Button variant="primary" size="sm">
                  Pay
                </Button>
              </Link>
            </div>
          </div>

          {/* Widget 18: Recent AI Chat Quick Jump */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <MessageSquare className="h-4 w-4 text-pink-500" />
                <CardTitle>Recent AI Chats</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-2">
              <Link
                href="/student/ai-tutor"
                className="block p-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-900">
                    Multi-Head Attention PyTorch
                  </span>
                  <span className="text-[10px] text-slate-400">2h ago</span>
                </div>
                <span className="text-[10px] text-indigo-600 font-bold">AI Coder Agent</span>
              </Link>

              <Link
                href="/student/ai-tutor"
                className="block p-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-900">
                    Eigenvalues of 2x2 Matrix Proof
                  </span>
                  <span className="text-[10px] text-slate-400">Yesterday</span>
                </div>
                <span className="text-[10px] text-purple-600 font-bold">AI Math Solver</span>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
