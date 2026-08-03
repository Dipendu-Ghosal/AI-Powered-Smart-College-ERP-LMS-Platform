"use client";

import React, { useState } from "react";
import {
  Building,
  Utensils,
  Key,
  ShieldCheck,
  Plus,
  Clock,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Tabs } from "@/components/ui/Tabs";

export default function HostelPage() {
  const [activeTab, setActiveTab] = useState("menu");
  const [gatePassSubmitted, setGatePassSubmitted] = useState(false);

  const MESS_MENU = [
    { day: "Monday", breakfast: "Poha, Boiled Eggs / Banana, Tea/Coffee", lunch: "Paneer Butter Masala, Dal Makhani, Rice, Roti, Salad", snacks: "Samosa & Chai", dinner: "Chicken Curry / Kadhai Paneer, Jeera Rice, Gulab Jamun" },
    { day: "Tuesday", breakfast: "Idli Sambhar, Coconut Chutney, Tea", lunch: "Rajma Chawal, Aloo Gobhi, Curd, Chapati", snacks: "Biscuits & Tea", dinner: "Egg Curry / Shahi Paneer, Tawa Roti, Rice, Kheer" },
    { day: "Wednesday", breakfast: "Aloo Paratha, Butter, Dahi, Tea", lunch: "Chole Bhature, Veg Pulao, Raita", snacks: "Veg Cutlet & Coffee", dinner: "Fish Curry / Palak Paneer, Steam Rice, Dal Fry" },
  ];

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* 1. Header Hero */}
      <div className="relative overflow-hidden rounded-3xl p-6 lg:p-8 bg-gradient-to-r from-amber-950/80 via-orange-950/70 to-slate-950/90 border border-amber-500/30 shadow-2xl backdrop-blur-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Badge variant="purple" size="sm" dot>
              Campus Residence
            </Badge>
          </div>
          <h1 className="text-2xl lg:text-3xl font-extrabold text-white font-heading">
            Hostel & Campus Living Portal
          </h1>
          <p className="text-xs text-slate-300">
            Room allocation, daily nutritious mess menu, digital gate passes, and room maintenance.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Badge variant="success" size="lg" dot>
            <Building className="h-4 w-4 mr-1.5" />
            Allocated: Block A • Room 304-B
          </Badge>
        </div>
      </div>

      {/* 2. Room Overview Card */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-5">
          <span className="text-xs text-muted-foreground uppercase font-bold font-mono">Room & Bed</span>
          <h3 className="text-xl font-bold text-foreground mt-1 font-heading">Room 304-B (Bed 2)</h3>
          <p className="text-xs text-muted-foreground mt-0.5 font-mono">Block A (Boys Hostel)</p>
        </Card>

        <Card className="p-5">
          <span className="text-xs text-muted-foreground uppercase font-bold font-mono">Hostel Warden</span>
          <h3 className="text-xl font-bold text-foreground mt-1 font-heading">Dr. M. K. Sharma</h3>
          <p className="text-xs text-indigo-600 dark:text-indigo-400 mt-0.5 font-mono">+91 98765 00112</p>
        </Card>

        <Card className="p-5">
          <span className="text-xs text-muted-foreground uppercase font-bold font-mono">Digital Gate Pass Status</span>
          <h3 className="text-xl font-bold text-emerald-600 dark:text-emerald-400 mt-1 font-heading">Authorized Active</h3>
          <p className="text-xs text-muted-foreground mt-0.5 font-mono">In-time: 09:30 PM Daily</p>
        </Card>
      </div>

      {/* 3. Tabs for Mess & Gate Pass */}
      <Tabs
        tabs={[
          { id: "menu", label: "Weekly Mess Menu", icon: <Utensils className="h-4 w-4" /> },
          { id: "gatepass", label: "Request Gate Outpass", icon: <Key className="h-4 w-4" /> },
        ]}
        activeTab={activeTab}
        onChange={setActiveTab}
      />

      {activeTab === "menu" ? (
        <Card className="p-6 space-y-4">
          <h3 className="text-base font-bold text-foreground font-heading">Nutritious Daily Mess Schedule</h3>
          <div className="space-y-3">
            {MESS_MENU.map((m, idx) => (
              <div key={idx} className="p-4 rounded-2xl bg-secondary/40 border border-border/80 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-indigo-600 dark:text-indigo-400 font-heading">{m.day}</span>
                  <Badge variant="default" size="sm" dot>FSSAI Certified</Badge>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs pt-1">
                  <div>
                    <span className="text-muted-foreground block font-semibold">Breakfast (7:30 - 9:00 AM)</span>
                    <span className="text-foreground mt-0.5 block font-medium">{m.breakfast}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground block font-semibold">Lunch (12:30 - 2:00 PM)</span>
                    <span className="text-foreground mt-0.5 block font-medium">{m.lunch}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground block font-semibold">Snacks (5:00 - 6:00 PM)</span>
                    <span className="text-foreground mt-0.5 block font-medium">{m.snacks}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground block font-semibold">Dinner (8:00 - 9:30 PM)</span>
                    <span className="text-foreground mt-0.5 block font-medium">{m.dinner}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      ) : (
        <Card className="p-6 space-y-4">
          <h3 className="text-base font-bold text-foreground font-heading">Digital Campus Outpass Request</h3>
          <p className="text-xs text-muted-foreground">
            Outpass automatically notifies parents via SMS/WhatsApp for verification before hostel security gate clearance.
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              setGatePassSubmitted(true);
            }}
            className="space-y-4 max-w-lg"
          >
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-foreground">Reason for Leaving Campus:</label>
              <input
                type="text"
                required
                placeholder="e.g. Hackathon travel to IIT Kharagpur / Weekend home visit"
                className="w-full p-3 rounded-2xl bg-secondary/60 border border-border text-xs text-foreground focus:border-indigo-500 focus:outline-none placeholder:text-muted-foreground"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-foreground">Exit Time:</label>
                <input
                  type="datetime-local"
                  required
                  className="w-full p-3 rounded-2xl bg-secondary/60 border border-border text-xs text-foreground focus:border-indigo-500 focus:outline-none"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-foreground">Expected Return:</label>
                <input
                  type="datetime-local"
                  required
                  className="w-full p-3 rounded-2xl bg-secondary/60 border border-border text-xs text-foreground focus:border-indigo-500 focus:outline-none"
                />
              </div>
            </div>

            <Button type="submit" variant="gradient" size="md">
              {gatePassSubmitted ? "Outpass Approved by Warden!" : "Request Digital Gate Pass"}
            </Button>
          </form>
        </Card>
      )}
    </div>
  );
}
