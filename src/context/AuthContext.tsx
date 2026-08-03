"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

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

export const DEMO_PROFILES: Record<UserRole, CurrentUser> = {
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

interface AuthContextType {
  user: CurrentUser;
  switchRole: (role: UserRole) => void;
  isAuthenticated: boolean;
  logout: () => void;
  loginAs: (role: UserRole) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [currentRole, setCurrentRole] = useState<UserRole>("STUDENT");
  const [user, setUser] = useState<CurrentUser>(DEMO_PROFILES.STUDENT);

  useEffect(() => {
    const savedRole = localStorage.getItem("smart-active-role") as UserRole | null;
    if (savedRole && DEMO_PROFILES[savedRole]) {
      setCurrentRole(savedRole);
      setUser(DEMO_PROFILES[savedRole]);
    }
  }, []);

  const switchRole = (newRole: UserRole) => {
    setCurrentRole(newRole);
    setUser(DEMO_PROFILES[newRole]);
    localStorage.setItem("smart-active-role", newRole);
  };

  const loginAs = (role: UserRole) => {
    switchRole(role);
  };

  const logout = () => {
    switchRole("STUDENT");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        switchRole,
        isAuthenticated: true,
        logout,
        loginAs,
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
