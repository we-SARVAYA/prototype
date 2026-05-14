"use client";
import { useMemo, useState } from "react";
import {
  Bell,
  Instagram,
  Mail,
  MessageCircle,
  MessagesSquare,
  Plus,
  Search,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { PageHeader } from "@/components/admin/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { campaigns, personas } from "@/lib/mock-data";
import { cn, formatINR } from "@/lib/utils";

const CHANNELS = [
  { id: "App", icon: Bell, color: "text-primary" },
  { id: "WhatsApp", icon: MessageCircle, color: "text-success" },
  { id: "Instagram", icon: Instagram, color: "text-pink-600" },
  { id: "SMS", icon: MessagesSquare, color: "text-sky-600" },
  { id: "Email", icon: Mail, color: "text-violet-600" },
];

const TEMPLATES = [
  { id: "t1", name: "Win back lapsed guests", tag: "Lifecycle", sub: "Target: At Risk • 7-day validity" },
  { id: "t2", name: "Double points weekend", tag: "Seasonal", sub: "Target: All active • Fri-Sun" },
  { id: "t3", name: "Birthday dessert on us", tag: "Evergreen", sub: "Triggered: ±3 days of birthday" },
  { id: "t4", name: "New outlet soft-launch", tag: "Launch", sub: "Target: Members within 5km" },
  { id: "t5", name: "VIP tasting invite", tag: "VIP", sub: "Target: Platinum tier only" },
  { id: "t6", name: "Second visit unlock", tag: "Streak", sub: "Triggered: First visit completed" },
];

export default function CampaignsPage() {
  const [search, setSearch] = useState("");
  const filtered = useMemo(
    () => campaigns.filter((c) => c.name.toLowerCase().includes(search.toLowerCase())),
    [search],
  );

  return (
    <div className="animate-fade-in">
      <PageHeader
        eyebrow="Campaigns"
        title="Personalized marketing, everywhere your guests are"
        description="Design persona-targeted campaigns and deliver them across the app, WhatsApp, Instagram, SMS, and email."
        actions={
          <Dialog>
            <DialogTrigger asChild>
              <Button size="sm">
                <Plus /> New campaign
              </Button>
            </DialogTrigger>
            <NewCampaignDialog />
          </Dialog>
        }
      />

      <Tabs defaultValue="all">
        <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <TabsList>
            <TabsTrigger value="all">All campaigns</TabsTrigger>
            <TabsTrigger value="live">Live</TabsTrigger>
            <TabsTrigger value="scheduled">Scheduled</TabsTrigger>
            <TabsTrigger value="templates">Templates</TabsTrigger>
          </TabsList>
          <div className="relative w-full md:w-80">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="h-9 pl-9"
              placeholder="Search campaigns"
            />
          </div>
        </div>

        <TabsContent value="all">
          <CampaignGrid items={filtered} />
        </TabsContent>
        <TabsContent value="live">
          <CampaignGrid items={filtered.filter((c) => c.status === "live")} />
        </TabsContent>
        <TabsContent value="scheduled">
          <CampaignGrid items={filtered.filter((c) => c.status === "scheduled")} />
        </TabsContent>
        <TabsContent value="templates">
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {TEMPLATES.map((t) => (
              <Card key={t.id} className="transition-colors hover:bg-secondary/40">
                <CardContent className="p-5">
                  <Badge variant="accent" className="mb-3">{t.tag}</Badge>
                  <div className="font-display text-base font-semibold">{t.name}</div>
                  <div className="mt-1 text-xs text-muted-foreground">{t.sub}</div>
                  <Button variant="outline" size="sm" className="mt-4 w-full">Use template</Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function CampaignGrid({ items }: { items: typeof campaigns }) {
  if (!items.length) {
    return (
      <Card className="grid place-items-center p-16 text-sm text-muted-foreground">
        No campaigns match this filter.
      </Card>
    );
  }
  return (
    <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
      {items.map((c) => {
        const openRate = c.sent ? Math.round((c.opened / c.sent) * 100) : 0;
        const redeemRate = c.sent ? Math.round((c.redeemed / c.sent) * 100) : 0;
        return (
          <Card key={c.id} className="transition-all hover:-translate-y-0.5 hover:shadow-md">
            <CardContent className="p-5">
              <div className="flex items-start justify-between">
                <Badge
                  variant={
                    c.status === "live" ? "success" : c.status === "scheduled" ? "accent" : c.status === "ended" ? "secondary" : "outline"
                  }
                  className="capitalize"
                >
                  {c.status === "live" && <span className="mr-1 inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-success" />}
                  {c.status}
                </Badge>
                <div className="flex -space-x-1">
                  {c.channel.map((ch) => {
                    const meta = CHANNELS.find((x) => x.id === ch);
                    if (!meta) return null;
                    return (
                      <div key={ch} className="grid h-6 w-6 place-items-center rounded-full border-2 border-background bg-card">
                        <meta.icon className={cn("h-3 w-3", meta.color)} />
                      </div>
                    );
                  })}
                </div>
              </div>
              <div className="mt-3 font-display text-base font-semibold leading-snug">{c.name}</div>
              <div className="mt-0.5 text-xs text-muted-foreground">
                Target: <span className="font-medium text-foreground">{c.persona}</span> · {c.startDate}
              </div>

              {c.status !== "draft" && c.status !== "scheduled" && (
                <div className="mt-4 grid grid-cols-3 gap-2 rounded-lg bg-secondary/40 p-3 text-center">
                  <Stat k="Sent" v={c.sent.toLocaleString("en-IN")} />
                  <Stat k="Open rate" v={`${openRate}%`} />
                  <Stat k="Redeem" v={`${redeemRate}%`} />
                </div>
              )}
              {c.revenue > 0 && (
                <div className="mt-3 flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">Attributed revenue</span>
                  <span className="font-display font-semibold">
                    {formatINR(c.revenue)} <span className="ml-1 text-[10px] text-success">·  {c.roi}× ROI</span>
                  </span>
                </div>
              )}
              <div className="mt-4 flex gap-2">
                <Button variant="outline" size="sm" className="flex-1">View</Button>
                <Button variant="ghost" size="sm" className="flex-1">Duplicate</Button>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}

function Stat({ k, v }: { k: string; v: string }) {
  return (
    <div>
      <div className="font-display text-sm font-bold">{v}</div>
      <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{k}</div>
    </div>
  );
}

function NewCampaignDialog() {
  const [channels, setChannels] = useState<Record<string, boolean>>({ App: true, WhatsApp: true });
  const [persona, setPersona] = useState("loyal");
  const [subject, setSubject] = useState("Free mango lassi on us 🥭");
  const [body, setBody] = useState(
    "Hey {{first_name}}, swing by Saffron House this weekend and we'll throw in a mango lassi on any biryani. Valid at all outlets.",
  );
  const chosenChannels = Object.entries(channels)
    .filter(([, v]) => v)
    .map(([k]) => k);

  return (
    <DialogContent className="max-w-3xl">
      <DialogHeader>
        <DialogTitle>Create a new campaign</DialogTitle>
        <DialogDescription>
          Target a persona, pick channels, write one message — we'll adapt it per channel.
        </DialogDescription>
      </DialogHeader>
      <div className="grid gap-5 md:grid-cols-2">
        <div className="space-y-4">
          <div>
            <Label>Campaign name</Label>
            <Input defaultValue="Weekend Biryani Boost" className="mt-1.5" />
          </div>
          <div>
            <Label>Target persona</Label>
            <Select value={persona} onValueChange={setPersona}>
              <SelectTrigger className="mt-1.5">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {personas.map((p) => (
                  <SelectItem key={p.id} value={p.id}>
                    {p.name} · {(p.count / 1000).toFixed(1)}k members
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>Channels</Label>
            <div className="mt-2 space-y-2">
              {CHANNELS.map((c) => (
                <label
                  key={c.id}
                  className={cn(
                    "flex cursor-pointer items-center justify-between rounded-md border px-3 py-2",
                    channels[c.id] && "border-primary bg-primary/5",
                  )}
                >
                  <span className="flex items-center gap-2.5 text-sm">
                    <c.icon className={cn("h-4 w-4", c.color)} />
                    {c.id}
                  </span>
                  <Switch
                    checked={!!channels[c.id]}
                    onCheckedChange={(v) => setChannels({ ...channels, [c.id]: v })}
                  />
                </label>
              ))}
            </div>
          </div>
          <div>
            <Label>Subject / notification title</Label>
            <Input value={subject} onChange={(e) => setSubject(e.target.value)} className="mt-1.5" />
          </div>
          <div>
            <Label>Message body</Label>
            <Textarea value={body} onChange={(e) => setBody(e.target.value)} className="mt-1.5 min-h-[110px]" />
            <div className="mt-1 flex items-center gap-1 text-[11px] text-muted-foreground">
              <Sparkles className="h-3 w-3" />
              Personalized with {"{{first_name}}"}, {"{{tier}}"}, {"{{fav_item}}"}
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <Label>Preview</Label>
          <div className="rounded-xl border border-border bg-secondary/30 p-3 space-y-3">
            {chosenChannels.includes("App") && (
              <PreviewFrame icon={Smartphone} label="In-app push">
                <div className="text-[11px] font-semibold">Saffron House</div>
                <div className="text-sm font-bold">{subject}</div>
                <div className="mt-1 line-clamp-2 text-xs text-muted-foreground">{body}</div>
              </PreviewFrame>
            )}
            {chosenChannels.includes("WhatsApp") && (
              <PreviewFrame icon={MessageCircle} label="WhatsApp">
                <div className="rounded-lg bg-[#DCF8C6] p-2.5 text-xs">
                  <div className="font-semibold">Saffron House</div>
                  <div className="mt-0.5">{body}</div>
                </div>
              </PreviewFrame>
            )}
            {chosenChannels.includes("Instagram") && (
              <PreviewFrame icon={Instagram} label="Instagram DM">
                <div className="rounded-2xl bg-gradient-to-br from-pink-100 to-orange-100 p-2.5 text-xs">
                  <div className="font-semibold">@saffronhouse.official</div>
                  <div className="mt-0.5">{body}</div>
                </div>
              </PreviewFrame>
            )}
            {chosenChannels.includes("SMS") && (
              <PreviewFrame icon={MessagesSquare} label="SMS">
                <div className="text-xs">{body.slice(0, 160)}…</div>
              </PreviewFrame>
            )}
            {chosenChannels.includes("Email") && (
              <PreviewFrame icon={Mail} label="Email">
                <div className="text-xs">
                  <div className="font-semibold">{subject}</div>
                  <div className="mt-1 text-muted-foreground">{body}</div>
                </div>
              </PreviewFrame>
            )}
          </div>
          <div className="flex items-center justify-between rounded-lg border bg-accent/10 p-3 text-xs">
            <span>
              Est. reach:{" "}
              <span className="font-semibold">
                {personas.find((p) => p.id === persona)?.count.toLocaleString("en-IN")}
              </span>
            </span>
            <span>
              Projected redemptions:{" "}
              <span className="font-semibold text-success">
                {Math.round(((personas.find((p) => p.id === persona)?.count || 0) * 0.18)).toLocaleString("en-IN")}
              </span>
            </span>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="flex-1">Save as draft</Button>
            <Button className="flex-1">Schedule</Button>
          </div>
        </div>
      </div>
    </DialogContent>
  );
}

function PreviewFrame({
  icon: Icon,
  label,
  children,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-lg border border-border bg-background p-3">
      <div className="mb-2 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
        <Icon className="h-3 w-3" />
        {label}
      </div>
      {children}
    </div>
  );
}
