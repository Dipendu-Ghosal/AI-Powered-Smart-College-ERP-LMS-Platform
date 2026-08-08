"use client";

import React, { useState, useEffect } from "react";
import {
  Search,
  Bell,
  Shield,
  Sparkles,
  ChevronDown,
  Check,
  Moon,
  Sun,
  Clock,
  LogOut,
  User,
} from "lucide-react";
import { useAuth, UserRole } from "@/context/AuthContext";
import { useTheme } from "@/context/ThemeContext";
import { Badge } from "@/components/ui/Badge";
import { useRouter } from "next/navigation";
import { signOut } from "next-auth/react";

export function Header() {
  const { user, isAuthenticated, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const router = useRouter();
  const [showRoleMenu, setShowRoleMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [currentTime, setCurrentTime] = useState<string>("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(
        now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 10000);
    return () => clearInterval(interval);
  }, []);

  const ROLES_LIST: { role: UserRole; title: string; desc: string; color: string }[] = [
    { role: "STUDENT", title: "Student Portal", desc: "Student (CSE Sem 7)", color: "text-indigo-600 dark:text-indigo-400 font-bold" },
    { role: "FACULTY", title: "Faculty Workspace", desc: "Dr. Radhika Sen (Assoc. Prof)", color: "text-emerald-600 dark:text-emerald-400 font-bold" },
    { role: "HOD", title: "HOD Analytics", desc: "Dr. Amitav Roy (HOD CSE)", color: "text-purple-600 dark:text-purple-400 font-bold" },
    { role: "ADMIN", title: "University Admin", desc: "Principal S. K. Mukherjee", color: "text-amber-600 dark:text-amber-400 font-bold" },
    { role: "PLACEMENT_OFFICER", title: "Placement Cell", desc: "Prof. Priya Verma (TPO)", color: "text-rose-600 dark:text-rose-400 font-bold" },
    { role: "LIBRARIAN", title: "Library Desk", desc: "M. K. Nandi (Chief Librarian)", color: "text-cyan-600 dark:text-cyan-400 font-bold" },
  ];

  const handleRoleSelect = (role: UserRole) => {
    setShowRoleMenu(false);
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

  const handleLogout = async () => {
    await logout();
    router.push("/auth/signin");
    router.refresh();
  };

  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-border/80 bg-card/85 backdrop-blur-xl px-4 lg:px-8 shadow-xs">
      {/* Left: Quick Search Button & Status */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => {
            const event = new KeyboardEvent("keydown", { key: "k", ctrlKey: true });
            window.dispatchEvent(event);
          }}
          className="flex items-center gap-3 px-3.5 py-1.5 rounded-xl bg-secondary/80 border border-border/80 hover:border-indigo-500/40 text-xs text-muted-foreground hover:text-foreground transition-all group shadow-xs cursor-pointer"
        >
          <Search className="h-4 w-4 text-indigo-500 group-hover:scale-110 transition-transform" />
          <span className="hidden sm:inline font-medium">Search modules, agents, courses...</span>
          <span className="sm:hidden font-medium">Search...</span>
          <kbd className="hidden sm:inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md bg-card text-[10px] font-mono font-bold text-muted-foreground border border-border shadow-xs">
            ⌘K
          </kbd>
        </button>

        {/* Live Academic Semester Badge & Real-time Clock */}
        <div className="hidden xl:flex items-center gap-2.5">
          <Badge variant="success" size="sm" dot>
            AY 2026-27 (Odd Sem)
          </Badge>
          <Badge variant="ai" size="sm">
            <Sparkles className="h-3 w-3 mr-1 text-pink-500" />
            Gemini 2.5 Flash Active
          </Badge>
          {currentTime && (
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground font-mono bg-secondary/60 px-2.5 py-1 rounded-full border border-border/60">
              <Clock className="h-3 w-3 text-indigo-500" />
              <span>{currentTime}</span>
            </div>
          )}
        </div>
      </div>

      {/* Right: Theme Toggle, Notifications, Role Switcher & Profile */}
      <div className="flex items-center gap-2.5">
        {/* Theme Toggle Button */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-xl border border-border/80 bg-secondary/60 hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
          title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
          aria-label="Toggle theme"
        >
          {theme === "light" ? (
            <Moon className="h-4 w-4 text-slate-700" />
          ) : (
            <Sun className="h-4 w-4 text-amber-400" />
          )}
        </button>

        {/* Quick Role Switcher Pill Dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowRoleMenu((v) => !v)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-indigo-500/10 border border-indigo-500/25 hover:bg-indigo-500/15 transition-all text-xs font-bold text-indigo-700 dark:text-indigo-300 shadow-xs cursor-pointer"
          >
            <Shield className="h-3.5 w-3.5 text-indigo-500" />
            <span className="hidden md:inline font-medium text-muted-foreground">Role:</span>
            <span>{user?.role || "STUDENT"}</span>
            <ChevronDown className="h-3.5 w-3.5 text-indigo-500" />
          </button>

          {showRoleMenu && (
            <div className="absolute right-0 mt-2 w-72 rounded-3xl bg-card p-2 shadow-2xl border border-border z-50 animate-fade-in space-y-1">
              <div className="px-3 py-2 border-b border-border/60">
                <p className="text-xs font-bold text-foreground font-heading">Switch Active Demo Role</p>
                <p className="text-[11px] text-muted-foreground">Test the system as any campus role</p>
              </div>

              {ROLES_LIST.map((item) => {
                const isActive = user?.role === item.role;
                return (
                  <button
                    key={item.role}
                    onClick={() => handleRoleSelect(item.role)}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-2xl text-left hover:bg-secondary transition-colors group cursor-pointer"
                  >
                    <div>
                      <p className={`text-xs font-semibold ${item.color}`}>
                        {item.title}
                      </p>
                      <p className="text-[11px] text-muted-foreground">{item.desc}</p>
                    </div>
                    {isActive && <Check className="h-4 w-4 text-emerald-500 shrink-0" />}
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
            className="relative p-2 rounded-xl border border-border/80 bg-secondary/60 hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
            aria-label="View notifications"
          >
            <Bell className="h-4 w-4" />
            <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-rose-500 animate-pulse" />
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 rounded-3xl bg-card p-3 shadow-2xl border border-border z-50 animate-fade-in space-y-2">
              <div className="flex items-center justify-between pb-2 border-b border-border/60">
                <span className="text-xs font-bold text-foreground font-heading">Notifications</span>
                <span className="text-[10px] text-indigo-600 dark:text-indigo-400 font-bold cursor-pointer hover:underline">Mark all read</span>
              </div>
              <div className="space-y-1.5 max-h-64 overflow-y-auto">
                {NOTIFICATIONS.map((n, idx) => (
                  <div
                    key={idx}
                    className="p-2.5 rounded-2xl bg-secondary/50 hover:bg-secondary border border-border/60 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-bold text-foreground">{n.title}</p>
                      <span className="text-[10px] text-muted-foreground">{n.time}</span>
                    </div>
                    <p className="text-[11px] text-muted-foreground mt-0.5">{n.text}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* User Avatar & Menu */}
        <div className="relative">
          <button
            onClick={() => setShowUserMenu((v) => !v)}
            className="flex items-center gap-3 pl-2 pr-3 border-l border-border/80 hover:bg-secondary/50 rounded-r-xl transition-colors cursor-pointer"
          >
            <div className="relative h-8 w-8 rounded-xl overflow-hidden border border-indigo-500/30 shadow-xs">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={user?.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"}
                alt={user?.name || "User"}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="hidden lg:block text-left">
              <p className="text-xs font-bold text-foreground leading-tight font-heading">{user?.name || "User"}</p>
              <p className="text-[10px] text-indigo-600 dark:text-indigo-400 font-semibold font-mono">
                {user?.departmentCode || "CSE"} • {user?.rollNumber || user?.employeeId || "ID"}
              </p>
            </div>
          </button>

          {showUserMenu && (
            <div className="absolute right-0 mt-2 w-56 rounded-3xl bg-card p-2 shadow-2xl border border-border z-50 animate-fade-in space-y-1">
              <div className="px-3 py-2 border-b border-border/60">
                <p className="text-xs font-bold text-foreground font-heading">{user?.name}</p>
                <p className="text-[11px] text-muted-foreground">{user?.email}</p>
                <p className="text-[10px] text-indigo-600 dark:text-indigo-400 font-medium font-mono mt-0.5">
                  {user?.role}
                </p>
              </div>

              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-3 py-2 rounded-2xl text-left hover:bg-secondary transition-colors text-rose-600 dark:text-rose-400 cursor-pointer"
              >
                <LogOut className="h-4 w-4" />
                <span className="text-xs font-semibold">Sign Out</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
