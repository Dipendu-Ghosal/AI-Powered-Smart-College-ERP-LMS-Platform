import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";
import { AuthProvider } from "@/context/AuthContext";
import { CommandPalette } from "@/components/ui/CommandPalette";
import { Providers } from "@/components/Providers";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

export const metadata: Metadata = {
  title: "AI Smart College ERP + LMS | Tier-1 Autonomous Digital Campus",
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
    <html lang="en" className={`${inter.variable} ${plusJakartaSans.variable}`} suppressHydrationWarning>
      <body className="min-h-screen bg-background text-foreground gradient-mesh font-sans antialiased">
        <Providers>
          <ThemeProvider>
            <AuthProvider>
              <CommandPalette />
              {children}
            </AuthProvider>
          </ThemeProvider>
        </Providers>
      </body>
    </html>
  );
}
