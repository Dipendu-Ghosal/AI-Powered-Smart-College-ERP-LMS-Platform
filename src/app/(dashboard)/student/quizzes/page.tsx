"use client";

import React, { useState, useEffect } from "react";
import {
  Award,
  Clock,
  CheckCircle2,
  AlertCircle,
  Play,
  RotateCcw,
  Sparkles,
  ArrowRight,
  Check,
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import confetti from "canvas-confetti";
import { cn } from "@/lib/utils";

const QUIZ_QUESTIONS = [
  {
    id: 1,
    question: "What is the primary advantage of the Adam optimizer over classic SGD with Momentum?",
    options: [
      "It computes individual adaptive learning rates using 1st and 2nd moments of gradients",
      "It eliminates the need for calculating backpropagation gradients",
      "It only works on convolution layers without dense weights",
      "It requires zero hyperparameters or beta decay values",
    ],
    correct: 0,
    explanation: "Adam calculates exponential moving averages of gradient ($m_t$) and squared gradient ($v_t$) to scale step size per parameter.",
  },
  {
    id: 2,
    question: "Which mechanism solves the vanishing gradient / degradation problem in 100+ layer ResNets?",
    options: [
      "Residual Skip Shortcut Connections ($F(x) + x$)",
      "Recurrent Feedback Loops",
      "Dropout probability set to 0.95",
      "Replacing all activations with polynomial curves",
    ],
    correct: 0,
    explanation: "Residual connections provide a direct highway for gradient signals to pass without attenuation.",
  },
  {
    id: 3,
    question: "In Transformer Multi-Head Attention, why do we scale $Q K^T$ by $1 / \\sqrt{d_k}$?",
    options: [
      "To prevent large dot products from pushing softmax into regions with near-zero gradients",
      "To make all matrices invertible",
      "To convert integers into floating points",
      "To reduce the sequence length by half",
    ],
    correct: 0,
    explanation: "For large $d_k$, dot products grow large in magnitude, causing softmax to yield extremely peaked probabilities with tiny vanishing gradients.",
  },
];

export default function QuizzesPage() {
  const [isStarted, setIsStarted] = useState(false);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [timeLeft, setTimeLeft] = useState(300); // 5 mins
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    let timer: any;
    if (isStarted && !isFinished && timeLeft > 0) {
      timer = setInterval(() => setTimeLeft((t) => t - 1), 1000);
    } else if (timeLeft === 0 && isStarted && !isFinished) {
      handleFinish();
    }
    return () => clearInterval(timer);
  }, [isStarted, isFinished, timeLeft]);

  const handleFinish = () => {
    setIsFinished(true);
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
    });
  };

  const calculateScore = () => {
    let score = 0;
    QUIZ_QUESTIONS.forEach((q, idx) => {
      if (selectedAnswers[idx] === q.correct) {
        score += 2;
      } else if (selectedAnswers[idx] !== undefined) {
        score -= 0.5; // Negative marking
      }
    });
    return Math.max(0, score);
  };

  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  return (
    <div className="space-y-6 animate-fade-in pb-12 max-w-4xl mx-auto">
      {/* 1. Header Hero */}
      <div className="relative overflow-hidden rounded-3xl p-6 lg:p-8 bg-gradient-to-r from-purple-950/80 via-indigo-950/70 to-slate-950/90 border border-purple-500/30 shadow-2xl backdrop-blur-xl flex items-center justify-between">
        <div>
          <Badge variant="purple" size="sm" dot>
            Live University Test Environment
          </Badge>
          <h1 className="text-2xl lg:text-3xl font-extrabold text-white font-heading mt-1">
            Adaptive Quizzes & Examination Portal
          </h1>
          <p className="text-xs text-slate-300">
            Timed tests with negative marking (-0.25) and instant AI concept diagnostics.
          </p>
        </div>
      </div>

      {!isStarted && !isFinished ? (
        <Card className="p-8 text-center space-y-6">
          <div className="h-16 w-16 rounded-2xl bg-purple-500/20 text-purple-600 dark:text-purple-400 flex items-center justify-center mx-auto border border-purple-500/30">
            <Award className="h-8 w-8" />
          </div>

          <div className="space-y-2 max-w-lg mx-auto">
            <h2 className="text-xl font-bold text-foreground font-heading">
              Mid-Term Diagnostic: Deep Learning & Optimizers
            </h2>
            <p className="text-xs text-muted-foreground">
              3 Questions • 5 Minutes Duration • +2 Marks for Correct, -0.5 for Wrong
            </p>
          </div>

          <div className="grid grid-cols-3 gap-4 max-w-md mx-auto text-center pt-2">
            <div className="p-4 rounded-2xl bg-secondary/40 border border-border/80">
              <span className="text-xs text-muted-foreground font-medium">Questions</span>
              <p className="text-lg font-bold text-foreground font-mono">3</p>
            </div>
            <div className="p-4 rounded-2xl bg-secondary/40 border border-border/80">
              <span className="text-xs text-muted-foreground font-medium">Time Limit</span>
              <p className="text-lg font-bold text-foreground font-mono">5 Mins</p>
            </div>
            <div className="p-4 rounded-2xl bg-secondary/40 border border-border/80">
              <span className="text-xs text-muted-foreground font-medium">Total Marks</span>
              <p className="text-lg font-bold text-foreground font-mono">6.0</p>
            </div>
          </div>

          <Button
            variant="gradient"
            size="lg"
            onClick={() => setIsStarted(true)}
            leftIcon={<Play className="h-4 w-4" />}
          >
            Begin Examination Now
          </Button>
        </Card>
      ) : isFinished ? (
        /* Result Screen */
        <Card className="p-8 space-y-6 text-center animate-fade-in">
          <div className="h-16 w-16 rounded-full bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/30">
            <CheckCircle2 className="h-8 w-8" />
          </div>

          <div className="space-y-1">
            <Badge variant="success" size="lg" dot>
              Test Completed Successfully
            </Badge>
            <h2 className="text-2xl font-extrabold text-foreground font-heading mt-2">
              Your Final Score: <span className="text-emerald-600 dark:text-emerald-400 font-mono">{calculateScore()} / 6.0 Marks</span>
            </h2>
            <p className="text-xs text-muted-foreground">
              Accuracy: {((calculateScore() / 6) * 100).toFixed(0)}% • Class Percentile: <strong className="text-foreground">Top 5%</strong>
            </p>
          </div>

          {/* Question Breakdown */}
          <div className="space-y-4 text-left max-w-2xl mx-auto pt-4">
            {QUIZ_QUESTIONS.map((q, idx) => {
              const userAns = selectedAnswers[idx];
              const isCorrect = userAns === q.correct;
              return (
                <div key={idx} className="p-4 rounded-2xl bg-secondary/40 border border-border/80 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-foreground font-mono">Question {idx + 1}</span>
                    <Badge variant={isCorrect ? "success" : "danger"} size="sm" dot>
                      {isCorrect ? "+2.0 Marks" : userAns !== undefined ? "-0.5 Marks" : "Unanswered"}
                    </Badge>
                  </div>
                  <p className="text-sm font-semibold text-foreground font-heading">{q.question}</p>
                  <p className="text-xs text-emerald-700 dark:text-emerald-300">
                    <strong>Correct Answer: </strong> {q.options[q.correct]}
                  </p>
                  <p className="text-[11px] text-muted-foreground">{q.explanation}</p>
                </div>
              );
            })}
          </div>

          <Button
            variant="outline"
            size="md"
            onClick={() => {
              setIsStarted(false);
              setIsFinished(false);
              setSelectedAnswers({});
              setTimeLeft(300);
              setCurrentIdx(0);
            }}
            leftIcon={<RotateCcw className="h-4 w-4" />}
          >
            Retake Diagnostic Test
          </Button>
        </Card>
      ) : (
        /* Active Test Interface */
        <Card className="p-6 space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-border/60">
            <span className="text-xs font-bold text-muted-foreground font-mono">
              Question {currentIdx + 1} of {QUIZ_QUESTIONS.length}
            </span>
            <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/25 text-xs font-bold text-amber-700 dark:text-amber-300 font-mono">
              <Clock className="h-3.5 w-3.5 text-amber-500" />
              <span>{formatTimer(timeLeft)}</span>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-base font-bold text-foreground font-heading">
              {QUIZ_QUESTIONS[currentIdx].question}
            </h3>

            <div className="space-y-2.5">
              {QUIZ_QUESTIONS[currentIdx].options.map((opt, optIdx) => {
                const isSelected = selectedAnswers[currentIdx] === optIdx;
                return (
                  <button
                    key={optIdx}
                    onClick={() =>
                      setSelectedAnswers((prev) => ({ ...prev, [currentIdx]: optIdx }))
                    }
                    className={cn(
                      "w-full p-4 rounded-2xl border text-left text-xs font-semibold transition-all flex items-center justify-between cursor-pointer",
                      isSelected
                        ? "bg-indigo-500/10 border-indigo-500/40 text-indigo-700 dark:text-indigo-300 font-bold shadow-xs"
                        : "bg-secondary/40 hover:bg-secondary/80 border-border/80 text-foreground"
                    )}
                  >
                    <span>{opt}</span>
                    {isSelected && <Check className="h-4 w-4 text-indigo-600 dark:text-indigo-400 shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-border/60">
            <Button
              variant="outline"
              size="sm"
              disabled={currentIdx === 0}
              onClick={() => setCurrentIdx((p) => p - 1)}
            >
              Previous
            </Button>

            {currentIdx === QUIZ_QUESTIONS.length - 1 ? (
              <Button
                variant="gradient"
                size="sm"
                onClick={handleFinish}
              >
                Submit Exam
              </Button>
            ) : (
              <Button
                variant="primary"
                size="sm"
                onClick={() => setCurrentIdx((p) => p + 1)}
                rightIcon={<ArrowRight className="h-3.5 w-3.5" />}
              >
                Next Question
              </Button>
            )}
          </div>
        </Card>
      )}
    </div>
  );
}
