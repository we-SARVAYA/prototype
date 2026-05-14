"use client";
import { Bell, Search, ChevronDown } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { SaffronLogo } from "@/components/brand/saffron-logo";

export function AdminTopbar() {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-background/95 px-5 backdrop-blur lg:px-8">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-1.5">
          <SaffronLogo size="sm" />
          <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
        </div>
        <div className="relative hidden md:block">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Search customers, campaigns, outlets…" className="h-9 w-[360px] pl-9" />
        </div>
      </div>
      <div className="flex items-center gap-3">
        <Badge variant="success" className="hidden md:inline-flex">
          <span className="mr-1 inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-success" />
          Live data
        </Badge>
        <button className="relative grid h-9 w-9 place-items-center rounded-full border border-border bg-card hover:bg-secondary">
          <Bell className="h-4 w-4" />
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-primary ring-2 ring-background" />
        </button>
        <div className="flex items-center gap-2 rounded-full border border-border bg-card py-1 pl-1 pr-3">
          <Avatar className="h-7 w-7">
            <AvatarFallback className="bg-primary/15 text-[10px] font-bold text-primary">AK</AvatarFallback>
          </Avatar>
          <div className="hidden leading-tight md:block">
            <div className="text-xs font-semibold">Aarav K.</div>
            <div className="text-[10px] text-muted-foreground">Brand admin</div>
          </div>
        </div>
      </div>
    </header>
  );
}
