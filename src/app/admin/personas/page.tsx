"use client";
import { ArrowRight, Sparkles, Users } from "lucide-react";
import { PageHeader } from "@/components/admin/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { personas, kpis } from "@/lib/mock-data";
import { cn, formatCompact, formatINR } from "@/lib/utils";
import Link from "next/link";

export default function PersonasPage() {
  const total = personas.reduce((s, p) => s + p.count, 0);
  return (
    <div className="animate-fade-in">
      <PageHeader
        eyebrow="Personas"
        title="RFM-based segments of your guest base"
        description="Every member is scored on Recency, Frequency, and Monetary value — we group them into personas so your campaigns always land."
      />

      {/* RFM explainer */}
      <Card className="mb-6">
        <CardContent className="flex flex-col items-center gap-4 p-5 md:flex-row md:justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
              <Sparkles className="h-3.5 w-3.5" /> How it works
            </div>
            <div className="mt-1.5 font-display text-base font-semibold">
              R × F × M → 6 actionable personas
            </div>
            <div className="mt-1 max-w-xl text-xs text-muted-foreground">
              We score every customer 1–5 on how <b>Recently</b> they visited, how <b>Frequently</b> they visit, and
              how much they spend. Scores are refreshed daily across all your POS data.
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3 text-center">
            {[
              { k: "R", label: "Recency" },
              { k: "F", label: "Frequency" },
              { k: "M", label: "Monetary" },
            ].map((x) => (
              <div key={x.k} className="min-w-[88px] rounded-lg bg-secondary/40 px-4 py-3">
                <div className="font-display text-2xl font-bold text-primary">{x.k}</div>
                <div className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                  {x.label}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Persona cards */}
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {personas.map((p) => {
          const share = Math.round((p.count / total) * 100);
          return (
            <Card key={p.id} className="group overflow-hidden transition-all hover:-translate-y-0.5 hover:shadow-md">
              <div className={cn("h-1.5 w-full", p.color)} />
              <CardContent className="p-5">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className={cn("grid h-9 w-9 place-items-center rounded-lg text-white", p.color)}>
                      <Users className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="font-display text-base font-semibold">{p.name}</div>
                      <div className="text-[11px] uppercase tracking-wider text-muted-foreground">
                        RFM {p.rfm}
                      </div>
                    </div>
                  </div>
                  <Badge variant="outline">{share}%</Badge>
                </div>
                <div className="mt-3 text-xs text-muted-foreground">{p.description}</div>
                <div className="mt-4 grid grid-cols-2 gap-2 rounded-lg bg-secondary/40 p-3 text-center">
                  <div>
                    <div className="font-display text-sm font-bold">{formatCompact(p.count)}</div>
                    <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Members</div>
                  </div>
                  <div>
                    <div className="font-display text-sm font-bold">{formatINR(p.spend)}</div>
                    <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Avg. spend</div>
                  </div>
                </div>
                <div className="mt-4 flex gap-2">
                  <Button variant="outline" size="sm" className="flex-1" asChild>
                    <Link href={`/admin/customers?persona=${p.id}`}>
                      View members
                    </Link>
                  </Button>
                  <Button size="sm" className="flex-1" asChild>
                    <Link href="/admin/campaigns">
                      Target <ArrowRight className="ml-1 h-3.5 w-3.5" />
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="mt-6 rounded-2xl border bg-card p-5">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
          <Sparkles className="h-3.5 w-3.5" /> Smart segments
        </div>
        <div className="mt-1 text-sm font-semibold">
          Dynamic segments, refreshed nightly from {formatCompact(kpis.activeMembers)} active members.
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {["High-margin champions", "Weekday-only regulars", "First-visit within 7 days", "Birthday next 30 days", "Has lapsed, was Gold", "Ordered biryani 3× this month"].map((t) => (
            <Badge key={t} variant="secondary" className="font-normal">
              {t}
            </Badge>
          ))}
          <Button variant="ghost" size="sm">+ Create segment</Button>
        </div>
      </div>
    </div>
  );
}
