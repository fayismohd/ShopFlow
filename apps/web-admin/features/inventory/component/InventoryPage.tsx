"use client";

import { useState } from "react";
import { Warehouse, AlertTriangle, Plus, RefreshCw, X } from "lucide-react";

interface InventoryItem {
  id: string;
  name: string;
  category: string;
  unit: string;
  stock: number;
  threshold: number;
  supplier: string;
  lastUpdated: string;
}

const INITIAL_INVENTORY: InventoryItem[] = [
  {
    id: "inv_1",
    name: "Brioche Burger Buns",
    category: "Bakery",
    unit: "pcs",
    stock: 140,
    threshold: 40,
    supplier: "Artisan Bakehouse",
    lastUpdated: "Today, 09:00 AM",
  },
  {
    id: "inv_2",
    name: "Cheddar Cheese Slices",
    category: "Dairy",
    unit: "pcs",
    stock: 22,
    threshold: 30,
    supplier: "MilkyMist Distributors",
    lastUpdated: "Today, 08:30 AM",
  },
  {
    id: "inv_3",
    name: "Arabica Espresso Beans",
    category: "Beverages",
    unit: "kg",
    stock: 14,
    threshold: 5,
    supplier: "Chikmagalur Roasters",
    lastUpdated: "Yesterday",
  },
  {
    id: "inv_4",
    name: "Skin-on Potato Fries",
    category: "Frozen",
    unit: "kg",
    stock: 4,
    threshold: 10,
    supplier: "FreshFarm ColdChain",
    lastUpdated: "Today, 10:15 AM",
  },
  {
    id: "inv_5",
    name: "Buffalo Mozzarella",
    category: "Dairy",
    unit: "kg",
    stock: 9,
    threshold: 4,
    supplier: "MilkyMist Distributors",
    lastUpdated: "Today, 07:45 AM",
  },
];

export default function InventoryPage({
  globalSearch,
}: {
  globalSearch: string;
}) {
  const [items, setItems] = useState<InventoryItem[]>(INITIAL_INVENTORY);
  const [modalOpen, setModalOpen] = useState(false);
  const [name, setName] = useState("");
  const [category, setCategory] = useState("Dry Goods");
  const [unit, setUnit] = useState("kg");
  const [stock, setStock] = useState("20");
  const [threshold, setThreshold] = useState("5");
  const [supplier, setSupplier] = useState("");

  const q = globalSearch.trim().toLowerCase();
  const filtered = q
    ? items.filter((i) =>
        `${i.name} ${i.category} ${i.supplier}`.toLowerCase().includes(q)
      )
    : items;

  const lowStockCount = items.filter((i) => i.stock <= i.threshold).length;

  const handleRestock = (id: string, delta: number) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              stock: Math.max(0, item.stock + delta),
              lastUpdated: "Just now",
            }
          : item
      )
    );
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setItems((prev) => [
      {
        id: `inv_${Date.now()}`,
        name: name.trim(),
        category,
        unit,
        stock: Number(stock) || 0,
        threshold: Number(threshold) || 5,
        supplier: supplier.trim() || "Primary Supplier",
        lastUpdated: "Just now",
      },
      ...prev,
    ]);
    setName("");
    setSupplier("");
    setModalOpen(false);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-xl font-bold text-white sm:text-2xl">
            Inventory
          </h1>
          <p className="mt-1 text-xs text-zinc-400 sm:text-sm">
            Monitor raw ingredients, low-stock alerts, and quick restocks.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-lg bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] px-4 text-xs font-semibold text-white shadow-[0_6px_20px_rgba(37,99,235,0.35)] hover:brightness-110"
        >
          <Plus size={15} />
          Add Ingredient
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-white/[0.07] bg-[#0d0f15] p-4">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-zinc-400 uppercase">
              Total Ingredients
            </span>
            <Warehouse size={16} className="text-[#3b82f6]" />
          </div>
          <p className="mt-2 text-2xl font-bold text-white">{items.length}</p>
        </div>

        <div className="rounded-xl border border-white/[0.07] bg-[#0d0f15] p-4">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-zinc-400 uppercase">
              Low Stock Alerts
            </span>
            <AlertTriangle size={16} className="text-amber-400" />
          </div>
          <p className="mt-2 text-2xl font-bold text-amber-400">
            {lowStockCount}
          </p>
        </div>

        <div className="rounded-xl border border-white/[0.07] bg-[#0d0f15] p-4">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-zinc-400 uppercase">
              Healthy Stock
            </span>
            <RefreshCw size={16} className="text-emerald-400" />
          </div>
          <p className="mt-2 text-2xl font-bold text-emerald-400">
            {items.length - lowStockCount}
          </p>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-white/[0.07] bg-[#0d0f15]">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] text-left text-xs">
            <thead>
              <tr className="border-b border-white/[0.06] bg-[#101219] text-[10px] font-semibold tracking-wider text-zinc-400 uppercase">
                <th className="px-4 py-3.5">Ingredient</th>
                <th className="px-3 py-3.5">Category</th>
                <th className="px-3 py-3.5">Current Stock</th>
                <th className="px-3 py-3.5">Threshold</th>
                <th className="px-3 py-3.5">Supplier</th>
                <th className="px-4 py-3.5 text-right">Quick Adjust</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.05]">
              {filtered.map((item) => {
                const isLow = item.stock <= item.threshold;
                return (
                  <tr key={item.id} className="hover:bg-white/[0.02]">
                    <td className="px-4 py-3.5">
                      <p className="font-semibold text-white">{item.name}</p>
                      <p className="text-[10px] text-zinc-500">
                        Updated {item.lastUpdated}
                      </p>
                    </td>
                    <td className="px-3 py-3.5 text-zinc-400">
                      {item.category}
                    </td>
                    <td className="px-3 py-3.5">
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                          isLow
                            ? "border-amber-500/25 bg-amber-500/10 text-amber-400"
                            : "border-emerald-500/25 bg-emerald-500/10 text-emerald-400"
                        }`}
                      >
                        {item.stock} {item.unit}
                      </span>
                    </td>
                    <td className="px-3 py-3.5 text-zinc-400">
                      {item.threshold} {item.unit}
                    </td>
                    <td className="px-3 py-3.5 text-zinc-300">
                      {item.supplier}
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleRestock(item.id, -1)}
                          className="cursor-pointer rounded-md border border-white/[0.08] bg-[#12141c] px-2 py-1 text-zinc-300 hover:bg-white/[0.06]"
                        >
                          -1
                        </button>
                        <button
                          type="button"
                          onClick={() => handleRestock(item.id, 10)}
                          className="cursor-pointer rounded-md border border-[#1e3a6e] bg-[#0d1b36] px-2.5 py-1 font-semibold text-[#60a5fa] hover:bg-[#13264b]"
                        >
                          +10 {item.unit}
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs">
          <form
            onSubmit={handleAdd}
            className="w-full max-w-md space-y-4 rounded-2xl border border-white/[0.08] bg-[#0d0f15] p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-white">Add Ingredient</h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="cursor-pointer rounded p-1 text-zinc-400"
              >
                <X size={16} />
              </button>
            </div>

            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ingredient name"
              className="h-10 w-full rounded-lg border border-white/[0.08] bg-[#12141a] px-3 text-xs text-white"
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                placeholder="Category"
                className="h-10 w-full rounded-lg border border-white/[0.08] bg-[#12141a] px-3 text-xs text-white"
              />
              <input
                type="text"
                value={unit}
                onChange={(e) => setUnit(e.target.value)}
                placeholder="Unit (kg, pcs)"
                className="h-10 w-full rounded-lg border border-white/[0.08] bg-[#12141a] px-3 text-xs text-white"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <input
                type="number"
                value={stock}
                onChange={(e) => setStock(e.target.value)}
                placeholder="Stock"
                className="h-10 w-full rounded-lg border border-white/[0.08] bg-[#12141a] px-3 text-xs text-white"
              />
              <input
                type="number"
                value={threshold}
                onChange={(e) => setThreshold(e.target.value)}
                placeholder="Threshold"
                className="h-10 w-full rounded-lg border border-white/[0.08] bg-[#12141a] px-3 text-xs text-white"
              />
            </div>
            <input
              type="text"
              value={supplier}
              onChange={(e) => setSupplier(e.target.value)}
              placeholder="Supplier name"
              className="h-10 w-full rounded-lg border border-white/[0.08] bg-[#12141a] px-3 text-xs text-white"
            />
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="cursor-pointer rounded-lg border border-white/[0.08] bg-[#12141c] px-4 py-2 text-xs text-zinc-300"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="cursor-pointer rounded-lg bg-[#2563eb] px-4 py-2 text-xs font-semibold text-white"
              >
                Save Ingredient
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
