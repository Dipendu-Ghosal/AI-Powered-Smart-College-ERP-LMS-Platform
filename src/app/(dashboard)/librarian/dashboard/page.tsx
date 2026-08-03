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
  Barcode,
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
      {/* 1. Header Hero */}
      <div className="relative overflow-hidden rounded-3xl p-6 lg:p-8 bg-gradient-to-r from-cyan-950/80 via-blue-950/70 to-slate-950/90 border border-cyan-500/30 shadow-2xl backdrop-blur-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Badge variant="cyan" size="sm" dot>
              Circulation Desk • Chief Librarian M. K. Nandi
            </Badge>
          </div>
          <h1 className="text-2xl lg:text-3xl font-extrabold text-white font-heading">
            Central Library Circulation & Catalog Console
          </h1>
          <p className="text-xs text-slate-300">
            RFID gate integration, automated overdue alerts, and rapid book return scanner.
          </p>
        </div>
      </div>

      {/* 2. Top Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <StatCard
          title="Total Catalog Volumes"
          value="65,420"
          subtitle="Textbooks & Periodicals"
          icon={<BookOpen className="h-5 w-5 text-indigo-500" />}
          badgeColor="from-indigo-500/15 to-purple-500/15 border-indigo-500/25 text-indigo-600 dark:text-indigo-400"
        />
        <StatCard
          title="Books Currently Issued"
          value="1,840"
          subtitle="Circulating with students"
          icon={<LibraryIcon className="h-5 w-5 text-cyan-500" />}
          badgeColor="from-cyan-500/15 to-blue-500/15 border-cyan-500/25 text-cyan-600 dark:text-cyan-400"
        />
        <StatCard
          title="Overdue Notices"
          value="14 Books"
          subtitle="Automated SMS sent"
          icon={<AlertTriangle className="h-5 w-5 text-amber-500" />}
          badgeColor="from-amber-500/15 to-orange-500/15 border-amber-500/25 text-amber-600 dark:text-amber-400"
        />
        <StatCard
          title="Fine Collections (MTD)"
          value="₹1,240"
          subtitle="Collected via UPI Gateway"
          icon={<DollarSign className="h-5 w-5 text-emerald-500" />}
          badgeColor="from-emerald-500/15 to-teal-500/15 border-emerald-500/25 text-emerald-600 dark:text-emerald-400"
        />
      </div>

      {/* 3. Quick Barcode Return Scanner */}
      <Card className="p-6 space-y-4 max-w-xl">
        <div className="flex items-center gap-2">
          <Barcode className="h-5 w-5 text-cyan-500" />
          <h3 className="text-base font-bold text-foreground font-heading">Rapid RFID / Barcode Return Desk</h3>
        </div>
        <form onSubmit={handleScan} className="flex items-center gap-3">
          <input
            type="text"
            placeholder="Scan or type barcode (e.g. LIB-88491)..."
            value={barcodeInput}
            onChange={(e) => setBarcodeInput(e.target.value)}
            className="flex-1 p-3 rounded-2xl bg-secondary/60 border border-border text-xs text-foreground placeholder:text-muted-foreground focus:border-indigo-500 focus:outline-none"
          />
          <Button type="submit" variant="gradient" size="md">
            Scan & Return
          </Button>
        </form>
        {scannedMessage && (
          <div className="p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/25 text-xs text-emerald-700 dark:text-emerald-300 flex items-center gap-2 animate-fade-in font-medium">
            <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
            {scannedMessage}
          </div>
        )}
      </Card>
    </div>
  );
}
