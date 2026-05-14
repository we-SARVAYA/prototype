"use client";
import { useState } from "react";
import {
  Award,
  Coffee,
  CircleDollarSign,
  Crown,
  Gift,
  Layers,
  Save,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { PageHeader } from "@/components/admin/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { SliderTiny } from "@/components/ui/slider-tiny";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn, formatINR } from "@/lib/utils";
import { customerTiers } from "@/lib/mock-data";

type Module = {
  id: "points" | "item" | "tiers" | "wallet";
  name: string;
  desc: string;
  icon: React.ComponentType<{ className?: string }>;
};

const MODULES: Module[] = [
  { id: "points", name: "Points-based loyalty", desc: "Earn points on every transaction, redeem for rewards.", icon: Sparkles },
  { id: "item", name: "Item-based rewards", desc: "Classic punch card — buy N of an item, get one free.", icon: Coffee },
  { id: "tiers", name: "Tiered VIP program", desc: "Bronze → Silver → Gold → Platinum, each with escalating perks.", icon: Crown },
  { id: "wallet", name: "Brand wallet", desc: "Stored-value wallet with load bonuses and top-up incentives.", icon: CircleDollarSign },
];

export default function LoyaltyEngine() {
  const [enabled, setEnabled] = useState<Record<Module["id"], boolean>>({
    points: true,
    item: false,
    tiers: true,
    wallet: true,
  });
  const [earnRate, setEarnRate] = useState(5);
  const [expiryMonths, setExpiryMonths] = useState(12);
  const [minRedeem, setMinRedeem] = useState(500);
  const [itemName, setItemName] = useState("Mango Lassi");
  const [buyN, setBuyN] = useState(5);
  const [walletBonus, setWalletBonus] = useState(10);
  const [programName, setProgramName] = useState("Saffron Circle");

  const activeCount = Object.values(enabled).filter(Boolean).length;

  return (
    <div className="animate-fade-in">
      <PageHeader
        eyebrow="Loyalty Engine"
        title="Design your loyalty program"
        description="Mix and match modules, tune every rule, preview how it'll show up to your guests — then publish."
        actions={
          <>
            <Button variant="outline" size="sm">Test on sandbox</Button>
            <Button size="sm">
              <Save /> Save & publish
            </Button>
          </>
        }
      />

      <div className="grid gap-4 lg:grid-cols-[1fr_380px]">
        {/* Builder */}
        <div className="space-y-4">
          {/* Program meta */}
          <Card>
            <CardContent className="p-5">
              <div className="grid gap-4 md:grid-cols-3">
                <div className="md:col-span-2">
                  <Label>Program name</Label>
                  <Input value={programName} onChange={(e) => setProgramName(e.target.value)} className="mt-1.5" />
                  <div className="mt-1 text-xs text-muted-foreground">
                    Customers see this in the app and on receipts.
                  </div>
                </div>
                <div>
                  <Label>Currency</Label>
                  <Select defaultValue="inr">
                    <SelectTrigger className="mt-1.5">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="inr">₹ INR</SelectItem>
                      <SelectItem value="usd">$ USD</SelectItem>
                      <SelectItem value="aed">د.إ AED</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Module picker */}
          <Card>
            <CardContent className="p-5">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <div className="font-display text-base font-semibold">Modules</div>
                  <div className="text-xs text-muted-foreground">
                    Turn on any combination — every enabled module shows up in the customer app.
                  </div>
                </div>
                <Badge variant="outline">{activeCount} of 4 active</Badge>
              </div>
              <div className="grid gap-3 md:grid-cols-2">
                {MODULES.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setEnabled({ ...enabled, [m.id]: !enabled[m.id] })}
                    className={cn(
                      "rounded-xl border p-4 text-left transition-all",
                      enabled[m.id]
                        ? "border-primary bg-primary/5 shadow-sm"
                        : "border-border bg-card hover:bg-secondary/50",
                    )}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div
                        className={cn(
                          "grid h-9 w-9 place-items-center rounded-lg",
                          enabled[m.id] ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground",
                        )}
                      >
                        <m.icon className="h-4.5 w-4.5" />
                      </div>
                      <Switch checked={enabled[m.id]} onCheckedChange={(v) => setEnabled({ ...enabled, [m.id]: v })} />
                    </div>
                    <div className="mt-3 font-display text-sm font-semibold">{m.name}</div>
                    <div className="mt-0.5 text-xs text-muted-foreground">{m.desc}</div>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Points config */}
          {enabled.points && (
            <Card>
              <CardContent className="space-y-5 p-5">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-primary" />
                  <div className="font-display text-sm font-semibold">Points module</div>
                </div>
                <div className="grid gap-5 md:grid-cols-3">
                  <div>
                    <div className="flex items-center justify-between">
                      <Label>Earn rate (per ₹100 spent)</Label>
                      <Badge variant="secondary">{earnRate} pts</Badge>
                    </div>
                    <SliderTiny value={earnRate} onChange={setEarnRate} min={1} max={20} className="mt-3" />
                    <div className="mt-1 text-xs text-muted-foreground">
                      e.g. ₹1,000 spend = {earnRate * 10} pts
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between">
                      <Label>Expiry</Label>
                      <Badge variant="secondary">{expiryMonths} months</Badge>
                    </div>
                    <SliderTiny value={expiryMonths} onChange={setExpiryMonths} min={1} max={24} className="mt-3" />
                    <div className="mt-1 text-xs text-muted-foreground">
                      Unused points roll off after {expiryMonths}mo of inactivity.
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between">
                      <Label>Min. redemption</Label>
                      <Badge variant="secondary">{minRedeem} pts</Badge>
                    </div>
                    <SliderTiny value={minRedeem} onChange={setMinRedeem} min={100} max={5000} step={50} className="mt-3" />
                    <div className="mt-1 text-xs text-muted-foreground">
                      Customers can redeem from {minRedeem} pts (~{formatINR(minRedeem * 0.5)}).
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Item config */}
          {enabled.item && (
            <Card>
              <CardContent className="space-y-4 p-5">
                <div className="flex items-center gap-2">
                  <Coffee className="h-4 w-4 text-primary" />
                  <div className="font-display text-sm font-semibold">Item-based module</div>
                </div>
                <div className="grid gap-4 md:grid-cols-3">
                  <div className="md:col-span-2">
                    <Label>Item</Label>
                    <Input value={itemName} onChange={(e) => setItemName(e.target.value)} className="mt-1.5" />
                  </div>
                  <div>
                    <Label>Buy N, get 1 free</Label>
                    <Input
                      type="number"
                      value={buyN}
                      onChange={(e) => setBuyN(Number(e.target.value) || 1)}
                      min={2}
                      max={20}
                      className="mt-1.5"
                    />
                  </div>
                </div>
                <div className="rounded-lg border border-dashed border-primary/30 bg-primary/5 p-3 text-xs text-muted-foreground">
                  <span className="font-semibold text-foreground">Preview:</span> "Buy {buyN} {itemName.toLowerCase()}s, the next one's on us."
                </div>
              </CardContent>
            </Card>
          )}

          {/* Tiers config */}
          {enabled.tiers && (
            <Card>
              <CardContent className="p-5">
                <div className="flex items-center gap-2">
                  <Crown className="h-4 w-4 text-primary" />
                  <div className="font-display text-sm font-semibold">Tiered VIP</div>
                </div>
                <div className="mt-4 space-y-2">
                  {customerTiers.map((t, i) => (
                    <div key={t.name} className="flex items-center gap-3 rounded-lg border p-3">
                      <div className={cn("grid h-8 w-8 place-items-center rounded-md text-white", t.color)}>
                        <Award className="h-4 w-4" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <div className="font-semibold text-sm">{t.name}</div>
                          <Badge variant="secondary" className="text-[10px]">{t.min.toLocaleString()}+ pts</Badge>
                        </div>
                        <div className="mt-0.5 truncate text-xs text-muted-foreground">
                          {t.perks.join(" • ")}
                        </div>
                      </div>
                      <Button variant="ghost" size="sm">Edit</Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Wallet config */}
          {enabled.wallet && (
            <Card>
              <CardContent className="space-y-4 p-5">
                <div className="flex items-center gap-2">
                  <CircleDollarSign className="h-4 w-4 text-primary" />
                  <div className="font-display text-sm font-semibold">Brand wallet</div>
                </div>
                <div className="grid gap-4 md:grid-cols-3">
                  <div>
                    <Label>Minimum load</Label>
                    <Input defaultValue="500" className="mt-1.5" />
                  </div>
                  <div>
                    <Label>Maximum load</Label>
                    <Input defaultValue="50000" className="mt-1.5" />
                  </div>
                  <div>
                    <div className="flex items-center justify-between">
                      <Label>Load bonus %</Label>
                      <Badge variant="secondary">{walletBonus}%</Badge>
                    </div>
                    <SliderTiny value={walletBonus} onChange={setWalletBonus} min={0} max={30} className="mt-3" />
                  </div>
                </div>
                <div className="rounded-lg border border-dashed border-primary/30 bg-primary/5 p-3 text-xs text-muted-foreground">
                  <span className="font-semibold text-foreground">Preview:</span> "Load ₹1,000, get ₹{(1000 * (1 + walletBonus / 100)).toLocaleString("en-IN")} in your Saffron House wallet."
                </div>
              </CardContent>
            </Card>
          )}

          {/* Custom rules */}
          <Card>
            <CardContent className="space-y-3 p-5">
              <div className="flex items-center gap-2">
                <Layers className="h-4 w-4 text-primary" />
                <div className="font-display text-sm font-semibold">Custom program rules</div>
              </div>
              <div className="text-xs text-muted-foreground">
                Layer on bonuses, thresholds, and exclusions on top of the modules above.
              </div>
              <div className="space-y-2">
                {[
                  { n: "2× points on Tuesdays", active: true },
                  { n: "3× points on birthdays", active: true },
                  { n: "No points on alcohol line items", active: false },
                  { n: "First-order wallet credit ₹100", active: true },
                ].map((r) => (
                  <div key={r.n} className="flex items-center justify-between rounded-md border px-3 py-2 text-sm">
                    <span>{r.n}</span>
                    <Switch defaultChecked={r.active} />
                  </div>
                ))}
                <Button variant="outline" size="sm" className="w-full">+ Add custom rule</Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Live preview */}
        <div className="lg:sticky lg:top-20 lg:self-start">
          <Card className="overflow-hidden">
            <div className="flex items-center justify-between border-b border-border bg-secondary/50 px-4 py-2.5 text-xs">
              <span className="font-semibold">Customer view preview</span>
              <Badge variant="outline" className="text-[10px]">Saffron House app</Badge>
            </div>
            <CardContent className="p-5">
              <div className="rounded-2xl bg-[#FFF6E8] p-4">
                <div className="text-[10px] font-bold uppercase tracking-wider text-[#C1440E]/70">
                  {programName}
                </div>
                {enabled.points && (
                  <>
                    <div className="mt-1 font-display text-3xl font-extrabold text-[#C1440E]">
                      4,280 <span className="text-sm font-semibold">pts</span>
                    </div>
                    <div className="mt-0.5 text-[11px] text-muted-foreground">
                      Earn {earnRate} pts per ₹100 · min. redeem {minRedeem} pts
                    </div>
                  </>
                )}
                {enabled.tiers && (
                  <div className="mt-3 rounded-xl bg-white p-3 shadow-sm">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold">Gold tier</span>
                      <span className="text-muted-foreground">720 to Platinum</span>
                    </div>
                    <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-amber-100">
                      <div className="h-full w-[72%] rounded-full bg-gradient-to-r from-[#F5A623] to-[#C1440E]" />
                    </div>
                  </div>
                )}
                {enabled.wallet && (
                  <div className="mt-3 rounded-xl bg-white p-3 shadow-sm">
                    <div className="flex items-center gap-2">
                      <CircleDollarSign className="h-4 w-4 text-[#C1440E]" />
                      <span className="text-xs font-semibold">Wallet balance</span>
                    </div>
                    <div className="mt-1 font-display text-xl font-extrabold text-[#2b1810]">₹1,240</div>
                    <div className="mt-0.5 text-[10px] text-muted-foreground">
                      Top up and get +{walletBonus}% bonus credit
                    </div>
                  </div>
                )}
                {enabled.item && (
                  <div className="mt-3 rounded-xl border border-dashed border-[#C1440E]/30 bg-white p-3">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-[#C1440E]">
                      Punch card
                    </div>
                    <div className="mt-1 flex gap-1">
                      {Array.from({ length: buyN }).map((_, i) => (
                        <div
                          key={i}
                          className={cn(
                            "h-5 flex-1 rounded",
                            i < 2 ? "bg-[#C1440E]" : "bg-amber-100",
                          )}
                        />
                      ))}
                    </div>
                    <div className="mt-1 text-[10px] text-muted-foreground">
                      Buy {buyN} {itemName.toLowerCase()}s, next one free.
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          <Card className="mt-4">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 text-xs">
                <TrendingUp className="h-4 w-4 text-success" />
                <span className="font-semibold">Projected impact</span>
              </div>
              <div className="mt-3 space-y-2 text-xs">
                <Row label="Est. new members / mo" value="+8,400" />
                <Row label="Est. repeat rate uplift" value="+4.8%" />
                <Row label="Liability (wallet + points)" value={formatINR(2_100_000)} />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-semibold">{value}</span>
    </div>
  );
}
