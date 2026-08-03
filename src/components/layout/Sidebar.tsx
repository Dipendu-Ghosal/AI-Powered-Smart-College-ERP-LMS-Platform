"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  BookOpen,
  Sparkles,
  CheckCircle2,
  FileText,
  Calendar,
  Award,
  GraduationCap,
  Briefcase,
  Library,
  DollarSign,
  Building,
  Users,
  MessageSquare,
  LifeBuoy,
  ChevronLeft,
  ChevronRight,
  Shield,
  Layers,
  Settings,
  Flame,
  TrendingUp,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { cn } from "@/lib/utils";

interface NavItem {
  title: string;
  href: string;
  icon: React.ReactNode;
  badge?: string;
  badgeColor?: string;
}

interface NavSection {
  title: string;
  items: NavItem[];
}

export function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const pathname = usePathname();
  const { user } = useAuth();

  // Navigation schema configured for the current role
  const getNavSections = (): NavSection[] => {
    if (user.role === "STUDENT") {
      return [
        {
          title: "WORKSPACE",
          items: [
            { title: "Dashboard", href: "/student/dashboard", icon: <LayoutDashboard className="h-4 w-4" /> },
            { title: "LMS & Courses", href: "/student/courses", icon: <BookOpen className="h-4 w-4" />, badge: "4 Active" },
            { title: "14-Agent AI Hub", href: "/student/ai-tutor", icon: <Sparkles className="h-4 w-4 text-pink-500" />, badge: "Gemini", badgeColor: "bg-pink-50 text-pink-700 border-pink-200" },
            { title: "Attendance Track", href: "/student/attendance", icon: <CheckCircle2 className="h-4 w-4" />, badge: "88%" },
          ],
        },
        {
          title: "ACADEMICS",
          items: [
            { title: "Assignments", href: "/student/assignments", icon: <FileText className="h-4 w-4" />, badge: "1 Due" },
            { title: "Quizzes & Exams", href: "/student/quizzes", icon: <Award className="h-4 w-4" /> },
            { title: "Timetable", href: "/student/timetable", icon: <Calendar className="h-4 w-4" /> },
            { title: "Results & CGPA", href: "/student/results", icon: <GraduationCap className="h-4 w-4" />, badge: "8.92" },
          ],
        },
        {
          title: "CAMPUS SERVICES",
          items: [
            { title: "Placement Portal", href: "/student/placement", icon: <Briefcase className="h-4 w-4" />, badge: "Google" },
            { title: "Digital Library", href: "/student/library", icon: <Library className="h-4 w-4" /> },
            { title: "Fee & Payments", href: "/student/fees", icon: <DollarSign className="h-4 w-4" /> },
            { title: "Hostel & Living", href: "/student/hostel", icon: <Building className="h-4 w-4" /> },
            { title: "Events & Clubs", href: "/student/events", icon: <Users className="h-4 w-4" /> },
            { title: "Grievance Portal", href: "/student/complaints", icon: <LifeBuoy className="h-4 w-4" /> },
          ],
        },
      ];
    }

    if (user.role === "FACULTY") {
      return [
        {
          title: "FACULTY DESK",
          items: [
            { title: "Faculty Dashboard", href: "/faculty/dashboard", icon: <LayoutDashboard className="h-4 w-4" /> },
            { title: "My Classes & Subjects", href: "/faculty/courses", icon: <BookOpen className="h-4 w-4" /> },
            { title: "Mark Attendance", href: "/faculty/attendance", icon: <CheckCircle2 className="h-4 w-4" /> },
            { title: "Evaluate Assignments", href: "/faculty/assignments", icon: <FileText className="h-4 w-4" />, badge: "12 New" },
            { title: "Create Quizzes & Tests", href: "/faculty/quizzes", icon: <Award className="h-4 w-4" /> },
            { title: "AI Question Generator", href: "/student/ai-tutor", icon: <Sparkles className="h-4 w-4 text-pink-500" /> },
          ],
        },
      ];
    }

    if (user.role === "HOD") {
      return [
        {
          title: "DEPARTMENT HOD",
          items: [
            { title: "HOD Analytics", href: "/hod/dashboard", icon: <LayoutDashboard className="h-4 w-4" /> },
            { title: "Faculty Performance", href: "/hod/faculty", icon: <Users className="h-4 w-4" /> },
            { title: "Curriculum & Subjects", href: "/hod/curriculum", icon: <BookOpen className="h-4 w-4" /> },
            { title: "Student Pass Rates", href: "/hod/analytics", icon: <TrendingUp className="h-4 w-4" /> },
          ],
        },
      ];
    }

    if (user.role === "ADMIN") {
      return [
        {
          title: "ADMIN CONSOLE",
          items: [
            { title: "Master Dashboard", href: "/admin/dashboard", icon: <LayoutDashboard className="h-4 w-4" /> },
            { title: "Departments & Courses", href: "/admin/departments", icon: <Layers className="h-4 w-4" /> },
            { title: "User Management", href: "/admin/users", icon: <Users className="h-4 w-4" /> },
            { title: "Fee & Financials", href: "/admin/finance", icon: <DollarSign className="h-4 w-4" /> },
            { title: "System Audit Logs", href: "/admin/audit", icon: <Shield className="h-4 w-4" /> },
          ],
        },
      ];
    }

    if (user.role === "PLACEMENT_OFFICER") {
      return [
        {
          title: "PLACEMENT CELL",
          items: [
            { title: "TPO Dashboard", href: "/placement/dashboard", icon: <LayoutDashboard className="h-4 w-4" /> },
            { title: "Company Drives", href: "/placement/drives", icon: <Briefcase className="h-4 w-4" />, badge: "3 Active" },
            { title: "Student Eligibility", href: "/placement/students", icon: <Users className="h-4 w-4" /> },
            { title: "Interview Rounds", href: "/placement/interviews", icon: <Calendar className="h-4 w-4" /> },
          ],
        },
      ];
    }

    // Librarian
    return [
      {
        title: "CIRCULATION DESK",
        items: [
          { title: "Library Dashboard", href: "/librarian/dashboard", icon: <LayoutDashboard className="h-4 w-4" /> },
          { title: "Issue / Return Desk", href: "/librarian/circulation", icon: <Library className="h-4 w-4" /> },
          { title: "Book Catalog", href: "/librarian/catalog", icon: <BookOpen className="h-4 w-4" /> },
          { title: "Fines & Overdue", href: "/librarian/fines", icon: <DollarSign className="h-4 w-4" /> },
        ],
      },
    ];
  };

  const sections = getNavSections();

  return (
    <aside
      className={cn(
        "relative flex flex-col border-r border-slate-200/80 bg-white transition-all duration-300 z-20 select-none shadow-xs",
        isCollapsed ? "w-20" : "w-64"
      )}
    >
      {/* Brand Header */}
      <div className="flex h-16 items-center justify-between px-4 border-b border-slate-100">
        <Link href="/" className="flex items-center gap-3 overflow-hidden">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 shadow-md shadow-indigo-500/20 shrink-0">
            <GraduationCap className="h-5 w-5 text-white" />
          </div>
          {!isCollapsed && (
            <div className="flex flex-col">
              <span className="font-black text-sm tracking-tight text-slate-900 flex items-center gap-1">
                SMART <span className="text-indigo-600 font-bold">ERP+LMS</span>
              </span>
              <span className="text-[10px] text-slate-400 tracking-wider font-semibold">
                AI DIGITAL CAMPUS
              </span>
            </div>
          )}
        </Link>

        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="rounded-lg p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 hidden md:block transition-colors"
        >
          {isCollapsed ? (
            <ChevronRight className="h-4 w-4" />
          ) : (
            <ChevronLeft className="h-4 w-4" />
          )}
        </button>
      </div>

      {/* Navigation Links */}
      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
        {sections.map((section, sIdx) => (
          <div key={sIdx} className="space-y-1">
            {!isCollapsed && (
              <p className="px-3 text-[10px] font-bold tracking-wider text-slate-400 uppercase">
                {section.title}
              </p>
            )}
            {section.items.map((item, iIdx) => {
              const isActive = pathname === item.href || (pathname.startsWith(item.href) && item.href !== "/student/dashboard");
              return (
                <Link
                  key={iIdx}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-semibold transition-all group relative",
                    isActive
                      ? "bg-indigo-50 text-indigo-700 border border-indigo-200/80 shadow-xs font-bold"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/80"
                  )}
                  title={isCollapsed ? item.title : undefined}
                >
                  <span
                    className={cn(
                      "shrink-0 transition-transform group-hover:scale-110",
                      isActive ? "text-indigo-600" : "text-slate-500"
                    )}
                  >
                    {item.icon}
                  </span>
                  {!isCollapsed && (
                    <span className="truncate flex-1">{item.title}</span>
                  )}
                  {!isCollapsed && item.badge && (
                    <span
                      className={cn(
                        "px-1.5 py-0.5 rounded-full text-[10px] font-bold border",
                        item.badgeColor || "bg-indigo-50 text-indigo-700 border-indigo-200"
                      )}
                    >
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
        ))}
      </div>

      {/* Footer Streak Banner */}
      {!isCollapsed && (
        <div className="p-3 m-3 rounded-2xl bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-100 shadow-xs">
          <div className="flex items-center gap-2">
            <Flame className="h-4 w-4 text-amber-500 animate-pulse" />
            <span className="text-xs font-bold text-slate-900">12 Day Streak!</span>
          </div>
          <p className="text-[11px] text-slate-500 mt-1">
            Top 5% student in active problem solving & notes.
          </p>
        </div>
      )}
    </aside>
  );
}
