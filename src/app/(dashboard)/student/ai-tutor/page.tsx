"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  Sparkles,
  Send,
  Bot,
  User,
  GraduationCap,
  Code2,
  Calculator,
  FileText,
  HelpCircle,
  Award,
  Layers,
  Calendar,
  FileCheck,
  MessageSquare,
  Compass,
  BookOpen,
  FlaskConical,
  TrendingUp,
  RefreshCw,
  Copy,
  Check,
  Lightbulb,
  Zap,
} from "lucide-react";
import { AI_AGENTS } from "@/lib/gemini";

const AI_ENABLED = process.env.NEXT_PUBLIC_AI_ENABLED === "true";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}

export default function AITutorHubPage() {
  const [selectedAgentKey, setSelectedAgentKey] = useState<string>("tutor");
  const [inputMessage, setInputMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [quizScore, setQuizScore] = useState<Record<number, number>>({});
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const activeAgent = AI_AGENTS[selectedAgentKey] || AI_AGENTS.tutor;

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "initial-1",
      role: "assistant",
      content: `### 🎓 Hello Student! I am your **${activeAgent.name}**.

${activeAgent.description}

How can I assist you with your curriculum, projects, or placement preparation today? Click one of the quick prompts below or type any question!`,
      timestamp: "Just now",
    },
  ]);

  useEffect(() => {
    // Reset welcome message on agent switch
    const agent = AI_AGENTS[selectedAgentKey] || AI_AGENTS.tutor;
    setMessages([
      {
        id: `welcome-${selectedAgentKey}`,
        role: "assistant",
        content: `### 🚀 ${agent.name} is Ready!

**Specialization**: ${agent.role}

${agent.description}

Try asking anything or select a recommended prompt below.`,
        timestamp: "Just now",
      },
    ]);
    setQuizScore({});
  }, [selectedAgentKey]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const handleSendMessage = async (customPrompt?: string) => {
    const textToSend = customPrompt || inputMessage;
    if (!textToSend.trim() || isLoading) return;

    // Client-side guard when AI is disabled via env
    if (!AI_ENABLED) {
      setMessages((prev) => [
        ...prev,
        {
          id: `ai-disabled-${Date.now()}`,
          role: "assistant",
          content: "⚠️ AI is currently disabled. Contact the administrator or enable AI in config.",
          timestamp: "Just now",
        },
      ]);
      return;
    }

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content: textToSend,
      timestamp: "Just now",
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!customPrompt) setInputMessage("");
    setIsLoading(true);

    try {
      const res = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          agentKey: selectedAgentKey,
          message: textToSend,
        }),
      });

      if (res.status === 429) {
        setMessages((prev) => [
          ...prev,
          {
            id: `ai-rate-${Date.now()}`,
            role: "assistant",
            content: "⏳ Rate limit exceeded. Please wait a moment and try again.",
            timestamp: "Just now",
          },
        ]);
        return;
      }

      if (res.status === 503) {
        setMessages((prev) => [
          ...prev,
          {
            id: `ai-503-${Date.now()}`,
            role: "assistant",
            content: "⚠️ AI service is currently unavailable. Please try later.",
            timestamp: "Just now",
          },
        ]);
        return;
      }

      const data = await res.json();

      const aiMsg: ChatMessage = {
        id: `ai-${Date.now()}`,
        role: "assistant",
        content: data.reply || "Sorry, I could not generate a response. Please try again.",
        timestamp: "Just now",
      };

      setMessages((prev) => [...prev, aiMsg]);
    } catch (err) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        {
          id: `ai-err-${Date.now()}`,
          role: "assistant",
          content: "⚠️ An error occurred connecting to the AI agent. Please check your network.",
          timestamp: "Just now",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const getAgentIcon = (id: string) => {
    switch (id) {
      case "tutor": return <GraduationCap className="h-4 w-4" />;
      case "coder": return <Code2 className="h-4 w-4" />;
      case "math": return <Calculator className="h-4 w-4" />;
      case "notegen": return <FileText className="h-4 w-4" />;
      case "questiongen": return <HelpCircle className="h-4 w-4" />;
      case "quizgen": return <Award className="h-4 w-4" />;
      case "flashcard": return <Layers className="h-4 w-4" />;
      case "planner": return <Calendar className="h-4 w-4" />;
      case "resume": return <FileCheck className="h-4 w-4" />;
      case "interview": return <MessageSquare className="h-4 w-4" />;
      case "career": return <Compass className="h-4 w-4" />;
      case "research": return <BookOpen className="h-4 w-4" />;
      case "lab": return <FlaskConical className="h-4 w-4" />;
      case "exampredictor": return <TrendingUp className="h-4 w-4" />;
      default: return <Sparkles className="h-4 w-4" />;
    }
  };

  // Helper to parse interactive quiz if returned as JSON
  const renderMessageContent = (content: string, msgId: string) => {
    if (content.trim().startsWith("[") && content.trim().endsWith("]")) {
      try {
        const quizItems = JSON.parse(content);
        if (Array.isArray(quizItems) && quizItems[0]?.question) {
          return (
            <div className="space-y-4 my-2">
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-indigo-500/10 border border-indigo-500/25 text-xs font-semibold text-indigo-700 dark:text-indigo-300">
                <span>🎯 Interactive AI Quiz Mode ({quizItems.length} Questions)</span>
                <span>Test your mastery</span>
              </div>
              {quizItems.map((q: any, qIdx: number) => {
                const selectedOption = quizScore[qIdx];
                const isAnswered = selectedOption !== undefined;
                const isCorrect = selectedOption === q.correctIndex;

                return (
                  <div key={qIdx} className="p-4 rounded-2xl bg-card border border-border shadow-xs space-y-3">
                    <p className="text-sm font-bold text-foreground font-heading">
                      {qIdx + 1}. {q.question}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {q.options?.map((opt: string, optIdx: number) => {
                        let optClass = "bg-secondary/60 hover:bg-secondary text-foreground border-border/80";
                        if (isAnswered) {
                          if (optIdx === q.correctIndex) {
                            optClass = "bg-emerald-500/15 border-emerald-500/30 text-emerald-700 dark:text-emerald-300 font-bold shadow-xs";
                          } else if (selectedOption === optIdx) {
                            optClass = "bg-rose-500/15 border-rose-500/30 text-rose-700 dark:text-rose-300";
                          }
                        }

                        return (
                          <button
                            key={optIdx}
                            disabled={isAnswered}
                            onClick={() =>
                              setQuizScore((prev) => ({ ...prev, [qIdx]: optIdx }))
                            }
                            className={cn(
                              "p-3 rounded-xl border text-left text-xs transition-all flex items-center justify-between font-medium cursor-pointer",
                              optClass
                            )}
                          >
                            <span>{opt}</span>
                            {isAnswered && optIdx === q.correctIndex && (
                              <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                    {isAnswered && q.explanation && (
                      <div className="p-3 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-xs text-foreground">
                        <strong className="text-indigo-600 dark:text-indigo-400">Explanation: </strong>
                        {q.explanation}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          );
        }
      } catch (e) {
        // Fallback to normal rendering
      }
    }

    return (
      <div className="prose prose-sm max-w-none space-y-3 text-foreground leading-relaxed font-sans whitespace-pre-wrap">
        {content}
      </div>
    );
  };

  return (
    <div className="flex flex-col lg:flex-row h-[calc(100vh-7.5rem)] gap-4 animate-fade-in">
      {!AI_ENABLED && (
        <div className="absolute left-1/2 top-4 -translate-x-1/2 z-50 bg-amber-500/10 border border-amber-500/20 text-amber-700 px-4 py-2 rounded-xl text-sm">
          ⚠️ AI features are currently disabled. Contact your administrator to enable AI services.
        </div>
      )}
      {/* 1. Left Sidebar: 14 Specialized AI Agent Selector */}
      <div className="w-full lg:w-80 flex flex-col bg-card rounded-3xl border border-border/80 shadow-xs overflow-hidden shrink-0">
        <div className="p-4 border-b border-border/60 bg-secondary/40">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-indigo-500" />
            <h2 className="text-sm font-bold text-foreground font-heading">14 Academic AI Agents</h2>
          </div>
          <p className="text-[11px] text-muted-foreground mt-0.5">
            Select an assistant for specialized tutoring
          </p>
        </div>

        <div className="flex-1 overflow-y-auto p-2 space-y-1">
          {Object.entries(AI_AGENTS).map(([key, agent]) => {
            const isSelected = selectedAgentKey === key;
            return (
              <button
                key={key}
                onClick={() => setSelectedAgentKey(key)}
                className={cn(
                  "w-full flex items-center gap-3 p-2.5 rounded-2xl text-left transition-all group cursor-pointer",
                  isSelected
                    ? "bg-indigo-500/10 border border-indigo-500/25 text-indigo-700 dark:text-indigo-300 font-bold shadow-xs"
                    : "hover:bg-secondary/70 text-muted-foreground hover:text-foreground border border-transparent"
                )}
              >
                <div
                  className={cn(
                    "p-2 rounded-xl border transition-colors shrink-0",
                    isSelected
                      ? "bg-card border-indigo-500/30 text-indigo-600 dark:text-indigo-400 shadow-xs"
                      : "bg-secondary border-border text-muted-foreground group-hover:text-indigo-500"
                  )}
                >
                  {getAgentIcon(key)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-bold truncate font-heading">
                    {agent.name}
                  </p>
                  <p className="text-[10px] text-muted-foreground truncate">
                    {agent.role}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Main Chat Canvas */}
      <div className="flex-1 flex flex-col bg-card rounded-3xl border border-border/80 shadow-xs overflow-hidden relative">
        {/* Active Agent Banner */}
        <div className="p-4 border-b border-border/60 bg-secondary/40 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-indigo-500/10 border border-indigo-500/25 text-indigo-600 dark:text-indigo-400 shadow-xs">
              {getAgentIcon(selectedAgentKey)}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-bold text-foreground font-heading">
                  {activeAgent.name}
                </h3>
                <Badge variant="ai" size="sm">
                  {activeAgent.role}
                </Badge>
              </div>
              <p className="text-[11px] text-muted-foreground line-clamp-1">
                {activeAgent.description}
              </p>
            </div>
          </div>

          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              setMessages([
                {
                  id: `welcome-${Date.now()}`,
                  role: "assistant",
                  content: `Conversation refreshed. What would you like to explore with **${activeAgent.name}**?`,
                  timestamp: "Just now",
                },
              ]);
              setQuizScore({});
            }}
            leftIcon={<RefreshCw className="h-3.5 w-3.5" />}
          >
            Clear
          </Button>
        </div>

        {/* Message Stream */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6 bg-secondary/20">
          {messages.map((msg) => {
            const isAi = msg.role === "assistant";
            return (
              <div
                key={msg.id}
                className={cn(
                  "flex gap-3 max-w-4xl",
                  isAi ? "mr-auto" : "ml-auto flex-row-reverse"
                )}
              >
                <div
                  className={cn(
                    "h-8 w-8 rounded-xl flex items-center justify-center shrink-0 border text-xs font-bold shadow-xs",
                    isAi
                      ? "bg-gradient-to-br from-indigo-500 via-purple-600 to-pink-500 text-white border-indigo-400"
                      : "bg-secondary text-foreground border-border"
                  )}
                >
                  {isAi ? <Bot className="h-4 w-4" /> : <User className="h-4 w-4" />}
                </div>

                <div className="space-y-1.5 flex-1">
                  <div
                    className={cn(
                      "p-4 rounded-3xl text-sm relative group transition-all",
                      isAi
                        ? "bg-card border border-border/80 shadow-xs text-foreground"
                        : "bg-indigo-600 text-white border border-indigo-600 shadow-md ml-auto"
                    )}
                  >
                    {renderMessageContent(msg.content, msg.id)}

                    {isAi && (
                      <button
                        onClick={() => handleCopy(msg.id, msg.content)}
                        className="absolute top-3 right-3 p-1.5 rounded-xl bg-secondary hover:bg-muted text-muted-foreground hover:text-foreground opacity-0 group-hover:opacity-100 transition-opacity border border-border cursor-pointer"
                        title="Copy to clipboard"
                        aria-label="Copy message"
                      >
                        {copiedId === msg.id ? (
                          <Check className="h-3.5 w-3.5 text-emerald-500" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                      </button>
                    )}
                  </div>
                  <span
                    className={cn(
                      "text-[10px] text-muted-foreground px-2 block font-mono",
                      !isAi && "text-right"
                    )}
                  >
                    {msg.timestamp}
                  </span>
                </div>
              </div>
            );
          })}

          {isLoading && (
            <div className="flex gap-3 max-w-2xl mr-auto animate-fade-in">
              <div className="h-8 w-8 rounded-xl bg-gradient-to-br from-indigo-500 via-purple-600 to-pink-500 text-white flex items-center justify-center shrink-0 border border-indigo-400 shadow-xs">
                <Bot className="h-4 w-4 animate-spin" />
              </div>
              <div className="p-4 rounded-3xl bg-card border border-border/80 shadow-xs flex items-center gap-3">
                <div className="h-2 w-2 rounded-full bg-indigo-500 animate-bounce" />
                <div className="h-2 w-2 rounded-full bg-purple-500 animate-bounce [animation-delay:0.2s]" />
                <div className="h-2 w-2 rounded-full bg-pink-500 animate-bounce [animation-delay:0.4s]" />
                <span className="text-xs text-muted-foreground font-medium">
                  {activeAgent.name} is thinking...
                </span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* 3. Sample Prompts Ribbon */}
        {activeAgent.samplePrompts && activeAgent.samplePrompts.length > 0 && (
          <div className="px-4 py-2 bg-secondary/40 border-t border-border/60 flex items-center gap-2 overflow-x-auto">
            <span className="text-[10px] font-bold text-muted-foreground flex items-center gap-1 shrink-0 uppercase tracking-wider font-mono">
              <Lightbulb className="h-3 w-3 text-amber-500" /> Quick Prompts:
            </span>
            {activeAgent.samplePrompts.map((prompt, pIdx) => (
              <button
                key={pIdx}
                onClick={() => handleSendMessage(prompt)}
                className="px-3 py-1 rounded-xl text-xs bg-card hover:bg-indigo-500/10 border border-border/80 hover:border-indigo-500/30 text-foreground hover:text-indigo-600 dark:hover:text-indigo-400 whitespace-nowrap transition-all flex items-center gap-1.5 shadow-xs font-medium cursor-pointer"
              >
                <Zap className="h-3 w-3 text-indigo-500" />
                <span>{prompt}</span>
              </button>
            ))}
          </div>
        )}

        {/* 4. Chat Input Bar */}
        <div className="p-3 md:p-4 bg-card border-t border-border/60">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex items-center gap-2.5"
          >
            <input
              type="text"
              placeholder={`Ask ${activeAgent.name} anything... (e.g. explain concepts, generate quizzes, review code)`}
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              className="flex-1 px-4 py-3 rounded-2xl bg-secondary/60 border border-border text-sm text-foreground placeholder:text-muted-foreground focus:border-indigo-500 focus:outline-none transition-all shadow-xs"
            />
            <Button
              type="submit"
              variant="gradient"
              size="md"
              disabled={!inputMessage.trim() || isLoading}
              isLoading={isLoading}
              rightIcon={<Send className="h-4 w-4" />}
            >
              Send
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
