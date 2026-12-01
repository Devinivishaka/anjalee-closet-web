"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export type UserRole = "admin" | "cashier" | "inventory_manager";

export interface StaffUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  roleLabel: string;
  branch: string;
}

export const DEMO_STAFF: Record<UserRole, StaffUser> = {
  admin: {
    id: "USR-001",
    name: "Anjalee Perera",
    email: "anjalee@anjaleefashion.lk",
    role: "admin",
    roleLabel: "Store Admin",
    branch: "Colombo Flagship",
  },
  cashier: {
    id: "USR-002",
    name: "Kasun Silva",
    email: "kasun.pos@anjaleefashion.lk",
    role: "cashier",
    roleLabel: "POS Cashier",
    branch: "Colombo Flagship",
  },
  inventory_manager: {
    id: "USR-003",
    name: "Nethmi Fernando",
    email: "nethmi.stock@anjaleefashion.lk",
    role: "inventory_manager",
    roleLabel: "Inventory Manager",
    branch: "Colombo Flagship",
  },
};

interface AuthState {
  user: StaffUser | null;
  isAuthenticated: boolean;
  loginAsRole: (role: UserRole) => void;
  loginWithCredentials: (email: string, role?: UserRole) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: DEMO_STAFF.admin,
      isAuthenticated: true,
      loginAsRole: (role) =>
        set({
          user: DEMO_STAFF[role],
          isAuthenticated: true,
        }),
      loginWithCredentials: (email, role = "admin") => {
        const matched = Object.values(DEMO_STAFF).find(
          (staff) => staff.email.toLowerCase() === email.trim().toLowerCase()
        );
        if (matched) {
          set({ user: matched, isAuthenticated: true });
          return;
        }
        const fallback = DEMO_STAFF[role];
        const derivedName = email
          .split("@")[0]
          .replace(/[._-]+/g, " ")
          .replace(/\b\w/g, (char) => char.toUpperCase());

        set({
          user: {
            ...fallback,
            name: derivedName || fallback.name,
            email: email.trim() || fallback.email,
          },
          isAuthenticated: true,
        });
      },
      logout: () => set({ user: null, isAuthenticated: false }),
    }),
    {
      name: "anjalee-auth-session",
    }
  )
);

