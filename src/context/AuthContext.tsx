"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { useSession, signOut } from "next-auth/react";

export type UserRole = "STUDENT" | "FACULTY" | "HOD" | "ADMIN" | "PLACEMENT_OFFICER" | "LIBRARIAN";

export interface CurrentUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
  rollNumber?: string;
  employeeId?: string;
  department: string;
  departmentCode: string;
  semester?: number;
  batch?: string;
  cgpa?: number;
  credits?: number;
  phone?: string;
}

interface AuthContextType {
  user: CurrentUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  logout: () => Promise<void>;
  refreshSession: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const DEMO_FALLBACK: Record<UserRole, CurrentUser> = {
  STUDENT: {
    id: "user-student-01",
    name: "Student",
    email: "student@campus.edu",
    role: "STUDENT",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    rollNumber: "STU-2023-CSE-042",
    department: "Computer Science & Engineering",
    departmentCode: "CSE",
    semester: 7,
    batch: "2023-2027",
    cgpa: 8.92,
    credits: 116,
    phone: "+91 98765 43210",
  },
  FACULTY: {
    id: "user-faculty-01",
    name: "Dr. Radhika Sen",
    email: "faculty@campus.edu",
    role: "FACULTY",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80",
    employeeId: "FAC-CSE-108",
    department: "Computer Science & Engineering",
    departmentCode: "CSE",
    phone: "+91 98765 11223",
  },
  HOD: {
    id: "user-hod-01",
    name: "Dr. Amitav Roy",
    email: "hod@campus.edu",
    role: "HOD",
    avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&auto=format&fit=crop&q=80",
    employeeId: "HOD-CSE-001",
    department: "Computer Science & Engineering",
    departmentCode: "CSE",
    phone: "+91 98765 33445",
  },
  ADMIN: {
    id: "user-admin-01",
    name: "Principal S. K. Mukherjee",
    email: "admin@campus.edu",
    role: "ADMIN",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    employeeId: "ADM-MAIN-001",
    department: "University Governance",
    departmentCode: "ADMIN",
    phone: "+91 98765 55667",
  },
  PLACEMENT_OFFICER: {
    id: "user-placement-01",
    name: "Prof. Priya Verma",
    email: "placement@campus.edu",
    role: "PLACEMENT_OFFICER",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80",
    employeeId: "TPO-CELL-022",
    department: "Training & Placement Cell",
    departmentCode: "TPO",
    phone: "+91 98765 77889",
  },
  LIBRARIAN: {
    id: "user-librarian-01",
    name: "M. K. Nandi",
    email: "librarian@campus.edu",
    role: "LIBRARIAN",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
    employeeId: "LIB-CENTRAL-007",
    department: "Central Digital Library",
    departmentCode: "LIB",
    phone: "+91 98765 99001",
  },
};

function mapSessionToUser(sessionUser: any): CurrentUser | null {
  if (!sessionUser) return null;

  const role = (sessionUser.role as UserRole) || "STUDENT";
  const fallback = DEMO_FALLBACK[role];

  return {
    id: sessionUser.id,
    name: sessionUser.name || fallback.name,
    email: sessionUser.email || fallback.email,
    role,
    avatar: sessionUser.image || fallback.avatar,
    rollNumber: sessionUser.rollNumber || fallback.rollNumber,
    employeeId: sessionUser.employeeId || fallback.employeeId,
    department: sessionUser.department || fallback.department,
    departmentCode: sessionUser.departmentCode || fallback.departmentCode,
    semester: sessionUser.semester ?? fallback.semester,
    batch: sessionUser.batch || fallback.batch,
    cgpa: sessionUser.cgpa ?? fallback.cgpa,
    credits: sessionUser.credits ?? fallback.credits,
    phone: sessionUser.phone || fallback.phone,
  };
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const { data: session, status, update } = useSession();
  const [user, setUser] = useState<CurrentUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (status === "loading") return;

    if (session?.user) {
      setUser(mapSessionToUser(session.user));
    } else {
      setUser(null);
    }
    setIsLoading(false);
  }, [session, status]);

  const logout = async () => {
    await signOut({ callbackUrl: "/auth/signin" });
  };

  const refreshSession = async () => {
    await update();
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: status === "authenticated",
        isLoading: isLoading || status === "loading",
        logout,
        refreshSession,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}