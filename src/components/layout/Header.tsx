"use client";

import React, { useState } from "react";
import {
  Search,
  Bell,
  Shield,
  GraduationCap,
  Sparkles,
  ChevronDown,
  LogOut,
  UserCheck,
  Check,
} from "lucide-react";
import { useAuth, UserRole } from "@/context/AuthContext";
import { Badge } from "@/components/ui/Badge";
import { useRouter } from "next/navigation";

export function Header() {
  const { user, switchRole } = useAuth();
  const router = useRouter();
  const [showRoleMenu, setShowRoleMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  const ROLES_LIST: { role: UserRole; title: string; desc: string; color: string }[] = [
    { role: "STUDENT", title: "Student Portal", desc: "Student (CSE Sem 7)", color: "text-indigo-600 font-bold" },
    { role: "FACULTY", title: "Faculty Workspace", desc: "Dr. Radhika Sen (Assoc. Prof)", color: "text-emerald-600 font-bold" },
    { role: "HOD", title: "HOD Analytics", desc: "Dr. Amitav Roy (HOD CSE)", color: "text-purple-600 font-bold" },
    { role: "ADMIN", title: "University Admin", desc: "Principal S. K. Mukherjee", color: "text-amber-600 font-bold" },
    { role: "PLACEMENT_OFFICER", title: "Placement Cell", desc: "Prof. Priya Verma (TPO)", color: "text-rose-600 font-bold" },
    { role: "LIBRARIAN", title: "Library Desk", desc: "M. K. Nandi (Chief Librarian)", color: "text-cyan-600 font-bold" },
  ];

  const handleRoleSelect = (role: UserRole) => {
    switchRole(role);
    setShowRoleMenu(false);
    // Route to appropriate portal
    if (role === "STUDENT") router.push("/student/dashboard");
    else if (role === "FACULTY") router.push("/faculty/dashboard");
    else if (role === "HOD") router.push("/hod/dashboard");
    else if (role === "ADMIN") router.push("/admin/dashboard");
    else if (role === "PLACEMENT_OFFICER") router.push("/placement/dashboard");
    else if (role === "LIBRARIAN") router.push("/librarian/dashboard");
  };

  const NOTIFICATIONS = [
    { title: "Assignment 2 Evaluated", text: "Dr. Radhika Sen awarded 95/100 for Transformer PyTorch code.", time: "10m ago", unread: true },
    { title: "Campus Placement Shortlist", text: "You have been shortlisted for SDE-1 Round 1 on Thursday.", time: "2h ago", unread: true },
    { title: "Exam Form Verification", text: "Semester 7 End-Term roll sheets are ready for verification.", time: "1d ago", unread: false },
  ];

  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-slate-200/80 bg-white/95 backdrop-blur-md px-4 lg:px-8 shadow-xs">
      {/* Left: Quick Search Button */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => {
            const event = new KeyboardEvent("keydown", { key: "k", ctrlKey: true });
            window.dispatchEvent(event);
          }}
          className="flex items-center gap-3 px-3.5 py-1.5 rounded-xl bg-slate-100/80 border border-slate-200/80 hover:border-indigo-500/40 text-xs text-slate-500 hover:text-slate-800 transition-all group shadow-xs"
        >
          <Search className="h-4 w-4 text-indigo-600 group-hover:scale-110 transition-transform" />
          <span className="hidden sm:inline">Search courses, AI agents, library, results...</span>
          <span className="sm:hidden">Search...</span>
          <kbd className="hidden sm:inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-white text-[10px] font-semibold text-slate-500 border border-slate-200 shadow-xs">
            Ctrl K
          </kbd>
        </button>

        {/* Live Academic Semester Badge */}
        <div className="hidden xl:flex items-center gap-2">
          <Badge variant="success" size="sm" dot>
            AY 2026-27 (Odd Sem)
          </Badge>
          <Badge variant="purple" size="sm">
            <Sparkles className="h-3 w-3 mr-1" />
            Gemini 1.5 Active
          </Badge>
        </div>
      </div>

      {/* Right: Actions, Role Switcher & Profile */}
      <div className="flex items-center gap-3">
        {/* Quick Role Switcher Pill Dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowRoleMenu((v) => !v)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-indigo-50 border border-indigo-200 hover:bg-indigo-100/80 transition-all text-xs font-bold text-indigo-700 shadow-xs"
          >
            <Shield className="h-3.5 w-3.5 text-indigo-600" />
            <span className="hidden md:inline font-medium text-slate-600">Role:</span>
            <span>{user.role}</span>
            <ChevronDown className="h-3.5 w-3.5 text-indigo-600" />
          </button>

          {showRoleMenu && (
            <div className="absolute right-0 mt-2 w-72 rounded-2xl bg-white p-2 shadow-xl border border-slate-200 z-50 animate-fade-in space-y-1">
              <div className="px-3 py-2 border-b border-slate-100">
                <p className="text-xs font-bold text-slate-900">Switch Active Demo Role</p>
                <p className="text-[11px] text-slate-500">Test the system as any campus role</p>
              </div>

              {ROLES_LIST.map((item) => {
                const isActive = user.role === item.role;
                return (
                  <button
                    key={item.role}
                    onClick={() => handleRoleSelect(item.role)}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-left hover:bg-slate-50 transition-colors group"
                  >
                    <div>
                      <p className={`text-xs font-semibold ${item.color}`}>
                        {item.title}
                      </p>
                      <p className="text-[11px] text-slate-500">{item.desc}</p>
                    </div>
                    {isActive && <Check className="h-4 w-4 text-emerald-600" />}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Notifications Bell */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications((v) => !v)}
            className="relative p-2 rounded-xl border border-slate-200 hover:bg-slate-100 text-slate-600 hover:text-slate-900 transition-colors"
          >
            <Bell className="h-4 w-4 text-slate-700" />
            <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-rose-500 animate-pulse" />
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 rounded-2xl bg-white p-3 shadow-xl border border-slate-200 z-50 animate-fade-in space-y-2">
              <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                <span className="text-xs font-bold text-slate-900">Notifications</span>
                <span className="text-[10px] text-indigo-600 font-bold cursor-pointer hover:underline">Mark all read</span>
              </div>
              <div className="space-y-1.5 max-h-64 overflow-y-auto">
                {NOTIFICATIONS.map((n, idx) => (
                  <div
                    key={idx}
                    className="p-2.5 rounded-xl bg-slate-50 hover:bg-slate-100/80 border border-slate-100 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-bold text-slate-900">{n.title}</p>
                      <span className="text-[10px] text-slate-400">{n.time}</span>
                    </div>
                    <p className="text-[11px] text-slate-600 mt-0.5">{n.text}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* User Avatar & Info */}
        <div className="flex items-center gap-3 pl-2 border-l border-slate-200">
          <div className="relative h-8 w-8 rounded-xl overflow-hidden border border-indigo-200 shadow-xs">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={user.avatar}
              alt={user.name}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="hidden lg:block text-left">
            <p className="text-xs font-bold text-slate-900 leading-tight">{user.name}</p>
            <p className="text-[10px] text-indigo-600 font-semibold">
              {user.departmentCode} • {user.rollNumber || user.employeeId}
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
