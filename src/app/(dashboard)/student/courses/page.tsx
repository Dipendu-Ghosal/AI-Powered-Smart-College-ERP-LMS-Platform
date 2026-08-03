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
  Check,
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
      {/* 1. Header Hero */}
      <div className="relative overflow-hidden rounded-3xl p-6 lg:p-8 bg-gradient-to-r from-indigo-950/80 via-purple-950/70 to-slate-950/90 border border-indigo-500/30 shadow-2xl backdrop-blur-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 text-xs text-slate-300 mb-1 font-mono">
            <span>CSE Department</span>
            <ChevronRight className="h-3 w-3" />
            <span>Year 4</span>
            <ChevronRight className="h-3 w-3" />
            <span>Semester 7</span>
            <ChevronRight className="h-3 w-3" />
            <span className="text-indigo-300 font-bold">{currentSubject.code}</span>
          </div>
          <h1 className="text-2xl lg:text-3xl font-extrabold text-white font-heading">
            {currentSubject.name}
          </h1>
          <p className="text-xs text-slate-300 mt-1">
            Faculty: <span className="text-indigo-300 font-bold">{currentSubject.faculty}</span> • {currentSubject.credits} Credits • Outcome-Based Curriculum
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Badge variant="ai" size="lg" dot>
            <Sparkles className="h-3.5 w-3.5 mr-1 text-pink-400" />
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
                "p-4 rounded-2xl text-left transition-all border cursor-pointer group",
                isSelected
                  ? "bg-indigo-500/10 border-indigo-500 shadow-md shadow-indigo-500/10"
                  : "bg-card border-border/80 hover:border-indigo-500/40"
              )}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 font-mono">{sub.code}</span>
                <span className="text-[10px] text-muted-foreground font-semibold font-mono">{sub.progress}% Done</span>
              </div>
              <h3 className="text-sm font-bold text-foreground mt-2 line-clamp-1 font-heading group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                {sub.name}
              </h3>
              <p className="text-[11px] text-muted-foreground mt-0.5">{sub.faculty}</p>
              <div className="w-full bg-secondary rounded-full h-1.5 mt-3 overflow-hidden">
                <div className="bg-gradient-to-r from-indigo-500 to-purple-500 h-full rounded-full" style={{ width: `${sub.progress}%` }} />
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
                <Layers className="h-4 w-4 text-indigo-500" />
                <CardTitle>Syllabus Units & Topics</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {/* Unit 1 */}
              <div
                onClick={() => setSelectedUnit(1)}
                className={cn(
                  "p-3.5 rounded-2xl cursor-pointer border transition-all",
                  selectedUnit === 1
                    ? "bg-indigo-500/10 border-indigo-500/30 text-foreground font-semibold shadow-xs"
                    : "bg-secondary/40 border-border/80 hover:bg-secondary/70"
                )}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-foreground font-heading">Unit 1: Foundations of Neural Networks</span>
                  <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                </div>
                <p className="text-[11px] text-muted-foreground mt-1 font-normal">
                  Perceptrons, Activation Functions, Backprop, Optimizers
                </p>
              </div>

              {/* Unit 2 */}
              <div
                onClick={() => setSelectedUnit(2)}
                className={cn(
                  "p-3.5 rounded-2xl cursor-pointer border transition-all",
                  selectedUnit === 2
                    ? "bg-indigo-500/10 border-indigo-500/30 text-foreground font-semibold shadow-xs"
                    : "bg-secondary/40 border-border/80 hover:bg-secondary/70"
                )}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-foreground font-heading">Unit 2: Convolutional Networks & Vision</span>
                  <span className="text-[10px] text-indigo-600 dark:text-indigo-400 font-bold font-mono">In Progress</span>
                </div>
                <p className="text-[11px] text-muted-foreground mt-1 font-normal">
                  Kernels, Feature Maps, ResNet, Transfer Learning
                </p>
              </div>

              {/* Unit 3 */}
              <div
                onClick={() => setSelectedUnit(3)}
                className={cn(
                  "p-3.5 rounded-2xl cursor-pointer border transition-all",
                  selectedUnit === 3
                    ? "bg-indigo-500/10 border-indigo-500/30 text-foreground font-semibold shadow-xs"
                    : "bg-secondary/40 border-border/80 hover:bg-secondary/70"
                )}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-foreground font-heading">Unit 3: Sequence Models & Transformers</span>
                  <span className="text-[10px] text-muted-foreground font-medium font-mono">Upcoming</span>
                </div>
                <p className="text-[11px] text-muted-foreground mt-1 font-normal">
                  RNN, LSTM, Self-Attention, Multi-Head Transformers
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Quick AI Note Generator CTA */}
          <Card glow className="p-4 bg-gradient-to-br from-indigo-500/10 via-purple-500/10 to-transparent border-indigo-500/30 shadow-xs space-y-3">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-indigo-600 dark:text-indigo-400 animate-pulse" />
              <h4 className="text-xs font-bold text-foreground font-heading">Generate Custom Exam Summary</h4>
            </div>
            <p className="text-[11px] text-muted-foreground font-normal leading-relaxed">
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
            <Card className="p-6 space-y-4">
              <div className="flex items-center justify-between pb-4 border-b border-border/60">
                <div>
                  <h3 className="text-lg font-bold text-foreground font-heading">
                    Lecture Notes: Foundations of Artificial Neural Networks
                  </h3>
                  <p className="text-xs text-muted-foreground">Unit 1 • Topic 1.2 • Published by Dr. Radhika Sen</p>
                </div>
                <Button variant="outline" size="sm" leftIcon={<Download className="h-4 w-4" />}>
                  Export PDF
                </Button>
              </div>

              <div className="prose prose-sm max-w-none text-foreground space-y-4 leading-relaxed font-normal">
                <h4 className="text-foreground font-bold font-heading">1. Perceptron Model & Decision Boundary</h4>
                <p className="text-muted-foreground">
                  An artificial neuron computes the dot product of input vector x = [x1, x2, ..., xd] and weight vector w, adds scalar bias b, and passes the pre-activation z through a non-linear activation function:
                </p>
                <div className="p-3.5 rounded-2xl bg-secondary/60 border border-border/80 font-mono text-xs text-indigo-600 dark:text-indigo-400 font-semibold">
                  z = (w · x) + b = ∑ (w_i * x_i) + b
                </div>

                <h4 className="text-foreground font-bold font-heading">2. Comparative Breakdown of Activation Functions</h4>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left border border-border/80 rounded-2xl overflow-hidden">
                    <thead className="bg-secondary text-foreground font-bold border-b border-border">
                      <tr>
                        <th className="p-3 font-heading">Function</th>
                        <th className="p-3 font-heading">Mathematical Formula</th>
                        <th className="p-3 font-heading">Range</th>
                        <th className="p-3 font-heading">Key Advantage</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/60">
                      <tr>
                        <td className="p-3 font-bold text-indigo-600 dark:text-indigo-400">ReLU</td>
                        <td className="p-3 font-mono text-foreground">max(0, x)</td>
                        <td className="p-3 text-muted-foreground">[0, ∞)</td>
                        <td className="p-3 text-muted-foreground">Prevents vanishing gradients; high computational efficiency</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-bold text-teal-600 dark:text-teal-400">Sigmoid</td>
                        <td className="p-3 font-mono text-foreground">1 / (1 + e^-z)</td>
                        <td className="p-3 text-muted-foreground">(0, 1)</td>
                        <td className="p-3 text-muted-foreground">Interpretable as binary probability distribution</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-bold text-purple-600 dark:text-purple-400">Softmax</td>
                        <td className="p-3 font-mono text-foreground">e^z_i / \sum e^z_j</td>
                        <td className="p-3 text-muted-foreground">(0, 1)</td>
                        <td className="p-3 text-muted-foreground">Standard for multi-class classification logits</td>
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
              <div className="relative rounded-3xl overflow-hidden border border-border/80 bg-slate-950 aspect-video flex items-center justify-center group shadow-xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&auto=format&fit=crop&q=80"
                  alt="Video cover"
                  className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:scale-105 transition-transform duration-500"
                />
                <div className="relative z-10 flex flex-col items-center gap-3">
                  <div className="h-16 w-16 rounded-full bg-indigo-600/90 text-white flex items-center justify-center shadow-xl shadow-indigo-600/40 group-hover:scale-110 transition-transform cursor-pointer">
                    <PlayCircle className="h-8 w-8" />
                  </div>
                  <span className="text-sm font-bold text-white font-heading">
                    Deriving Backpropagation with Chain Rule (32:15)
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs text-muted-foreground pt-2">
                <div className="flex items-center gap-4">
                  <span>Speed: <strong className="text-foreground">1.25x</strong></span>
                  <span>Captions: <strong className="text-foreground">English [CC]</strong></span>
                </div>
                <span className="text-indigo-600 dark:text-indigo-400 font-semibold">Synced with Lecture Notes</span>
              </div>
            </Card>
          )}

          {/* Tab 3: Interactive 3D Flip Flashcards */}
          {activeResourceType === "flashcards" && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-muted-foreground font-mono">
                  Card {flashcardIdx + 1} of {FLASHCARDS.length}
                </span>
                <span className="text-xs text-indigo-600 dark:text-indigo-400 font-semibold">
                  Click card to flip
                </span>
              </div>

              <div
                onClick={() => setIsFlipped(!isFlipped)}
                className="cursor-pointer min-h-[220px] rounded-3xl p-8 bg-card border border-indigo-500/30 flex flex-col items-center justify-center text-center transition-all hover:scale-[1.01] relative overflow-hidden shadow-lg"
              >
                <div className="absolute top-4 right-4">
                  <Badge variant={isFlipped ? "success" : "purple"} size="sm" dot>
                    {isFlipped ? "Answer" : "Question"}
                  </Badge>
                </div>

                <p className="text-base md:text-lg font-bold text-foreground max-w-lg leading-relaxed font-heading">
                  {isFlipped ? FLASHCARDS[flashcardIdx].back : FLASHCARDS[flashcardIdx].front}
                </p>

                <p className="text-[11px] text-muted-foreground mt-4 font-mono">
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
            <Card className="p-6 space-y-4">
              <h3 className="text-base font-bold text-foreground font-heading">
                High-Yield Previous Year University Exam Questions (2021-2025)
              </h3>
              <div className="space-y-3">
                <div className="p-4 rounded-2xl bg-secondary/40 border border-border/80 space-y-1.5 hover:border-indigo-500/30 transition-all">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 font-mono">Winter 2024 • 10 Marks</span>
                    <Badge variant="danger" size="sm" dot>Repeated 4 Times</Badge>
                  </div>
                  <p className="text-sm font-semibold text-foreground font-heading">
                    State and derive the backpropagation weight update equation for an MLP using mean squared error loss function.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-secondary/40 border border-border/80 space-y-1.5 hover:border-indigo-500/30 transition-all">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 font-mono">Spring 2023 • 5 Marks</span>
                    <Badge variant="warning" size="sm" dot>Frequent</Badge>
                  </div>
                  <p className="text-sm font-semibold text-foreground font-heading">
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
