"use client";
import { useState } from "react";
import { Plus, Zap, Clock, Gift, Sparkles, Trash2 } from "lucide-react";
import { PageHeader } from "@/components/admin/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { rewardRules as seedRules } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

type Rule = (typeof seedRules)[number];

const STARTER_LIBRARY = [
  { t: "Anniversary-month bonus", d: "2× points on the month a customer joined Saffron House.", trigger: "Anniversary month", reward: "2× loyalty points" },
  { t: "Happy-hour multiplier", d: "3× points between 4–6 PM on weekdays.", trigger: "Weekday 4–6 PM", reward: "3× loyalty points" },
  { t: "New outlet bonus", d: "+200 wallet credit on first visit to a newly-opened outlet.", trigger: "First visit to new outlet", reward: "₹200 wallet credit" },
  { t: "Refer-a-friend", d: "₹100 to both referrer and referee after 1st visit.", trigger: "Referral first visit", reward: "₹100 to both parties" },
  { t: "Tier downgrade guard", d: "Prevent tier downgrade if customer has a pending streak.", trigger: "Tier downgrade scheduled", reward: "Hold downgrade 30 days" },
  { t: "High-spend surprise", d: "Random 'chef's treat' on orders over ₹2,500.", trigger: "Order ≥ ₹2,500", reward: "Surprise chef's treat" },
];

const emptyDraft = { name: "", trigger: "", reward: "" };

export default function AutomatedRewardsPage() {
  const [rules, setRules] = useState<Rule[]>(seedRules);
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState(emptyDraft);

  const toggleRule = (id: string) =>
    setRules((l) => l.map((r) => (r.id === id ? { ...r, active: !r.active } : r)));

  const removeRule = (id: string) => setRules((l) => l.filter((r) => r.id !== id));

  const addRule = () => {
    if (!draft.name.trim() || !draft.trigger.trim() || !draft.reward.trim()) return;
    setRules((l) => [
      ...l,
      {
        id: `r-${Date.now()}`,
        name: draft.name.trim(),
        trigger: draft.trigger.trim(),
        reward: draft.reward.trim(),
        active: true,
        fires: 0,
      },
    ]);
    setDraft(emptyDraft);
    setOpen(false);
  };

  const addPreset = (p: (typeof STARTER_LIBRARY)[number]) => {
    setRules((l) => [
      ...l,
      {
        id: `r-${Date.now()}`,
        name: p.t,
        trigger: p.trigger,
        reward: p.reward,
        active: true,
        fires: 0,
      },
    ]);
  };

  return (
    <div className="animate-fade-in">
      <PageHeader
        eyebrow="Automated Rewards"
        title="Rules fire rewards — so your staff don't have to"
        description="Every rule is a trigger + reward. Points, free items, tier upgrades, wallet credit — all issued automatically on the right signal."
        actions={
          <Button size="sm" onClick={() => setOpen(true)}>
            <Plus /> Add rule
          </Button>
        }
      />

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create rule</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>Rule name</Label>
              <Input
                value={draft.name}
                onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                placeholder="e.g. Weekend brunch bonus"
                className="mt-1.5"
                autoFocus
              />
            </div>
            <div>
              <Label>Trigger (WHEN)</Label>
              <Textarea
                value={draft.trigger}
                onChange={(e) => setDraft({ ...draft, trigger: e.target.value })}
                placeholder="e.g. Visits on Saturday or Sunday between 10 AM and 1 PM"
                className="mt-1.5"
              />
            </div>
            <div>
              <Label>Reward (THEN)</Label>
              <Textarea
                value={draft.reward}
                onChange={(e) => setDraft({ ...draft, reward: e.target.value })}
                placeholder="e.g. Free filter coffee with brunch combo"
                className="mt-1.5"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
            <Button onClick={addRule}>Create rule</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <div className="grid gap-4 md:grid-cols-3">
        <StatCard label="Active rules" value={rules.filter((r) => r.active).length.toString()} icon={Zap} />
        <StatCard label="Rewards fired today" value="1,240" icon={Gift} />
        <StatCard label="Avg. time-to-issue" value="0.8s" icon={Clock} />
      </div>

      <Card className="mt-4 overflow-hidden">
        <div className="divide-y divide-border">
          {rules.map((r) => (
            <div key={r.id} className="flex items-center gap-4 px-5 py-4">
              <div
                className={cn(
                  "grid h-10 w-10 place-items-center rounded-lg",
                  r.active ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground",
                )}
              >
                <Zap className="h-4.5 w-4.5" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <div className="font-semibold">{r.name}</div>
                  <Badge variant={r.active ? "success" : "secondary"} className="text-[10px]">
                    {r.active ? "Live" : "Paused"}
                  </Badge>
                </div>
                <div className="mt-0.5 flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
                  <span className="rounded bg-muted px-1.5 py-0.5 font-mono text-[10px]">WHEN</span>
                  <span>{r.trigger}</span>
                  <span className="text-muted-foreground/50">→</span>
                  <span className="rounded bg-primary/10 px-1.5 py-0.5 font-mono text-[10px] text-primary">THEN</span>
                  <span>{r.reward}</span>
                </div>
              </div>
              <div className="hidden text-right md:block">
                <div className="font-display text-sm font-bold">{r.fires.toLocaleString("en-IN")}</div>
                <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Fired (30d)</div>
              </div>
              <Switch checked={r.active} onCheckedChange={() => toggleRule(r.id)} />
              <Button
                variant="ghost"
                size="sm"
                onClick={() => removeRule(r.id)}
                className="text-muted-foreground hover:text-destructive"
                aria-label="Remove rule"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </Button>
            </div>
          ))}
        </div>
      </Card>

      {/* Pre-built rule library */}
      <div className="mt-8">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
          <Sparkles className="h-3.5 w-3.5" /> Rule library
        </div>
        <div className="mt-1 font-display text-base font-semibold">One-click starter rules</div>
        <div className="mt-3 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {STARTER_LIBRARY.map((p) => (
            <Card key={p.t} className="transition-all hover:-translate-y-0.5 hover:shadow-md">
              <CardContent className="p-4">
                <div className="font-semibold">{p.t}</div>
                <div className="mt-1 text-xs text-muted-foreground">{p.d}</div>
                <Button
                  variant="outline"
                  size="sm"
                  className="mt-3 w-full"
                  onClick={() => addPreset(p)}
                >
                  Add rule
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

function StatCard({
  label,
  value,
  icon: Icon,
}: {
  label: string;
  value: string;
  icon: React.ComponentType<{ className?: string }>;
}) {
  return (
    <Card>
      <CardContent className="flex items-center gap-4 p-5">
        <div className="grid h-11 w-11 place-items-center rounded-xl bg-primary/10 text-primary">
          <Icon className="h-5 w-5" />
        </div>
        <div>
          <div className="font-display text-2xl font-bold">{value}</div>
          <div className="text-xs text-muted-foreground">{label}</div>
        </div>
      </CardContent>
    </Card>
  );
}
