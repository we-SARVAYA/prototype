"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Headphones, Home, LayoutDashboard, Smartphone } from "lucide-react";
import { cn } from "@/lib/utils";

export function ViewSwitcher() {
  const pathname = usePathname();
  if (!pathname) return null;
  if (pathname === "/") return null;

  return (
    <div className="fixed bottom-4 left-1/2 z-50 -translate-x-1/2">
      <div className="flex items-center gap-1 rounded-full border border-border bg-background/95 p-1.5 shadow-lg backdrop-blur-md">
        <Link
          href="/"
          className={cn(
            "flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted",
          )}
          aria-label="Home"
        >
          <Home className="h-4 w-4" />
        </Link>
        <Link
          href="/admin"
          className={cn(
            "flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors",
            pathname.startsWith("/admin")
              ? "bg-primary text-primary-foreground shadow-sm"
              : "text-muted-foreground hover:bg-muted",
          )}
        >
          <LayoutDashboard className="h-3.5 w-3.5" />
          Admin
        </Link>
        <Link
          href="/manager"
          className={cn(
            "flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors",
            pathname.startsWith("/manager")
              ? "bg-primary text-primary-foreground shadow-sm"
              : "text-muted-foreground hover:bg-muted",
          )}
        >
          <Headphones className="h-3.5 w-3.5" />
          Manager
        </Link>
        <Link
          href="/app"
          className={cn(
            "flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors",
            pathname.startsWith("/app")
              ? "bg-primary text-primary-foreground shadow-sm"
              : "text-muted-foreground hover:bg-muted",
          )}
        >
          <Smartphone className="h-3.5 w-3.5" />
          Customer App
        </Link>
      </div>
    </div>
  );
}
