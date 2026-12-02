"use client";

import { useState } from "react";
import { Plus, Pencil, Trash2, Calendar, Tag, X } from "lucide-react";
import type { ComboDeal, ProductItem } from "../types/product.types";

interface CombosPageProps {
  combos: ComboDeal[];
  products: ProductItem[];
  onSaveCombo: (combo: ComboDeal) => void;
  onDeleteCombo: (id: string) => void;
}

export default function CombosPage({
  combos,
  products,
  onSaveCombo,
  onDeleteCombo,
}: CombosPageProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<ComboDeal | null>(null);
  const [name, setName] = useState("");
  const [includedProductIds, setIncludedProductIds] = useState<string[]>([]);
  const [comboPrice, setComboPrice] = useState("249");
  const [validFrom, setValidFrom] = useState("2026-12-01");
  const [validTo, setValidTo] = useState("2026-12-31");
  const [active, setActive] = useState(true);

  const productMap = new Map(products.map((p) => [p.id, p]));

  const openModal = (combo: ComboDeal | null) => {
    setEditing(combo);
    setName(combo?.name ?? "");
    setIncludedProductIds(combo?.includedProductIds ?? []);
    setComboPrice(String(combo?.comboPrice ?? 249));
    setValidFrom(combo?.validFrom ?? "2026-12-01");
    setValidTo(combo?.validTo ?? "2026-12-31");
    setActive(combo?.active ?? true);
    setModalOpen(true);
  };

  const calculatedOriginalPrice = includedProductIds.reduce(
    (sum, id) => sum + (productMap.get(id)?.sellingPrice ?? 0),
    0
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || includedProductIds.length === 0) return;
    onSaveCombo({
      id: editing?.id ?? `cmb_${Date.now()}`,
      name: name.trim(),
      imageUrl: editing?.imageUrl ?? "",
      includedProductIds,
      comboPrice: Math.max(0, Number(comboPrice) || 0),
      originalPrice: calculatedOriginalPrice,
      active,
      validFrom,
      validTo,
    });
    setModalOpen(false);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-xl font-bold text-white sm:text-2xl">
            Combos &amp; Deals
          </h1>
          <p className="mt-1 text-xs text-zinc-400 sm:text-sm">
            Bundle popular items into value meals with validity periods.
          </p>
        </div>

        <button
          type="button"
          onClick={() => openModal(null)}
          className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-lg bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] px-4 text-xs font-semibold text-white shadow-[0_6px_20px_rgba(37,99,235,0.35)] hover:brightness-110"
        >
          <Plus size={15} />
          Create Combo
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {combos.map((combo) => {
          const discount = Math.max(0, combo.originalPrice - combo.comboPrice);
          return (
            <div
              key={combo.id}
              className="flex flex-col justify-between rounded-xl border border-white/[0.07] bg-[#0d0f15] p-5 transition hover:border-[#3b82f6]/35"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-base font-bold text-white">
                        {combo.name}
                      </h3>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${
                          combo.active
                            ? "border-emerald-500/25 bg-emerald-500/10 text-emerald-400"
                            : "border-white/[0.08] bg-white/[0.04] text-zinc-500"
                        }`}
                      >
                        {combo.active ? "Active" : "Inactive"}
                      </span>
                    </div>
                    <p className="mt-1 flex items-center gap-1.5 text-xs text-zinc-400">
                      <Calendar size={12} />
                      Valid {combo.validFrom} to {combo.validTo}
                    </p>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => openModal(combo)}
                      className="cursor-pointer rounded-md p-1.5 text-zinc-400 hover:bg-white/[0.06] hover:text-[#60a5fa]"
                    >
                      <Pencil size={14} />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteCombo(combo.id)}
                      className="cursor-pointer rounded-md p-1.5 text-zinc-400 hover:bg-rose-500/10 hover:text-rose-400"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {combo.includedProductIds.map((pid) => (
                    <span
                      key={pid}
                      className="rounded-lg border border-white/[0.07] bg-[#12141c] px-2.5 py-1 text-xs font-medium text-zinc-300"
                    >
                      {productMap.get(pid)?.name ?? "Product"}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-white/[0.06] pt-3.5">
                <div className="flex items-baseline gap-2.5">
                  <span className="text-xl font-bold text-[#60a5fa]">
                    ₹{combo.comboPrice}
                  </span>
                  <span className="text-xs text-zinc-500 line-through">
                    ₹{combo.originalPrice}
                  </span>
                </div>

                <span className="inline-flex items-center gap-1 rounded-full border border-[#1e3a6e] bg-[#0d1b36] px-3 py-1 text-xs font-semibold text-[#60a5fa]">
                  <Tag size={12} />
                  Save ₹{discount}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs">
          <form
            onSubmit={handleSubmit}
            className="max-h-[90vh] w-full max-w-md space-y-4 overflow-y-auto rounded-2xl border border-white/[0.08] bg-[#0d0f15] p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-white">
                {editing ? "Edit Combo" : "Create Combo"}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="cursor-pointer rounded p-1 text-zinc-400 hover:bg-white/[0.06]"
              >
                <X size={16} />
              </button>
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-zinc-300">
                Combo Name
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Burger + Fries + Cold Drink"
                className="h-10 w-full rounded-lg border border-white/[0.08] bg-[#12141a] px-3 text-xs text-white"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                Included Products
              </label>
              <div className="max-h-36 space-y-1.5 overflow-y-auto rounded-lg border border-white/[0.08] bg-[#12141a] p-3">
                {products.map((p) => (
                  <label
                    key={p.id}
                    className="flex cursor-pointer items-center justify-between text-xs text-zinc-300"
                  >
                    <span className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={includedProductIds.includes(p.id)}
                        onChange={() =>
                          setIncludedProductIds((prev) =>
                            prev.includes(p.id)
                              ? prev.filter((x) => x !== p.id)
                              : [...prev, p.id]
                          )
                        }
                        className="accent-[#2563eb]"
                      />
                      {p.name}
                    </span>
                    <span className="text-zinc-500">₹{p.sellingPrice}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-xs font-medium text-zinc-300">
                  Original Total (₹)
                </label>
                <input
                  type="text"
                  readOnly
                  value={`₹${calculatedOriginalPrice}`}
                  className="h-10 w-full rounded-lg border border-white/[0.08] bg-[#12141c] px-3 text-xs text-zinc-400"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-zinc-300">
                  Combo Price (₹)
                </label>
                <input
                  type="number"
                  min={0}
                  value={comboPrice}
                  onChange={(e) => setComboPrice(e.target.value)}
                  className="h-10 w-full rounded-lg border border-white/[0.08] bg-[#12141a] px-3 text-xs text-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-xs font-medium text-zinc-300">
                  Valid From
                </label>
                <input
                  type="date"
                  value={validFrom}
                  onChange={(e) => setValidFrom(e.target.value)}
                  className="h-10 w-full rounded-lg border border-white/[0.08] bg-[#12141a] px-3 text-xs text-white"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-zinc-300">
                  Valid To
                </label>
                <input
                  type="date"
                  value={validTo}
                  onChange={(e) => setValidTo(e.target.value)}
                  className="h-10 w-full rounded-lg border border-white/[0.08] bg-[#12141a] px-3 text-xs text-white"
                />
              </div>
            </div>

            <label className="flex cursor-pointer items-center gap-2 text-xs font-medium text-zinc-300">
              <input
                type="checkbox"
                checked={active}
                onChange={(e) => setActive(e.target.checked)}
                className="accent-[#2563eb]"
              />
              Active combo deal
            </label>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="cursor-pointer rounded-lg border border-white/[0.08] bg-[#12141c] px-4 py-2 text-xs font-medium text-zinc-300"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="cursor-pointer rounded-lg bg-[#2563eb] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1d4ed8]"
              >
                Save Combo
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
