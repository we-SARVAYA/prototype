import { cn } from "@/lib/utils";

export function FudrLogo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <div className="relative grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-primary to-accent shadow-sm">
        <div className="absolute inset-1 rounded-md bg-gradient-to-br from-white/25 to-transparent" />
        <span className="relative font-display text-[15px] font-extrabold text-white tracking-tight">F</span>
      </div>
      <div className="flex flex-col leading-tight">
        <span className="font-display text-base font-bold tracking-tight">FUDR</span>
        <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
          Loyalty OS
        </span>
      </div>
    </div>
  );
}

export function FudrMark({ className }: { className?: string }) {
  return (
    <div className={cn("grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br from-primary to-accent shadow", className)}>
      <span className="font-display text-sm font-extrabold text-white">F</span>
    </div>
  );
}
