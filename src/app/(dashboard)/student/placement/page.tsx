"use client";

import React, { useState } from "react";
import {
  Briefcase,
  Building2,
  MapPin,
  DollarSign,
  CheckCircle2,
  Clock,
  Sparkles,
  ExternalLink,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";

export default function PlacementPage() {
  const [appliedJobs, setAppliedJobs] = useState<string[]>(["google-01"]);
  const [selectedJobForModal, setSelectedJobForModal] = useState<any>(null);

  const JOBS = [
    {
      id: "google-01",
      company: "Google India",
      role: "Software Engineer (SDE-1)",
      ctc: "₹32.5 LPA",
      location: "Bengaluru / Hyderabad",
      minCgpa: 8.0,
      deadline: "Oct 28, 2026",
      status: "ROUND_1_SHORTLIST",
      tags: ["Distributed Systems", "Algorithms", "C++ / Java / Python"],
      description: "Design and develop scalable, high-throughput software systems for Google Cloud and Search infrastructure.",
    },
    {
      id: "ms-01",
      company: "Microsoft IDC",
      role: "Software Engineer - Azure Core",
      ctc: "₹44.0 LPA",
      location: "Hyderabad",
      minCgpa: 7.5,
      deadline: "Nov 05, 2026",
      status: "OPEN",
      tags: ["Cloud Infra", "Kubernetes", "Systems"],
      description: "Build robust distributed backend infrastructure for global Microsoft Azure hyperscale services.",
    },
    {
      id: "cred-01",
      company: "CRED",
      role: "Backend Engineer",
      ctc: "₹28.0 LPA",
      location: "Bengaluru",
      minCgpa: 7.0,
      deadline: "Nov 12, 2026",
      status: "OPEN",
      tags: ["Golang", "Microservices", "Fintech"],
      description: "Architect high-concurrency payment gateways and ledger reconciliation engines.",
    },
  ];

  const handleApply = (jobId: string) => {
    if (!appliedJobs.includes(jobId)) {
      setAppliedJobs((prev) => [...prev, jobId]);
    }
    setSelectedJobForModal(null);
  };

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* 1. Header Hero */}
      <div className="relative overflow-hidden rounded-3xl p-6 lg:p-8 bg-gradient-to-r from-rose-950/80 via-pink-950/70 to-slate-950/90 border border-rose-500/30 shadow-2xl backdrop-blur-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Badge variant="danger" size="sm" dot>
              Campus Recruitment 2026-27 Active
            </Badge>
          </div>
          <h1 className="text-2xl lg:text-3xl font-extrabold text-white font-heading">
            Training & Placement Cell Portal
          </h1>
          <p className="text-xs text-slate-300">
            Exclusive campus drives, automated CGPA eligibility matching, and AI Resume review.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Badge variant="ai" size="lg" dot>
            <Sparkles className="h-4 w-4 mr-1.5 text-pink-400" />
            AI Resume ATS Score: 94.5/100
          </Badge>
        </div>
      </div>

      {/* 2. Top Application Status Banner */}
      <Card glow className="p-5 bg-gradient-to-r from-indigo-500/10 via-purple-500/10 to-transparent border-indigo-500/30">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 font-bold border border-indigo-500/25">
              <Building2 className="h-6 w-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-foreground font-heading">Google India • SDE-1</h3>
                <Badge variant="success" size="sm" dot>Round 1 Shortlisted</Badge>
              </div>
              <p className="text-xs text-muted-foreground mt-0.5">
                Technical Interview scheduled on <strong className="text-foreground">Thursday 02:00 PM</strong> (Google Meet)
              </p>
            </div>
          </div>

          <Button variant="primary" size="sm">
            Launch Mock Interview Prep
          </Button>
        </div>
      </Card>

      {/* 3. Active Drives List */}
      <div className="space-y-4">
        <h2 className="text-base font-bold text-foreground font-heading">Active Campus Placement Drives</h2>

        <div className="grid grid-cols-1 gap-4">
          {JOBS.map((job) => {
            const isApplied = appliedJobs.includes(job.id);
            return (
              <Card key={job.id} className="p-6 hover:border-indigo-500/40 transition-all">
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                  <div className="space-y-2 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-lg font-bold text-foreground font-heading">{job.company}</h3>
                      <Badge variant="purple" size="sm">{job.role}</Badge>
                      <Badge variant="success" size="sm">{job.ctc}</Badge>
                    </div>

                    <p className="text-xs text-muted-foreground">{job.description}</p>

                    <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground pt-1 font-mono">
                      <span className="flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-indigo-500" />
                        {job.location}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
                        Min CGPA: {job.minCgpa} (Eligible: 8.92)
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5 text-amber-500" />
                        Deadline: {job.deadline}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5 pt-1">
                      {job.tags.map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2.5 py-0.5 rounded-full bg-secondary text-[10px] font-semibold text-foreground border border-border"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="shrink-0 flex items-center gap-3">
                    {isApplied ? (
                      <Button variant="secondary" size="md" disabled leftIcon={<CheckCircle2 className="h-4 w-4 text-emerald-500" />}>
                        Application Submitted
                      </Button>
                    ) : (
                      <Button
                        variant="gradient"
                        size="md"
                        onClick={() => setSelectedJobForModal(job)}
                        rightIcon={<ArrowRight className="h-4 w-4" />}
                      >
                        1-Click Apply
                      </Button>
                    )}
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Application Confirmation Modal */}
      {selectedJobForModal && (
        <Modal
          isOpen={true}
          onClose={() => setSelectedJobForModal(null)}
          title={`Apply for ${selectedJobForModal.company}`}
          description={`Position: ${selectedJobForModal.role} • CTC: ${selectedJobForModal.ctc}`}
        >
          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-secondary/60 border border-border space-y-2">
              <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 font-mono">Automated Profile Verification:</span>
              <ul className="text-xs text-foreground space-y-1.5">
                <li>✅ CGPA: <strong className="font-mono">8.92</strong> (Meets min criteria of {selectedJobForModal.minCgpa})</li>
                <li>✅ Backlogs: <strong className="font-mono">0 active backlogs</strong></li>
                <li>✅ Primary Resume: <strong>Student_CSE_Resume.pdf</strong> (ATS Score: 94.5)</li>
              </ul>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <Button variant="outline" size="sm" onClick={() => setSelectedJobForModal(null)}>
                Cancel
              </Button>
              <Button
                variant="primary"
                size="sm"
                onClick={() => handleApply(selectedJobForModal.id)}
              >
                Confirm & Submit Application
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
