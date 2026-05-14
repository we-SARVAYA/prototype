"use client";
import { useMemo, useState } from "react";
import { ArrowRight, Download, Search, UserPlus } from "lucide-react";
import Link from "next/link";
import { PageHeader } from "@/components/admin/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { customers as seedCustomers, personas } from "@/lib/mock-data";
import { cn, formatINR, initials } from "@/lib/utils";

type Customer = (typeof seedCustomers)[number];

const TIER_COLORS: Record<string, string> = {
  Bronze: "bg-amber-700/15 text-amber-800",
  Silver: "bg-zinc-400/20 text-zinc-700",
  Gold: "bg-amber-400/20 text-amber-700",
  "Platinum VIP": "bg-violet-500/15 text-violet-700",
};

const TIERS = ["Bronze", "Silver", "Gold", "Platinum VIP"] as const;

const emptyDraft = { name: "", phone: "", tier: "Bronze", persona: "New Guests" };

export default function CustomersPage() {
  const [list, setList] = useState<Customer[]>(seedCustomers);
  const [q, setQ] = useState("");
  const [tierFilter, setTierFilter] = useState("all");
  const [personaFilter, setPersonaFilter] = useState("all");
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState(emptyDraft);

  const filtered = useMemo(() => {
    return list.filter((c) => {
      if (q && !c.name.toLowerCase().includes(q.toLowerCase()) && !c.phone.includes(q)) return false;
      if (tierFilter !== "all" && c.tier !== tierFilter) return false;
      if (personaFilter !== "all") {
        const p = personas.find((x) => x.id === personaFilter);
        if (p && c.persona !== p.name) return false;
      }
      return true;
    });
  }, [list, q, tierFilter, personaFilter]);

  const addMember = () => {
    if (!draft.name.trim() || !draft.phone.trim()) return;
    const newCustomer: Customer = {
      id: `u-${Date.now()}`,
      name: draft.name.trim(),
      phone: draft.phone.trim(),
      tier: draft.tier,
      points: 0,
      walletBalance: 0,
      totalSpend: 0,
      visits: 0,
      lastVisit: "Just added",
      channels: ["App"],
      favItem: "",
      persona: draft.persona,
    };
    setList((l) => [newCustomer, ...l]);
    setDraft(emptyDraft);
    setOpen(false);
  };

  return (
    <div className="animate-fade-in">
      <PageHeader
        eyebrow="Customers"
        title="Your unified guest base"
        description="Every guest profile, stitched across POS transactions, app activity, WhatsApp and Instagram touchpoints, and feedback."
        actions={
          <>
            <Button variant="outline" size="sm"><Download /> Export</Button>
            <Button size="sm" onClick={() => setOpen(true)}><UserPlus /> Add member</Button>
          </>
        }
      />

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add member</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>Full name</Label>
              <Input
                value={draft.name}
                onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                placeholder="e.g. Priya Menon"
                className="mt-1.5"
                autoFocus
              />
            </div>
            <div>
              <Label>Phone</Label>
              <Input
                value={draft.phone}
                onChange={(e) => setDraft({ ...draft, phone: e.target.value })}
                placeholder="+91 98••• 00000"
                className="mt-1.5"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label>Tier</Label>
                <Select value={draft.tier} onValueChange={(v) => setDraft({ ...draft, tier: v })}>
                  <SelectTrigger className="mt-1.5"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {TIERS.map((t) => (
                      <SelectItem key={t} value={t}>{t}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Persona</Label>
                <Select value={draft.persona} onValueChange={(v) => setDraft({ ...draft, persona: v })}>
                  <SelectTrigger className="mt-1.5"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {personas.map((p) => (
                      <SelectItem key={p.id} value={p.name}>{p.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
            <Button onClick={addMember}>Add member</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col gap-3 md:flex-row md:items-center">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search by name or phone"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                className="pl-9"
              />
            </div>
            <Select value={tierFilter} onValueChange={setTierFilter}>
              <SelectTrigger className="md:w-48"><SelectValue placeholder="All tiers" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All tiers</SelectItem>
                <SelectItem value="Bronze">Bronze</SelectItem>
                <SelectItem value="Silver">Silver</SelectItem>
                <SelectItem value="Gold">Gold</SelectItem>
                <SelectItem value="Platinum VIP">Platinum VIP</SelectItem>
              </SelectContent>
            </Select>
            <Select value={personaFilter} onValueChange={setPersonaFilter}>
              <SelectTrigger className="md:w-56"><SelectValue placeholder="All personas" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All personas</SelectItem>
                {personas.map((p) => (
                  <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <Card className="mt-4 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-secondary/40 text-left text-xs uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-5 py-3 font-semibold">Customer</th>
                <th className="px-5 py-3 font-semibold">Tier</th>
                <th className="px-5 py-3 font-semibold">Persona</th>
                <th className="px-5 py-3 font-semibold text-right">Points</th>
                <th className="px-5 py-3 font-semibold text-right">Wallet</th>
                <th className="px-5 py-3 font-semibold text-right">Lifetime</th>
                <th className="px-5 py-3 font-semibold">Last visit</th>
                <th className="px-5 py-3"></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((c) => (
                <tr key={c.id} className="border-t border-border hover:bg-secondary/30">
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-9 w-9">
                        <AvatarFallback className="bg-primary/10 text-xs font-bold text-primary">
                          {initials(c.name)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="min-w-0">
                        <div className="truncate font-semibold">{c.name}</div>
                        <div className="truncate text-[11px] text-muted-foreground">{c.phone}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3">
                    <span className={cn("rounded-full px-2.5 py-0.5 text-[10px] font-semibold", TIER_COLORS[c.tier])}>
                      {c.tier}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-xs text-muted-foreground">{c.persona}</td>
                  <td className="px-5 py-3 text-right font-mono text-xs">{c.points.toLocaleString("en-IN")}</td>
                  <td className="px-5 py-3 text-right font-mono text-xs">{formatINR(c.walletBalance)}</td>
                  <td className="px-5 py-3 text-right font-mono text-xs">{formatINR(c.totalSpend)}</td>
                  <td className="px-5 py-3 text-xs text-muted-foreground">{c.lastVisit}</td>
                  <td className="px-5 py-3 text-right">
                    <Button variant="ghost" size="sm" asChild>
                      <Link href={`/admin/customers/${c.id}`}>
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <div className="mt-2 flex items-center justify-between text-xs text-muted-foreground">
        <span>{filtered.length.toLocaleString("en-IN")} members shown</span>
        <span>Updated 2 minutes ago · Synced from Petpooja + Posist</span>
      </div>
    </div>
  );
}
