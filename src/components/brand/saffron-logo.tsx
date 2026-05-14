import { cn } from "@/lib/utils";

export function SaffronLogo({ className, size = "md" }: { className?: string; size?: "sm" | "md" | "lg" }) {
  const sizes = {
    sm: { wrap: "h-8 w-8", text: "text-xs" },
    md: { wrap: "h-10 w-10", text: "text-sm" },
    lg: { wrap: "h-14 w-14", text: "text-lg" },
  }[size];
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <div
        className={cn(
          "relative grid place-items-center rounded-full shadow-md",
          sizes.wrap,
        )}
        style={{
          background: "radial-gradient(circle at 30% 30%, #F5A623, #C1440E 75%)",
        }}
      >
        <div className="absolute inset-0.5 rounded-full bg-gradient-to-br from-white/20 to-transparent" />
        <span className={cn("relative font-display font-extrabold text-white tracking-tight", sizes.text)}>
          SH
        </span>
      </div>
      <div className="leading-tight">
        <div className="font-display text-[15px] font-bold tracking-tight text-[#C1440E]">Saffron House</div>
        <div className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#8a4a1a]/80">
          Every meal, a story.
        </div>
      </div>
    </div>
  );
}
