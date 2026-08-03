"use client";

import React from "react";
import Link from "next/link";
import {
  GraduationCap,
  Sparkles,
  Shield,
  BookOpen,
  CheckCircle2,
  FileText,
  Calendar,
  Award,
  DollarSign,
  Building2,
  Users,
  ArrowRight,
  Bot,
  Zap,
  Check,
  Cpu,
  Layers,
  BarChart3,
  Flame,
  Globe,
  Briefcase,
  Library,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { useAuth, UserRole } from "@/context/AuthContext";
import { useRouter } from "next/navigation";

export default function HomePage() {
  const { switchRole } = useAuth();
  const router = useRouter();

  const handleLaunchRole = (role: UserRole, targetHref: string) => {
    switchRole(role);
    router.push(targetHref);
  };

  const ROLES = [
    {
      role: "STUDENT" as UserRole,
      title: "Student Academic Hub",
      persona: "Student (CSE Sem 7)",
      desc: "20-widget dashboard, LMS syllabus, attendance forecasting, quizzes, CGPA transcripts, placement drives & digital fees.",
      href: "/student/dashboard",
      color: "from-indigo-500/15 to-blue-500/15 border-indigo-500/25 text-indigo-600 dark:text-indigo-400",
      accent: "bg-indigo-600",
    },
    {
      role: "FACULTY" as UserRole,
      title: "Faculty Workspace",
      persona: "Dr. Radhika Sen (Assoc. Prof)",
      desc: "1-click biometric attendance marker, student assignment evaluations, and AI Bloom's Taxonomy question generator.",
      href: "/faculty/dashboard",
      color: "from-emerald-500/15 to-teal-500/15 border-emerald-500/25 text-emerald-600 dark:text-emerald-400",
      accent: "bg-emerald-600",
    },
    {
      role: "HOD" as UserRole,
      title: "Department Governance",
      persona: "Dr. Amitav Roy (HOD CSE)",
      desc: "Course pass rates, faculty workload velocity, syllabus completion tracking, and student academic risk radars.",
      href: "/hod/dashboard",
      color: "from-purple-500/15 to-pink-500/15 border-purple-500/25 text-purple-600 dark:text-purple-400",
      accent: "bg-purple-600",
    },
    {
      role: "ADMIN" as UserRole,
      title: "University Master Console",
      persona: "Principal S. K. Mukherjee",
      desc: "Enterprise user directory, real-time fee ledgers, system audit telemetry, and campus infrastructure uptime.",
      href: "/admin/dashboard",
      color: "from-amber-500/15 to-orange-500/15 border-amber-500/25 text-amber-600 dark:text-amber-400",
      accent: "bg-amber-600",
    },
    {
      role: "PLACEMENT_OFFICER" as UserRole,
      title: "Placement Cell (TPO)",
      persona: "Prof. Priya Verma (TPO)",
      desc: "Tier-1 Google/Microsoft drives, CGPA eligibility filtering, interview round scheduling, and AI ATS resume matching.",
      href: "/placement/dashboard",
      color: "from-rose-500/15 to-pink-500/15 border-rose-500/25 text-rose-600 dark:text-rose-400",
      accent: "bg-rose-600",
    },
    {
      role: "LIBRARIAN" as UserRole,
      title: "Central Digital Library",
      persona: "M. K. Nandi (Librarian)",
      desc: "65,000+ book circulation desk, RFID barcode scanners, overdue fine ledgers, and IEEE digital e-journals.",
      href: "/librarian/dashboard",
      color: "from-cyan-500/15 to-blue-500/15 border-cyan-500/25 text-cyan-600 dark:text-cyan-400",
      accent: "bg-cyan-600",
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden selection:bg-indigo-500/25 selection:text-indigo-900 gradient-mesh">
      {/* 1. Top Navbar */}
      <nav className="border-b border-border/80 bg-card/80 backdrop-blur-xl sticky top-0 z-50 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-indigo-500 via-purple-600 to-pink-500 flex items-center justify-center shadow-md shadow-indigo-500/25 border border-white/20">
              <GraduationCap className="h-5 w-5 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-base tracking-tight text-foreground font-heading flex items-center gap-1">
                SMART <span className="text-gradient-ai font-extrabold">ERP + LMS</span>
              </span>
              <span className="text-[10px] text-muted-foreground font-semibold tracking-wider">
                AI DIGITAL CAMPUS
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => handleLaunchRole("STUDENT", "/student/ai-tutor")}
              className="hidden sm:flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-pink-500/10 border border-pink-500/25 text-pink-700 dark:text-pink-300 text-xs font-bold hover:bg-pink-500/20 transition-all shadow-xs cursor-pointer"
            >
              <Bot className="h-4 w-4 text-pink-500" />
              14 Gemini AI Agents
            </button>
            <Button
              variant="gradient"
              size="sm"
              onClick={() => handleLaunchRole("STUDENT", "/student/dashboard")}
              rightIcon={<ArrowRight className="h-4 w-4" />}
            >
              Launch Platform
            </Button>
          </div>
        </div>
      </nav>

      {/* 2. Hero Section */}
      <section className="relative pt-16 pb-20 px-4 max-w-7xl mx-auto text-center space-y-8">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/25 text-indigo-700 dark:text-indigo-300 text-xs font-bold animate-fade-in shadow-xs">
          <Sparkles className="h-3.5 w-3.5 text-indigo-500 animate-pulse" />
          <span>Next-Generation Higher Education AI Operating System</span>
        </div>

        <div className="space-y-4 max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-foreground font-heading leading-[1.1]">
            Where Enterprise ERP Meets{" "}
            <span className="text-gradient-ai">
              Autonomous AI LMS
            </span>
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto leading-relaxed font-normal">
            The unified digital campus platform built for Tier-1 engineering colleges and universities. Featuring 14 Gemini-powered academic agents, attendance forecasting, adaptive exams, placement tracking, and instant 1-click role testing across 6 personas.
          </p>
        </div>

        {/* Action CTAs */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <Button
            variant="gradient"
            size="lg"
            onClick={() => handleLaunchRole("STUDENT", "/student/dashboard")}
            leftIcon={<Zap className="h-4 w-4" />}
          >
            Explore Student Dashboard (20 Widgets)
          </Button>
          <Button
            variant="outline"
            size="lg"
            onClick={() => handleLaunchRole("STUDENT", "/student/ai-tutor")}
            leftIcon={<Bot className="h-4 w-4 text-pink-500" />}
          >
            Launch 14-Agent AI Hub
          </Button>
        </div>

        {/* Feature Badges Bento Banner */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto pt-8">
          <div className="p-5 rounded-3xl glass-card text-left space-y-1">
            <div className="text-2xl font-black text-indigo-600 dark:text-indigo-400 font-heading">14 Agents</div>
            <p className="text-xs text-muted-foreground font-medium">Gemini 2.5 Academic Hub</p>
          </div>
          <div className="p-5 rounded-3xl glass-card text-left space-y-1">
            <div className="text-2xl font-black text-emerald-600 dark:text-emerald-400 font-heading">6 Personas</div>
            <p className="text-xs text-muted-foreground font-medium">Student, Faculty, HOD, Admin...</p>
          </div>
          <div className="p-5 rounded-3xl glass-card text-left space-y-1">
            <div className="text-2xl font-black text-purple-600 dark:text-purple-400 font-heading">16+ Modules</div>
            <p className="text-xs text-muted-foreground font-medium">LMS, Attendance, Quizzes, Fees</p>
          </div>
          <div className="p-5 rounded-3xl glass-card text-left space-y-1">
            <div className="text-2xl font-black text-amber-600 dark:text-amber-400 font-heading">100% Live</div>
            <p className="text-xs text-muted-foreground font-medium">Interactive Demo Engine</p>
          </div>
        </div>
      </section>

      {/* 3. Role Selector Grid */}
      <section className="py-12 px-4 max-w-7xl mx-auto space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-2xl sm:text-4xl font-black text-foreground font-heading">
            Select Any Role to Experience the Campus
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground">
            Click any portal below to instantly test the system from that user&apos;s perspective
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ROLES.map((r) => (
            <div
              key={r.role}
              onClick={() => handleLaunchRole(r.role, r.href)}
              className="p-6 rounded-3xl glass-card hover:-translate-y-1.5 hover:shadow-premium-hover cursor-pointer transition-all duration-300 group flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground font-mono">
                    {r.role}
                  </span>
                  <div className={`p-2.5 rounded-2xl border bg-gradient-to-br shadow-xs ${r.color}`}>
                    <Shield className="h-4 w-4" />
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-foreground font-heading group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    {r.title}
                  </h3>
                  <p className="text-xs font-bold text-indigo-600 dark:text-indigo-400 mt-0.5">{r.persona}</p>
                  <p className="text-xs text-muted-foreground mt-2.5 leading-relaxed font-normal">{r.desc}</p>
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-border/60 text-xs font-bold text-indigo-600 dark:text-indigo-400 group-hover:text-indigo-700 dark:group-hover:text-indigo-300">
                <span>Enter {r.title}</span>
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1.5 transition-transform" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Footer */}
      <footer className="border-t border-border/80 bg-card/60 py-8 px-4 text-center text-xs text-muted-foreground">
        <p className="font-medium">AI Smart College ERP + Learning Management System © 2026-2027 • Tier-1 Autonomous Digital Campus</p>
      </footer>
    </div>
  );
}
