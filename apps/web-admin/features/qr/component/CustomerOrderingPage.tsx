"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ShoppingBag,
  Plus,
  Minus,
  CheckCircle2,
  AlertTriangle,
  UtensilsCrossed,
} from "lucide-react";
import {
  fetchPublicQRSession,
  submitCustomerOrder,
} from "../services/qr-api";
import type {
  CustomerOrderConfirmation,
  PublicQRSession,
} from "../types/qr.types";

interface CustomerOrderingPageProps {
  restaurantSlug: string;
  qrToken: string;
}

export default function CustomerOrderingPage({
  restaurantSlug,
  qrToken,
}: CustomerOrderingPageProps) {
  const [session, setSession] = useState<PublicQRSession | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [cart, setCart] = useState<Record<string, number>>({});
  const [placingOrder, setPlacingOrder] = useState(false);
  const [confirmation, setConfirmation] =
    useState<CustomerOrderConfirmation | null>(null);

  useEffect(() => {
    let active = true;
    fetchPublicQRSession(restaurantSlug, qrToken)
      .then((data) => {
        if (active) {
          setSession(data);
          setError(null);
        }
      })
      .catch((err) => {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : "This QR code is not valid."
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [restaurantSlug, qrToken]);

  const updateQty = (itemId: string, delta: number) => {
    setCart((prev) => {
      const next = (prev[itemId] ?? 0) + delta;
      if (next <= 0) {
        const copy = { ...prev };
        delete copy[itemId];
        return copy;
      }
      return { ...prev, [itemId]: next };
    });
  };

  const cartSummary = useMemo(() => {
    if (!session) return { total: 0, count: 0 };
    let total = 0;
    let count = 0;
    for (const item of session.menu) {
      const qty = cart[item.id] ?? 0;
      total += item.price * qty;
      count += qty;
    }
    return { total, count };
  }, [session, cart]);

  const handlePlaceOrder = async () => {
    if (!session || cartSummary.count === 0) return;
    setPlacingOrder(true);
    setError(null);
    try {
      const items = Object.entries(cart).map(([menuItemId, quantity]) => ({
        menuItemId,
        quantity,
      }));
      const result = await submitCustomerOrder(restaurantSlug, qrToken, items);
      setConfirmation(result);
      setCart({});
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to place order."
      );
    } finally {
      setPlacingOrder(false);
    }
  };

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#06070b] p-6 text-white">
        <div className="w-full max-w-md space-y-4 rounded-2xl border border-white/[0.08] bg-[#0d0f15] p-8 text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-2 border-[#2563eb] border-t-transparent" />
          <p className="text-sm text-zinc-400">
            Verifying table QR code...
          </p>
        </div>
      </main>
    );
  }

  if (error && !session) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#06070b] p-6 text-white">
        <div className="w-full max-w-md rounded-2xl border border-rose-500/30 bg-[#0d0f15] p-8 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-rose-500/30 bg-rose-500/10 text-rose-400">
            <AlertTriangle size={22} />
          </div>
          <h1 className="mt-4 text-lg font-bold text-white">
            QR Code Unavailable
          </h1>
          <p className="mt-2 text-xs leading-relaxed text-zinc-400">{error}</p>
        </div>
      </main>
    );
  }

  if (!session) return null;

  const isMenuOnly = session.qrType === "menu_only";

  return (
    <main className="min-h-screen bg-[#06070b] pb-28 text-white">
      {/* Header */}
      <header className="sticky top-0 z-20 border-b border-white/[0.07] bg-[#090b10]/90 px-4 py-4 backdrop-blur-md">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2563eb] text-white">
              <UtensilsCrossed size={18} />
            </div>
            <div>
              <h1 className="text-base font-bold text-white">
                {session.restaurantName}
              </h1>
              <p className="text-xs text-zinc-400">{session.branchName}</p>
            </div>
          </div>

          <span className="rounded-full border border-[#1e3a6e] bg-[#0d1b36] px-3 py-1 text-xs font-semibold text-[#60a5fa]">
            Table {session.tableNumber}
          </span>
        </div>
      </header>

      <div className="mx-auto max-w-3xl space-y-5 px-4 pt-6">
        {isMenuOnly && (
          <div className="rounded-xl border border-[#1e3a6e] bg-[#0d1b36]/60 px-4 py-3 text-xs text-[#93c5fd]">
            Menu-only mode: browse dishes below and place your order with your
            server.
          </div>
        )}

        {error && (
          <div className="rounded-xl border border-rose-500/35 bg-rose-500/10 px-4 py-3 text-xs text-rose-200">
            {error}
          </div>
        )}

        {confirmation && (
          <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-5">
            <div className="flex items-start gap-3">
              <CheckCircle2
                size={20}
                className="mt-0.5 shrink-0 text-emerald-400"
              />
              <div>
                <h2 className="text-sm font-bold text-white">
                  Order {confirmation.orderNumber} Confirmed!
                </h2>
                <p className="mt-1 text-xs text-zinc-300">
                  Sent to the kitchen for{" "}
                  <strong>Table {confirmation.tableNumber}</strong> ·{" "}
                  {confirmation.itemCount} items · ₹{confirmation.totalAmount}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Digital Menu */}
        <section className="space-y-3">
          <h2 className="text-sm font-semibold tracking-wider text-zinc-400 uppercase">
            Digital Menu
          </h2>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {session.menu.map((item) => {
              const qty = cart[item.id] ?? 0;
              return (
                <div
                  key={item.id}
                  className="flex flex-col justify-between rounded-xl border border-white/[0.07] bg-[#0d0f15] p-4"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="text-[10px] font-semibold tracking-wider text-[#60a5fa] uppercase">
                          {item.category}
                        </span>
                        <h3 className="mt-0.5 text-sm font-semibold text-white">
                          {item.name}
                        </h3>
                      </div>
                      <span className="text-sm font-bold text-white">
                        ₹{item.price}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                      {item.description}
                    </p>
                  </div>

                  {!isMenuOnly && (
                    <div className="mt-4 flex justify-end">
                      {qty === 0 ? (
                        <button
                          type="button"
                          onClick={() => updateQty(item.id, 1)}
                          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#1e3a6e] bg-[#0d1b36] px-3 py-1.5 text-xs font-semibold text-[#60a5fa] transition hover:bg-[#13264b]"
                        >
                          <Plus size={13} />
                          Add
                        </button>
                      ) : (
                        <div className="inline-flex items-center gap-2 rounded-lg border border-[#1e3a6e] bg-[#0d1b36] px-2 py-1">
                          <button
                            type="button"
                            onClick={() => updateQty(item.id, -1)}
                            aria-label={`Remove ${item.name}`}
                            className="cursor-pointer rounded p-1 text-[#60a5fa] hover:bg-white/[0.08]"
                          >
                            <Minus size={12} />
                          </button>
                          <span className="min-w-[18px] text-center text-xs font-bold text-white">
                            {qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQty(item.id, 1)}
                            aria-label={`Add ${item.name}`}
                            className="cursor-pointer rounded p-1 text-[#60a5fa] hover:bg-white/[0.08]"
                          >
                            <Plus size={12} />
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* Floating Cart Bar */}
      {!isMenuOnly && cartSummary.count > 0 && (
        <div className="fixed right-0 bottom-0 left-0 z-30 border-t border-white/[0.08] bg-[#090b10]/95 px-4 py-3.5 backdrop-blur-md">
          <div className="mx-auto flex max-w-3xl items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0d1b36] text-[#60a5fa]">
                <ShoppingBag size={18} />
              </span>
              <div>
                <p className="text-xs font-semibold text-white">
                  {cartSummary.count}{" "}
                  {cartSummary.count === 1 ? "item" : "items"} selected
                </p>
                <p className="text-xs text-zinc-400">
                  Total: <strong className="text-white">₹{cartSummary.total}</strong>
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handlePlaceOrder}
              disabled={placingOrder}
              className="cursor-pointer rounded-lg bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] px-5 py-2.5 text-xs font-semibold text-white shadow-[0_6px_20px_rgba(37,99,235,0.4)] transition hover:brightness-110 disabled:opacity-50"
            >
              {placingOrder ? "Placing Order..." : "Place Order"}
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
