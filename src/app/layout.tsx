import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";
import { AuthProvider } from "@/context/AuthContext";
import { CommandPalette } from "@/components/ui/CommandPalette";

export const metadata: Metadata = {
  title: "AI Smart College ERP + LMS | Next-Gen Digital Campus",
  description:
    "An AI-First Academic Ecosystem for Engineering & Higher Education with 14 Gemini-powered Agents, LMS, Placement Portal, Attendance, Digital Library, and Smart ERP Workflows.",
  keywords: ["College ERP", "LMS", "AI Tutor", "Student Dashboard", "Next.js", "Gemini AI", "Smart Campus"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-background text-foreground gradient-mesh font-sans antialiased">
        <ThemeProvider>
          <AuthProvider>
            <CommandPalette />
            {children}
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
