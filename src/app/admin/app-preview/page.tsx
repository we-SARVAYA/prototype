"use client";
import Link from "next/link";
import { ArrowUpRight, Smartphone } from "lucide-react";
import { PageHeader } from "@/components/admin/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { SaffronLogo } from "@/components/brand/saffron-logo";
import { Badge } from "@/components/ui/badge";

export default function AppPreviewPage() {
  return (
    <div className="animate-fade-in">
      <PageHeader
        eyebrow="Branded App"
        title="Your customers' view of Saffron House"
        description="Open the full private-label app in a new tab — or review its screens side by side."
        actions={
          <Button asChild size="sm">
            <Link href="/app" target="_blank">
              <Smartphone /> Open app <ArrowUpRight />
            </Link>
          </Button>
        }
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {[
          { t: "Home", d: "Tier progress, today's offers, quick actions." },
          { t: "Loyalty wallet", d: "Points, brand wallet balance, tier ladder." },
          { t: "Offers inbox", d: "Personalized campaigns in one feed." },
          { t: "Order online", d: "Menu, cart, apply points at checkout." },
          { t: "Reserve table", d: "Outlet, date, time — in three taps." },
          { t: "Streak journey", d: "Visible progress on multi-step rewards." },
          { t: "Feedback", d: "Post-visit rating + free-text capture." },
          { t: "Profile", d: "Favourite item, channels, privacy." },
        ].map((s) => (
          <Card key={s.t} className="transition-all hover:-translate-y-0.5 hover:shadow-md">
            <CardContent className="p-5">
              <div className="mb-3 flex aspect-[4/3] items-center justify-center rounded-xl bg-gradient-to-br from-[#FFF6E8] to-[#FDE6C0]">
                <div className="flex flex-col items-center gap-2">
                  <SaffronLogo size="sm" />
                  <Badge variant="accent" className="text-[10px]">{s.t}</Badge>
                </div>
              </div>
              <div className="font-display text-sm font-semibold">{s.t}</div>
              <div className="mt-0.5 text-xs text-muted-foreground">{s.d}</div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
