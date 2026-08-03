"use client";

import React, { useState } from "react";
import {
  DollarSign,
  CreditCard,
  Download,
  CheckCircle2,
  Clock,
  ShieldCheck,
  QrCode,
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";

export default function FeesPage() {
  const [isPayModalOpen, setIsPayModalOpen] = useState(false);
  const [paymentDone, setPaymentDone] = useState(false);

  const FEE_ITEMS = [
    { title: "Tuition & Academic Instruction Fee", amount: 48000 },
    { title: "High-Performance GPU Computing Lab & Internet", amount: 8500 },
    { title: "University Examination & Assessment Fee", amount: 3500 },
    { title: "Digital Library & Journal Subscriptions", amount: 2500 },
  ];

  const totalAmount = FEE_ITEMS.reduce((a, b) => a + b.amount, 0);

  const handlePay = () => {
    setPaymentDone(true);
    setTimeout(() => {
      setIsPayModalOpen(false);
    }, 1800);
  };

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* 1. Header Hero */}
      <div className="relative overflow-hidden rounded-3xl p-6 lg:p-8 bg-gradient-to-r from-emerald-950/80 via-teal-950/70 to-slate-950/90 border border-emerald-500/30 shadow-2xl backdrop-blur-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Badge variant="warning" size="sm" dot>
              Odd Semester AY 2026-27
            </Badge>
          </div>
          <h1 className="text-2xl lg:text-3xl font-extrabold text-white font-heading">
            University Fee Portal & Online Payment Gateway
          </h1>
          <p className="text-xs text-slate-300">
            Instant online fee clearance, Razorpay/UPI gateway integration, and GST tax receipts.
          </p>
        </div>

        <Button
          variant="gradient"
          size="md"
          onClick={() => setIsPayModalOpen(true)}
          leftIcon={<CreditCard className="h-4 w-4" />}
        >
          Pay Semester Fee (₹62,500)
        </Button>
      </div>

      {/* 2. Current Outstanding Fee Card */}
      <Card glow className="p-6 space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-border/60">
          <div>
            <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 font-mono">Semester 7 B.Tech (CSE)</span>
            <h3 className="text-lg font-bold text-foreground font-heading">Tuition & Institutional Fee Breakdown</h3>
            <p className="text-xs text-muted-foreground">Due Date: <strong className="text-foreground">November 15, 2026</strong></p>
          </div>

          <div className="text-left sm:text-right">
            <span className="text-xs text-muted-foreground font-medium">Total Payable</span>
            <p className="text-3xl font-extrabold text-emerald-600 dark:text-emerald-400 font-mono">₹{totalAmount.toLocaleString()}</p>
          </div>
        </div>

        <div className="space-y-2.5">
          {FEE_ITEMS.map((item, idx) => (
            <div key={idx} className="flex items-center justify-between p-3.5 rounded-2xl bg-secondary/40 border border-border/80 text-xs">
              <span className="font-semibold text-foreground">{item.title}</span>
              <span className="font-mono font-bold text-foreground">₹{item.amount.toLocaleString()}</span>
            </div>
          ))}
        </div>
      </Card>

      {/* 3. Past Transaction Receipts */}
      <Card>
        <CardHeader>
          <CardTitle>Previous Payment Invoices & Receipts</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-secondary/40 border border-border/80">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/25">
                <CheckCircle2 className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-foreground font-heading">Semester 6 Tuition Fee Clearance</h4>
                <p className="text-[11px] text-muted-foreground font-mono">Txn ID: TXN-99824 • Paid on March 04, 2026</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <span className="text-xs font-bold text-foreground font-mono">₹58,000.00</span>
              <Button variant="outline" size="sm" leftIcon={<Download className="h-3.5 w-3.5" />}>
                Download GST Receipt
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Payment Gateway Modal */}
      <Modal
        isOpen={isPayModalOpen}
        onClose={() => setIsPayModalOpen(false)}
        title="Secure Payment Gateway"
        description="Encrypted 256-bit University Payment Checkout"
      >
        <div className="space-y-6 text-center">
          {paymentDone ? (
            <div className="space-y-2 py-6 animate-fade-in">
              <div className="h-16 w-16 rounded-full bg-emerald-500/20 text-emerald-500 flex items-center justify-center mx-auto">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <h3 className="text-lg font-bold text-foreground font-heading">Payment Completed Successfully!</h3>
              <p className="text-xs text-muted-foreground font-mono">Transaction ID: TXN-{Date.now()}</p>
            </div>
          ) : (
            <>
              <div className="p-4 rounded-2xl bg-secondary/60 border border-border space-y-1.5">
                <span className="text-xs text-muted-foreground font-medium">Amount to Pay</span>
                <p className="text-3xl font-extrabold text-emerald-600 dark:text-emerald-400 font-mono">₹62,500.00</p>
                <p className="text-[11px] text-indigo-600 dark:text-indigo-400 font-semibold font-mono">Student • STU-2023-CSE-042</p>
              </div>

              <div className="p-4 bg-white max-w-[180px] mx-auto rounded-2xl shadow-xl border border-border/40">
                <QrCode className="h-36 w-36 text-slate-900 mx-auto" />
                <p className="text-[10px] text-slate-800 font-bold mt-1">Scan via any UPI App</p>
              </div>

              <div className="flex items-center justify-center gap-3">
                <Button variant="outline" size="sm" onClick={() => setIsPayModalOpen(false)}>
                  Cancel
                </Button>
                <Button variant="gradient" size="md" onClick={handlePay}>
                  Simulate Successful Payment
                </Button>
              </div>
            </>
          )}
        </div>
      </Modal>
    </div>
  );
}
