"use client";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Crown, CircleDollarSign, Gift, Users } from "lucide-react";
import { PageHeader } from "@/components/admin/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { customerTiers, customers, kpis } from "@/lib/mock-data";
import { cn, formatCompact, formatINR } from "@/lib/utils";

const walletFlow = [
  { m: "Nov", loaded: 2.1, redeemed: 1.4 },
  { m: "Dec", loaded: 3.2, redeemed: 2.0 },
  { m: "Jan", loaded: 3.8, redeemed: 2.4 },
  { m: "Feb", loaded: 4.4, redeemed: 2.7 },
  { m: "Mar", loaded: 5.1, redeemed: 3.2 },
  { m: "Apr", loaded: 5.8, redeemed: 3.6 },
];

export default function WalletVIPPage() {
  const vip = customers.filter((c) => c.tier === "Platinum VIP" || c.tier === "Gold");
  const totalWallet = customers.reduce((s, c) => s + c.walletBalance, 0);

  return (
    <div className="animate-fade-in">
      <PageHeader
        eyebrow="Wallet & VIP"
        title="Stored value meets exclusivity"
        description="A branded wallet that locks in loyalty, and a tier system that gives your best guests a reason to stay best."
      />

      <div className="grid gap-4 md:grid-cols-4">
        <StatCard label="Total loaded (Apr)" value={formatINR(5_800_000)} icon={CircleDollarSign} accent="text-success" />
        <StatCard label="Outstanding balance" value={formatINR(kpis.wallet.outstanding)} icon={CircleDollarSign} />
        <StatCard label="VIP members" value={formatCompact(kpis.vipCount)} icon={Crown} />
        <StatCard label="Redeemed (Apr)" value={formatINR(3_600_000)} icon={Gift} />
      </div>

      {/* Wallet chart */}
      <Card className="mt-4">
        <CardContent className="p-5">
          <div className="flex items-center justify-between">
            <div>
              <div className="font-display text-base font-semibold">Wallet activity</div>
              <div className="text-xs text-muted-foreground">Loaded vs redeemed, in ₹ Cr</div>
            </div>
            <div className="flex gap-3 text-xs">
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-primary" /> Loaded
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-accent" /> Redeemed
              </span>
            </div>
          </div>
          <div className="mt-4 h-60">
            <ResponsiveContainer>
              <AreaChart data={walletFlow}>
                <defs>
                  <linearGradient id="loaded" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="hsl(16 82% 48%)" stopOpacity={0.5} />
                    <stop offset="100%" stopColor="hsl(16 82% 48%)" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="redeemed" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="hsl(36 90% 56%)" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="hsl(36 90% 56%)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                <XAxis dataKey="m" axisLine={false} tickLine={false} tick={{ fontSize: 11 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11 }} tickFormatter={(v) => `₹${v}Cr`} />
                <Tooltip contentStyle={{ borderRadius: 8, border: "1px solid hsl(var(--border))", fontSize: 12 }} />
                <Area type="monotone" dataKey="loaded" stroke="hsl(16 82% 48%)" fill="url(#loaded)" strokeWidth={2} />
                <Area type="monotone" dataKey="redeemed" stroke="hsl(36 90% 56%)" fill="url(#redeemed)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        {/* Tiers */}
        <Card className="lg:col-span-2">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-display text-base font-semibold">VIP tier structure</div>
                <div className="text-xs text-muted-foreground">Edit perks to re-rank tiers in one tap</div>
              </div>
              <Button variant="outline" size="sm">Edit tiers</Button>
            </div>
            <div className="mt-4 space-y-3">
              {customerTiers.map((t) => (
                <div key={t.name} className="flex items-center gap-4 rounded-xl border p-4">
                  <div className={cn("grid h-12 w-12 shrink-0 place-items-center rounded-xl text-white shadow", t.color)}>
                    <Crown className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <div className="font-display text-sm font-semibold">{t.name}</div>
                      <Badge variant="secondary" className="text-[10px]">{t.min.toLocaleString()}+ points</Badge>
                    </div>
                    <div className="mt-1 flex flex-wrap gap-1.5">
                      {t.perks.map((p) => (
                        <Badge key={p} variant="outline" className="font-normal">
                          {p}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* VIP list */}
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-primary" />
              <div className="font-display text-sm font-semibold">Top VIP members</div>
            </div>
            <div className="mt-3 space-y-2.5">
              {vip.slice(0, 6).map((c) => (
                <div key={c.id} className="flex items-center justify-between rounded-lg border p-3">
                  <div className="min-w-0">
                    <div className="truncate text-sm font-semibold">{c.name}</div>
                    <div className="text-[11px] text-muted-foreground">
                      {c.tier} · {c.points.toLocaleString()} pts
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-bold">{formatINR(c.walletBalance)}</div>
                    <div className="text-[10px] text-muted-foreground">wallet</div>
                  </div>
                </div>
              ))}
            </div>
            <Button variant="outline" size="sm" className="mt-3 w-full">See all VIPs</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function StatCard({
  label,
  value,
  icon: Icon,
  accent,
}: {
  label: string;
  value: string;
  icon: React.ComponentType<{ className?: string }>;
  accent?: string;
}) {
  return (
    <Card>
      <CardContent className="flex items-center gap-4 p-5">
        <div className="grid h-11 w-11 place-items-center rounded-xl bg-primary/10 text-primary">
          <Icon className="h-5 w-5" />
        </div>
        <div>
          <div className={`font-display text-2xl font-bold ${accent ?? ""}`}>{value}</div>
          <div className="text-xs text-muted-foreground">{label}</div>
        </div>
      </CardContent>
    </Card>
  );
}
