"use client";
import { useMemo, useState } from "react";
import { ArrowLeft, Camera, Check, Clock, Minus, Plus, QrCode, ShoppingBag, Tag, Utensils } from "lucide-react";
import { menu } from "@/lib/mock-data";
import { FoodTile } from "@/components/food-tile";
import { cn, formatINR } from "@/lib/utils";

const CATEGORIES = ["All", "Biryani", "Mains", "Kebabs", "Starters", "Drinks", "Desserts"];

type CartItem = { id: string; qty: number };
type OrderMode = "dine-in" | "pickup";

export default function CustomerOrderPage() {
  const [cat, setCat] = useState("All");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [applyPoints, setApplyPoints] = useState(false);
  const [stage, setStage] = useState<"mode" | "scan" | "menu" | "cart" | "success">("mode");
  const [mode, setMode] = useState<OrderMode | null>(null);
  const [tableCode, setTableCode] = useState("");

  const filtered = cat === "All" ? menu : menu.filter((m) => m.category === cat);

  const subtotal = useMemo(
    () => cart.reduce((s, c) => s + (menu.find((m) => m.id === c.id)?.price || 0) * c.qty, 0),
    [cart],
  );
  const pointsDiscount = applyPoints ? Math.min(300, Math.floor(subtotal * 0.1)) : 0;
  const total = Math.max(0, subtotal - pointsDiscount);
  const earned = Math.round(total / 20);
  const cartQty = cart.reduce((s, c) => s + c.qty, 0);

  const addItem = (id: string) => {
    setCart((prev) => {
      const ex = prev.find((c) => c.id === id);
      if (ex) return prev.map((c) => (c.id === id ? { ...c, qty: c.qty + 1 } : c));
      return [...prev, { id, qty: 1 }];
    });
  };
  const removeItem = (id: string) => {
    setCart((prev) =>
      prev
        .map((c) => (c.id === id ? { ...c, qty: c.qty - 1 } : c))
        .filter((c) => c.qty > 0),
    );
  };

  if (stage === "success") {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-3 p-6 text-center">
        <div className="grid h-16 w-16 place-items-center rounded-full bg-green-100 text-green-700">
          <Check className="h-8 w-8" />
        </div>
        <div className="font-display text-xl font-bold text-[#2a1810]">Order placed!</div>
        <div className="text-sm text-[#8a6a4a]">
          Your order will be ready in about 25 minutes. You earned{" "}
          <span className="font-bold text-[#C1440E]">+{earned} pts</span>.
        </div>
        <button
          onClick={() => {
            setCart([]);
            setStage("mode");
            setMode(null);
            setTableCode("");
            setApplyPoints(false);
          }}
          className="mt-2 rounded-full bg-[#C1440E] px-6 py-2 text-sm font-bold text-white"
        >
          Back to menu
        </button>
      </div>
    );
  }

  if (stage === "cart") {
    return (
      <div className="flex h-full flex-col">
        <div className="flex-1 overflow-y-auto p-3">
          <div className="font-display text-base font-bold text-[#2a1810]">Your cart</div>
          <div className="mt-3 space-y-2">
            {cart.length === 0 && (
              <div className="rounded-xl border border-dashed border-[#f1d9b3] p-8 text-center text-sm text-[#8a6a4a]">
                Your cart is empty.
              </div>
            )}
            {cart.map((c) => {
              const item = menu.find((m) => m.id === c.id);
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
              {/* Upsell */}
              <div className="mt-4 rounded-xl border border-dashed border-[#C1440E]/30 bg-[#FFF6E8] p-3">
                <div className="text-[10px] font-bold uppercase tracking-wider text-[#C1440E]">
                  Chef's add-on
                </div>
                <div className="mt-1 flex items-center gap-3">
                  <FoodTile kind="gulab" size="sm" />
                  <div className="flex-1">
                    <div className="text-xs font-semibold text-[#2a1810]">Gulab Jamun with kulfi</div>
                    <div className="text-[11px] text-[#8a6a4a]">{formatINR(160)} · Pairs with biryani</div>
                  </div>
                  <button
                    onClick={() => addItem("m8")}
                    className="rounded-full bg-[#C1440E] px-3 py-1 text-[10px] font-bold text-white"
                  >
                    Add
                  </button>
                </div>
              </div>

              {/* Points toggle */}
              <label className="mt-3 flex items-center justify-between rounded-xl border border-[#f1d9b3] bg-white p-3">
                <div className="flex items-center gap-2">
                  <Tag className="h-4 w-4 text-[#C1440E]" />
                  <div>
                    <div className="text-[11px] font-semibold text-[#2a1810]">
                      Use 600 pts for ₹{Math.min(300, Math.floor(subtotal * 0.1))} off
                    </div>
                    <div className="text-[10px] text-[#8a6a4a]">Balance: 4,280 pts</div>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={applyPoints}
                  onChange={(e) => setApplyPoints(e.target.checked)}
                  className="h-5 w-5 accent-[#C1440E]"
                />
              </label>

              {/* Bill */}
              <div className="mt-3 rounded-xl border border-[#f1d9b3] bg-white p-3 text-[11px]">
                <Row k="Subtotal" v={formatINR(subtotal)} />
                {applyPoints && <Row k="Points discount" v={`- ${formatINR(pointsDiscount)}`} accent="text-green-700" />}
                <Row k="Delivery" v="Free" />
                <div className="my-2 h-px bg-[#f1d9b3]" />
                <Row k="Total" v={formatINR(total)} bold />
                <div className="mt-1 text-[10px] text-[#C1440E]">You'll earn +{earned} points</div>
              </div>
            </>
          )}
        </div>
        {cart.length > 0 && (
          <div className="border-t border-[#f1d9b3] bg-white p-3">
            <button
              onClick={() => setStage("success")}
              className="w-full rounded-full bg-[#C1440E] py-3 text-sm font-bold text-white"
            >
              Place order · {formatINR(total)}
            </button>
          </div>
        )}
        {cart.length === 0 && (
          <div className="border-t border-[#f1d9b3] bg-white p-3">
            <button
              onClick={() => setStage("menu")}
              className="w-full rounded-full bg-[#C1440E] py-3 text-sm font-bold text-white"
            >
              Browse menu
            </button>
          </div>
        )}
      </div>
    );
  }

  if (stage === "mode") {
    return (
      <div className="flex h-full flex-col bg-[#FFFBF4]">
        <div className="px-4 pt-5 pb-3">
          <div className="font-display text-xl font-bold text-[#2a1810]">Order mode</div>
          <div className="mt-1 text-xs text-[#8a6a4a]">How would you like to order today?</div>
        </div>
        <div className="flex-1 space-y-3 px-4 pb-4">
          <button
            onClick={() => {
              setMode("dine-in");
              setStage("scan");
            }}
            className="group relative flex w-full items-start gap-3 overflow-hidden rounded-2xl border border-[#f1d9b3] bg-white p-4 text-left shadow-sm active:scale-[0.99]"
          >
            <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[#FFF6E8] text-[#C1440E]">
              <Utensils className="h-5 w-5" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <div className="font-display text-base font-bold text-[#2a1810]">Dine-in</div>
                <span className="rounded-full bg-green-50 px-2 py-0.5 text-[10px] font-bold text-green-700">Open</span>
              </div>
              <div className="mt-0.5 flex items-center gap-1 text-[11px] text-[#8a6a4a]">
                <Clock className="h-3 w-3" /> 8:00 AM – 11:00 PM
              </div>
              <div className="mt-1.5 text-xs text-[#5a4530]">Scan the QR on your table to place an order.</div>
            </div>
          </button>

          <button
            onClick={() => {
              setMode("pickup");
              setStage("menu");
            }}
            className="group relative flex w-full items-start gap-3 overflow-hidden rounded-2xl border border-[#f1d9b3] bg-white p-4 text-left shadow-sm active:scale-[0.99]"
          >
            <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[#FFF6E8] text-[#C1440E]">
              <ShoppingBag className="h-5 w-5" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <div className="font-display text-base font-bold text-[#2a1810]">Self pick-up</div>
                <span className="rounded-full bg-green-50 px-2 py-0.5 text-[10px] font-bold text-green-700">Open</span>
              </div>
              <div className="mt-0.5 flex items-center gap-1 text-[11px] text-[#8a6a4a]">
                <Clock className="h-3 w-3" /> 8:00 AM – 12:00 PM
              </div>
              <div className="mt-1.5 text-xs text-[#5a4530]">Self pick-up your order from the restaurant.</div>
            </div>
          </button>
        </div>
      </div>
    );
  }

  if (stage === "scan") {
    return (
      <div className="flex h-full flex-col bg-[#FFFBF4]">
        <div className="flex items-center gap-2 px-3 pt-4 pb-2">
          <button
            onClick={() => setStage("mode")}
            className="grid h-8 w-8 place-items-center rounded-full bg-white ring-1 ring-[#f1d9b3] text-[#2a1810]"
            aria-label="Back"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <div className="font-display text-base font-bold text-[#2a1810]">Please scan your QR code</div>
        </div>

        <div className="flex-1 px-4">
          <div className="relative mx-auto mt-2 aspect-square w-full max-w-[300px] overflow-hidden rounded-3xl bg-[#1a1208] shadow-inner">
            <div className="absolute inset-0 grid place-items-center text-[#8a6a4a]">
              <div className="flex flex-col items-center gap-2">
                <Camera className="h-10 w-10 opacity-50" />
                <div className="text-[11px]">Camera preview</div>
              </div>
            </div>
            <div className="pointer-events-none absolute left-6 top-6 h-8 w-8 border-l-2 border-t-2 border-[#C1440E] rounded-tl-lg" />
            <div className="pointer-events-none absolute right-6 top-6 h-8 w-8 border-r-2 border-t-2 border-[#C1440E] rounded-tr-lg" />
            <div className="pointer-events-none absolute left-6 bottom-6 h-8 w-8 border-l-2 border-b-2 border-[#C1440E] rounded-bl-lg" />
            <div className="pointer-events-none absolute right-6 bottom-6 h-8 w-8 border-r-2 border-b-2 border-[#C1440E] rounded-br-lg" />
          </div>

          <button
            onClick={() => setStage("menu")}
            className="mx-auto mt-4 flex w-full max-w-[300px] items-center justify-center gap-2 rounded-full bg-[#C1440E] py-3 text-sm font-bold text-white shadow"
          >
            <QrCode className="h-4 w-4" /> Scan QR code
          </button>

          <div className="mx-auto mt-5 max-w-[300px]">
            <div className="text-[11px] text-[#8a6a4a]">
              If you are having any issue with the camera, please enter code
            </div>
            <div className="mt-2 flex gap-2">
              <input
                value={tableCode}
                onChange={(e) => setTableCode(e.target.value.toUpperCase())}
                placeholder="e.g. T-12"
                className="flex-1 rounded-full border border-[#f1d9b3] bg-white px-4 py-2.5 text-sm font-semibold tracking-wider text-[#2a1810] placeholder:font-normal placeholder:tracking-normal placeholder:text-[#c9b08a] focus:border-[#C1440E] focus:outline-none"
              />
              <button
                onClick={() => tableCode.trim() && setStage("menu")}
                disabled={!tableCode.trim()}
                className="rounded-full bg-[#2a1810] px-5 text-sm font-bold text-white disabled:opacity-40"
              >
                Go
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // menu stage
  return (
    <div className="flex h-full flex-col">
      {mode && (
        <div className="flex items-center justify-between border-b border-[#f1d9b3] bg-[#FFF6E8] px-3 py-1.5 text-[11px]">
          <div className="flex items-center gap-1.5 text-[#5a4530]">
            {mode === "dine-in" ? <Utensils className="h-3 w-3 text-[#C1440E]" /> : <ShoppingBag className="h-3 w-3 text-[#C1440E]" />}
            <span className="font-semibold">{mode === "dine-in" ? "Dine-in" : "Self pick-up"}</span>
            {mode === "dine-in" && tableCode && <span className="text-[#8a6a4a]">· Table {tableCode}</span>}
          </div>
          <button
            onClick={() => {
              setMode(null);
              setTableCode("");
              setStage("mode");
            }}
            className="font-semibold text-[#C1440E]"
          >
            Change
          </button>
        </div>
      )}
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
        <div className="space-y-2.5">
          {filtered.map((m) => {
            const inCart = cart.find((c) => c.id === m.id)?.qty || 0;
            return (
              <div key={m.id} className="flex gap-3 rounded-xl border border-[#f1d9b3] bg-white p-3">
                <FoodTile kind={m.image} size="md" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span
                          className={`inline-block h-2.5 w-2.5 border ${
                            m.veg ? "border-green-700" : "border-red-700"
                          }`}
                          aria-hidden
                        >
                          <span
                            className={`block h-full w-full rounded-full ${
                              m.veg ? "bg-green-700" : "bg-red-700"
                            } scale-50`}
                          />
                        </span>
                        <div className="truncate text-sm font-bold text-[#2a1810]">{m.name}</div>
                      </div>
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
            <span className="text-[11px] font-semibold">{cartQty} item{cartQty > 1 ? "s" : ""}</span>
          </span>
          <span className="text-sm font-bold">View cart · {formatINR(subtotal)}</span>
        </button>
      )}
    </div>
  );
}

function Row({ k, v, accent, bold }: { k: string; v: string; accent?: string; bold?: boolean }) {
  return (
    <div className={cn("flex items-center justify-between py-0.5", bold && "text-sm font-bold")}>
      <span className="text-[#8a6a4a]">{k}</span>
      <span className={cn("text-[#2a1810]", accent)}>{v}</span>
    </div>
  );
}
