"use client";

import React, { useState } from "react";
import {
  Calendar,
  Users,
  Award,
  Sparkles,
  MapPin,
  Clock,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

export default function EventsClubsPage() {
  const [registeredEvents, setRegisteredEvents] = useState<string[]>(["hack-01"]);

  const EVENTS = [
    {
      id: "hack-01",
      title: "Smart India AI Hackathon 2026",
      category: "Hackathon",
      date: "Nov 20-22, 2026",
      venue: "Central University Auditorium & Labs",
      prize: "₹1,50,000 Cash Prize",
      image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=600&auto=format&fit=crop&q=80",
      description: "36-Hour national AI hackathon building generative agents for healthcare, agriculture, and smart education.",
    },
    {
      id: "ws-01",
      title: "Google Cloud Distributed Kubernetes Workshop",
      category: "Technical Workshop",
      date: "Nov 02, 2026 • 10:00 AM",
      venue: "Seminar Hall 2",
      prize: "Google Swags + Vouchers",
      image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=600&auto=format&fit=crop&q=80",
      description: "Hands-on masterclass led by Google Cloud Developer Experts on container orchestration and multi-region deployments.",
    },
  ];

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* 1. Header Hero */}
      <div className="relative overflow-hidden rounded-3xl p-6 lg:p-8 bg-gradient-to-r from-purple-950/80 via-indigo-950/70 to-slate-950/90 border border-purple-500/30 shadow-2xl backdrop-blur-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Badge variant="purple" size="sm" dot>
              Campus Life & Innovation
            </Badge>
          </div>
          <h1 className="text-2xl lg:text-3xl font-extrabold text-white font-heading">
            Hackathons, Workshops & Student Clubs
          </h1>
          <p className="text-xs text-slate-300">
            Participate in high-impact national competitions, tech symposia, and active student chapters.
          </p>
        </div>
      </div>

      {/* 2. Events Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {EVENTS.map((ev) => {
          const isReg = registeredEvents.includes(ev.id);
          return (
            <Card key={ev.id} className="overflow-hidden hover:border-purple-500/50 transition-all group flex flex-col justify-between">
              <div>
                <div className="h-48 overflow-hidden relative">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={ev.image}
                    alt={ev.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 right-3">
                    <Badge variant="purple" size="sm" dot>{ev.category}</Badge>
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  <div className="space-y-1.5">
                    <h3 className="text-lg font-bold text-foreground font-heading group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                      {ev.title}
                    </h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">{ev.description}</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground font-mono">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-indigo-500" />
                      {ev.date}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-purple-500" />
                      {ev.venue}
                    </span>
                  </div>
                </div>
              </div>

              <div className="p-6 pt-0">
                <div className="pt-4 flex items-center justify-between border-t border-border/60">
                  <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 font-mono">{ev.prize}</span>
                  <Button
                    variant={isReg ? "secondary" : "gradient"}
                    size="sm"
                    onClick={() => setRegisteredEvents((p) => [...p, ev.id])}
                    leftIcon={isReg ? <CheckCircle2 className="h-4 w-4 text-emerald-500" /> : undefined}
                  >
                    {isReg ? "Registered (Ticket Issued)" : "Register Now"}
                  </Button>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
