"use client";
import { useMemo, useState } from "react";
import { Check, Minus, Plus, ShoppingBag, Store, Truck } from "lucide-react";
import { storeItems } from "@/lib/mock-data";
import { FoodTile } from "@/components/food-tile";
import { cn, formatINR } from "@/lib/utils";

const CATEGORIES = ["All", "Coffee", "Mugs", "Merch"];
type CartItem = { id: string; qty: number };

export default function StorePage() {
  const [cat, setCat] = useState("All");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [applyPoints, setApplyPoints] = useState(false);
  const [stage, setStage] = useState<"shop" | "cart" | "success">("shop");

  const filtered = cat === "All" ? storeItems : storeItems.filter((i) => i.category === cat);

  const subtotal = useMemo(
    () => cart.reduce((s, c) => s + (storeItems.find((m) => m.id === c.id)?.price || 0) * c.qty, 0),
    [cart],
  );
  const shipping = subtotal > 0 ? (subtotal >= 699 ? 0 : 60) : 0;
  const pointsDiscount = applyPoints ? Math.min(500, Math.floor(subtotal * 0.1)) : 0;
  const total = Math.max(0, subtotal + shipping - pointsDiscount);
  const earned = Math.round(total / 20);
  const cartQty = cart.reduce((s, c) => s + c.qty, 0);

  const addItem = (id: string) =>
    setCart((prev) => {
      const ex = prev.find((c) => c.id === id);
      if (ex) return prev.map((c) => (c.id === id ? { ...c, qty: c.qty + 1 } : c));
      return [...prev, { id, qty: 1 }];
    });
  const removeItem = (id: string) =>
    setCart((prev) =>
      prev
        .map((c) => (c.id === id ? { ...c, qty: c.qty - 1 } : c))
        .filter((c) => c.qty > 0),
    );

  if (stage === "success") {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-3 p-6 text-center">
        <div className="grid h-16 w-16 place-items-center rounded-full bg-green-100 text-green-700">
          <Check className="h-8 w-8" />
        </div>
        <div className="font-display text-xl font-bold text-[#2a1810]">Order placed!</div>
        <div className="text-sm text-[#8a6a4a]">
          We'll ship your order within 2 business days. You earned{" "}
          <span className="font-bold text-[#C1440E]">+{earned} pts</span>.
        </div>
        <div className="rounded-xl border border-[#f1d9b3] bg-[#FFF6E8] px-4 py-2 text-[11px] text-[#8a6a4a]">
          Tracking updates will arrive on WhatsApp.
        </div>
        <button
          onClick={() => {
            setCart([]);
            setStage("shop");
            setApplyPoints(false);
          }}
          className="mt-2 rounded-full bg-[#C1440E] px-6 py-2 text-sm font-bold text-white"
        >
          Back to the store
        </button>
      </div>
    );
  }

  if (stage === "cart") {
    return (
      <div className="flex h-full flex-col">
        <div className="flex-1 overflow-y-auto p-3">
          <div className="font-display text-base font-bold text-[#2a1810]">Your bag</div>
          <div className="mt-3 space-y-2">
            {cart.length === 0 && (
              <div className="rounded-xl border border-dashed border-[#f1d9b3] p-8 text-center text-sm text-[#8a6a4a]">
                Your bag is empty.
              </div>
            )}
            {cart.map((c) => {
              const item = storeItems.find((m) => m.id === c.id);
              if (!item) return null;
              return (
                <div key={c.id} className="flex items-center gap-3 rounded-xl border border-[#f1d9b3] bg-white p-3">
                  <FoodTile kind={item.image} size="sm" />
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-semibold text-[#2a1810]">{item.name}</div>
                    <div className="text-[11px] text-[#8a6a4a]">{formatINR(item.price)} each</div>
                  </div>
                  <div className="flex items-center gap-1.5 rounded-full border border-[#f1d9b3] bg-[#FFF6E8] px-1">
                    <button
                      onClick={() => removeItem(c.id)}
                      className="grid h-6 w-6 place-items-center rounded-full text-[#C1440E]"
                    >
                      <Minus className="h-3 w-3" />
                    </button>
                    <span className="min-w-[14px] text-center text-[11px] font-bold">{c.qty}</span>
                    <button
                      onClick={() => addItem(c.id)}
                      className="grid h-6 w-6 place-items-center rounded-full bg-[#C1440E] text-white"
                    >
                      <Plus className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {cart.length > 0 && (
            <>
              {subtotal < 699 && (
                <div className="mt-3 rounded-xl border border-dashed border-[#C1440E]/30 bg-[#FFF6E8] p-3 text-[11px] text-[#8a6a4a]">
                  <span className="font-bold text-[#C1440E]">
                    {formatINR(699 - subtotal)} away
                  </span>{" "}
                  from free shipping.
                </div>
              )}

              <label className="mt-3 flex items-center justify-between rounded-xl border border-[#f1d9b3] bg-white p-3">
                <div>
                  <div className="text-[11px] font-semibold text-[#2a1810]">
                    Use 1,000 pts for {formatINR(Math.min(500, Math.floor(subtotal * 0.1)))} off
                  </div>
                  <div className="text-[10px] text-[#8a6a4a]">Balance: 4,280 pts</div>
                </div>
                <input
                  type="checkbox"
                  checked={applyPoints}
                  onChange={(e) => setApplyPoints(e.target.checked)}
                  className="h-5 w-5 accent-[#C1440E]"
                />
              </label>

              <div className="mt-3 rounded-xl border border-[#f1d9b3] bg-white p-3 text-[11px]">
                <Row k="Subtotal" v={formatINR(subtotal)} />
                {applyPoints && (
                  <Row k="Points discount" v={`- ${formatINR(pointsDiscount)}`} accent="text-green-700" />
                )}
                <Row k="Shipping" v={shipping === 0 ? "Free" : formatINR(shipping)} />
                <div className="my-2 h-px bg-[#f1d9b3]" />
                <Row k="Total" v={formatINR(total)} bold />
                <div className="mt-1 text-[10px] text-[#C1440E]">You'll earn +{earned} points</div>
              </div>

              <div className="mt-3 rounded-xl border border-[#f1d9b3] bg-white p-3">
                <div className="flex items-center gap-2 text-[11px] font-semibold text-[#2a1810]">
                  <Truck className="h-3.5 w-3.5 text-[#C1440E]" />
                  Deliver to
                </div>
                <div className="mt-1 text-[11px] text-[#8a6a4a]">
                  Priya M. · 304, Brigade Meadows, Koramangala, Bengaluru 560034
                </div>
                <button className="mt-2 text-[10px] font-bold text-[#C1440E]">Change address</button>
              </div>
            </>
          )}
        </div>
        <div className="border-t border-[#f1d9b3] bg-white p-3">
          {cart.length > 0 ? (
            <button
              onClick={() => setStage("success")}
              className="w-full rounded-full bg-[#C1440E] py-3 text-sm font-bold text-white"
            >
              Place order · {formatINR(total)}
            </button>
          ) : (
            <button
              onClick={() => setStage("shop")}
              className="w-full rounded-full bg-[#C1440E] py-3 text-sm font-bold text-white"
            >
              Browse the store
            </button>
          )}
        </div>
      </div>
    );
  }

  // shop stage
  return (
    <div className="flex h-full flex-col">
      {/* Banner */}
      <div className="relative m-3 overflow-hidden rounded-2xl bg-gradient-to-br from-[#2a1810] to-[#4a2410] p-4 text-white">
        <div className="absolute -right-6 -top-6 h-28 w-28 rounded-full bg-[#F5A623]/25 blur-2xl" />
        <div className="relative flex items-center gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-xl bg-white/15">
            <Store className="h-5 w-5 text-[#F5A623]" />
          </div>
          <div className="flex-1">
            <div className="text-[10px] font-bold uppercase tracking-wider text-[#F5A623]">
              Saffron House Store
            </div>
            <div className="font-display text-base font-bold leading-tight">
              Take the kitchen home with you
            </div>
            <div className="mt-0.5 text-[11px] opacity-80">
              Free shipping over ₹699 · Members earn 2× points
            </div>
          </div>
        </div>
      </div>

      {/* Category chips */}
      <div className="sticky top-0 z-10 border-b border-[#f1d9b3] bg-[#FFFBF4] px-3 py-2">
        <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={cn(
                "shrink-0 rounded-full px-3 py-1.5 text-[11px] font-semibold",
                cat === c ? "bg-[#C1440E] text-white" : "bg-white text-[#8a6a4a] ring-1 ring-[#f1d9b3]",
              )}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-3 pb-20">
        {/* Featured row — 2 wide cards */}
        {cat === "All" && (
          <div className="mb-3 grid grid-cols-2 gap-2">
            {storeItems.slice(0, 2).map((m) => (
              <div key={m.id} className="overflow-hidden rounded-xl border border-[#f1d9b3] bg-white">
                <FoodTile kind={m.image} size="lg" className="h-24" />
                <div className="p-2.5">
                  {m.tag && (
                    <span className="inline-block rounded bg-[#FFF6E8] px-1.5 py-0.5 text-[9px] font-bold text-[#C1440E]">
                      {m.tag}
                    </span>
                  )}
                  <div className="mt-1 line-clamp-2 text-[11px] font-bold text-[#2a1810]">{m.name}</div>
                  <div className="mt-1 flex items-center justify-between">
                    <span className="text-[12px] font-bold text-[#2a1810]">{formatINR(m.price)}</span>
                    <button
                      onClick={() => addItem(m.id)}
                      className="rounded-full bg-[#C1440E] px-2.5 py-1 text-[10px] font-bold text-white"
                    >
                      Add
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Category header */}
        {cat === "All" && (
          <div className="mb-2 mt-1 font-display text-sm font-bold text-[#2a1810]">All products</div>
        )}

        <div className="space-y-2.5">
          {filtered.map((m) => {
            const inCart = cart.find((c) => c.id === m.id)?.qty || 0;
            return (
              <div key={m.id} className="flex gap-3 rounded-xl border border-[#f1d9b3] bg-white p-3">
                <FoodTile kind={m.image} size="md" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="text-[10px] font-semibold uppercase tracking-wider text-[#8a6a4a]">
                        {m.category}
                      </div>
                      <div className="mt-0.5 text-sm font-bold text-[#2a1810]">{m.name}</div>
                      {m.tag && (
                        <span className="mt-1 inline-block rounded bg-[#FFF6E8] px-1.5 py-0.5 text-[9px] font-bold text-[#C1440E]">
                          {m.tag}
                        </span>
                      )}
                      <div className="mt-1 line-clamp-2 text-[11px] text-[#8a6a4a]">{m.desc}</div>
                    </div>
                  </div>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="text-sm font-bold text-[#2a1810]">{formatINR(m.price)}</span>
                    {inCart ? (
                      <div className="flex items-center gap-1.5 rounded-full border border-[#f1d9b3] bg-[#FFF6E8] px-1">
                        <button
                          onClick={() => removeItem(m.id)}
                          className="grid h-7 w-7 place-items-center rounded-full text-[#C1440E]"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-[14px] text-center text-xs font-bold">{inCart}</span>
                        <button
                          onClick={() => addItem(m.id)}
                          className="grid h-7 w-7 place-items-center rounded-full bg-[#C1440E] text-white"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => addItem(m.id)}
                        className="rounded-full bg-[#C1440E] px-4 py-1.5 text-[11px] font-bold text-white"
                      >
                        Add +
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {cartQty > 0 && (
        <button
          onClick={() => setStage("cart")}
          className="absolute inset-x-3 bottom-20 flex items-center justify-between rounded-full bg-[#C1440E] px-4 py-3 text-white shadow-xl"
        >
          <span className="flex items-center gap-2">
            <ShoppingBag className="h-4 w-4" />
            <span className="text-[11px] font-semibold">
              {cartQty} item{cartQty > 1 ? "s" : ""}
            </span>
          </span>
          <span className="text-sm font-bold">View bag · {formatINR(subtotal)}</span>
        </button>
      )}
    </div>
  );
}

function Row({
  k,
  v,
  accent,
  bold,
}: {
  k: string;
  v: string;
  accent?: string;
  bold?: boolean;
}) {
  return (
    <div className={cn("flex items-center justify-between py-0.5", bold && "text-sm font-bold")}>
      <span className="text-[#8a6a4a]">{k}</span>
      <span className={cn("text-[#2a1810]", accent)}>{v}</span>
    </div>
  );
}
