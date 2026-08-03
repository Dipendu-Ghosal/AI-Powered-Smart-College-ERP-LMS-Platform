"use client";

import React, { useState } from "react";
import {
  Library as LibraryIcon,
  Search,
  BookOpen,
  Clock,
  CheckCircle2,
  Download,
  ExternalLink,
  ShieldCheck,
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

export default function LibraryPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [renewedId, setRenewedId] = useState<string | null>(null);

  const BOOKS = [
    {
      id: "b-01",
      title: "Deep Learning (Adaptive Computation and Machine Learning)",
      authors: "Ian Goodfellow, Yoshua Bengio, Aaron Courville",
      isbn: "978-0262035613",
      copiesAvailable: 4,
      totalCopies: 12,
      location: "Central Library • Rack AI-04",
      cover: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=300&auto=format&fit=crop&q=80",
    },
    {
      id: "b-02",
      title: "Designing Data-Intensive Applications",
      authors: "Martin Kleppmann",
      isbn: "978-1449373320",
      copiesAvailable: 7,
      totalCopies: 15,
      location: "Central Library • Rack SYS-12",
      cover: "https://images.unsplash.com/photo-1532012164546-f432f2e3777a?w=300&auto=format&fit=crop&q=80",
    },
    {
      id: "b-03",
      title: "Compilers: Principles, Techniques, and Tools (Dragon Book)",
      authors: "Alfred V. Aho, Monica S. Lam, Ravi Sethi, Jeffrey D. Ullman",
      isbn: "978-0321486813",
      copiesAvailable: 2,
      totalCopies: 8,
      location: "Central Library • Rack CS-08",
      cover: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=300&auto=format&fit=crop&q=80",
    },
  ];

  const filtered = BOOKS.filter(
    (b) =>
      b.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.authors.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* 1. Header Hero */}
      <div className="relative overflow-hidden rounded-3xl p-6 lg:p-8 bg-gradient-to-r from-cyan-950/80 via-blue-950/70 to-slate-950/90 border border-cyan-500/30 shadow-2xl backdrop-blur-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Badge variant="cyan" size="sm" dot>
              RFID & Digital Catalog Integrated
            </Badge>
          </div>
          <h1 className="text-2xl lg:text-3xl font-extrabold text-white font-heading">
            Central Digital Library & Circulation Desk
          </h1>
          <p className="text-xs text-slate-300">
            Over 65,000+ textbooks, IEEE digital subscriptions, and 1-click book renewals.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Badge variant="success" size="lg" dot>
            <ShieldCheck className="h-4 w-4 mr-1.5" />
            Active Library Dues: ₹0.00 (Clear)
          </Badge>
        </div>
      </div>

      {/* 2. Currently Issued Book Alert */}
      <Card glow className="p-5 bg-gradient-to-r from-cyan-500/10 via-indigo-500/10 to-transparent border-cyan-500/30 shadow-xs">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-2xl bg-cyan-500/15 text-cyan-600 dark:text-cyan-400 font-bold border border-cyan-500/25">
              <BookOpen className="h-6 w-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-foreground font-heading">
                  Deep Learning (Ian Goodfellow)
                </h3>
                <Badge variant="warning" size="sm" dot>Due in 8 Days</Badge>
              </div>
              <p className="text-xs text-muted-foreground mt-0.5 font-mono">
                Barcode: <strong className="text-foreground">LIB-88491</strong> • Issued on Oct 10, 2026
              </p>
            </div>
          </div>

          <Button
            variant="primary"
            size="sm"
            onClick={() => setRenewedId("b-01")}
          >
            {renewedId === "b-01" ? "Renewed +14 Days!" : "Renew Online (+14 Days)"}
          </Button>
        </div>
      </Card>

      {/* 3. Search Catalog */}
      <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-card border border-border/80 shadow-xs">
        <Search className="h-5 w-5 text-muted-foreground ml-2" />
        <input
          type="text"
          placeholder="Search by book title, author, subject, or ISBN..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
        />
      </div>

      {/* 4. Book Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filtered.map((book) => (
          <Card key={book.id} className="overflow-hidden flex flex-col justify-between hover:border-indigo-500/40 transition-all group">
            <div className="p-5 space-y-3">
              <div className="h-40 rounded-2xl overflow-hidden relative border border-border/80">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={book.cover}
                  alt={book.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-2 right-2">
                  <Badge variant={book.copiesAvailable > 0 ? "success" : "danger"} size="sm" dot>
                    {book.copiesAvailable} in Stock
                  </Badge>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-bold text-foreground font-heading line-clamp-1 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">{book.title}</h4>
                <p className="text-xs text-muted-foreground mt-0.5">{book.authors}</p>
                <p className="text-[11px] text-indigo-600 dark:text-indigo-400 font-semibold mt-2 font-mono">{book.location}</p>
              </div>
            </div>

            <div className="p-4 bg-secondary/40 border-t border-border/60 flex items-center justify-between">
              <span className="text-[11px] text-muted-foreground font-mono">ISBN: {book.isbn.split("-")[1]}</span>
              <Button variant="outline" size="sm">
                Reserve Copy
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
