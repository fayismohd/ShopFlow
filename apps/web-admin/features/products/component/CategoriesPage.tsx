"use client";

import { useState } from "react";
import { Plus, Pencil, Trash2, ArrowUp, ArrowDown, X } from "lucide-react";
import ProductConfirmDialog from "./ProductConfirmDialog";
import type { CategoryItem, ProductItem } from "../types/product.types";

interface CategoriesPageProps {
  categories: CategoryItem[];
  products: ProductItem[];
  onSaveCategory: (cat: CategoryItem) => void;
  onDeleteCategory: (id: string) => void;
  onReorderCategory: (id: string, direction: "up" | "down") => void;
}

export default function CategoriesPage({
  categories,
  products,
  onSaveCategory,
  onDeleteCategory,
  onReorderCategory,
}: CategoriesPageProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<CategoryItem | null>(null);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [icon, setIcon] = useState("🍔");
  const [active, setActive] = useState(true);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const openModal = (cat: CategoryItem | null) => {
    setEditing(cat);
    setName(cat?.name ?? "");
    setDescription(cat?.description ?? "");
    setIcon(cat?.icon ?? "🍽️");
    setActive(cat?.active ?? true);
    setModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    onSaveCategory({
      id: editing?.id ?? `cat_${Date.now()}`,
      name: name.trim(),
      description: description.trim(),
      icon: icon.trim() || "🍽️",
      displayOrder: editing?.displayOrder ?? categories.length + 1,
      active,
    });
    setModalOpen(false);
  };

  const sorted = [...categories].sort(
    (a, b) => a.displayOrder - b.displayOrder
  );

  return (
    <div className="space-y-5">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-xl font-bold text-white sm:text-2xl">
            Categories
          </h1>
          <p className="mt-1 text-xs text-zinc-400 sm:text-sm">
            Organize your menu structure, display order, and category status.
          </p>
        </div>

        <button
          type="button"
          onClick={() => openModal(null)}
          className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-lg bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] px-4 text-xs font-semibold text-white shadow-[0_6px_20px_rgba(37,99,235,0.35)] hover:brightness-110"
        >
          <Plus size={15} />
          Add Category
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {sorted.map((cat, idx) => {
          const count = products.filter((p) => p.categoryId === cat.id).length;
          return (
            <div
              key={cat.id}
              className="flex flex-col justify-between rounded-xl border border-white/[0.07] bg-[#0d0f15] p-5 transition hover:border-[#3b82f6]/35"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#1e3a6e] bg-[#0d1b36] text-xl">
                      {cat.icon}
                    </span>
                    <div>
                      <h3 className="text-sm font-bold text-white">
                        {cat.name}
                      </h3>
                      <p className="text-xs text-zinc-400">
                        {count} {count === 1 ? "product" : "products"} · Order #
                        {cat.displayOrder}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${
                      cat.active
                        ? "border-emerald-500/25 bg-emerald-500/10 text-emerald-400"
                        : "border-white/[0.08] bg-white/[0.04] text-zinc-500"
                    }`}
                  >
                    {cat.active ? "Active" : "Inactive"}
                  </span>
                </div>

                <p className="mt-3 text-xs leading-relaxed text-zinc-400">
                  {cat.description || "No description."}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-white/[0.06] pt-3">
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => onReorderCategory(cat.id, "up")}
                    title="Move up"
                    className="cursor-pointer rounded-md p-1.5 text-zinc-400 hover:bg-white/[0.06] disabled:opacity-30"
                  >
                    <ArrowUp size={14} />
                  </button>
                  <button
                    type="button"
                    disabled={idx === sorted.length - 1}
                    onClick={() => onReorderCategory(cat.id, "down")}
                    title="Move down"
                    className="cursor-pointer rounded-md p-1.5 text-zinc-400 hover:bg-white/[0.06] disabled:opacity-30"
                  >
                    <ArrowDown size={14} />
                  </button>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => openModal(cat)}
                    className="cursor-pointer rounded-md p-1.5 text-zinc-400 hover:bg-white/[0.06] hover:text-[#60a5fa]"
                    title="Edit category"
                  >
                    <Pencil size={14} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleteId(cat.id)}
                    className="cursor-pointer rounded-md p-1.5 text-zinc-400 hover:bg-rose-500/10 hover:text-rose-400"
                    title="Delete category"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs">
          <form
            onSubmit={handleSubmit}
            className="w-full max-w-md space-y-4 rounded-2xl border border-white/[0.08] bg-[#0d0f15] p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-white">
                {editing ? "Edit Category" : "Add Category"}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="cursor-pointer rounded p-1 text-zinc-400 hover:bg-white/[0.06]"
              >
                <X size={16} />
              </button>
            </div>

            <div className="grid grid-cols-[80px_1fr] gap-3">
              <div>
                <label className="mb-1 block text-xs font-medium text-zinc-300">
                  Icon
                </label>
                <input
                  type="text"
                  value={icon}
                  onChange={(e) => setIcon(e.target.value)}
                  className="h-10 w-full rounded-lg border border-white/[0.08] bg-[#12141a] text-center text-lg text-white"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-zinc-300">
                  Category Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Burgers"
                  className="h-10 w-full rounded-lg border border-white/[0.08] bg-[#12141a] px-3 text-xs text-white"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-zinc-300">
                Description
              </label>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full rounded-lg border border-white/[0.08] bg-[#12141a] p-3 text-xs text-white"
              />
            </div>

            <label className="flex cursor-pointer items-center gap-2 text-xs font-medium text-zinc-300">
              <input
                type="checkbox"
                checked={active}
                onChange={(e) => setActive(e.target.checked)}
                className="accent-[#2563eb]"
              />
              Active category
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
                Save Category
              </button>
            </div>
          </form>
        </div>
      )}

      <ProductConfirmDialog
        open={Boolean(deleteId)}
        title="Delete Category"
        description="Are you sure you want to delete this category?"
        confirmLabel="Delete"
        onConfirm={() => {
          if (deleteId) onDeleteCategory(deleteId);
          setDeleteId(null);
        }}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  );
}
