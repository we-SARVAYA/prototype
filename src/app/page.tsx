import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  CircleDollarSign,
  Gift,
  LayoutDashboard,
  MessageSquareHeart,
  ScanLine,
  Smartphone,
  Sparkles,
  Utensils,
  Users,
  Zap,
} from "lucide-react";
import { FudrLogo } from "@/components/brand/fudr-logo";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SaffronLogo } from "@/components/brand/saffron-logo";

const features = [
  { icon: Gift, title: "Loyalty Engine", text: "Points, tiers, item-based rewards, brand wallets — mix and match." },
  { icon: Smartphone, title: "Branded Mobile App", text: "A private-label iOS + Android app under your chain's identity." },
  { icon: ScanLine, title: "Omnichannel Redemption", text: "Redeem points in-store at billing or in-app — consistent everywhere." },
  { icon: MessageSquareHeart, title: "Guest Feedback", text: "Real-time feedback, trend analysis, and concern flagging." },
  { icon: Sparkles, title: "Personalized Marketing", text: "Persona-based campaigns across app, WhatsApp, Instagram, SMS, email." },
  { icon: Zap, title: "Connected Journeys", text: "Streak-based sequences that bring guests back visit after visit." },
  { icon: BarChart3, title: "Actionable Insights", text: "Customer behavior, campaign ROI, and trend reports in one place." },
  { icon: CircleDollarSign, title: "Brand Wallet + VIP", text: "Stored-value wallets and VIP tiers that lock in your best guests." },
  { icon: Users, title: "Persona Generation", text: "RFM-based segments that turn transactions into guest profiles." },
  { icon: Utensils, title: "POS & KDS Integration", text: "Plug into Petpooja, Posist, and more — zero staff training." },
];

export default function LandingPage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-warm-gradient">
      {/* Top nav */}
      <header className="relative z-20">
        <div className="container flex h-16 items-center justify-between">
          <FudrLogo />
          <nav className="hidden items-center gap-6 text-sm text-muted-foreground md:flex">
            <a href="#features" className="hover:text-foreground">Features</a>
            <a href="#how" className="hover:text-foreground">How it works</a>
            <a href="#demo" className="hover:text-foreground">Live demo</a>
          </nav>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/admin">Admin demo</Link>
            </Button>
            <Button size="sm" asChild>
              <Link href="/app">Customer app</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative">
        <div className="absolute inset-0 bg-grid opacity-60" />
        <div className="container relative z-10 grid grid-cols-1 items-center gap-10 py-16 md:grid-cols-12 md:py-24">
          <div className="md:col-span-7">
            <Badge variant="accent" className="mb-4 px-3 py-1 text-[11px]">
              <Sparkles className="mr-1.5 h-3 w-3" />
              For restaurant chains that want guests to come back
            </Badge>
            <h1 className="font-display text-4xl font-extrabold leading-[1.05] tracking-tight md:text-6xl">
              Loyalty, ordering, and guest intelligence —
              <br />
              <span className="shimmer-text">all under your brand.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base text-muted-foreground md:text-lg">
              FUDR gives your restaurant chain a branded mobile app, a modular loyalty engine,
              personalized multi-channel campaigns, and a live insights dashboard — plugged into
              your existing POS and KDS with zero training overhead.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button size="xl" asChild>
                <Link href="/admin">
                  <LayoutDashboard className="mr-1" />
                  Enter Admin Console
                  <ArrowRight className="ml-1" />
                </Link>
              </Button>
              <Button size="xl" variant="outline" asChild>
                <Link href="/app">
                  <Smartphone className="mr-1" />
                  Try the Customer App
                </Link>
              </Button>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-6 text-xs text-muted-foreground">
              <span>Trusted by F&B brands across India</span>
              <div className="flex items-center gap-4 opacity-70">
                <span className="font-display font-semibold tracking-wider">NOTHING BEFORE COFFEE</span>
                <span className="font-display font-semibold tracking-wider">PARATHA EXPRESS</span>
                <span className="font-display font-semibold tracking-wider">KAATI ZONE</span>
              </div>
            </div>
          </div>

          {/* Hero right — floating app preview */}
          <div className="relative flex justify-center md:col-span-5">
            <div className="relative">
              <div className="absolute -inset-8 rounded-full bg-accent/20 blur-3xl" />
              <div className="relative w-[280px] rounded-[32px] border border-border bg-background p-3 shadow-2xl">
                <div className="rounded-[24px] bg-[#FFF6E8] p-4">
                  <SaffronLogo size="sm" />
                  <div className="mt-4 rounded-2xl bg-white p-4 shadow-sm">
                    <div className="text-xs font-medium uppercase tracking-wider text-[#C1440E]/70">
                      Loyalty balance
                    </div>
                    <div className="mt-1 font-display text-3xl font-extrabold text-[#C1440E]">
                      4,280 <span className="text-sm font-semibold">pts</span>
                    </div>
                    <div className="mt-2 flex items-center justify-between text-[11px] text-muted-foreground">
                      <span>Gold tier</span>
                      <span>720 to Platinum</span>
                    </div>
                    <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-amber-100">
                      <div className="h-full w-[72%] rounded-full bg-gradient-to-r from-[#F5A623] to-[#C1440E]" />
                    </div>
                  </div>
                  <div className="mt-3 rounded-2xl border border-dashed border-[#C1440E]/20 bg-white p-3">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-[#C1440E]">
                      Weekend offer
                    </div>
                    <div className="mt-0.5 text-sm font-semibold text-[#2b1810]">
                      Free mango lassi with any biryani
                    </div>
                  </div>
                </div>
              </div>
              {/* Floating insight card */}
              <Card className="absolute -left-20 top-20 hidden w-[200px] rotate-[-6deg] p-3 shadow-xl md:block">
                <div className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
                  Repeat-visit rate
                </div>
                <div className="font-display text-2xl font-bold text-success">+23.6%</div>
                <div className="mt-1 text-[11px] text-muted-foreground">vs last quarter</div>
              </Card>
              <Card className="absolute -right-14 top-8 hidden w-[200px] rotate-[4deg] p-3 shadow-xl md:block">
                <div className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
                  Active members
                </div>
                <div className="font-display text-2xl font-bold">1.84L</div>
                <div className="mt-1 text-[11px] text-muted-foreground">across 18 outlets</div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Dual entry cards */}
      <section id="demo" className="container relative z-10 pb-20">
        <div className="grid gap-4 md:grid-cols-2">
          <Link
            href="/admin"
            className="group relative overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-primary/5 to-accent/10 p-8 transition-all hover:-translate-y-1 hover:shadow-xl"
          >
            <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-primary/10 blur-2xl" />
            <div className="relative flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
                  <LayoutDashboard className="h-3.5 w-3.5" />
                  For restaurant chains
                </div>
                <h3 className="mt-3 font-display text-2xl font-bold">Admin Console</h3>
                <p className="mt-2 max-w-md text-sm text-muted-foreground">
                  Design loyalty programs, launch multi-channel campaigns, read insights, and
                  manage every outlet from one dashboard.
                </p>
              </div>
              <ArrowRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:translate-x-1" />
            </div>
            <div className="relative mt-6 flex flex-wrap gap-2">
              {["Loyalty Engine", "Campaigns", "Personas", "Insights", "POS Integration"].map((t) => (
                <Badge key={t} variant="secondary" className="font-normal">
                  {t}
                </Badge>
              ))}
            </div>
          </Link>

          <Link
            href="/app"
            className="group relative overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-accent/10 to-primary/5 p-8 transition-all hover:-translate-y-1 hover:shadow-xl"
          >
            <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-accent/20 blur-2xl" />
            <div className="relative flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[hsl(var(--brand-paprika))]">
                  <Smartphone className="h-3.5 w-3.5" />
                  A sample branded app
                </div>
                <h3 className="mt-3 font-display text-2xl font-bold">Customer App: Saffron House</h3>
                <p className="mt-2 max-w-md text-sm text-muted-foreground">
                  Experience a private-label FUDR app for a fictional Indian casual-dining chain —
                  loyalty, ordering, reservations, feedback, all in one.
                </p>
              </div>
              <ArrowRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:translate-x-1" />
            </div>
            <div className="relative mt-6 flex flex-wrap gap-2">
              {["Loyalty wallet", "Order online", "Reserve a table", "Streak journeys", "Offers inbox"].map((t) => (
                <Badge key={t} variant="secondary" className="font-normal">
                  {t}
                </Badge>
              ))}
            </div>
          </Link>
        </div>
      </section>

      {/* Feature grid */}
      <section id="features" className="container relative z-10 pb-24">
        <div className="mx-auto max-w-2xl text-center">
          <Badge variant="accent" className="mb-3">One platform, every touchpoint</Badge>
          <h2 className="font-display text-3xl font-bold md:text-4xl">
            Everything you need to turn diners into regulars
          </h2>
          <p className="mt-3 text-muted-foreground">
            From the in-store bill to the WhatsApp ping, every guest moment flows through one
            unified system.
          </p>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <Card key={f.title} className="p-5 transition-colors hover:bg-secondary/50">
              <div className="grid h-10 w-10 place-items-center rounded-lg bg-primary/10 text-primary">
                <f.icon className="h-5 w-5" />
              </div>
              <div className="mt-3 font-display text-base font-semibold">{f.title}</div>
              <div className="mt-1 text-sm text-muted-foreground">{f.text}</div>
            </Card>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="container relative z-10 pb-24">
        <div className="grid gap-6 rounded-3xl border bg-card p-8 md:grid-cols-3 md:p-10">
          <div>
            <Badge variant="default" className="mb-2">01</Badge>
            <h3 className="font-display text-lg font-bold">Plug into your POS</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              We connect to your existing Petpooja, Posist, or similar system. No new hardware, no
              staff training.
            </p>
          </div>
          <div>
            <Badge variant="default" className="mb-2">02</Badge>
            <h3 className="font-display text-lg font-bold">Launch your branded app</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Ship a private-label app on iOS and Android with your logo, colors, and menu in
              days — not months.
            </p>
          </div>
          <div>
            <Badge variant="default" className="mb-2">03</Badge>
            <h3 className="font-display text-lg font-bold">Grow repeat visits</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Design loyalty programs and personalized journeys that actually bring guests back — and
              measure every rupee.
            </p>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="container relative z-10 pb-20">
        <div className="overflow-hidden rounded-3xl border bg-gradient-to-br from-primary to-[hsl(var(--brand-paprika))] p-10 text-primary-foreground">
          <div className="grid gap-6 md:grid-cols-2 md:items-center">
            <div>
              <h2 className="font-display text-3xl font-bold">Walk through the prototype</h2>
              <p className="mt-2 max-w-lg text-primary-foreground/80">
                This is a fully interactive preview with mock data. Both the admin dashboard and the
                branded customer app are live and navigable.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row md:justify-end">
              <Button size="xl" variant="secondary" asChild>
                <Link href="/admin">Open Admin Console →</Link>
              </Button>
              <Button size="xl" variant="accent" asChild>
                <Link href="/app">Open Customer App →</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-border py-6">
        <div className="container flex flex-col items-center justify-between gap-3 text-xs text-muted-foreground md:flex-row">
          <div>© 2026 FUDR. A loyalty OS for restaurant chains.</div>
          <div>Prototype demo • Mock data • Not a production environment</div>
        </div>
      </footer>
    </div>
  );
}
