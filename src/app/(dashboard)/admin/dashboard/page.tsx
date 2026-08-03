"use client";

import React from "react";
import {
  Building2,
  Users,
  DollarSign,
  Shield,
  Layers,
  Server,
  Activity,
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { StatCard } from "@/components/ui/StatCard";

export default function AdminDashboardPage() {
  const AUDIT_LOGS = [
    { action: "Role Switch Executed", user: "Student (STU-2023-042) -> FACULTY", time: "5m ago", status: "AUTHORIZED" },
    { action: "End-Term Marksheet Verification", user: "HOD CSE (Dr. Amitav Roy)", time: "1h ago", status: "VERIFIED" },
    { action: "Tuition Fee Batch Reconciliation", user: "Finance System", time: "3h ago", status: "SUCCESS" },
  ];

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* 1. Header */}
      <div className="p-6 rounded-3xl glass-panel border border-amber-500/20 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Badge variant="warning" size="sm">
              Principal & Governance Console
            </Badge>
          </div>
          <h1 className="text-2xl font-extrabold text-foreground mt-1">
            University Enterprise Administration
          </h1>
          <p className="text-xs text-muted-foreground">
            Total Campus Enrollment: <strong>3,420 Students</strong> • 184 Faculty • 8 Engineering Departments
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" leftIcon={<Server className="h-4 w-4 text-amber-500" />}>
            Server Telemetry
          </Button>
          <Button variant="primary" size="sm" leftIcon={<Activity className="h-4 w-4" />}>
            Generate Compliance Audit
          </Button>
        </div>
      </div>

      {/* 2. Top Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Students"
          value="3,420"
          subtitle="99.4% Verified"
          icon={<Users className="h-5 w-5 text-indigo-500" />}
          badgeColor="from-indigo-500/20 to-purple-500/20 border-indigo-500/30 text-indigo-500"
        />
        <StatCard
          title="Faculty & Staff"
          value="184 Active"
          subtitle="1:18 Teacher-Student Ratio"
          icon={<Building2 className="h-5 w-5 text-emerald-500" />}
          badgeColor="from-emerald-500/20 to-teal-500/20 border-emerald-500/30 text-emerald-500"
        />
        <StatCard
          title="Annual Tuition Revenue"
          value="₹18.42 Cr"
          subtitle="96.2% Collection Rate"
          icon={<DollarSign className="h-5 w-5 text-amber-500" />}
          badgeColor="from-amber-500/20 to-orange-500/20 border-amber-500/30 text-amber-500"
        />
        <StatCard
          title="Security & Audits"
          value="100% Clear"
          subtitle="0 Breaches / AES-256"
          icon={<Shield className="h-5 w-5 text-purple-500" />}
          badgeColor="from-purple-500/20 to-pink-500/20 border-purple-500/30 text-purple-500"
        />
      </div>

      {/* 3. System Audit Logs */}
      <Card className="p-6 space-y-4">
        <CardHeader className="p-0 pb-4">
          <CardTitle>Real-Time Campus Audit Log & Governance</CardTitle>
        </CardHeader>
        <CardContent className="p-0 space-y-2">
          {AUDIT_LOGS.map((log, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between p-3.5 rounded-xl bg-secondary/70 border border-border/60 text-xs"
            >
              <div>
                <span className="font-bold text-foreground">{log.action}</span>
                <p className="text-[11px] text-muted-foreground mt-0.5">{log.user}</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-muted-foreground">{log.time}</span>
                <Badge variant="success" size="sm">{log.status}</Badge>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
