"use client";

import { X, Pencil, CheckCircle2, XCircle, Clock } from "lucide-react";
import { PRODUCT_BRANCHES } from "../data/mock-products";
import type { CategoryItem, ProductItem } from "../types/product.types";

interface ProductDetailsDrawerProps {
  product: ProductItem | null;
  categories: CategoryItem[];
  onClose: () => void;
  onEdit: (product: ProductItem) => void;
}

export default function ProductDetailsDrawer({
  product,
  categories,
  onClose,
  onEdit,
}: ProductDetailsDrawerProps) {
  if (!product) return null;

  const category = categories.find((c) => c.id === product.categoryId);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
    >
      <div className="flex h-full w-full max-w-lg flex-col border-l border-white/[0.08] bg-[#0d0f15] text-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/[0.07] px-6 py-4">
          <div>
            <p className="text-[11px] font-semibold tracking-wider text-[#3b82f6] uppercase">
              Product Details
            </p>
            <h2 className="text-lg font-bold text-white">{product.name}</h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onEdit(product)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#2563eb] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#1d4ed8]"
            >
              <Pencil size={13} />
              Edit
            </button>
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer rounded-lg p-1.5 text-zinc-400 hover:bg-white/[0.06] hover:text-white"
              aria-label="Close details"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 space-y-5 overflow-y-auto p-6 text-xs">
          <div className="flex gap-4">
            <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/[0.08] bg-[#12141c] text-3xl">
              {product.imageUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="h-full w-full object-cover"
                />
              ) : (
                <span>{category?.icon ?? "🍽️"}</span>
              )}
            </div>

            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md border border-white/[0.08] bg-[#12141c] px-2 py-0.5 font-mono text-[11px] font-semibold text-zinc-300">
                  {product.sku}
                </span>
                <span className="rounded-md border border-[#1e3a6e] bg-[#0d1b36] px-2 py-0.5 font-medium text-[#60a5fa]">
                  {category?.name ?? "Uncategorized"}
                </span>
                <span
                  className={`rounded-md px-2 py-0.5 font-semibold ${
                    product.dietary === "veg"
                      ? "bg-emerald-500/15 text-emerald-400"
                      : "bg-rose-500/15 text-rose-400"
                  }`}
                >
                  {product.dietary === "veg" ? "Veg" : "Non-Veg"}
                </span>
              </div>

              <p className="mt-2 leading-relaxed text-zinc-400">
                {product.description || "No description provided."}
              </p>

              <div className="mt-3 flex items-baseline gap-3">
                <span className="text-xl font-bold text-white">
                  ₹{product.sellingPrice}
                </span>
                <span className="text-zinc-500">
                  Cost: ₹{product.costPrice} · {product.taxCategory}
                </span>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-white/[0.07] bg-[#12141c] p-4">
            <h3 className="font-semibold text-white">Variants</h3>
            {product.variants.length === 0 ? (
              <p className="mt-1.5 text-zinc-500">
                Single standard price (no variants configured).
              </p>
            ) : (
              <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {product.variants.map((v) => (
                  <div
                    key={v.id}
                    className="rounded-lg border border-white/[0.07] bg-[#0d0f15] px-3 py-2"
                  >
                    <p className="font-medium text-zinc-200">{v.name}</p>
                    <p className="font-bold text-[#60a5fa]">₹{v.price}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-xl border border-white/[0.07] bg-[#12141c] p-4">
            <h3 className="font-semibold text-white">
              Add-ons &amp; Modifiers
            </h3>
            {product.modifierGroups.length === 0 ? (
              <p className="mt-1.5 text-zinc-500">No modifiers assigned.</p>
            ) : (
              <div className="mt-2.5 space-y-2.5">
                {product.modifierGroups.map((grp) => (
                  <div
                    key={grp.id}
                    className="rounded-lg border border-white/[0.07] bg-[#0d0f15] p-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-zinc-100">
                        {grp.name}
                      </span>
                      <span className="text-[11px] text-zinc-400">
                        {grp.required ? "Required" : "Optional"} ·{" "}
                        {grp.selectionType}
                      </span>
                    </div>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {grp.options.map((opt) => (
                        <span
                          key={opt.id}
                          className="rounded-md border border-white/[0.08] bg-[#12141c] px-2 py-1 text-[11px] text-zinc-300"
                        >
                          {opt.name} (+₹{opt.price})
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-white/[0.07] bg-[#12141c] p-4">
              <h3 className="font-semibold text-white">Stock Info</h3>
              <p className="mt-2 text-zinc-400">
                Tracking:{" "}
                <strong className="text-zinc-200">
                  {product.trackStock ? "Enabled" : "Disabled"}
                </strong>
              </p>
              {product.trackStock && (
                <>
                  <p className="mt-1 text-zinc-400">
                    Quantity:{" "}
                    <strong className="text-zinc-200">
                      {product.stockQty} units
                    </strong>
                  </p>
                  <p className="mt-1 text-zinc-400">
                    Low-stock threshold:{" "}
                    <strong className="text-zinc-200">
                      {product.lowStockThreshold}
                    </strong>
                  </p>
                </>
              )}
              <p className="mt-1 flex items-center gap-1 text-zinc-400">
                <Clock size={12} /> Prep time: {product.prepTimeMins} mins
              </p>
            </div>

            <div className="rounded-xl border border-white/[0.07] bg-[#12141c] p-4">
              <h3 className="font-semibold text-white">
                Channel Availability
              </h3>
              <div className="mt-2 space-y-1.5">
                <p className="flex items-center gap-1.5 text-zinc-300">
                  {product.posAvailable ? (
                    <CheckCircle2 size={14} className="text-emerald-400" />
                  ) : (
                    <XCircle size={14} className="text-zinc-600" />
                  )}
                  POS Terminal
                </p>
                <p className="flex items-center gap-1.5 text-zinc-300">
                  {product.qrAvailable ? (
                    <CheckCircle2 size={14} className="text-emerald-400" />
                  ) : (
                    <XCircle size={14} className="text-zinc-600" />
                  )}
                  QR Ordering
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-white/[0.07] bg-[#12141c] p-4">
            <h3 className="font-semibold text-white">Branch Availability</h3>
            <div className="mt-2 flex flex-wrap gap-2">
              {PRODUCT_BRANCHES.map((b) => {
                const enabled = product.branchIds.includes(b.id);
                return (
                  <span
                    key={b.id}
                    className={`rounded-full border px-3 py-1 text-[11px] font-medium ${
                      enabled
                        ? "border-[#1e3a6e] bg-[#0d1b36] text-[#60a5fa]"
                        : "border-white/[0.06] bg-[#0d0f15] text-zinc-500"
                    }`}
                  >
                    {b.name}
                  </span>
                );
              })}
            </div>
          </div>

          <div className="flex justify-between border-t border-white/[0.07] pt-3 text-[11px] text-zinc-500">
            <span>
              Created: {new Date(product.createdAt).toLocaleDateString()}
            </span>
            <span>
              Updated: {new Date(product.updatedAt).toLocaleDateString()}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
