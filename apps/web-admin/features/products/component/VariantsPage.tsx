"use client";

import { useState } from "react";
import { Plus, Pencil, Trash2, X } from "lucide-react";
import type {
  ProductItem,
  VariantGroupOption,
  VariantGroupTemplate,
} from "../types/product.types";

interface VariantsPageProps {
  variantGroups: VariantGroupTemplate[];
  products: ProductItem[];
  onSaveGroup: (group: VariantGroupTemplate) => void;
  onDeleteGroup: (id: string) => void;
}

export default function VariantsPage({
  variantGroups,
  products,
  onSaveGroup,
  onDeleteGroup,
}: VariantsPageProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<VariantGroupTemplate | null>(null);
  const [name, setName] = useState("");
  const [options, setOptions] = useState<VariantGroupOption[]>([]);
  const [assignedProductIds, setAssignedProductIds] = useState<string[]>([]);

  const openModal = (group: VariantGroupTemplate | null) => {
    setEditing(group);
    setName(group?.name ?? "");
    setOptions(
      group?.options ?? [
        { id: `opt_${Date.now()}`, label: "Regular", priceDelta: 0 },
      ]
    );
    setAssignedProductIds(group?.assignedProductIds ?? []);
    setModalOpen(true);
  };

  const toggleProduct = (id: string) => {
    setAssignedProductIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    onSaveGroup({
      id: editing?.id ?? `vg_${Date.now()}`,
      name: name.trim(),
      options: options.filter((o) => o.label.trim()),
      assignedProductIds,
    });
    setModalOpen(false);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-xl font-bold text-white sm:text-2xl">
            Variants Management
          </h1>
          <p className="mt-1 text-xs text-zinc-400 sm:text-sm">
            Create reusable variant groups, price differences, and product
            assignments.
          </p>
        </div>

        <button
          type="button"
          onClick={() => openModal(null)}
          className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-lg bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] px-4 text-xs font-semibold text-white shadow-[0_6px_20px_rgba(37,99,235,0.35)] hover:brightness-110"
        >
          <Plus size={15} />
          Create Variant Group
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {variantGroups.map((grp) => (
          <div
            key={grp.id}
            className="flex flex-col justify-between rounded-xl border border-white/[0.07] bg-[#0d0f15] p-5 transition hover:border-[#3b82f6]/35"
          >
            <div>
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-white">{grp.name}</h3>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => openModal(grp)}
                    className="cursor-pointer rounded-md p-1.5 text-zinc-400 hover:bg-white/[0.06] hover:text-[#60a5fa]"
                  >
                    <Pencil size={14} />
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteGroup(grp.id)}
                    className="cursor-pointer rounded-md p-1.5 text-zinc-400 hover:bg-rose-500/10 hover:text-rose-400"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>

              <div className="mt-3 space-y-2">
                {grp.options.map((opt) => (
                  <div
                    key={opt.id}
                    className="flex items-center justify-between rounded-lg border border-white/[0.06] bg-[#12141c] px-3 py-2 text-xs"
                  >
                    <span className="font-medium text-zinc-200">
                      {opt.label}
                    </span>
                    <span className="font-semibold text-[#60a5fa]">
                      {opt.priceDelta === 0
                        ? "Base price"
                        : `+₹${opt.priceDelta}`}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <p className="mt-4 border-t border-white/[0.06] pt-3 text-[11px] text-zinc-400">
              Assigned to{" "}
              <strong className="text-zinc-200">
                {grp.assignedProductIds.length}
              </strong>{" "}
              {grp.assignedProductIds.length === 1 ? "product" : "products"}
            </p>
          </div>
        ))}
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs">
          <form
            onSubmit={handleSubmit}
            className="max-h-[90vh] w-full max-w-lg space-y-4 overflow-y-auto rounded-2xl border border-white/[0.08] bg-[#0d0f15] p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-white">
                {editing ? "Edit Variant Group" : "Create Variant Group"}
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
                Group Name
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Size, Bread, Spice Level"
                className="h-10 w-full rounded-lg border border-white/[0.08] bg-[#12141a] px-3 text-xs text-white"
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-medium text-zinc-300">
                  Options &amp; Price Difference (₹)
                </label>
                <button
                  type="button"
                  onClick={() =>
                    setOptions((prev) => [
                      ...prev,
                      { id: `opt_${Date.now()}`, label: "", priceDelta: 0 },
                    ])
                  }
                  className="cursor-pointer text-xs font-semibold text-[#60a5fa] hover:underline"
                >
                  + Add Option
                </button>
              </div>
              {options.map((opt, idx) => (
                <div key={opt.id} className="flex items-center gap-2">
                  <input
                    type="text"
                    value={opt.label}
                    onChange={(e) =>
                      setOptions((prev) =>
                        prev.map((o, i) =>
                          i === idx ? { ...o, label: e.target.value } : o
                        )
                      )
                    }
                    placeholder="Option label"
                    className="h-9 flex-1 rounded-lg border border-white/[0.08] bg-[#12141a] px-3 text-xs text-white"
                  />
                  <input
                    type="number"
                    value={opt.priceDelta}
                    onChange={(e) =>
                      setOptions((prev) =>
                        prev.map((o, i) =>
                          i === idx
                            ? { ...o, priceDelta: Number(e.target.value) || 0 }
                            : o
                        )
                      )
                    }
                    className="h-9 w-24 rounded-lg border border-white/[0.08] bg-[#12141a] px-2.5 text-xs text-white"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setOptions((prev) => prev.filter((_, i) => i !== idx))
                    }
                    className="cursor-pointer rounded p-1.5 text-zinc-400 hover:text-rose-400"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
            </div>

            <div>
              <label className="mb-2 block text-xs font-medium text-zinc-300">
                Assign to Products
              </label>
              <div className="max-h-36 space-y-1.5 overflow-y-auto rounded-lg border border-white/[0.08] bg-[#12141a] p-3">
                {products.map((p) => (
                  <label
                    key={p.id}
                    className="flex cursor-pointer items-center gap-2 text-xs text-zinc-300"
                  >
                    <input
                      type="checkbox"
                      checked={assignedProductIds.includes(p.id)}
                      onChange={() => toggleProduct(p.id)}
                      className="accent-[#2563eb]"
                    />
                    {p.name}
                  </label>
                ))}
              </div>
            </div>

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
                Save Variant Group
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
