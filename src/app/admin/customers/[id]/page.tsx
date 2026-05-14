"use client";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Award,
  Coffee,
  Gift,
  Heart,
  Instagram,
  MapPin,
  Mail,
  MessageCircle,
  Phone,
  Receipt,
  Send,
  Star,
} from "lucide-react";
import { PageHeader } from "@/components/admin/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { customers } from "@/lib/mock-data";
import { cn, formatINR, initials } from "@/lib/utils";

const TIER_STYLES: Record<string, string> = {
  Bronze: "from-amber-700 to-amber-900",
  Silver: "from-zinc-300 to-zinc-500",
  Gold: "from-amber-300 to-amber-500",
  "Platinum VIP": "from-violet-400 to-violet-700",
};

export default function CustomerProfile({ params }: { params: { id: string } }) {
  const c = customers.find((x) => x.id === params.id);
  if (!c) notFound();

  const timeline = [
    { t: "Today, 1:12 PM", icon: Receipt, title: "Order — Koramangala outlet", detail: "Dum Biryani • Paneer Tikka • Mango Lassi · ₹900 · +45 pts", type: "order" },
    { t: "Apr 22, 11:02 AM", icon: MessageCircle, title: "Opened WhatsApp offer", detail: "Clicked 'Weekend Biryani Boost'", type: "wa" },
    { t: "Apr 20, 8:30 PM", icon: Receipt, title: "Order — HSR outlet", detail: "Butter Chicken • Dal Makhani · ₹1,040 · +52 pts", type: "order" },
    { t: "Apr 18, 4:14 PM", icon: Star, title: "Left 5★ feedback", detail: "\"Best butter chicken in Bangalore, hands down.\"", type: "feedback" },
    { t: "Apr 14, 9:02 PM", icon: Receipt, title: "Order — Koramangala", detail: "Lamb Galouti • Rogan Josh • Gulab Jamun · ₹1,180 · +59 pts", type: "order" },
    { t: "Apr 10", icon: Instagram, title: "Saved a reel", detail: "@saffronhouse.official · 'Behind the biryani' reel", type: "ig" },
    { t: "Apr 6", icon: Gift, title: "Redeemed 500 pts", detail: "Free mango lassi · Koramangala", type: "redeem" },
    { t: "Apr 1", icon: Award, title: "Upgraded to Gold tier", detail: "Crossed 3,500 lifetime points", type: "tier" },
  ];

  return (
    <div className="animate-fade-in">
      <div className="mb-4">
        <Button variant="ghost" size="sm" asChild className="-ml-2">
          <Link href="/admin/customers">
            <ArrowLeft /> Back to customers
          </Link>
        </Button>
      </div>

      <PageHeader
        title={c.name}
        description={`Member since Feb 2023 · ${c.visits} visits · ${c.phone}`}
        actions={
          <>
            <Button variant="outline" size="sm"><Send /> Send offer</Button>
            <Button size="sm"><Gift /> Issue reward</Button>
          </>
        }
      />

      <div className="grid gap-4 lg:grid-cols-[340px_1fr]">
        {/* Left — profile */}
        <div className="space-y-4">
          <Card className={cn("relative overflow-hidden text-white bg-gradient-to-br", TIER_STYLES[c.tier])}>
            <CardContent className="p-5">
              <div className="flex items-center gap-3">
                <Avatar className="h-14 w-14 ring-2 ring-white/30">
                  <AvatarFallback className="bg-white/20 text-lg font-bold text-white">
                    {initials(c.name)}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-[0.2em] opacity-90">
                    {c.tier} tier
                  </div>
                  <div className="font-display text-lg font-bold">{c.name}</div>
                  <div className="text-xs opacity-90">{c.persona}</div>
                </div>
              </div>

              <div className="mt-5">
                <div className="flex items-end justify-between">
                  <div>
                    <div className="text-[10px] uppercase tracking-wider opacity-80">Loyalty points</div>
                    <div className="font-display text-3xl font-extrabold">
                      {c.points.toLocaleString("en-IN")}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-[10px] uppercase tracking-wider opacity-80">Wallet</div>
                    <div className="font-display text-xl font-bold">{formatINR(c.walletBalance)}</div>
                  </div>
                </div>
                <div className="mt-3">
                  <Progress value={Math.min((c.points / 8000) * 100, 100)} className="h-1.5 bg-white/25 [&>div]:bg-white" />
                  <div className="mt-1 flex justify-between text-[10px] opacity-80">
                    <span>Gold</span>
                    <span>{Math.max(0, 8000 - c.points).toLocaleString("en-IN")} to Platinum</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-5">
              <div className="font-display text-sm font-semibold">Contact & channels</div>
              <div className="mt-3 space-y-2 text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Phone className="h-4 w-4" /> {c.phone}
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Mail className="h-4 w-4" /> priya.m@example.com
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="h-4 w-4" /> Koramangala, Bengaluru
                </div>
              </div>
              <Separator className="my-4" />
              <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                Connected channels
              </div>
              <div className="flex flex-wrap gap-2">
                {c.channels.map((ch) => (
                  <Badge key={ch} variant="secondary" className="font-normal">
                    {ch === "WhatsApp" && <MessageCircle className="mr-1 h-3 w-3" />}
                    {ch === "Instagram" && <Instagram className="mr-1 h-3 w-3" />}
                    {ch === "App" && <Heart className="mr-1 h-3 w-3" />}
                    {ch === "Email" && <Mail className="mr-1 h-3 w-3" />}
                    {ch}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-5">
              <div className="font-display text-sm font-semibold">Guest DNA</div>
              <div className="mt-3 grid grid-cols-2 gap-3 text-center">
                <Metric k="Lifetime" v={formatINR(c.totalSpend)} />
                <Metric k="Visits" v={c.visits.toString()} />
                <Metric k="Avg. ticket" v={formatINR(Math.round(c.totalSpend / Math.max(c.visits, 1)))} />
                <Metric k="Last visit" v={c.lastVisit} />
              </div>
              <div className="mt-4 flex items-center gap-2 rounded-md border p-3">
                <Coffee className="h-4 w-4 text-primary" />
                <div>
                  <div className="text-[11px] text-muted-foreground">Favourite</div>
                  <div className="text-sm font-semibold">{c.favItem}</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right — tabs */}
        <div>
          <Tabs defaultValue="timeline">
            <TabsList>
              <TabsTrigger value="timeline">Unified timeline</TabsTrigger>
              <TabsTrigger value="rewards">Rewards & offers</TabsTrigger>
              <TabsTrigger value="feedback">Feedback</TabsTrigger>
            </TabsList>
            <TabsContent value="timeline">
              <Card>
                <CardContent className="p-5">
                  <div className="relative pl-6">
                    <div className="absolute left-[11px] top-1 h-full w-px bg-border" />
                    <div className="space-y-5">
                      {timeline.map((e, i) => (
                        <div key={i} className="relative">
                          <div
                            className={cn(
                              "absolute -left-6 top-0.5 grid h-6 w-6 place-items-center rounded-full ring-2 ring-background",
                              e.type === "order" ? "bg-primary text-primary-foreground" :
                                e.type === "redeem" ? "bg-accent text-accent-foreground" :
                                  e.type === "feedback" ? "bg-warning text-[hsl(var(--warning-foreground))]" :
                                    e.type === "tier" ? "bg-success text-success-foreground" :
                                      "bg-muted text-muted-foreground",
                            )}
                          >
                            <e.icon className="h-3 w-3" />
                          </div>
                          <div className="text-[11px] text-muted-foreground">{e.t}</div>
                          <div className="text-sm font-semibold">{e.title}</div>
                          <div className="text-xs text-muted-foreground">{e.detail}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="rewards">
              <Card>
                <CardContent className="space-y-3 p-5">
                  {[
                    { t: "Free mango lassi", status: "Available", exp: "Expires Apr 30" },
                    { t: "₹200 off your next order", status: "Available", exp: "Expires May 5" },
                    { t: "Chef's tasting platter", status: "Locked", exp: "Complete 1 more visit" },
                    { t: "Birthday dessert", status: "Issued · Apr 2", exp: "Redeemed" },
                  ].map((r, i) => (
                    <div key={i} className="flex items-center gap-3 rounded-lg border p-3">
                      <div className="grid h-9 w-9 place-items-center rounded-lg bg-primary/10 text-primary">
                        <Gift className="h-4 w-4" />
                      </div>
                      <div className="flex-1">
                        <div className="text-sm font-semibold">{r.t}</div>
                        <div className="text-[11px] text-muted-foreground">{r.exp}</div>
                      </div>
                      <Badge variant={r.status.startsWith("Available") ? "success" : "secondary"}>{r.status}</Badge>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="feedback">
              <Card>
                <CardContent className="space-y-3 p-5">
                  {[
                    { s: 5, o: "Koramangala", t: "\"The lamb galouti was phenomenal. Will be back!\"", when: "2 days ago" },
                    { s: 4, o: "HSR", t: "\"Service was slightly slow but food was fantastic.\"", when: "12 days ago" },
                    { s: 5, o: "Koramangala", t: "\"Loved the new outdoor seating.\"", when: "3 weeks ago" },
                  ].map((f, i) => (
                    <div key={i} className="rounded-lg border p-4">
                      <div className="flex items-center justify-between text-xs">
                        <div className="flex items-center gap-1">
                          {Array.from({ length: 5 }).map((_, j) => (
                            <Star
                              key={j}
                              className={cn("h-3.5 w-3.5", j < f.s ? "fill-warning text-warning" : "text-muted-foreground")}
                            />
                          ))}
                          <span className="ml-1 font-semibold">{f.o}</span>
                        </div>
                        <span className="text-muted-foreground">{f.when}</span>
                      </div>
                      <div className="mt-2 text-sm text-muted-foreground">{f.t}</div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}

function Metric({ k, v }: { k: string; v: string }) {
  return (
    <div className="rounded-md bg-secondary/40 p-3">
      <div className="font-display text-sm font-bold">{v}</div>
      <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{k}</div>
    </div>
  );
}
