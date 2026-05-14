"use client";
import { usePathname } from "next/navigation";

export type Role = "admin" | "manager";

export type Scope = {
  role: Role;
  /** null = all outlets (admin); otherwise the outlet the user is locked to */
  outletId: string | null;
  outletName: string | null;
  /** Display name for the topbar role badge */
  roleLabel: string;
  /** Display name for the user — drives avatar initials */
  userName: string;
};

/**
 * Resolves role/outlet scope from the current route. In a real app this would
 * read from the session/JWT — for the prototype, /manager/* implies a
 * single-outlet operator; everything else is brand admin.
 */
export function useScope(): Scope {
  const pathname = usePathname() ?? "";
  if (pathname.startsWith("/manager")) {
    return {
      role: "manager",
      outletId: "o1",
      outletName: "Saffron House Koramangala",
      roleLabel: "Outlet manager",
      userName: "Neha P.",
    };
  }
  return {
    role: "admin",
    outletId: null,
    outletName: null,
    roleLabel: "Brand admin",
    userName: "Aarav K.",
  };
}
