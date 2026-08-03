"use client";

import React, { useState } from "react";
import { Calendar as CalendarIcon, Clock, MapPin, User, ChevronLeft, ChevronRight } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export default function TimetablePage() {
  const [selectedDay, setSelectedDay] = useState("Monday");

  const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

  const SCHEDULE: Record<string, { time: string; subject: string; code: string; room: string; faculty: string; type: "lecture" | "lab" }[]> = {
    Monday: [
      { time: "09:30 AM - 10:30 AM", subject: "Deep Learning & Neural Networks", code: "CS701", room: "Smart Lab 401", faculty: "Dr. Radhika Sen", type: "lecture" },
      { time: "10:45 AM - 11:45 AM", subject: "Cloud Computing & Distributed Systems", code: "CS702", room: "Lecture Hall B2", faculty: "Prof. Rajesh Ghosh", type: "lecture" },
      { time: "01:30 PM - 03:30 PM", subject: "AI Supercomputing Lab Practical", code: "CS701-P", room: "Innovation GPU Lab", faculty: "Dr. Radhika Sen", type: "lab" },
    ],
    Tuesday: [
      { time: "09:30 AM - 10:30 AM", subject: "Cybersecurity & Cryptography", code: "CS703", room: "Room 302", faculty: "Dr. Ananya Banerjee", type: "lecture" },
      { time: "10:45 AM - 11:45 AM", subject: "Compiler Design & Optimization", code: "CS704", room: "Room 302", faculty: "Dr. Amitav Roy", type: "lecture" },
    ],
    Wednesday: [
      { time: "09:30 AM - 11:30 AM", subject: "Cloud & DevOps Lab", code: "CS702-P", room: "Cloud Lab 2", faculty: "Prof. Rajesh Ghosh", type: "lab" },
      { time: "01:30 PM - 02:30 PM", subject: "Deep Learning & Neural Networks", code: "CS701", room: "Smart Lab 401", faculty: "Dr. Radhika Sen", type: "lecture" },
    ],
    Thursday: [
      { time: "10:45 AM - 11:45 AM", subject: "Cybersecurity & Cryptography", code: "CS703", room: "Room 302", faculty: "Dr. Ananya Banerjee", type: "lecture" },
      { time: "02:00 PM - 04:00 PM", subject: "Placement Aptitude & Mock SDE Rounds", code: "TPO-7", room: "Main Auditorium", faculty: "Prof. Priya Verma", type: "lecture" },
    ],
    Friday: [
      { time: "09:30 AM - 10:30 AM", subject: "Compiler Design & Optimization", code: "CS704", room: "Room 302", faculty: "Dr. Amitav Roy", type: "lecture" },
      { time: "02:00 PM - 04:00 PM", subject: "Final Year Capstone Project Review", code: "PRJ-7", room: "Innovation Center", faculty: "Dr. Amitav Roy", type: "lab" },
    ],
  };

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* 1. Header Hero */}
      <div className="relative overflow-hidden rounded-3xl p-6 lg:p-8 bg-gradient-to-r from-blue-950/80 via-indigo-950/70 to-slate-950/90 border border-blue-500/30 shadow-2xl backdrop-blur-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Badge variant="default" size="sm" dot>
              Batch: CSE-A (Semester 7)
            </Badge>
          </div>
          <h1 className="text-2xl lg:text-3xl font-extrabold text-white font-heading">
            Academic Schedule & Timetable
          </h1>
          <p className="text-xs text-slate-300">
            Real-time classroom allocations, lab practicals, and university hour distribution.
          </p>
        </div>
      </div>

      {/* 2. Day Selector Tabs */}
      <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-card border border-border/80 shadow-xs overflow-x-auto">
        {DAYS.map((day) => {
          const isSelected = selectedDay === day;
          return (
            <button
              key={day}
              onClick={() => setSelectedDay(day)}
              className={cn(
                "flex-1 py-2.5 px-4 rounded-xl text-xs font-bold font-heading transition-all whitespace-nowrap cursor-pointer",
                isSelected
                  ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/20"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary"
              )}
            >
              {day}
            </button>
          );
        })}
      </div>

      {/* 3. Schedule Timeline Cards */}
      <div className="space-y-4">
        {SCHEDULE[selectedDay].map((slot, idx) => (
          <Card key={idx} className="p-5 hover:border-indigo-500/40 transition-all">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-2xl bg-indigo-500/10 border border-indigo-500/25 text-indigo-600 dark:text-indigo-400 font-bold text-xs shrink-0 flex flex-col items-center justify-center min-w-[110px] font-mono">
                  <Clock className="h-4 w-4 mb-1" />
                  <span>{slot.time.split("-")[0]}</span>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 font-mono">{slot.code}</span>
                    <Badge variant={slot.type === "lab" ? "purple" : "default"} size="sm" dot>
                      {slot.type === "lab" ? "Laboratory Practical" : "Theory Lecture"}
                    </Badge>
                  </div>
                  <h3 className="text-base font-bold text-foreground font-heading">{slot.subject}</h3>
                  <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground pt-1">
                    <span className="flex items-center gap-1.5">
                      <User className="h-3.5 w-3.5 text-muted-foreground" />
                      {slot.faculty}
                    </span>
                    <span className="flex items-center gap-1.5 font-mono">
                      <MapPin className="h-3.5 w-3.5 text-indigo-500" />
                      {slot.room}
                    </span>
                  </div>
                </div>
              </div>

              <Badge variant="success" size="sm" dot>
                Active Slot
              </Badge>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
