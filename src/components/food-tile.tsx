import { cn } from "@/lib/utils";

/* Illustrated food tile — no external images, pure CSS/SVG. */
const palettes: Record<string, { bg: string; accent: string; glyph: string }> = {
  biryani: { bg: "from-amber-100 to-orange-200", accent: "text-orange-700", glyph: "🍚" },
  "butter-chicken": { bg: "from-orange-100 to-red-200", accent: "text-red-700", glyph: "🍗" },
  galouti: { bg: "from-rose-100 to-amber-200", accent: "text-rose-800", glyph: "🥘" },
  paneer: { bg: "from-yellow-100 to-orange-100", accent: "text-amber-700", glyph: "🧀" },
  rogan: { bg: "from-red-100 to-rose-200", accent: "text-red-800", glyph: "🍛" },
  dal: { bg: "from-amber-50 to-yellow-200", accent: "text-amber-800", glyph: "🫘" },
  lassi: { bg: "from-yellow-50 to-amber-100", accent: "text-amber-700", glyph: "🥭" },
  gulab: { bg: "from-amber-100 to-rose-200", accent: "text-rose-700", glyph: "🍡" },
  // Store
  beans: { bg: "from-amber-200 to-amber-700", accent: "text-amber-900", glyph: "☕" },
  coldbrew: { bg: "from-stone-200 to-amber-900", accent: "text-stone-900", glyph: "🧊" },
  mug: { bg: "from-orange-100 to-rose-200", accent: "text-orange-800", glyph: "🍵" },
  tumbler: { bg: "from-red-200 to-red-500", accent: "text-white", glyph: "🥤" },
  cup: { bg: "from-yellow-50 to-amber-200", accent: "text-amber-800", glyph: "☕" },
  apron: { bg: "from-neutral-200 to-stone-300", accent: "text-stone-800", glyph: "🥼" },
  tshirt: { bg: "from-orange-100 to-amber-200", accent: "text-orange-800", glyph: "👕" },
  book: { bg: "from-amber-200 to-rose-300", accent: "text-rose-900", glyph: "📖" },
  spice: { bg: "from-red-100 to-orange-300", accent: "text-red-800", glyph: "🧂" },
  tote: { bg: "from-amber-100 to-stone-300", accent: "text-stone-800", glyph: "🛍️" },
};

export function FoodTile({ kind, className, size = "md" }: { kind: string; className?: string; size?: "sm" | "md" | "lg" }) {
  const p = palettes[kind] || palettes.biryani;
  const sizing = { sm: "h-14 w-14 text-2xl", md: "h-20 w-20 text-3xl", lg: "h-28 w-full text-5xl" }[size];
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-xl bg-gradient-to-br shadow-inner grid place-items-center",
        p.bg,
        sizing,
        className,
      )}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.5),transparent_60%)]" />
      <span className="relative" role="img" aria-hidden>
        {p.glyph}
      </span>
    </div>
  );
}
