"use client";

import React, { useState } from "react";
import { signIn } from "next-auth/react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { GraduationCap, Eye, EyeOff, Loader2, Shield, Sparkles, Bot } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const DEMO_ACCOUNTS = [
  { email: "student@gmit.edu.in", password: "demo123", role: "Student", color: "text-indigo-600" },
  { email: "faculty@gmit.edu.in", password: "demo123", role: "Faculty", color: "text-emerald-600" },
  { email: "hod@gmit.edu.in", password: "demo123", role: "HOD", color: "text-purple-600" },
  { email: "admin@gmit.edu.in", password: "demo123", role: "Admin", color: "text-amber-600" },
  { email: "placement@gmit.edu.in", password: "demo123", role: "Placement Officer", color: "text-rose-600" },
  { email: "librarian@gmit.edu.in", password: "demo123", role: "Librarian", color: "text-cyan-600" },
];

export default function SignInPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const callbackUrl = searchParams.get("callbackUrl") || "/student/dashboard";
  const error = searchParams.get("error");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formError, setFormError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setFormError("");

    try {
      const result = await signIn("credentials", {
        email,
        password,
        redirect: false,
        callbackUrl,
      });

      if (result?.error) {
        setFormError("Invalid email or password");
      } else if (result?.ok) {
        router.push(callbackUrl);
        router.refresh();
      }
    } catch {
      setFormError("An error occurred. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDemoLogin = async (demoEmail: string, demoPassword: string) => {
    setIsLoading(true);
    setEmail(demoEmail);
    setPassword(demoPassword);
    setFormError("");

    try {
      const result = await signIn("credentials", {
        email: demoEmail,
        password: demoPassword,
        redirect: false,
        callbackUrl,
      });

      if (result?.error) {
        setFormError("Demo login failed");
      } else if (result?.ok) {
        router.push(callbackUrl);
        router.refresh();
      }
    } catch {
      setFormError("An error occurred. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background gradient-mesh flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center justify-center gap-3 mb-6">
            <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-indigo-500 via-purple-600 to-pink-500 flex items-center justify-center shadow-md shadow-indigo-500/25 border border-white/20">
              <GraduationCap className="h-6 w-6 text-white" />
            </div>
            <div className="text-left">
              <span className="font-extrabold text-xl tracking-tight text-foreground font-heading flex items-center gap-1">
                SMART <span className="text-gradient-ai font-extrabold">ERP + LMS</span>
              </span>
              <span className="text-[10px] text-muted-foreground font-semibold tracking-wider">AI DIGITAL CAMPUS</span>
            </div>
          </Link>
          <h1 className="text-2xl font-bold text-foreground font-heading">Sign In</h1>
          <p className="text-sm text-muted-foreground mt-1">Access your campus dashboard</p>
        </div>

        {/* Error Alert */}
        {(error || formError) && (
          <div className="mb-6 p-4 rounded-2xl bg-rose-500/10 border border-rose-500/25 text-sm text-rose-700 dark:text-rose-300 flex items-center gap-2 animate-fade-in">
            <Shield className="h-4 w-4 shrink-0" />
            <span>{error || formError}</span>
          </div>
        )}

        {/* Sign In Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="email" className="block text-sm font-semibold text-foreground mb-2">
              Email Address
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@gmit.edu.in"
              required
              disabled={isLoading}
              className="w-full px-4 py-3 rounded-2xl bg-secondary/60 border border-border text-sm text-foreground placeholder:text-muted-foreground focus:border-indigo-500 focus:outline-none transition-all shadow-xs disabled:opacity-50"
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-semibold text-foreground mb-2">
              Password
            </label>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                disabled={isLoading}
                className="w-full px-4 py-3 rounded-2xl bg-secondary/60 border border-border text-sm text-foreground placeholder:text-muted-foreground focus:border-indigo-500 focus:outline-none transition-all shadow-xs disabled:opacity-50 pr-12"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <Button type="submit" variant="gradient" size="lg" className="w-full" isLoading={isLoading} leftIcon={<Shield className="h-4 w-4" />}>
            Sign In
          </Button>
        </form>

        {/* Demo Accounts */}
        <div className="mt-8 space-y-4">
          <div className="flex items-center gap-2 text-center">
            <div className="flex-1 border-t border-border/80" />
            <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Demo Accounts</span>
            <div className="flex-1 border-t border-border/80" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            {DEMO_ACCOUNTS.map((account) => (
              <Button
                key={account.email}
                type="button"
                variant="outline"
                size="sm"
                onClick={() => handleDemoLogin(account.email, account.password)}
                disabled={isLoading}
                className={cn(
                  "h-auto py-3 text-left gap-3",
                  "hover:bg-indigo-500/5 hover:border-indigo-500/30"
                )}
              >
                <div className="flex-1 text-left">
                  <p className="font-semibold text-sm">{account.role}</p>
                  <p className="text-[11px] text-muted-foreground font-mono">{account.email}</p>
                </div>
                <Bot className="h-4 w-4 text-pink-500" />
              </Button>
            ))}
          </div>

          <p className="text-center text-[11px] text-muted-foreground">
            All demo accounts use password: <code className="font-mono bg-secondary px-1.5 py-0.5 rounded">demo123</code>
          </p>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center text-xs text-muted-foreground">
          <p>AI Smart College ERP + LMS © 2026-2027</p>
          <p className="mt-1">Tier-1 Autonomous Digital Campus</p>
        </div>
      </div>
    </div>
  );
}