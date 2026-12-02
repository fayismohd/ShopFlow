"use client";

import { useState } from "react";
import { BookOpen, Star, QrCode, Monitor, Search } from "lucide-react";
import {
  INITIAL_CATEGORIES,
  INITIAL_PRODUCTS,
} from "@/features/products/data/mock-products";

interface MenuEntry {
  id: string;
  name: string;
  categoryName: string;
  price: number;
  dietary: "veg" | "non_veg";
  posVisible: boolean;
  qrVisible: boolean;
  featured: boolean;
}

export default function MenuManagementPage({
  globalSearch,
}: {
  globalSearch: string;
}) {
  const catMap = new Map(INITIAL_CATEGORIES.map((c) => [c.id, c.name]));
  const [items, setItems] = useState<MenuEntry[]>(() =>
    INITIAL_PRODUCTS.map((p, idx) => ({
      id: p.id,
      name: p.name,
      categoryName: catMap.get(p.categoryId) ?? "Menu",
      price: p.sellingPrice,
      dietary: p.dietary,
      posVisible: p.posAvailable,
      qrVisible: p.qrAvailable,
      featured: idx < 3,
    }))
  );
  const [search, setSearch] = useState("");
  const [channelFilter, setChannelFilter] = useState<"all" | "pos" | "qr">("all");

  const q = (search || globalSearch).trim().toLowerCase();
  const filtered = items.filter((item) => {
    if (channelFilter === "pos" && !item.posVisible) return false;
    if (channelFilter === "qr" && !item.qrVisible) return false;
    if (
      q &&
      !`${item.name} ${item.categoryName}`.toLowerCase().includes(q)
    ) {
      return false;
    }
    return true;
  });

  const toggleField = (
    id: string,
    field: "posVisible" | "qrVisible" | "featured"
  ) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, [field]: !item[field] } : item
      )
    );
  };

  const posCount = items.filter((i) => i.posVisible).length;
  const qrCount = items.filter((i) => i.qrVisible).length;
  const featuredCount = items.filter((i) => i.featured).length;

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-xl font-bold text-white sm:text-2xl">
          Menu Management
        </h1>
        <p className="mt-1 text-xs text-zinc-400 sm:text-sm">
          Control POS and QR digital menu visibility, featured items, and live
          pricing.
        </p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-white/[0.07] bg-[#0d0f15] p-4">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-zinc-400 uppercase">
              POS Menu Items
            </span>
            <Monitor size={16} className="text-[#3b82f6]" />
          </div>
          <p className="mt-2 text-2xl font-bold text-white">{posCount}</p>
        </div>

        <div className="rounded-xl border border-white/[0.07] bg-[#0d0f15] p-4">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-zinc-400 uppercase">
              QR Menu Items
            </span>
            <QrCode size={16} className="text-emerald-400" />
          </div>
          <p className="mt-2 text-2xl font-bold text-white">{qrCount}</p>
        </div>

        <div className="rounded-xl border border-white/[0.07] bg-[#0d0f15] p-4">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-zinc-400 uppercase">
              Chef&apos;s Specials
            </span>
            <Star size={16} className="text-amber-400" />
          </div>
          <p className="mt-2 text-2xl font-bold text-white">{featuredCount}</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3 rounded-xl border border-white/[0.07] bg-[#0d0f15] p-4">
        <div className="relative min-w-[220px] flex-1 sm:max-w-xs">
          <Search
            size={14}
            className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-zinc-500"
          />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search menu items..."
            className="h-9 w-full rounded-lg border border-white/[0.08] bg-[#12141a] pr-3 pl-9 text-xs text-white placeholder:text-zinc-500 focus:border-[#3b82f6]/70 focus:outline-none"
          />
        </div>

        <div className="flex rounded-lg border border-white/[0.08] bg-[#12141a] p-0.5 text-xs">
          {(
            [
              { id: "all", label: "All" },
              { id: "pos", label: "POS Active" },
              { id: "qr", label: "QR Active" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setChannelFilter(tab.id)}
              className={`cursor-pointer rounded-md px-3 py-1.5 font-medium transition ${
                channelFilter === tab.id
                  ? "bg-[#2563eb] text-white"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Menu Grid */}
      <div className="overflow-hidden rounded-xl border border-white/[0.07] bg-[#0d0f15]">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-white/[0.06] bg-[#101219] text-[10px] font-semibold tracking-wider text-zinc-400 uppercase">
              <th className="px-4 py-3.5">Dish</th>
              <th className="px-3 py-3.5">Category</th>
              <th className="px-3 py-3.5">Price</th>
              <th className="px-3 py-3.5">POS Menu</th>
              <th className="px-3 py-3.5">QR Menu</th>
              <th className="px-4 py-3.5 text-right">Featured</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/[0.05]">
            {filtered.map((item) => (
              <tr key={item.id} className="hover:bg-white/[0.02]">
                <td className="px-4 py-3.5">
                  <div className="flex items-center gap-2.5">
                    <BookOpen size={14} className="text-[#3b82f6]" />
                    <span className="font-semibold text-white">
                      {item.name}
                    </span>
                  </div>
                </td>
                <td className="px-3 py-3.5 text-zinc-400">
                  {item.categoryName}
                </td>
                <td className="px-3 py-3.5 font-semibold text-[#60a5fa]">
                  ₹{item.price}
                </td>
                <td className="px-3 py-3.5">
                  <button
                    type="button"
                    onClick={() => toggleField(item.id, "posVisible")}
                    className={`cursor-pointer rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${
                      item.posVisible
                        ? "border-emerald-500/25 bg-emerald-500/10 text-emerald-400"
                        : "border-white/[0.08] bg-white/[0.04] text-zinc-500"
                    }`}
                  >
                    {item.posVisible ? "Enabled" : "Hidden"}
                  </button>
                </td>
                <td className="px-3 py-3.5">
                  <button
                    type="button"
                    onClick={() => toggleField(item.id, "qrVisible")}
                    className={`cursor-pointer rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${
                      item.qrVisible
                        ? "border-[#1e3a6e] bg-[#0d1b36] text-[#60a5fa]"
                        : "border-white/[0.08] bg-white/[0.04] text-zinc-500"
                    }`}
                  >
                    {item.qrVisible ? "Enabled" : "Hidden"}
                  </button>
                </td>
                <td className="px-4 py-3.5 text-right">
                  <button
                    type="button"
                    onClick={() => toggleField(item.id, "featured")}
                    className={`cursor-pointer rounded-md p-1.5 ${
                      item.featured
                        ? "text-amber-400"
                        : "text-zinc-600 hover:text-zinc-300"
                    }`}
                    title="Toggle Featured"
                  >
                    <Star
                      size={15}
                      fill={item.featured ? "currentColor" : "none"}
                    />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
