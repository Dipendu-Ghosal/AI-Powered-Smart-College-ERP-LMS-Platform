"use client";

import React, { useState } from "react";
import {
  FileText,
  Upload,
  CheckCircle2,
  Clock,
  Sparkles,
  Award,
  AlertCircle,
  FileCode,
  Check,
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { Tabs } from "@/components/ui/Tabs";

export default function AssignmentsPage() {
  const [activeTab, setActiveTab] = useState("pending");
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [submissionCode, setSubmissionCode] = useState("");
  const [isSubmittedSuccess, setIsSubmittedSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmittedSuccess(true);
    setTimeout(() => {
      setIsSubmittedSuccess(false);
      setIsUploadModalOpen(false);
    }, 1500);
  };

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* 1. Header */}
      <div className="p-6 rounded-3xl glass-panel border border-amber-500/20 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Badge variant="warning" size="sm">
              1 Assignment Due Soon
            </Badge>
          </div>
          <h1 className="text-2xl font-extrabold text-white mt-1">
            Assignment Hub & AI Plagiarism Guard
          </h1>
          <p className="text-xs text-slate-300">
            Submit code, notebooks, and design rubrics. AI checks syntax and similarity automatically.
          </p>
        </div>

        <Button
          variant="gradient"
          size="md"
          onClick={() => setIsUploadModalOpen(true)}
          leftIcon={<Upload className="h-4 w-4" />}
        >
          Submit Assignment
        </Button>
      </div>

      {/* 2. Tabs */}
      <Tabs
        tabs={[
          { id: "pending", label: "Pending (1)", icon: <Clock className="h-4 w-4" /> },
          { id: "evaluated", label: "Evaluated & Graded (1)", icon: <CheckCircle2 className="h-4 w-4" /> },
        ]}
        activeTab={activeTab}
        onChange={setActiveTab}
      />

      {/* 3. Tab Content */}
      {activeTab === "pending" ? (
        <Card className="p-6 space-y-4">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-4 border-b border-border/50">
            <div>
              <span className="text-xs font-bold text-amber-400">CS701 • Deep Learning</span>
              <h3 className="text-lg font-bold text-foreground">
                Assignment 2: Implement Transformer Self-Attention from Scratch
              </h3>
              <p className="text-xs text-muted-foreground mt-1">
                Due: <strong>In 4 Days (Friday 11:59 PM)</strong> • Total Marks: 100
              </p>
            </div>

            <Button
              variant="primary"
              size="sm"
              onClick={() => setIsUploadModalOpen(true)}
              leftIcon={<Upload className="h-4 w-4" />}
            >
              Upload Solution
            </Button>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Evaluation Rubrics
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-xs font-bold text-indigo-600">30 Marks</span>
                <p className="text-xs font-semibold text-slate-900 mt-1">Tensor Scaling</p>
                <p className="text-[11px] text-slate-500">Scaled dot product $\sqrt{`{`}d_k{`}`}$ and softmax</p>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-xs font-bold text-indigo-600">30 Marks</span>
                <p className="text-xs font-semibold text-slate-900 mt-1">Multi-Head Split</p>
                <p className="text-[11px] text-slate-500">Clean linear projections & tensor transposes</p>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-xs font-bold text-indigo-600">20 Marks</span>
                <p className="text-xs font-semibold text-slate-900 mt-1">Unit Tests</p>
                <p className="text-[11px] text-slate-500">Passes dynamic batch size sanity checks</p>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-xs font-bold text-indigo-600">20 Marks</span>
                <p className="text-xs font-semibold text-slate-900 mt-1">PEP-8 Typing</p>
                <p className="text-[11px] text-slate-500">Docstrings, typing and clean structure</p>
              </div>
            </div>
          </div>
        </Card>
      ) : (
        <Card className="p-6 space-y-4 bg-white border border-slate-200 shadow-sm">
          <div className="flex items-start justify-between pb-4 border-b border-slate-100">
            <div>
              <span className="text-xs font-bold text-indigo-600">CS701 • Deep Learning</span>
              <h3 className="text-lg font-bold text-slate-900">
                Assignment 1: Multilayer Perceptron & Backprop Derivation
              </h3>
              <p className="text-xs text-slate-500">
                Evaluated by Dr. Radhika Sen • Submitted on time
              </p>
            </div>

            <div className="text-right">
              <div className="text-2xl font-extrabold text-emerald-600">95 / 100</div>
              <Badge variant="success" size="sm">Grade: Outstanding</Badge>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold text-emerald-800">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              Faculty Feedback:
            </div>
            <p className="text-xs text-slate-700 leading-relaxed">
              &ldquo;Exceptional code vectorization! The mathematical chain rule step comments are clear and the unit test suite covers all edge cases.&rdquo;
            </p>
            <div className="pt-2 flex items-center gap-4 text-xs text-slate-500">
              <span>AI Similarity Index: <strong className="text-emerald-700">1.8% (Clean)</strong></span>
              <span>Execution Time: <strong className="text-slate-900">12ms</strong></span>
            </div>
          </div>
        </Card>
      )}

      {/* Upload & Submission Modal */}
      <Modal
        isOpen={isUploadModalOpen}
        onClose={() => setIsUploadModalOpen(false)}
        title="Submit Assignment Solution"
        description="Upload Python script or paste your implementation code below"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-700">
              Paste Code / Solution Content:
            </label>
            <textarea
              rows={8}
              value={submissionCode}
              onChange={(e) => setSubmissionCode(e.target.value)}
              placeholder="import torch\nimport torch.nn as nn\n\nclass MultiHeadAttention(nn.Module):..."
              className="w-full p-3 font-mono text-xs rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:border-indigo-500 focus:outline-none placeholder:text-slate-400"
            />
          </div>

          <div className="p-4 rounded-xl border border-dashed border-slate-300 hover:border-indigo-500 text-center cursor-pointer transition-colors bg-slate-50">
            <Upload className="h-6 w-6 text-indigo-400 mx-auto mb-1" />
            <p className="text-xs font-semibold text-slate-300">Or drag & drop your .py / .ipynb file here</p>
            <span className="text-[10px] text-muted-foreground">Max 25MB</span>
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setIsUploadModalOpen(false)}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              size="sm"
              disabled={isSubmittedSuccess}
            >
              {isSubmittedSuccess ? "Submitted!" : "Confirm & Run AI Plagiarism Scan"}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
