"use client";

import React, { useState } from "react";
import {
  BookOpen,
  Layers,
  FileText,
  PlayCircle,
  Award,
  Sparkles,
  ChevronRight,
  Download,
  ExternalLink,
  RotateCcw,
  CheckCircle2,
  Clock,
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Tabs } from "@/components/ui/Tabs";
import { cn } from "@/lib/utils";

export default function LMSCoursesPage() {
  const [selectedSubject, setSelectedSubject] = useState("CS701");
  const [selectedUnit, setSelectedUnit] = useState(1);
  const [activeResourceType, setActiveResourceType] = useState("notes");
  const [isFlipped, setIsFlipped] = useState(false);
  const [flashcardIdx, setFlashcardIdx] = useState(0);

  const SUBJECTS = [
    { code: "CS701", name: "Deep Learning & Neural Networks", credits: 4, faculty: "Dr. Radhika Sen", progress: 78 },
    { code: "CS702", name: "Cloud Computing & Distributed Systems", credits: 4, faculty: "Prof. Rajesh Ghosh", progress: 60 },
    { code: "CS703", name: "Cybersecurity & Applied Cryptography", credits: 3, faculty: "Dr. Ananya Banerjee", progress: 85 },
    { code: "CS704", name: "Compiler Design & Code Optimization", credits: 4, faculty: "Dr. Amitav Roy", progress: 70 },
  ];

  const FLASHCARDS = [
    {
      front: "What is the primary role of Backpropagation?",
      back: "It efficiently computes the partial derivative (gradient) of the loss function with respect to every weight in the network using the calculus chain rule.",
    },
    {
      front: "Why does ReLU outperform Sigmoid in deep architectures?",
      back: "ReLU has a constant derivative of 1 for all positive inputs, preventing the gradient signal from vanishing exponentially as it propagates back through hundreds of layers.",
    },
    {
      front: "What is internal covariate shift and how does Batch Normalization solve it?",
      back: "It is the change in distribution of network activations during training. BatchNorm normalizes layer inputs to zero mean and unit variance per mini-batch, stabilizing optimization.",
    },
  ];

  const currentSubject = SUBJECTS.find((s) => s.code === selectedSubject) || SUBJECTS[0];

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* 1. Header Banner & Hierarchy Breadcrumb */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 p-6 rounded-3xl glass-panel border border-indigo-500/20">
        <div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
            <span>CSE Department</span>
            <ChevronRight className="h-3 w-3" />
            <span>Year 4</span>
            <ChevronRight className="h-3 w-3" />
            <span>Semester 7</span>
            <ChevronRight className="h-3 w-3" />
            <span className="text-indigo-400 font-bold">{currentSubject.code}</span>
          </div>
          <h1 className="text-2xl font-extrabold text-white">
            {currentSubject.name}
          </h1>
          <p className="text-xs text-slate-300 mt-1">
            Faculty: <span className="text-indigo-300 font-semibold">{currentSubject.faculty}</span> • {currentSubject.credits} Credits • Outcome-Based Curriculum
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Badge variant="purple" size="lg">
            <Sparkles className="h-3.5 w-3.5 mr-1" />
            AI Study Notes Synced
          </Badge>
        </div>
      </div>

      {/* 2. Subject Selector Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {SUBJECTS.map((sub) => {
          const isSelected = selectedSubject === sub.code;
          return (
            <button
              key={sub.code}
              onClick={() => setSelectedSubject(sub.code)}
              className={cn(
                "p-4 rounded-2xl text-left transition-all glass-card border",
                isSelected
                  ? "border-indigo-500/80 bg-indigo-950/40 shadow-lg shadow-indigo-500/20"
                  : "border-border/60 hover:border-slate-600"
              )}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-indigo-400">{sub.code}</span>
                <span className="text-[10px] text-muted-foreground font-semibold">{sub.progress}% Done</span>
              </div>
              <h3 className="text-sm font-bold text-foreground mt-2 line-clamp-1">
                {sub.name}
              </h3>
              <p className="text-[11px] text-muted-foreground mt-0.5">{sub.faculty}</p>
              <div className="w-full bg-slate-200 rounded-full h-1 mt-3">
                <div className="bg-indigo-600 h-1 rounded-full" style={{ width: `${sub.progress}%` }} />
              </div>
            </button>
          );
        })}
      </div>

      {/* 3. Main LMS Unit & Resource Center */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Units & Topics Outline */}
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Layers className="h-4 w-4 text-indigo-400" />
                <CardTitle>Syllabus Units & Topics</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {/* Unit 1 */}
              <div
                onClick={() => setSelectedUnit(1)}
                className={cn(
                  "p-3.5 rounded-xl cursor-pointer border transition-all",
                  selectedUnit === 1
                    ? "bg-indigo-50 border-indigo-300 text-indigo-900 font-semibold shadow-xs"
                    : "bg-slate-50 border-slate-200 hover:bg-slate-100/80"
                )}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-900">Unit 1: Foundations of Neural Networks</span>
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                </div>
                <p className="text-[11px] text-slate-500 mt-1 font-normal">
                  Perceptrons, Activation Functions, Backprop, Optimizers
                </p>
              </div>

              {/* Unit 2 */}
              <div
                onClick={() => setSelectedUnit(2)}
                className={cn(
                  "p-3.5 rounded-xl cursor-pointer border transition-all",
                  selectedUnit === 2
                    ? "bg-indigo-50 border-indigo-300 text-indigo-900 font-semibold shadow-xs"
                    : "bg-slate-50 border-slate-200 hover:bg-slate-100/80"
                )}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-900">Unit 2: Convolutional Networks & Vision</span>
                  <span className="text-[10px] text-indigo-600 font-bold">In Progress</span>
                </div>
                <p className="text-[11px] text-slate-500 mt-1 font-normal">
                  Kernels, Feature Maps, ResNet, Transfer Learning
                </p>
              </div>

              {/* Unit 3 */}
              <div
                onClick={() => setSelectedUnit(3)}
                className={cn(
                  "p-3.5 rounded-xl cursor-pointer border transition-all",
                  selectedUnit === 3
                    ? "bg-indigo-50 border-indigo-300 text-indigo-900 font-semibold shadow-xs"
                    : "bg-slate-50 border-slate-200 hover:bg-slate-100/80"
                )}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-900">Unit 3: Sequence Models & Transformers</span>
                  <span className="text-[10px] text-slate-400 font-medium">Upcoming</span>
                </div>
                <p className="text-[11px] text-slate-500 mt-1 font-normal">
                  RNN, LSTM, Self-Attention, Multi-Head Transformers
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Quick AI Note Generator CTA */}
          <Card className="p-4 bg-gradient-to-br from-indigo-50 to-purple-50 border border-indigo-100 shadow-xs space-y-3">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-indigo-600 animate-pulse" />
              <h4 className="text-xs font-bold text-slate-900">Generate Custom Exam Summary</h4>
            </div>
            <p className="text-[11px] text-slate-600 font-normal leading-relaxed">
              Need a 1-page cheat sheet for this unit? Gemini will synthesize all lecture notes and past questions.
            </p>
            <Button variant="primary" size="sm" className="w-full">
              Synthesize Unit {selectedUnit} Notes
            </Button>
          </Card>
        </div>

        {/* Right Column (2 Spans): Resource Hub Tabs & Content */}
        <div className="lg:col-span-2 space-y-4">
          {/* Resource Type Tabs */}
          <Tabs
            tabs={[
              { id: "notes", label: "Lecture Notes & Markdown", icon: <FileText className="h-4 w-4" /> },
              { id: "video", label: "Video Lecture", icon: <PlayCircle className="h-4 w-4" /> },
              { id: "flashcards", label: "Interactive Flashcards", icon: <Layers className="h-4 w-4" /> },
              { id: "pyq", label: "Past Year Papers (PYQ)", icon: <Award className="h-4 w-4" /> },
            ]}
            activeTab={activeResourceType}
            onChange={setActiveResourceType}
          />

          {/* Tab 1: Lecture Notes */}
          {activeResourceType === "notes" && (
            <Card className="p-6 space-y-4 bg-white border border-slate-200 shadow-sm">
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">
                    Lecture Notes: Foundations of Artificial Neural Networks
                  </h3>
                  <p className="text-xs text-slate-500">Unit 1 • Topic 1.2 • Published by Dr. Radhika Sen</p>
                </div>
                <Button variant="outline" size="sm" leftIcon={<Download className="h-4 w-4" />}>
                  Export PDF
                </Button>
              </div>

              <div className="prose prose-sm max-w-none text-slate-700 space-y-4 leading-relaxed font-normal">
                <h4 className="text-slate-900 font-bold">1. Perceptron Model & Decision Boundary</h4>
                <p>
                  An artificial neuron computes the dot product of input vector x = [x1, x2, ..., xd] and weight vector w, adds scalar bias b, and passes the pre-activation z through a non-linear activation function:
                </p>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 font-mono text-xs text-indigo-700 font-semibold">
                  z = (w · x) + b = ∑ (w_i * x_i) + b
                </div>

                <h4 className="text-slate-900 font-bold">2. Comparative Breakdown of Activation Functions</h4>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left border border-slate-200 rounded-xl overflow-hidden">
                    <thead className="bg-slate-50 text-slate-700 font-bold border-b border-slate-200">
                      <tr>
                        <th className="p-2.5">Function</th>
                        <th className="p-2.5">Mathematical Formula</th>
                        <th className="p-2.5">Range</th>
                        <th className="p-2.5">Key Advantage</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      <tr>
                        <td className="p-2.5 font-bold text-indigo-600">ReLU</td>
                        <td className="p-2.5 font-mono text-slate-700">max(0, x)</td>
                        <td className="p-2.5 text-slate-600">[0, ∞)</td>
                        <td className="p-2.5 text-slate-600">Prevents vanishing gradients; high computational efficiency</td>
                      </tr>
                      <tr>
                        <td className="p-2.5 font-bold text-teal-700">Sigmoid</td>
                        <td className="p-2.5 font-mono text-slate-700">1 / (1 + e^-z)</td>
                        <td className="p-2.5 text-slate-600">(0, 1)</td>
                        <td className="p-2.5 text-slate-600">Interpretable as binary probability distribution</td>
                      </tr>
                      <tr>
                        <td className="p-2.5 font-bold text-purple-700">Softmax</td>
                        <td className="p-2.5 font-mono">e^z_i / \sum e^z_j</td>
                        <td className="p-2.5">(0, 1)</td>
                        <td className="p-2.5">Standard for multi-class classification logits</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </Card>
          )}

          {/* Tab 2: Video Player */}
          {activeResourceType === "video" && (
            <Card className="p-6 space-y-4">
              <div className="relative rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 aspect-video flex items-center justify-center group">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&auto=format&fit=crop&q=80"
                  alt="Video cover"
                  className="absolute inset-0 w-full h-full object-cover opacity-40"
                />
                <div className="relative z-10 flex flex-col items-center gap-3">
                  <div className="h-16 w-16 rounded-full bg-indigo-600/90 text-white flex items-center justify-center shadow-xl shadow-indigo-600/40 group-hover:scale-110 transition-transform cursor-pointer">
                    <PlayCircle className="h-8 w-8" />
                  </div>
                  <span className="text-sm font-bold text-white">
                    Deriving Backpropagation with Chain Rule (32:15)
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs text-muted-foreground pt-2">
                <div className="flex items-center gap-4">
                  <span>Speed: <strong>1.25x</strong></span>
                  <span>Captions: <strong>English [CC]</strong></span>
                </div>
                <span className="text-indigo-400 font-semibold">Synced with Lecture Notes</span>
              </div>
            </Card>
          )}

          {/* Tab 3: Interactive 3D Flip Flashcards */}
          {activeResourceType === "flashcards" && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-muted-foreground">
                  Card {flashcardIdx + 1} of {FLASHCARDS.length}
                </span>
                <span className="text-xs text-indigo-400 font-semibold">
                  Click card to flip
                </span>
              </div>

              <div
                onClick={() => setIsFlipped(!isFlipped)}
                className="cursor-pointer min-h-[220px] rounded-3xl p-8 glass-panel border border-indigo-500/40 flex flex-col items-center justify-center text-center transition-all hover:scale-[1.01] relative overflow-hidden"
              >
                <div className="absolute top-4 right-4">
                  <Badge variant={isFlipped ? "success" : "purple"} size="sm">
                    {isFlipped ? "Answer" : "Question"}
                  </Badge>
                </div>

                <p className="text-base md:text-lg font-bold text-white max-w-lg leading-relaxed">
                  {isFlipped ? FLASHCARDS[flashcardIdx].back : FLASHCARDS[flashcardIdx].front}
                </p>

                <p className="text-[11px] text-muted-foreground mt-4">
                  {isFlipped ? "Click again to review question" : "Click to reveal detailed concept"}
                </p>
              </div>

              <div className="flex items-center justify-center gap-3 pt-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setIsFlipped(false);
                    setFlashcardIdx((prev) => (prev > 0 ? prev - 1 : FLASHCARDS.length - 1));
                  }}
                >
                  Previous Card
                </Button>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => {
                    setIsFlipped(false);
                    setFlashcardIdx((prev) => (prev + 1) % FLASHCARDS.length);
                  }}
                >
                  Next Card
                </Button>
              </div>
            </div>
          )}

          {/* Tab 4: PYQ Papers */}
          {activeResourceType === "pyq" && (
            <Card className="p-6 space-y-4 bg-white border border-slate-200 shadow-sm">
              <h3 className="text-base font-bold text-slate-900">
                High-Yield Previous Year University Exam Questions (2021-2025)
              </h3>
              <div className="space-y-3">
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-indigo-600">Winter 2024 • 10 Marks</span>
                    <Badge variant="danger" size="sm">Repeated 4 Times</Badge>
                  </div>
                  <p className="text-sm font-semibold text-slate-900">
                    State and derive the backpropagation weight update equation for an MLP using mean squared error loss function.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-indigo-600">Spring 2023 • 5 Marks</span>
                    <Badge variant="warning" size="sm">Frequent</Badge>
                  </div>
                  <p className="text-sm font-semibold text-slate-900">
                    Explain the architecture of ResNet and discuss how skip connections resolve the degradation problem in deep networks.
                  </p>
                </div>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
