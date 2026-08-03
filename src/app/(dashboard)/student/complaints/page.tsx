"use client";

import React, { useState } from "react";
import {
  LifeBuoy,
  Plus,
  CheckCircle2,
  Clock,
  AlertCircle,
  MessageSquare,
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";

export default function GrievancePage() {
  const [isNewModalOpen, setIsNewModalOpen] = useState(false);
  const [complaintSubmitted, setComplaintSubmitted] = useState(false);

  const COMPLAINTS = [
    {
      id: "TICK-8841",
      title: "Smart Lab 401 Wi-Fi Access Point Frequent Disconnection",
      category: "IT Support",
      status: "RESOLVED",
      createdAt: "Yesterday",
      resolution: "Replaced 5GHz Cisco AP router antenna and verified 300 Mbps bandwidth.",
    },
    {
      id: "TICK-8890",
      title: "Hostel Block A 3rd Floor Water Purifier Filter Service",
      category: "Hostel Maintenance",
      status: "IN_PROGRESS",
      createdAt: "Today 10:00 AM",
      resolution: "Maintenance technician assigned. SLA expected within 4 hours.",
    },
  ];

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* 1. Header */}
      <div className="p-6 rounded-3xl glass-panel border border-rose-500/20 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Badge variant="danger" size="sm">
              SLA Resolution Guaranteed
            </Badge>
          </div>
          <h1 className="text-2xl font-extrabold text-white mt-1">
            Student Grievance & Campus Redressal Portal
          </h1>
          <p className="text-xs text-slate-300">
            Confidential campus ticketing for Academic, Hostel, Wi-Fi, and Administrative issues.
          </p>
        </div>

        <Button
          variant="gradient"
          size="md"
          onClick={() => setIsNewModalOpen(true)}
          leftIcon={<Plus className="h-4 w-4" />}
        >
          Lodge New Grievance
        </Button>
      </div>

      {/* 2. Complaints List */}
      <div className="space-y-4">
        {COMPLAINTS.map((c) => (
          <Card key={c.id} className="p-6 hover:border-indigo-500/40 transition-all space-y-3">
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-bold text-indigo-400">{c.id}</span>
                  <Badge variant="purple" size="sm">{c.category}</Badge>
                </div>
                <h3 className="text-base font-bold text-foreground mt-1">{c.title}</h3>
                <p className="text-xs text-muted-foreground">Reported: {c.createdAt}</p>
              </div>

              <Badge variant={c.status === "RESOLVED" ? "success" : "warning"} size="sm">
                {c.status}
              </Badge>
            </div>

            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700">
              <strong className="text-indigo-600">Action Update: </strong>
              {c.resolution}
            </div>
          </Card>
        ))}
      </div>

      {/* Modal */}
      <Modal
        isOpen={isNewModalOpen}
        onClose={() => setIsNewModalOpen(false)}
        title="Lodge Campus Grievance"
        description="Your complaint will be routed directly to the Dean of Student Affairs"
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setComplaintSubmitted(true);
            setTimeout(() => {
              setComplaintSubmitted(false);
              setIsNewModalOpen(false);
            }, 1200);
          }}
          className="space-y-4"
        >
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700">Category:</label>
            <select className="w-full p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:border-indigo-500 focus:outline-none">
              <option>IT & Smart Classroom Support</option>
              <option>Hostel & Living Amenities</option>
              <option>Academic & Examination Redressal</option>
              <option>Finance & Scholarship Cell</option>
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700">Issue Title:</label>
            <input
              type="text"
              required
              placeholder="Brief summary of the issue..."
              className="w-full p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:border-indigo-500 focus:outline-none placeholder:text-slate-400"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700">Detailed Description:</label>
            <textarea
              rows={4}
              required
              placeholder="Describe the exact location, symptoms, and urgency..."
              className="w-full p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:border-indigo-500 focus:outline-none placeholder:text-slate-400"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <Button variant="outline" size="sm" onClick={() => setIsNewModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="sm">
              {complaintSubmitted ? "Ticket Registered!" : "Submit Grievance Ticket"}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
