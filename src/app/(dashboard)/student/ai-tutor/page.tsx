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
    // Check if JSON array for quiz
    if (content.trim().startsWith("[") && content.trim().endsWith("]")) {
      try {
        const quizItems = JSON.parse(content);
        if (Array.isArray(quizItems) && quizItems[0]?.question) {
          return (
            <div className="space-y-4 my-2">
              <div className="flex items-center justify-between p-2 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-xs font-semibold text-indigo-300">
                <span>🎯 Interactive AI Quiz Mode ({quizItems.length} Questions)</span>
                <span>Test your mastery</span>
              </div>
              {quizItems.map((q: any, qIdx: number) => {
                const selectedOption = quizScore[qIdx];
                const isAnswered = selectedOption !== undefined;
                const isCorrect = selectedOption === q.correctIndex;

                return (
                  <div key={qIdx} className="p-4 rounded-xl bg-white border border-slate-200 shadow-xs space-y-3">
                    <p className="text-sm font-bold text-slate-900">
                      {qIdx + 1}. {q.question}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {q.options?.map((opt: string, optIdx: number) => {
                        let optClass = "bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200";
                        if (isAnswered) {
                          if (optIdx === q.correctIndex) {
                            optClass = "bg-emerald-50 border-emerald-300 text-emerald-800 font-bold shadow-xs";
                          } else if (selectedOption === optIdx) {
                            optClass = "bg-rose-50 border-rose-300 text-rose-800";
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
                              "p-2.5 rounded-lg border text-left text-xs transition-all flex items-center justify-between font-medium",
                              optClass
                            )}
                          >
                            <span>{opt}</span>
                            {isAnswered && optIdx === q.correctIndex && (
                              <Check className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                    {isAnswered && q.explanation && (
                      <div className="p-2.5 rounded-lg bg-indigo-50 border border-indigo-200 text-xs text-slate-700">
                        <strong className="text-indigo-700">Explanation: </strong>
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

    // Standard markdown rendering
    return (
      <div className="prose prose-sm max-w-none space-y-3 text-slate-800 leading-relaxed font-sans whitespace-pre-wrap">
        {content}
      </div>
    );
  };

  return (
    <div className="flex flex-col lg:flex-row h-[calc(100vh-7.5rem)] gap-4 animate-fade-in">
      {/* 1. Left Sidebar: 14 Specialized AI Agent Selector */}
      <div className="w-full lg:w-80 flex flex-col bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden shrink-0">
        <div className="p-4 border-b border-slate-100 bg-slate-50/70">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-indigo-600" />
            <h2 className="text-sm font-bold text-slate-900">14 Academic AI Agents</h2>
          </div>
          <p className="text-[11px] text-slate-500 mt-0.5">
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
                  "w-full flex items-center gap-3 p-2.5 rounded-xl text-left transition-all group",
                  isSelected
                    ? "bg-indigo-50 border border-indigo-200 text-indigo-900 font-bold shadow-xs"
                    : "hover:bg-slate-100/80 text-slate-600 hover:text-slate-900 border border-transparent"
                )}
              >
                <div
                  className={cn(
                    "p-2 rounded-lg border",
                    isSelected
                      ? "bg-white border-indigo-200 text-indigo-600 shadow-xs"
                      : "bg-slate-100 border-slate-200 text-slate-500 group-hover:text-indigo-600"
                  )}
                >
                  {getAgentIcon(key)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-bold truncate">
                    {agent.name}
                  </p>
                  <p className="text-[10px] text-slate-400 truncate">
                    {agent.role}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Main Chat Canvas */}
      <div className="flex-1 flex flex-col bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden relative">
        {/* Active Agent Banner */}
        <div className="p-4 border-b border-slate-100 bg-slate-50/70 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-600 shadow-xs">
              {getAgentIcon(selectedAgentKey)}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-bold text-slate-900">
                  {activeAgent.name}
                </h3>
                <Badge variant="purple" size="sm">
                  {activeAgent.role}
                </Badge>
              </div>
              <p className="text-[11px] text-slate-500 line-clamp-1">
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
        <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6 bg-slate-50/30">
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
                    "h-8 w-8 rounded-xl flex items-center justify-center shrink-0 border text-xs font-bold",
                    isAi
                      ? "bg-gradient-to-br from-indigo-600 to-purple-600 text-white border-indigo-400 shadow-xs"
                      : "bg-slate-200 text-slate-700 border-slate-300"
                  )}
                >
                  {isAi ? <Bot className="h-4 w-4" /> : <User className="h-4 w-4" />}
                </div>

                <div className="space-y-1.5 flex-1">
                  <div
                    className={cn(
                      "p-4 rounded-2xl text-sm relative group transition-all",
                      isAi
                        ? "bg-white border border-slate-200 shadow-xs text-slate-800"
                        : "bg-indigo-600 text-white border border-indigo-600 shadow-xs ml-auto"
                    )}
                  >
                    {renderMessageContent(msg.content, msg.id)}

                    {isAi && (
                      <button
                        onClick={() => handleCopy(msg.id, msg.content)}
                        className="absolute top-3 right-3 p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 opacity-0 group-hover:opacity-100 transition-opacity border border-slate-200"
                        title="Copy to clipboard"
                      >
                        {copiedId === msg.id ? (
                          <Check className="h-3.5 w-3.5 text-emerald-600" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                      </button>
                    )}
                  </div>
                  <span
                    className={cn(
                      "text-[10px] text-slate-400 px-2 block",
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
              <div className="h-8 w-8 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 text-white flex items-center justify-center shrink-0 border border-indigo-400 shadow-xs">
                <Bot className="h-4 w-4 animate-spin" />
              </div>
              <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs flex items-center gap-3">
                <div className="h-2 w-2 rounded-full bg-indigo-600 animate-bounce" />
                <div className="h-2 w-2 rounded-full bg-purple-600 animate-bounce [animation-delay:0.2s]" />
                <div className="h-2 w-2 rounded-full bg-pink-600 animate-bounce [animation-delay:0.4s]" />
                <span className="text-xs text-slate-500 font-medium">
                  {activeAgent.name} is thinking...
                </span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* 3. Sample Prompts Ribbon */}
        {activeAgent.samplePrompts && activeAgent.samplePrompts.length > 0 && (
          <div className="px-4 py-2 bg-slate-50 border-t border-slate-200 flex items-center gap-2 overflow-x-auto">
            <span className="text-[10px] font-bold text-slate-500 flex items-center gap-1 shrink-0 uppercase tracking-wider">
              <Lightbulb className="h-3 w-3 text-amber-500" /> Quick Prompts:
            </span>
            {activeAgent.samplePrompts.map((prompt, pIdx) => (
              <button
                key={pIdx}
                onClick={() => handleSendMessage(prompt)}
                className="px-2.5 py-1 rounded-lg text-xs bg-white hover:bg-indigo-50 border border-slate-200 hover:border-indigo-200 text-slate-700 hover:text-indigo-700 whitespace-nowrap transition-all flex items-center gap-1.5 shadow-xs font-medium"
              >
                <Zap className="h-3 w-3 text-indigo-600" />
                <span>{prompt}</span>
              </button>
            ))}
          </div>
        )}

        {/* 4. Chat Input Bar */}
        <div className="p-3 md:p-4 bg-white border-t border-slate-200">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              placeholder={`Ask ${activeAgent.name} anything... (e.g. explain concepts, generate quizzes, review code)`}
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              className="flex-1 px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none transition-all shadow-xs"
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
