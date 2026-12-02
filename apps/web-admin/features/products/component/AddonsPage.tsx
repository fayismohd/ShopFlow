"use client";

import { useState } from "react";
import { Plus, Pencil, Trash2, Power, X } from "lucide-react";
import type { AddonItem, ProductItem } from "../types/product.types";

interface AddonsPageProps {
  addons: AddonItem[];
  products: ProductItem[];
  onSaveAddon: (addon: AddonItem) => void;
  onDeleteAddon: (id: string) => void;
  onToggleAddon: (id: string) => void;
}

export default function AddonsPage({
  addons,
  products,
  onSaveAddon,
  onDeleteAddon,
  onToggleAddon,
}: AddonsPageProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<AddonItem | null>(null);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("30");
  const [required, setRequired] = useState(false);
  const [available, setAvailable] = useState(true);
  const [assignedProductIds, setAssignedProductIds] = useState<string[]>([]);

  const openModal = (addon: AddonItem | null) => {
    setEditing(addon);
    setName(addon?.name ?? "");
    setDescription(addon?.description ?? "");
    setPrice(String(addon?.price ?? 30));
    setRequired(addon?.required ?? false);
    setAvailable(addon?.available ?? true);
    setAssignedProductIds(addon?.assignedProductIds ?? []);
    setModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    onSaveAddon({
      id: editing?.id ?? `ad_${Date.now()}`,
      name: name.trim(),
      description: description.trim(),
      price: Math.max(0, Number(price) || 0),
      required,
      available,
      assignedProductIds,
    });
    setModalOpen(false);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-xl font-bold text-white sm:text-2xl">
            Add-ons Management
          </h1>
          <p className="mt-1 text-xs text-zinc-400 sm:text-sm">
            Manage paid extras, optional/required settings, and product
            assignments.
          </p>
        </div>

        <button
          type="button"
          onClick={() => openModal(null)}
          className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-lg bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] px-4 text-xs font-semibold text-white shadow-[0_6px_20px_rgba(37,99,235,0.35)] hover:brightness-110"
        >
          <Plus size={15} />
          Add Add-on
        </button>
      </div>

      <div className="overflow-hidden rounded-xl border border-white/[0.07] bg-[#0d0f15]">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] text-left text-xs">
            <thead>
              <tr className="border-b border-white/[0.06] bg-[#101219] text-[10px] font-semibold tracking-wider text-zinc-400 uppercase">
                <th className="px-4 py-3.5">Add-on</th>
                <th className="px-3 py-3.5">Additional Price</th>
                <th className="px-3 py-3.5">Rule</th>
                <th className="px-3 py-3.5">Assigned Products</th>
                <th className="px-3 py-3.5">Availability</th>
                <th className="px-4 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.05]">
              {addons.map((addon) => (
                <tr key={addon.id} className="hover:bg-white/[0.02]">
                  <td className="px-4 py-3.5">
                    <p className="font-semibold text-white">{addon.name}</p>
                    <p className="text-[11px] text-zinc-400">
                      {addon.description}
                    </p>
                  </td>
                  <td className="px-3 py-3.5 font-semibold text-[#60a5fa]">
                    +₹{addon.price}
                  </td>
                  <td className="px-3 py-3.5 text-zinc-300">
                    {addon.required ? "Required" : "Optional"}
                  </td>
                  <td className="px-3 py-3.5 text-zinc-300">
                    {addon.assignedProductIds.length} products
                  </td>
                  <td className="px-3 py-3.5">
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${
                        addon.available
                          ? "border-emerald-500/25 bg-emerald-500/10 text-emerald-400"
                          : "border-white/[0.08] bg-white/[0.04] text-zinc-500"
                      }`}
                    >
                      {addon.available ? "Available" : "Inactive"}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-right">
                    <div className="inline-flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => onToggleAddon(addon.id)}
                        className={`cursor-pointer rounded-md p-1.5 hover:bg-white/[0.06] ${
                          addon.available
                            ? "text-emerald-400"
                            : "text-zinc-500"
                        }`}
                        title="Toggle availability"
                      >
                        <Power size={14} />
                      </button>
                      <button
                        type="button"
                        onClick={() => openModal(addon)}
                        className="cursor-pointer rounded-md p-1.5 text-zinc-400 hover:bg-white/[0.06] hover:text-[#60a5fa]"
                        title="Edit"
                      >
                        <Pencil size={14} />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteAddon(addon.id)}
                        className="cursor-pointer rounded-md p-1.5 text-zinc-400 hover:bg-rose-500/10 hover:text-rose-400"
                        title="Delete"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs">
          <form
            onSubmit={handleSubmit}
            className="w-full max-w-md space-y-4 rounded-2xl border border-white/[0.08] bg-[#0d0f15] p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-white">
                {editing ? "Edit Add-on" : "Add Add-on"}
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
                Add-on Name
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Extra Cheese"
                className="h-10 w-full rounded-lg border border-white/[0.08] bg-[#12141a] px-3 text-xs text-white"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-zinc-300">
                Description
              </label>
              <input
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="h-10 w-full rounded-lg border border-white/[0.08] bg-[#12141a] px-3 text-xs text-white"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-zinc-300">
                Additional Price (₹)
              </label>
              <input
                type="number"
                min={0}
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="h-10 w-full rounded-lg border border-white/[0.08] bg-[#12141a] px-3 text-xs text-white"
              />
            </div>

            <div className="flex gap-5 text-xs text-zinc-300">
              <label className="flex cursor-pointer items-center gap-2">
                <input
                  type="checkbox"
                  checked={required}
                  onChange={(e) => setRequired(e.target.checked)}
                  className="accent-[#2563eb]"
                />
                Required
              </label>
              <label className="flex cursor-pointer items-center gap-2">
                <input
                  type="checkbox"
                  checked={available}
                  onChange={(e) => setAvailable(e.target.checked)}
                  className="accent-[#2563eb]"
                />
                Available
              </label>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                Assign to Products
              </label>
              <div className="max-h-32 space-y-1 overflow-y-auto rounded-lg border border-white/[0.08] bg-[#12141a] p-2.5">
                {products.map((p) => (
                  <label
                    key={p.id}
                    className="flex cursor-pointer items-center gap-2 text-xs text-zinc-300"
                  >
                    <input
                      type="checkbox"
                      checked={assignedProductIds.includes(p.id)}
                      onChange={() =>
                        setAssignedProductIds((prev) =>
                          prev.includes(p.id)
                            ? prev.filter((x) => x !== p.id)
                            : [...prev, p.id]
                        )
                      }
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
                Save Add-on
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
