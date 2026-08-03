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
      title: "Student Portal",
      persona: "Student (CSE Sem 7)",
      desc: "20-widget dashboard, LMS courses, attendance tracker, quizzes, results, placement drives & fees.",
      href: "/student/dashboard",
      color: "from-indigo-50 to-blue-50 border-indigo-100 text-indigo-700",
      accent: "bg-indigo-600",
    },
    {
      role: "FACULTY" as UserRole,
      title: "Faculty Workspace",
      persona: "Dr. Radhika Sen (Assoc. Prof)",
      desc: "1-click attendance marker, assignment grading, and AI Bloom's Taxonomy question generator.",
      href: "/faculty/dashboard",
      color: "from-emerald-50 to-teal-50 border-emerald-100 text-emerald-700",
      accent: "bg-emerald-600",
    },
    {
      role: "HOD" as UserRole,
      title: "HOD Department Analytics",
      persona: "Dr. Amitav Roy (HOD CSE)",
      desc: "Pass rates, faculty workload velocity, syllabus completion tracking, and student risk radars.",
      href: "/hod/dashboard",
      color: "from-purple-50 to-pink-50 border-purple-100 text-purple-700",
      accent: "bg-purple-600",
    },
    {
      role: "ADMIN" as UserRole,
      title: "University Governance",
      persona: "Principal S. K. Mukherjee",
      desc: "Enterprise user management, fee collection ledgers, audit logs, and infrastructure uptime.",
      href: "/admin/dashboard",
      color: "from-amber-50 to-orange-50 border-amber-100 text-amber-800",
      accent: "bg-amber-600",
    },
    {
      role: "PLACEMENT_OFFICER" as UserRole,
      title: "Placement Cell (TPO)",
      persona: "Prof. Priya Verma (TPO)",
      desc: "Tier-1 Google/Microsoft drives, CGPA eligibility filtering, and AI ATS resume matching.",
      href: "/placement/dashboard",
      color: "from-rose-50 to-pink-50 border-rose-100 text-rose-700",
      accent: "bg-rose-600",
    },
    {
      role: "LIBRARIAN" as UserRole,
      title: "Central Digital Library",
      persona: "M. K. Nandi (Librarian)",
      desc: "65,000+ book circulation desk, RFID barcode scanners, overdue notices, and e-journals.",
      href: "/librarian/dashboard",
      color: "from-cyan-50 to-blue-50 border-cyan-100 text-cyan-800",
      accent: "bg-cyan-600",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 overflow-x-hidden selection:bg-indigo-500/20 selection:text-indigo-900 gradient-mesh">
      {/* 1. Navigation Navbar */}
      <nav className="border-b border-slate-200/80 bg-white/90 backdrop-blur-md sticky top-0 z-50 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 flex items-center justify-center shadow-md shadow-indigo-500/20">
              <GraduationCap className="h-5 w-5 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="font-black text-base tracking-tight text-slate-900 flex items-center gap-1">
                SMART <span className="text-indigo-600 font-bold">ERP + LMS</span>
              </span>
              <span className="text-[10px] text-slate-400 font-semibold tracking-wider">
                AI DIGITAL CAMPUS
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => handleLaunchRole("STUDENT", "/student/ai-tutor")}
              className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-pink-50 border border-pink-200 text-pink-700 text-xs font-bold hover:bg-pink-100/80 transition-all shadow-xs"
            >
              <Bot className="h-4 w-4 text-pink-600" />
              14 Gemini AI Agents
            </button>
            <Button
              variant="primary"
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
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-bold animate-fade-in shadow-xs">
          <Sparkles className="h-3.5 w-3.5 text-indigo-600 animate-pulse" />
          <span>Next-Generation Higher Education Digital Campus</span>
        </div>

        <div className="space-y-4 max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-slate-900 leading-tight">
            Where ERP Automation Meets{" "}
            <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              AI-First LMS
            </span>
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed font-normal">
            The unified digital campus platform built for Tier-1 colleges. Featuring 14 Google Gemini-powered academic agents, attendance forecasting, online exams, placement tracking, and instant role testing across 6 personas.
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
            leftIcon={<Bot className="h-4 w-4 text-pink-600" />}
          >
            Launch 14-Agent AI Hub
          </Button>
        </div>

        {/* Feature Badges Bento Banner */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto pt-8">
          <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-xs hover:shadow-md transition-all text-left space-y-1">
            <div className="text-xl font-black text-indigo-600">14 Agents</div>
            <p className="text-xs text-slate-500 font-medium">Gemini 1.5 Academic Hub</p>
          </div>
          <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-xs hover:shadow-md transition-all text-left space-y-1">
            <div className="text-xl font-black text-emerald-600">6 Personas</div>
            <p className="text-xs text-slate-500 font-medium">Student, Faculty, HOD, Admin...</p>
          </div>
          <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-xs hover:shadow-md transition-all text-left space-y-1">
            <div className="text-xl font-black text-purple-600">16+ Modules</div>
            <p className="text-xs text-slate-500 font-medium">LMS, Attendance, Quizzes, Fees</p>
          </div>
          <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-xs hover:shadow-md transition-all text-left space-y-1">
            <div className="text-xl font-black text-amber-600">100% Live</div>
            <p className="text-xs text-slate-500 font-medium">Real SQLite & Prisma Backend</p>
          </div>
        </div>
      </section>

      {/* 3. Role Selector Grid */}
      <section className="py-12 px-4 max-w-7xl mx-auto space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
            Select Any Role to Experience the Campus
          </h2>
          <p className="text-xs sm:text-sm text-slate-500">
            Click any portal below to instantly test the system from that user&apos;s perspective
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ROLES.map((r) => (
            <div
              key={r.role}
              onClick={() => handleLaunchRole(r.role, r.href)}
              className="p-6 rounded-3xl bg-white border border-slate-200/80 hover:border-indigo-400 hover:shadow-lg cursor-pointer transition-all duration-300 group flex flex-col justify-between space-y-6 shadow-xs"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    {r.role}
                  </span>
                  <div className={`p-2 rounded-xl border bg-gradient-to-br ${r.color}`}>
                    <Shield className="h-4 w-4" />
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                    {r.title}
                  </h3>
                  <p className="text-xs font-bold text-indigo-600 mt-0.5">{r.persona}</p>
                  <p className="text-xs text-slate-500 mt-2 leading-relaxed font-normal">{r.desc}</p>
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-slate-100 text-xs font-bold text-indigo-600 group-hover:text-indigo-700">
                <span>Enter {r.title}</span>
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Footer */}
      <footer className="border-t border-slate-200/80 bg-white py-8 px-4 text-center text-xs text-slate-500">
        <p className="font-medium">AI Smart College ERP + Learning Management System © 2026-2027</p>
      </footer>
    </div>
  );
}
