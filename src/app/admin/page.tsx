"use client";
import {
  Area,
  AreaChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Bar,
  BarChart,
} from "recharts";
import {
  ArrowDownRight,
  ArrowUpRight,
  Download,
  FilterIcon,
  Gift,
  MessageSquareHeart,
  Send,
  TrendingUp,
  Users,
  Wallet,
} from "lucide-react";
import { PageHeader } from "@/components/admin/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Sparkline } from "@/components/sparkline";
import { channelsMix, feedbackStream, kpis, personas, visitsTrend } from "@/lib/mock-data";
import { formatCompact, formatINR } from "@/lib/utils";

const kpiCards = [
  {
    label: "Active members",
    value: formatCompact(kpis.activeMembers),
    delta: kpis.activeMembersDelta,
    icon: Users,
    trend: [120, 132, 128, 140, 155, 168, 184],
  },
  {
    label: "Visits this month",
    value: formatCompact(kpis.visitsThisMonth),
    delta: kpis.visitsDelta,
    icon: TrendingUp,
    trend: [72, 84, 79, 88, 92, 96, 96.4],
  },
  {
    label: "Campaign ROI",
    value: `${kpis.campaignROI}×`,
    delta: 14.1,
    icon: Send,
    trend: [2.1, 2.6, 2.8, 3.1, 3.5, 4.0, 4.3],
  },
  {
    label: "Wallet outstanding",
    value: formatINR(kpis.wallet.outstanding),
    delta: 9.4,
    icon: Wallet,
    trend: [6, 7, 8, 9, 10, 11, 11.2],
  },
];

const channelPalette = [
  "hsl(16 82% 48%)",
  "hsl(36 90% 56%)",
  "hsl(340 70% 50%)",
  "hsl(210 70% 50%)",
  "hsl(152 58% 45%)",
];

export default function AdminInsightsPage() {
  return (
    <div className="animate-fade-in">
      <PageHeader
        eyebrow="Insights"
        title="How Saffron House is performing today"
        description="Real-time view of members, visits, revenue impact, and campaign ROI across all 18 outlets."
        actions={
          <>
            <Button variant="outline" size="sm">
              <FilterIcon /> Last 6 months
            </Button>
            <Button size="sm">
              <Download /> Export report
            </Button>
          </>
        }
      />

      {/* KPI row */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {kpiCards.map((k) => (
          <Card key={k.label} className="relative overflow-hidden">
            <CardContent className="p-5">
              <div className="flex items-start justify-between">
                <div className="grid h-9 w-9 place-items-center rounded-lg bg-primary/10 text-primary">
                  <k.icon className="h-4.5 w-4.5" />
                </div>
                <Badge variant={k.delta >= 0 ? "success" : "destructive"} className="text-[10px]">
                  {k.delta >= 0 ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                  {Math.abs(k.delta)}%
                </Badge>
              </div>
              <div className="mt-4 font-display text-2xl font-bold">{k.value}</div>
              <div className="mt-1 text-xs text-muted-foreground">{k.label}</div>
              <div className="mt-3">
                <Sparkline data={k.trend} width={200} height={32} />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main chart + channel mix */}
      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex-row items-start justify-between space-y-0">
            <div>
              <CardTitle>Visits & revenue</CardTitle>
              <CardDescription>Last 6 months across all outlets</CardDescription>
            </div>
            <div className="flex items-center gap-4 text-xs">
              <span className="flex items-center gap-1.5">
                <span className="inline-block h-2 w-2 rounded-full bg-primary" /> Visits
              </span>
              <span className="flex items-center gap-1.5">
                <span className="inline-block h-2 w-2 rounded-full bg-accent" /> Revenue
              </span>
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-72 w-full">
              <ResponsiveContainer>
                <AreaChart data={visitsTrend}>
                  <defs>
                    <linearGradient id="visitsFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="hsl(16 82% 48%)" stopOpacity={0.4} />
                      <stop offset="100%" stopColor="hsl(16 82% 48%)" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="revFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="hsl(36 90% 56%)" stopOpacity={0.4} />
                      <stop offset="100%" stopColor="hsl(36 90% 56%)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                  <XAxis dataKey="m" tickLine={false} axisLine={false} tick={{ fontSize: 11 }} />
                  <YAxis yAxisId="v" tickLine={false} axisLine={false} tick={{ fontSize: 11 }} />
                  <YAxis yAxisId="r" orientation="right" tickLine={false} axisLine={false} tick={{ fontSize: 11 }} tickFormatter={(v) => `₹${Math.round(v / 1_000_000)}M`} />
                  <Tooltip
                    cursor={{ stroke: "hsl(var(--border))" }}
                    contentStyle={{
                      borderRadius: 8,
                      border: "1px solid hsl(var(--border))",
                      fontSize: 12,
                    }}
                    formatter={(value: number, name) =>
                      name === "revenue"
                        ? [formatINR(value), "Revenue"]
                        : [formatCompact(value), "Visits"]
                    }
                  />
                  <Area
                    yAxisId="v"
                    type="monotone"
                    dataKey="visits"
                    stroke="hsl(16 82% 48%)"
                    strokeWidth={2}
                    fill="url(#visitsFill)"
                  />
                  <Area
                    yAxisId="r"
                    type="monotone"
                    dataKey="revenue"
                    stroke="hsl(36 90% 56%)"
                    strokeWidth={2}
                    fill="url(#revFill)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Channel mix</CardTitle>
            <CardDescription>Where your guests engage</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-48">
              <ResponsiveContainer>
                <PieChart>
                  <Pie
                    data={channelsMix}
                    dataKey="value"
                    nameKey="channel"
                    innerRadius={42}
                    outerRadius={68}
                    paddingAngle={2}
                  >
                    {channelsMix.map((_, i) => (
                      <Cell key={i} fill={channelPalette[i % channelPalette.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{ borderRadius: 8, border: "1px solid hsl(var(--border))", fontSize: 12 }}
                    formatter={(v: number, n: string) => [`${v}%`, n]}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-2 space-y-1.5 text-xs">
              {channelsMix.map((c, i) => (
                <div key={c.channel} className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5">
                    <span className="inline-block h-2 w-2 rounded-full" style={{ background: channelPalette[i] }} />
                    {c.channel}
                  </span>
                  <span className="font-semibold">{c.value}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Segment bars + top feedback + ticker */}
      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex-row items-start justify-between space-y-0">
            <div>
              <CardTitle>Persona distribution</CardTitle>
              <CardDescription>RFM-based segmentation of your member base</CardDescription>
            </div>
            <Badge variant="outline">{formatCompact(kpis.activeMembers)} members</Badge>
          </CardHeader>
          <CardContent>
            <div className="h-60">
              <ResponsiveContainer>
                <BarChart data={personas} layout="vertical" margin={{ left: 24, right: 16 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" horizontal={false} />
                  <XAxis type="number" tickLine={false} axisLine={false} tick={{ fontSize: 11 }} tickFormatter={formatCompact} />
                  <YAxis dataKey="name" type="category" tickLine={false} axisLine={false} tick={{ fontSize: 11 }} width={110} />
                  <Tooltip
                    contentStyle={{ borderRadius: 8, border: "1px solid hsl(var(--border))", fontSize: 12 }}
                    formatter={(v: number) => [formatCompact(v), "Members"]}
                  />
                  <Bar dataKey="count" radius={[0, 6, 6, 0]}>
                    {personas.map((p, i) => (
                      <Cell
                        key={i}
                        fill={
                          [
                            "hsl(152 58% 42%)",
                            "hsl(90 55% 45%)",
                            "hsl(36 90% 50%)",
                            "hsl(200 70% 50%)",
                            "hsl(20 80% 52%)",
                            "hsl(220 10% 55%)",
                          ][i]
                        }
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex-row items-start justify-between space-y-0">
            <div>
              <CardTitle>Live feedback</CardTitle>
              <CardDescription>Last 6 hours</CardDescription>
            </div>
            <MessageSquareHeart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent className="space-y-3">
            {feedbackStream.slice(0, 4).map((f) => (
              <div key={f.id} className="flex gap-3 rounded-lg border border-border p-3">
                <div
                  className={`grid h-8 w-8 place-items-center rounded-full text-xs font-bold text-white ${
                    f.score >= 4 ? "bg-success" : f.score >= 3 ? "bg-warning" : "bg-destructive"
                  }`}
                >
                  {f.score}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <div className="truncate text-xs font-semibold">{f.who} · {f.outlet}</div>
                    <div className="shrink-0 text-[10px] text-muted-foreground">{f.time}</div>
                  </div>
                  <div className="mt-0.5 line-clamp-2 text-xs text-muted-foreground">"{f.text}"</div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Quick actions */}
      <div className="mt-4 grid gap-4 md:grid-cols-3">
        <Card className="bg-gradient-to-br from-primary/5 to-accent/10">
          <CardContent className="flex items-center justify-between p-5">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-primary">Suggested action</div>
              <div className="mt-1 font-display text-base font-semibold">Re-engage 18,940 "At Risk" members</div>
              <div className="mt-0.5 text-xs text-muted-foreground">Potential recovered revenue: {formatINR(1_900_000)}</div>
            </div>
            <Button size="sm">Build campaign</Button>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-accent/10 to-primary/5">
          <CardContent className="flex items-center justify-between p-5">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-primary">VIP program</div>
              <div className="mt-1 font-display text-base font-semibold">8,420 members eligible for upgrade</div>
              <div className="mt-0.5 text-xs text-muted-foreground">Trigger automated tier upgrade rule</div>
            </div>
            <Button size="sm" variant="outline">Review rule</Button>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-secondary to-accent/10">
          <CardContent className="flex items-center justify-between p-5">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-primary">New program</div>
              <div className="mt-1 font-display text-base font-semibold">Launch Monsoon Regulars streak</div>
              <div className="mt-0.5 text-xs text-muted-foreground">4-visit journey ending in tasting platter</div>
            </div>
            <Button size="sm" variant="outline">
              <Gift /> Configure
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
