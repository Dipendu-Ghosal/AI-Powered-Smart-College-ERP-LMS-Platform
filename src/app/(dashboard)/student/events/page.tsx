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
      {/* 1. Header */}
      <div className="p-6 rounded-3xl glass-panel border border-purple-500/20 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Badge variant="purple" size="sm">
              Campus Life & Innovation
            </Badge>
          </div>
          <h1 className="text-2xl font-extrabold text-white mt-1">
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
            <Card key={ev.id} className="overflow-hidden hover:border-purple-500/50 transition-all group">
              <div className="h-44 overflow-hidden relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={ev.image}
                  alt={ev.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-3 right-3">
                  <Badge variant="purple" size="sm">{ev.category}</Badge>
                </div>
              </div>

              <div className="p-6 space-y-4">
                <div className="space-y-1">
                  <h3 className="text-lg font-bold text-foreground group-hover:text-purple-300 transition-colors">
                    {ev.title}
                  </h3>
                  <p className="text-xs text-muted-foreground">{ev.description}</p>
                </div>

                <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400">
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5 text-indigo-400" />
                    {ev.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-purple-400" />
                    {ev.venue}
                  </span>
                </div>

                <div className="pt-2 flex items-center justify-between border-t border-border/50">
                  <span className="text-xs font-bold text-emerald-400">{ev.prize}</span>
                  <Button
                    variant={isReg ? "secondary" : "gradient"}
                    size="sm"
                    onClick={() => setRegisteredEvents((p) => [...p, ev.id])}
                    leftIcon={isReg ? <CheckCircle2 className="h-4 w-4 text-emerald-400" /> : undefined}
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
