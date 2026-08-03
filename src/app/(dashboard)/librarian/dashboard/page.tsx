"use client";

import React, { useState } from "react";
import {
  Library as LibraryIcon,
  BookOpen,
  Users,
  DollarSign,
  Search,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { StatCard } from "@/components/ui/StatCard";

export default function LibrarianDashboardPage() {
  const [barcodeInput, setBarcodeInput] = useState("");
  const [scannedMessage, setScannedMessage] = useState<string | null>(null);

  const handleScan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!barcodeInput) return;
    setScannedMessage(`Book [${barcodeInput}] verified & returned to circulation catalog.`);
    setBarcodeInput("");
    setTimeout(() => setScannedMessage(null), 3000);
  };

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* 1. Header */}
      <div className="p-6 rounded-3xl glass-panel border border-cyan-500/20 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Badge variant="purple" size="sm">
              Circulation Desk • Chief Librarian M. K. Nandi
            </Badge>
          </div>
          <h1 className="text-2xl font-extrabold text-white mt-1">
            Central Library Circulation & Catalog Console
          </h1>
          <p className="text-xs text-slate-300">
            RFID gate integration, automated overdue alerts, and book return scanner.
          </p>
        </div>
      </div>

      {/* 2. Top Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <StatCard
          title="Total Catalog Volumes"
          value="65,420"
          subtitle="Textbooks & Periodicals"
          icon={<BookOpen className="h-5 w-5 text-indigo-400" />}
        />
        <StatCard
          title="Books Currently Issued"
          value="1,840"
          subtitle="Circulating with students"
          icon={<LibraryIcon className="h-5 w-5 text-cyan-400" />}
          badgeColor="from-cyan-500/20 to-blue-500/20 border-cyan-500/30 text-cyan-400"
        />
        <StatCard
          title="Overdue Notices"
          value="14 Books"
          subtitle="Automated SMS sent"
          icon={<AlertTriangle className="h-5 w-5 text-amber-400" />}
          badgeColor="from-amber-500/20 to-orange-500/20 border-amber-500/30 text-amber-400"
        />
        <StatCard
          title="Fine Collections (MTD)"
          value="₹1,240"
          subtitle="Collected via UPI Gateway"
          icon={<DollarSign className="h-5 w-5 text-emerald-400" />}
          badgeColor="from-emerald-500/20 to-teal-500/20 border-emerald-500/30 text-emerald-400"
        />
      </div>

      {/* 3. Quick Barcode Return Scanner */}
      <Card className="p-6 space-y-4 max-w-xl">
        <h3 className="text-base font-bold text-foreground">Rapid RFID / Barcode Return Desk</h3>
        <form onSubmit={handleScan} className="flex items-center gap-2">
          <input
            type="text"
            placeholder="Scan or type barcode (e.g. LIB-88491)..."
            value={barcodeInput}
            onChange={(e) => setBarcodeInput(e.target.value)}
            className="flex-1 p-3 rounded-xl bg-secondary/80 border border-border text-xs text-foreground focus:border-indigo-500 focus:outline-none"
          />
          <Button type="submit" variant="primary" size="md">
            Scan & Return
          </Button>
        </form>
        {scannedMessage && (
          <div className="p-3 rounded-xl bg-emerald-950/40 border border-emerald-500/30 text-xs text-emerald-300 flex items-center gap-2 animate-fade-in">
            <CheckCircle2 className="h-4 w-4 text-emerald-400" />
            {scannedMessage}
          </div>
        )}
      </Card>
    </div>
  );
}
