"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  Search,
  BookOpen,
  Sparkles,
  CheckCircle2,
  FileText,
  Calendar,
  Layers,
  Award,
  DollarSign,
  Building2,
  Users,
  MessageSquare,
  GraduationCap,
  X,
  ArrowRight,
  ShieldCheck,
  Briefcase,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";

export function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const router = useRouter();
  const { user, switchRole } = useAuth();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const COMMANDS = [
    // Core Modules
    { title: "Student Dashboard", category: "Navigation", icon: <Layers className="h-4 w-4 text-indigo-500" />, href: "/student/dashboard" },
    { title: "LMS & Course Hub", category: "Academics", icon: <BookOpen className="h-4 w-4 text-emerald-500" />, href: "/student/courses" },
    { title: "14-Agent AI Academic Hub", category: "AI Assistant", icon: <Sparkles className="h-4 w-4 text-pink-500" />, href: "/student/ai-tutor" },
    { title: "Attendance Tracking & Forecaster", category: "Academics", icon: <CheckCircle2 className="h-4 w-4 text-emerald-500" />, href: "/student/attendance" },
    { title: "Assignments & Submissions", category: "Academics", icon: <FileText className="h-4 w-4 text-amber-500" />, href: "/student/assignments" },
    { title: "Online Quizzes & Adaptive Exams", category: "Academics", icon: <Award className="h-4 w-4 text-purple-500" />, href: "/student/quizzes" },
    { title: "Academic Timetable & Schedule", category: "Schedule", icon: <Calendar className="h-4 w-4 text-blue-500" />, href: "/student/timetable" },
    { title: "Semester Results & CGPA Transcript", category: "Academics", icon: <GraduationCap className="h-4 w-4 text-indigo-500" />, href: "/student/results" },
    { title: "Placement Portal & Job Drives", category: "Career", icon: <Briefcase className="h-4 w-4 text-rose-500" />, href: "/student/placement" },
    { title: "Digital Library & Book Reservation", category: "Campus", icon: <BookOpen className="h-4 w-4 text-cyan-500" />, href: "/student/library" },
    { title: "Fee Payment & Receipts", category: "Finance", icon: <DollarSign className="h-4 w-4 text-emerald-500" />, href: "/student/fees" },
    { title: "Hostel & Mess Management", category: "Campus", icon: <Building2 className="h-4 w-4 text-amber-500" />, href: "/student/hostel" },
    { title: "Events, Hackathons & Workshops", category: "Life", icon: <Calendar className="h-4 w-4 text-purple-500" />, href: "/student/events" },
    { title: "Campus Grievance & Complaints", category: "Support", icon: <MessageSquare className="h-4 w-4 text-rose-500" />, href: "/student/complaints" },

    // Role Portals
    { title: "Faculty Workspace", category: "Role Portals", icon: <GraduationCap className="h-4 w-4 text-indigo-500" />, action: () => { switchRole("FACULTY"); router.push("/faculty/dashboard"); } },
    { title: "HOD Department Analytics", category: "Role Portals", icon: <Layers className="h-4 w-4 text-purple-500" />, action: () => { switchRole("HOD"); router.push("/hod/dashboard"); } },
    { title: "University Admin Master Console", category: "Role Portals", icon: <ShieldCheck className="h-4 w-4 text-amber-500" />, action: () => { switchRole("ADMIN"); router.push("/admin/dashboard"); } },
    { title: "Placement Officer Drive Hub", category: "Role Portals", icon: <Briefcase className="h-4 w-4 text-emerald-500" />, action: () => { switchRole("PLACEMENT_OFFICER"); router.push("/placement/dashboard"); } },
    { title: "Librarian Circulation Desk", category: "Role Portals", icon: <BookOpen className="h-4 w-4 text-cyan-500" />, action: () => { switchRole("LIBRARIAN"); router.push("/librarian/dashboard"); } },
  ];

  const filtered = COMMANDS.filter(
    (c) =>
      c.title.toLowerCase().includes(query.toLowerCase()) ||
      c.category.toLowerCase().includes(query.toLowerCase())
  );

  const handleSelect = (command: (typeof COMMANDS)[0]) => {
    setIsOpen(false);
    setQuery("");
    if (command.action) {
      command.action();
    } else if (command.href) {
      router.push(command.href);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-950/60 backdrop-blur-md transition-opacity animate-fade-in"
        onClick={() => setIsOpen(false)}
      />

      {/* Palette Container */}
      <div className="relative w-full max-w-2xl rounded-3xl bg-card text-card-foreground p-2 shadow-2xl border border-border/80 z-10 animate-fade-in-scale overflow-hidden">
        {/* Search Bar */}
        <div className="flex items-center gap-3 px-4 py-3 border-b border-border/60">
          <Search className="h-5 w-5 text-indigo-500 shrink-0" />
          <input
            autoFocus
            type="text"
            placeholder="Type a command, subject, AI agent, or jump to role... (ESC to close)"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
          />
          <button
            onClick={() => setIsOpen(false)}
            className="p-1.5 rounded-xl text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors cursor-pointer"
            aria-label="Close command palette"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-96 overflow-y-auto p-2 space-y-1">
          {filtered.length === 0 ? (
            <div className="py-8 text-center text-xs text-muted-foreground">
              No matching modules or commands found for &ldquo;{query}&rdquo;
            </div>
          ) : (
            filtered.map((item, idx) => (
              <button
                key={idx}
                onClick={() => handleSelect(item)}
                className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-left hover:bg-indigo-500/10 group transition-all cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-secondary border border-border/80 group-hover:bg-indigo-500/15 group-hover:border-indigo-500/30 text-foreground shrink-0 transition-colors">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                      {item.title}
                    </p>
                    <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium">
                      {item.category}
                    </span>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:text-indigo-500 transition-all" />
              </button>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-4 py-2.5 text-[11px] text-muted-foreground border-t border-border/60 bg-secondary/40 rounded-b-2xl">
          <div className="flex items-center gap-2">
            <span>Nav: <kbd className="px-1.5 py-0.5 rounded-md bg-card border border-border text-[10px] font-mono shadow-xs">↑</kbd> <kbd className="px-1.5 py-0.5 rounded-md bg-card border border-border text-[10px] font-mono shadow-xs">↓</kbd></span>
            <span>Select: <kbd className="px-1.5 py-0.5 rounded-md bg-card border border-border text-[10px] font-mono shadow-xs">↵</kbd></span>
          </div>
          <div>Role: <span className="text-indigo-600 dark:text-indigo-400 font-bold">{user.role}</span></div>
        </div>
      </div>
    </div>
  );
}
