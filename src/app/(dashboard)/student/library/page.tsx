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
      {/* 1. Header */}
      <div className="p-6 rounded-3xl glass-panel border border-cyan-500/20 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Badge variant="purple" size="sm">
              RFID & Digital Catalog Integrated
            </Badge>
          </div>
          <h1 className="text-2xl font-extrabold text-white mt-1">
            Central Digital Library & Circulation Desk
          </h1>
          <p className="text-xs text-slate-300">
            Over 65,000+ textbooks, IEEE digital subscriptions, and 1-click book renewals.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Badge variant="success" size="lg">
            <ShieldCheck className="h-4 w-4 mr-1.5" />
            Active Library Dues: ₹0.00 (Clear)
          </Badge>
        </div>
      </div>

      {/* 2. Currently Issued Book Alert */}
      <Card className="p-5 bg-gradient-to-r from-cyan-50 to-indigo-50 border border-cyan-200/80 shadow-xs">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-2xl bg-cyan-100/80 text-cyan-800 font-bold border border-cyan-200">
              <BookOpen className="h-6 w-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-slate-900">
                  Deep Learning (Ian Goodfellow)
                </h3>
                <Badge variant="warning" size="sm">Due in 8 Days</Badge>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                Barcode: <strong>LIB-88491</strong> • Issued on Oct 10, 2026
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
      <div className="flex items-center gap-3 p-3 rounded-2xl bg-white border border-slate-200 shadow-xs">
        <Search className="h-5 w-5 text-slate-400 ml-2" />
        <input
          type="text"
          placeholder="Search by book title, author, subject, or ISBN..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
        />
      </div>

      {/* 4. Book Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filtered.map((book) => (
          <Card key={book.id} className="overflow-hidden flex flex-col justify-between hover:border-indigo-300 transition-all bg-white border border-slate-200 shadow-sm">
            <div className="p-5 space-y-3">
              <div className="h-40 rounded-xl overflow-hidden relative border border-slate-200">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={book.cover}
                  alt={book.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-2 right-2">
                  <Badge variant={book.copiesAvailable > 0 ? "success" : "danger"} size="sm">
                    {book.copiesAvailable} in Stock
                  </Badge>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-bold text-slate-900 line-clamp-1">{book.title}</h4>
                <p className="text-xs text-slate-500 mt-0.5">{book.authors}</p>
                <p className="text-[11px] text-indigo-600 font-semibold mt-2">{book.location}</p>
              </div>
            </div>

            <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
              <span className="text-[11px] text-slate-500">ISBN: {book.isbn.split("-")[1]}</span>
              <Button variant="outline" size="sm">
                Reserve Physical Copy
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
