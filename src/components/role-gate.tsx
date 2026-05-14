"use client";
import { type ReactNode } from "react";
import { useScope, type Role } from "@/lib/scope";

/**
 * Render children only when the current role matches.
 *   <RoleGate role="admin"><EditButton /></RoleGate>
 * Pass `fallback` for an alternate node (e.g. read-only label).
 */
export function RoleGate({
  role,
  children,
  fallback = null,
}: {
  role: Role | Role[];
  children: ReactNode;
  fallback?: ReactNode;
}) {
  const scope = useScope();
  const allowed = Array.isArray(role) ? role.includes(scope.role) : scope.role === role;
  return <>{allowed ? children : fallback}</>;
}
