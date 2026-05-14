"use client";
import { useEffect, useState } from "react";
import { Check, CheckCircle2, Image as ImageIcon, Palette, Shield, Users } from "lucide-react";
import { PageHeader } from "@/components/admin/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

const palettes = [
  { n: "Saffron", a: "#F5A623", b: "#C1440E" },
  { n: "Cocoa", a: "#B08968", b: "#3C2A1F" },
  { n: "Emerald", a: "#54C183", b: "#0F6C3E" },
  { n: "Saffron + teal", a: "#F5A623", b: "#0E7C7B" },
  { n: "Charcoal", a: "#2E2E2E", b: "#0A0A0A" },
];

const ROLES = ["Brand admin", "Marketing", "Outlet manager", "Analyst", "Read-only"] as const;

type Member = { name: string; role: string; email: string };

const seedMembers: Member[] = [
  { name: "Aarav Kulkarni", role: "Brand admin", email: "aarav@saffronhouse.in" },
  { name: "Neha Rao", role: "Marketing", email: "neha@saffronhouse.in" },
  { name: "Farhan Khan", role: "Outlet manager · Koramangala", email: "farhan@saffronhouse.in" },
  { name: "Simran Gill", role: "Analyst", email: "simran@saffronhouse.in" },
];

const emptyInvite = { name: "", email: "", role: "Marketing" };

export default function SettingsPage() {
  const [paletteIdx, setPaletteIdx] = useState(0);
  const [brandName, setBrandName] = useState("Saffron House");
  const [tagline, setTagline] = useState("Every meal, a story.");
  const [members, setMembers] = useState<Member[]>(seedMembers);
  const [inviteOpen, setInviteOpen] = useState(false);
  const [invite, setInvite] = useState(emptyInvite);
  const [flash, setFlash] = useState<string | null>(null);

  useEffect(() => {
    if (!flash) return;
    const t = setTimeout(() => setFlash(null), 2200);
    return () => clearTimeout(t);
  }, [flash]);

  const saveBrand = () =>
    setFlash(`Brand saved — "${brandName}" with the ${palettes[paletteIdx].n} palette is live.`);

  const inviteMember = () => {
    if (!invite.name.trim() || !invite.email.trim()) return;
    setMembers((l) => [
      ...l,
      { name: invite.name.trim(), email: invite.email.trim(), role: invite.role },
    ]);
    setFlash(`Invitation sent to ${invite.email.trim()}.`);
    setInvite(emptyInvite);
    setInviteOpen(false);
  };

  return (
    <div className="animate-fade-in">
      <PageHeader
        eyebrow="Settings"
        title="Workspace settings"
        description="Brand identity, users, permissions, privacy, and integrations."
      />

      <Dialog open={inviteOpen} onOpenChange={setInviteOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Invite team member</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>Name</Label>
              <Input
                value={invite.name}
                onChange={(e) => setInvite({ ...invite, name: e.target.value })}
                placeholder="e.g. Aarav Kulkarni"
                className="mt-1.5"
                autoFocus
              />
            </div>
            <div>
              <Label>Email</Label>
              <Input
                type="email"
                value={invite.email}
                onChange={(e) => setInvite({ ...invite, email: e.target.value })}
                placeholder="aarav@saffronhouse.in"
                className="mt-1.5"
              />
            </div>
            <div>
              <Label>Role</Label>
              <Select value={invite.role} onValueChange={(v) => setInvite({ ...invite, role: v })}>
                <SelectTrigger className="mt-1.5"><SelectValue /></SelectTrigger>
                <SelectContent>
                  {ROLES.map((r) => (
                    <SelectItem key={r} value={r}>{r}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <p className="text-xs text-muted-foreground">
              They'll get a magic-link invite. You can revoke access from this list at any time.
            </p>
          </div>
          <DialogFooter>
            <Button variant="ghost" onClick={() => setInviteOpen(false)}>Cancel</Button>
            <Button onClick={inviteMember}>Send invite</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {flash && (
        <div className="mb-3 flex items-center gap-2 rounded-lg border border-success/30 bg-success/10 px-4 py-2.5 text-sm text-success">
          <CheckCircle2 className="h-4 w-4" />
          <span>{flash}</span>
        </div>
      )}

      <Tabs defaultValue="brand">
        <TabsList>
          <TabsTrigger value="brand">Brand identity</TabsTrigger>
          <TabsTrigger value="users">Users</TabsTrigger>
          <TabsTrigger value="integrations">Integrations</TabsTrigger>
          <TabsTrigger value="privacy">Privacy</TabsTrigger>
        </TabsList>

        <TabsContent value="brand">
          <div className="grid gap-4 lg:grid-cols-[1fr_360px]">
            <Card>
              <CardContent className="space-y-5 p-5">
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <Label>Brand name</Label>
                    <Input
                      value={brandName}
                      onChange={(e) => setBrandName(e.target.value)}
                      className="mt-1.5"
                    />
                  </div>
                  <div>
                    <Label>Tagline</Label>
                    <Input
                      value={tagline}
                      onChange={(e) => setTagline(e.target.value)}
                      className="mt-1.5"
                    />
                  </div>
                </div>
                <div>
                  <Label>App icon & logo</Label>
                  <div className="mt-1.5 flex items-center gap-3 rounded-lg border border-dashed p-4">
                    <div
                      className="grid h-14 w-14 place-items-center rounded-xl text-white shadow"
                      style={{
                        background: `radial-gradient(circle at 30% 30%, ${palettes[paletteIdx].a}, ${palettes[paletteIdx].b} 70%)`,
                      }}
                    >
                      <span className="font-display text-lg font-extrabold">
                        {brandName
                          .split(" ")
                          .map((s) => s[0])
                          .filter(Boolean)
                          .slice(0, 2)
                          .join("")
                          .toUpperCase() || "SH"}
                      </span>
                    </div>
                    <div className="flex-1 text-xs text-muted-foreground">
                      Drag & drop a 1024×1024 PNG, or click to upload. We'll size it for every store automatically.
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setFlash("Logo upload opened — pick a PNG up to 5 MB.")}
                    >
                      <ImageIcon /> Replace
                    </Button>
                  </div>
                </div>
                <div>
                  <Label>Palette</Label>
                  <div className="mt-2 grid grid-cols-2 gap-2 md:grid-cols-5">
                    {palettes.map((p, i) => (
                      <button
                        key={p.n}
                        onClick={() => setPaletteIdx(i)}
                        className={cn(
                          "rounded-lg border p-3 text-left transition-all",
                          i === paletteIdx && "border-primary ring-1 ring-primary",
                        )}
                      >
                        <div className="flex gap-1">
                          <div className="h-6 w-6 rounded" style={{ background: p.a }} />
                          <div className="h-6 w-6 rounded" style={{ background: p.b }} />
                        </div>
                        <div className="mt-2 text-xs font-semibold">{p.n}</div>
                      </button>
                    ))}
                  </div>
                </div>
                <Button onClick={saveBrand}>
                  <Check /> Save brand
                </Button>
              </CardContent>
            </Card>

            {/* Preview */}
            <Card>
              <CardContent className="p-5">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
                  <Palette className="h-3.5 w-3.5" /> Live preview
                </div>
                <div className="mt-3 rounded-2xl p-4" style={{ background: "#FFF6E8" }}>
                  <div
                    className="text-[10px] font-bold uppercase tracking-wider"
                    style={{ color: palettes[paletteIdx].b + "aa" }}
                  >
                    {brandName} Circle
                  </div>
                  <div
                    className="mt-1 font-display text-3xl font-extrabold"
                    style={{ color: palettes[paletteIdx].b }}
                  >
                    4,280 <span className="text-sm font-semibold">pts</span>
                  </div>
                  <div className="mt-3 rounded-xl bg-white p-3 shadow-sm">
                    <div className="h-2 overflow-hidden rounded-full bg-amber-100">
                      <div
                        className="h-full w-[72%] rounded-full"
                        style={{ background: `linear-gradient(to right, ${palettes[paletteIdx].a}, ${palettes[paletteIdx].b})` }}
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="users">
          <Card>
            <CardContent className="p-5">
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-primary" />
                  <div className="font-display text-sm font-semibold">Team members</div>
                  <Badge variant="secondary" className="text-[10px]">{members.length}</Badge>
                </div>
                <Button size="sm" onClick={() => setInviteOpen(true)}>Invite member</Button>
              </div>
              <div className="space-y-2">
                {members.map((u) => (
                  <div key={u.email} className="flex items-center gap-3 rounded-lg border p-3">
                    <Avatar className="h-9 w-9">
                      <AvatarFallback className="bg-primary/10 text-xs font-bold text-primary">
                        {u.name.split(" ").map((s) => s[0]).join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-sm font-semibold">{u.name}</div>
                      <div className="truncate text-[11px] text-muted-foreground">{u.email}</div>
                    </div>
                    <Badge variant="secondary" className="font-normal">{u.role}</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="integrations">
          <Card>
            <CardContent className="space-y-2 p-5">
              {[
                { n: "Petpooja POS", s: "Connected · 12 outlets" },
                { n: "Posist POS", s: "Connected · 5 outlets" },
                { n: "WhatsApp Business", s: "Connected" },
                { n: "Instagram Meta Business", s: "Connected" },
                { n: "Razorpay (payments)", s: "Connected" },
                { n: "Google Reviews", s: "Connected · 18 locations" },
              ].map((i) => (
                <div key={i.n} className="flex items-center justify-between rounded-lg border p-3">
                  <div>
                    <div className="text-sm font-semibold">{i.n}</div>
                    <div className="text-[11px] text-muted-foreground">{i.s}</div>
                  </div>
                  <Badge variant="success" className="text-[10px]">Connected</Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="privacy">
          <Card>
            <CardContent className="space-y-3 p-5">
              <div className="flex items-center gap-2">
                <Shield className="h-4 w-4 text-primary" />
                <div className="font-display text-sm font-semibold">Privacy & compliance</div>
              </div>
              {[
                { n: "Customer data residency (India)", defaultChecked: true },
                { n: "Automatic PII anonymization in reports", defaultChecked: true },
                { n: "Allow marketing opt-outs to sync to POS", defaultChecked: true },
                { n: "Retention: purge inactive profiles after 24mo", defaultChecked: false },
              ].map((p) => (
                <div key={p.n} className="flex items-center justify-between rounded-lg border p-3 text-sm">
                  <span>{p.n}</span>
                  <Switch defaultChecked={p.defaultChecked} />
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
