"use client";

import * as React from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, LayoutDashboard, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { FudrLogo } from "@/components/brand/fudr-logo";

function SuccessContent() {
  const params = useSearchParams();
  const userId = params.get("userId") ?? "";
  const restaurantId = params.get("restaurantId") ?? "";
  const branchId = params.get("branchId") ?? "";
  const restaurantName = params.get("restaurant") ?? "your restaurant";

  return (
    <Card className="p-10 text-center">
      <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-success/15 text-success">
        <CheckCircle2 className="h-7 w-7" />
      </div>
      <h1 className="mt-5 font-display text-2xl font-bold">You&apos;re all set</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        We&apos;ve created your owner account and onboarded{" "}
        <span className="font-medium text-foreground">{restaurantName}</span> with its first branch.
      </p>

      {(userId || restaurantId || branchId) && (
        <div className="mt-6 rounded-lg border bg-secondary/40 p-4 text-left text-xs">
          <div className="grid grid-cols-2 gap-2">
            {userId && (
              <>
                <span className="text-muted-foreground">User ID</span>
                <span className="break-all font-mono">{userId}</span>
              </>
            )}
            {restaurantId && (
              <>
                <span className="text-muted-foreground">Restaurant ID</span>
                <span className="break-all font-mono">{restaurantId}</span>
              </>
            )}
            {branchId && (
              <>
                <span className="text-muted-foreground">Branch ID</span>
                <span className="break-all font-mono">{branchId}</span>
              </>
            )}
          </div>
        </div>
      )}

      <div className="mt-6 grid gap-2 sm:grid-cols-2">
        <Button asChild>
          <Link href="/admin">
            <LayoutDashboard className="h-4 w-4" />
            Open Admin Console
          </Link>
        </Button>
        <Button variant="outline" asChild>
          <Link href="/app">
            <Smartphone className="h-4 w-4" />
            Preview customer app
          </Link>
        </Button>
      </div>

      <p className="mt-5 text-xs text-muted-foreground">
        Already have an account?{" "}
        <Link href="/login" className="text-primary hover:underline">
          Sign in
        </Link>
      </p>
    </Card>
  );
}

export default function OnboardingSuccessPage() {
  return (
    <div className="min-h-screen bg-warm-gradient">
      <header className="container flex h-16 items-center">
        <FudrLogo />
      </header>
      <div className="container max-w-xl pt-12">
        <React.Suspense fallback={<Card className="p-10 text-center text-sm text-muted-foreground">Loading…</Card>}>
          <SuccessContent />
        </React.Suspense>
      </div>
    </div>
  );
}
