"use client";
import { useState } from "react";
import {
  ArrowRight,
  Check,
  Flame,
  Flag,
  Gift,
  GripVertical,
  Play,
  Plus,
  Save,
  Trash2,
  Trophy,
  Users,
  Zap,
} from "lucide-react";
import { PageHeader } from "@/components/admin/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";

type Step = {
  id: string;
  visit: number;
  reward: string;
  expires: string;
  active: boolean;
};

const initialSteps: Step[] = [
  { id: "s1", visit: 1, reward: "₹100 off your next order", expires: "7 days", active: true },
  { id: "s2", visit: 2, reward: "Free mango lassi", expires: "14 days", active: true },
  { id: "s3", visit: 3, reward: "Free dessert of choice", expires: "14 days", active: true },
  { id: "s4", visit: 4, reward: "Chef's tasting platter for 2", expires: "30 days", active: true },
];

const sampleJourneys = [
  { name: "Monsoon Regulars Streak", status: "live", steps: 4, enrolled: 8240, completed: 1820 },
  { name: "Second Visit Unlock", status: "live", steps: 2, enrolled: 15320, completed: 4940 },
  { name: "Birthday Month Journey", status: "live", steps: 3, enrolled: 3120, completed: 1210 },
  { name: "Win-back Cascade", status: "draft", steps: 4, enrolled: 0, completed: 0 },
];

export default function JourneysPage() {
  const [steps, setSteps] = useState<Step[]>(initialSteps);
  const [title, setTitle] = useState("Monsoon Regulars Streak");
  const [window, setWindow] = useState("30");

  const updateStep = (id: string, patch: Partial<Step>) =>
    setSteps(steps.map((s) => (s.id === id ? { ...s, ...patch } : s)));
  const removeStep = (id: string) => setSteps(steps.filter((s) => s.id !== id));
  const addStep = () =>
    setSteps([
      ...steps,
      {
        id: `s${Date.now()}`,
        visit: steps.length + 1,
        reward: "New reward",
        expires: "14 days",
        active: true,
      },
    ]);

  return (
    <div className="animate-fade-in">
      <PageHeader
        eyebrow="Connected Journeys"
        title="Streak-based sequences that drive repeat visits"
        description="Design a chain of exclusive rewards that unlock one after another. Every step is an excuse to come back."
        actions={
          <>
            <Button variant="outline" size="sm">
              <Play /> Preview
            </Button>
            <Button size="sm">
              <Save /> Save journey
            </Button>
          </>
        }
      />

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Card className="mb-4">
            <CardContent className="p-5">
              <div className="grid gap-4 md:grid-cols-3">
                <div className="md:col-span-2">
                  <Label>Journey name</Label>
                  <Input value={title} onChange={(e) => setTitle(e.target.value)} className="mt-1.5" />
                </div>
                <div>
                  <Label>Completion window</Label>
                  <Select value={window} onValueChange={setWindow}>
                    <SelectTrigger className="mt-1.5">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="14">14 days</SelectItem>
                      <SelectItem value="30">30 days</SelectItem>
                      <SelectItem value="60">60 days</SelectItem>
                      <SelectItem value="90">90 days</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Canvas */}
          <Card>
            <CardContent className="p-5">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <div className="font-display text-sm font-semibold">Journey canvas</div>
                  <div className="text-xs text-muted-foreground">Drag to reorder. Each step unlocks the next.</div>
                </div>
                <Badge variant="outline">{steps.length} steps</Badge>
              </div>

              <div className="relative">
                {/* One continuous connector running through the center of every node */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute left-[41px] top-[42px] bottom-[42px] w-0.5 rounded-full bg-gradient-to-b from-primary/70 via-primary/25 to-success/70"
                />
                <div className="relative z-10 flex items-start gap-3">
                  <StartNode />
                </div>

                <div className="mt-4 space-y-3">
                  {steps.map((s, i) => (
                    <div key={s.id} className="group relative flex gap-3">
                      <div className="relative z-10 grid h-[84px] w-[84px] shrink-0 place-items-center rounded-2xl border-2 border-dashed border-primary/40 bg-primary/5 text-primary">
                        <div className="text-center">
                          <div className="text-[10px] font-semibold uppercase tracking-wider">Visit</div>
                          <div className="font-display text-2xl font-bold">{s.visit}</div>
                        </div>
                      </div>
                      <Card className="flex-1 transition-colors group-hover:border-primary/50">
                        <CardContent className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center">
                          <GripVertical className="hidden h-4 w-4 cursor-grab text-muted-foreground sm:block" />
                          <div className="flex-1 space-y-2">
                            <div className="flex items-center gap-2">
                              <Gift className="h-3.5 w-3.5 text-primary" />
                              <Input
                                value={s.reward}
                                onChange={(e) => updateStep(s.id, { reward: e.target.value })}
                                className="h-8 border-0 bg-transparent px-0 font-semibold shadow-none focus-visible:ring-0"
                              />
                            </div>
                            <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                              <Badge variant="secondary" className="font-normal">Unlocks after visit {s.visit - 1 || "enrol"}</Badge>
                              <span>·</span>
                              <span>Reward expires in {s.expires}</span>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Switch checked={s.active} onCheckedChange={(v) => updateStep(s.id, { active: v })} />
                            <Button
                              size="icon"
                              variant="ghost"
                              onClick={() => removeStep(s.id)}
                              className="opacity-0 group-hover:opacity-100"
                            >
                              <Trash2 className="h-4 w-4 text-destructive" />
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex items-start gap-3">
                  <Button
                    variant="outline"
                    onClick={addStep}
                    className="h-[84px] w-[84px] shrink-0 flex-col gap-1 border-dashed text-muted-foreground"
                  >
                    <Plus className="h-4 w-4" />
                    <span className="text-[10px]">Add step</span>
                  </Button>
                  <Card className="flex-1">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-2 text-success">
                        <Trophy className="h-4 w-4" />
                        <span className="text-sm font-semibold">Finale</span>
                      </div>
                      <div className="mt-1 text-xs text-muted-foreground">
                        Grand reward for completing the streak. Great place to put something pitch-worthy.
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div className="mt-4 flex items-start gap-3">
                  <div className="grid h-[84px] w-[84px] shrink-0 place-items-center rounded-2xl bg-success text-success-foreground shadow-sm">
                    <Flag className="h-6 w-6" />
                  </div>
                  <Card className="flex-1 border-success/30 bg-success/5">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-display text-sm font-semibold">Journey complete</div>
                          <div className="text-xs text-muted-foreground">
                            Auto-enrol into "VIP Nudge" after completion
                          </div>
                        </div>
                        <Switch defaultChecked />
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          <Card>
            <CardContent className="p-5">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
                <Zap className="h-3.5 w-3.5" /> Trigger
              </div>
              <div className="mt-3 space-y-2 text-sm">
                <label className="flex items-center gap-2 rounded-md border border-primary bg-primary/5 px-3 py-2">
                  <input type="radio" name="trigger" defaultChecked className="accent-primary" />
                  First qualifying visit this month
                </label>
                <label className="flex items-center gap-2 rounded-md border px-3 py-2">
                  <input type="radio" name="trigger" className="accent-primary" />
                  Customer sign-up
                </label>
                <label className="flex items-center gap-2 rounded-md border px-3 py-2">
                  <input type="radio" name="trigger" className="accent-primary" />
                  Manual enrolment (via campaign)
                </label>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-5">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
                <Users className="h-3.5 w-3.5" /> Eligibility
              </div>
              <div className="mt-3 space-y-2 text-sm">
                <label className="flex items-center justify-between rounded-md border px-3 py-2">
                  <span>All members</span>
                  <Switch />
                </label>
                <label className="flex items-center justify-between rounded-md border px-3 py-2">
                  <span>Gold & Platinum only</span>
                  <Switch />
                </label>
                <label className="flex items-center justify-between rounded-md border px-3 py-2">
                  <span>Promising + At Risk personas</span>
                  <Switch defaultChecked />
                </label>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-5">
              <div className="flex items-center gap-2">
                <Flame className="h-4 w-4 text-primary" />
                <div className="font-display text-sm font-semibold">Live journeys</div>
              </div>
              <div className="mt-3 space-y-2">
                {sampleJourneys.map((j) => (
                  <div key={j.name} className="flex items-center justify-between rounded-md border p-3">
                    <div className="min-w-0">
                      <div className="truncate text-sm font-semibold">{j.name}</div>
                      <div className="text-[11px] text-muted-foreground">
                        {j.steps} steps · {j.enrolled.toLocaleString("en-IN")} enrolled
                      </div>
                    </div>
                    <Badge variant={j.status === "live" ? "success" : "outline"} className="capitalize">
                      {j.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Footer CTA */}
      <Card className="mt-6 bg-gradient-to-r from-primary/5 to-accent/10">
        <CardContent className="flex flex-col items-start justify-between gap-3 p-5 md:flex-row md:items-center">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-lg bg-primary text-primary-foreground">
              <Check className="h-5 w-5" />
            </div>
            <div>
              <div className="font-display text-sm font-semibold">Looks good — ready to roll out?</div>
              <div className="text-xs text-muted-foreground">
                ~14,200 eligible members will be enrolled over 30 days.
              </div>
            </div>
          </div>
          <Button size="sm">
            Publish journey <ArrowRight className="ml-1 h-4 w-4" />
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

function StartNode() {
  return (
    <>
      <div className="relative z-10 grid h-[84px] w-[84px] shrink-0 place-items-center rounded-2xl bg-primary text-primary-foreground shadow-sm">
        <Play className="h-6 w-6" />
      </div>
      <Card className="flex-1 border-primary/30 bg-primary/5">
        <CardContent className="p-4">
          <div className="font-display text-sm font-semibold">Start</div>
          <div className="text-xs text-muted-foreground">
            Customer is enrolled when the trigger fires. Progress is tracked automatically.
          </div>
        </CardContent>
      </Card>
    </>
  );
}
