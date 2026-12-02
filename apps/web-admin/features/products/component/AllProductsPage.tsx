"use client";

import { useMemo, useRef, useState } from "react";
import {
  Plus,
  Upload,
  Download,
  Search,
  Eye,
  Pencil,
  Copy,
  Power,
  Trash2,
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  Package,
} from "lucide-react";
import ProductStatsCards from "./ProductStatsCards";
import ProductConfirmDialog from "./ProductConfirmDialog";
import type { CategoryItem, ProductItem } from "../types/product.types";

interface AllProductsPageProps {
  products: ProductItem[];
  categories: CategoryItem[];
  globalSearch: string;
  onAddProduct: () => void;
  onEditProduct: (product: ProductItem) => void;
  onViewProduct: (product: ProductItem) => void;
  onDuplicateProduct: (product: ProductItem) => void;
  onToggleAvailability: (product: ProductItem) => void;
  onDeleteProducts: (ids: string[]) => void;
  onBulkAvailability: (ids: string[], available: boolean) => void;
  onImportProducts: (file: File) => void;
  onNotify: (type: "success" | "error", text: string) => void;
}

const PAGE_SIZE = 6;

export default function AllProductsPage({
  products,
  categories,
  globalSearch,
  onAddProduct,
  onEditProduct,
  onViewProduct,
  onDuplicateProduct,
  onToggleAvailability,
  onDeleteProducts,
  onBulkAvailability,
  onImportProducts,
  onNotify,
}: AllProductsPageProps) {
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [availabilityFilter, setAvailabilityFilter] = useState<
    "all" | "available" | "unavailable" | "out_of_stock"
  >("all");
  const [sortBy, setSortBy] = useState<
    "name" | "price_asc" | "price_desc" | "stock"
  >("name");
  const [page, setPage] = useState(1);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [deleteTargetIds, setDeleteTargetIds] = useState<string[] | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const categoryMap = useMemo(
    () => new Map(categories.map((c) => [c.id, c])),
    [categories]
  );

  const filtered = useMemo(() => {
    const q = (search || globalSearch).trim().toLowerCase();
    const list = products.filter((p) => {
      if (categoryFilter !== "all" && p.categoryId !== categoryFilter) {
        return false;
      }
      if (availabilityFilter === "available" && !p.available) return false;
      if (availabilityFilter === "unavailable" && p.available) return false;
      if (
        availabilityFilter === "out_of_stock" &&
        !(p.trackStock && p.stockQty <= 0)
      ) {
        return false;
      }
      if (q) {
        const catName = categoryMap.get(p.categoryId)?.name ?? "";
        const hay = `${p.name} ${p.sku} ${catName}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === "price_asc") return a.sellingPrice - b.sellingPrice;
      if (sortBy === "price_desc") return b.sellingPrice - a.sellingPrice;
      if (sortBy === "stock") return a.stockQty - b.stockQty;
      return a.name.localeCompare(b.name);
    });
  }, [
    products,
    search,
    globalSearch,
    categoryFilter,
    availabilityFilter,
    sortBy,
    categoryMap,
  ]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginated = filtered.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  const allPageSelected =
    paginated.length > 0 && paginated.every((p) => selectedIds.includes(p.id));

  const toggleSelectAll = () => {
    const ids = paginated.map((p) => p.id);
    if (allPageSelected) {
      setSelectedIds((prev) => prev.filter((id) => !ids.includes(id)));
    } else {
      setSelectedIds((prev) => Array.from(new Set([...prev, ...ids])));
    }
  };

  const toggleSelectOne = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleExportCsv = () => {
    const rows = [
      ["Name", "SKU", "Category", "Selling Price", "Stock", "Available"],
      ...filtered.map((p) => [
        p.name,
        p.sku,
        categoryMap.get(p.categoryId)?.name ?? "",
        String(p.sellingPrice),
        p.trackStock ? String(p.stockQty) : "Unlimited",
        p.available ? "Yes" : "No",
      ]),
    ];
    const csv = rows.map((r) => r.map((v) => `"${v}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "shopflow-products.csv";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    onNotify("success", `Exported ${filtered.length} products to CSV.`);
  };

  const stockBadge = (p: ProductItem) => {
    if (!p.trackStock) {
      return (
        <span className="rounded-full border border-white/[0.08] bg-white/[0.04] px-2.5 py-0.5 text-[11px] font-medium text-zinc-400">
          Untracked
        </span>
      );
    }
    if (p.stockQty <= 0) {
      return (
        <span className="rounded-full border border-rose-500/25 bg-rose-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-rose-400">
          Out of Stock
        </span>
      );
    }
    if (p.stockQty <= p.lowStockThreshold) {
      return (
        <span className="rounded-full border border-amber-500/25 bg-amber-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-amber-400">
          Low ({p.stockQty})
        </span>
      );
    }
    return (
      <span className="rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-400">
        In Stock ({p.stockQty})
      </span>
    );
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
            Products
          </h1>
          <p className="mt-1 text-xs text-zinc-400 sm:text-sm">
            Manage your restaurant&apos;s products, pricing and availability.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <input
            ref={fileInputRef}
            type="file"
            accept=".csv,.json"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) onImportProducts(file);
              e.target.value = "";
            }}
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-lg border border-white/[0.08] bg-[#12141a] px-3.5 text-xs font-semibold text-zinc-200 transition hover:bg-white/[0.06]"
          >
            <Upload size={14} />
            Import Products
          </button>

          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-lg border border-white/[0.08] bg-[#12141a] px-3.5 text-xs font-semibold text-zinc-200 transition hover:bg-white/[0.06]"
          >
            <Download size={14} />
            Export
          </button>

          <button
            type="button"
            onClick={onAddProduct}
            className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-lg bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] px-4 text-xs font-semibold text-white shadow-[0_6px_20px_rgba(37,99,235,0.35)] transition hover:brightness-110"
          >
            <Plus size={15} />
            Add Product
          </button>
        </div>
      </div>

      {/* Stats */}
      <ProductStatsCards products={products} />

      {/* Filters & Bulk Bar */}
      <div className="flex flex-col gap-3 rounded-xl border border-white/[0.07] bg-[#0d0f15] p-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-1 flex-wrap items-center gap-3">
          <div className="relative min-w-[220px] flex-1 sm:max-w-xs">
            <Search
              size={14}
              className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-zinc-500"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Search name, SKU, category..."
              className="h-9 w-full rounded-lg border border-white/[0.08] bg-[#12141a] pr-3 pl-9 text-xs text-white placeholder:text-zinc-500 focus:border-[#3b82f6]/70 focus:outline-none"
            />
          </div>

          <select
            value={categoryFilter}
            onChange={(e) => {
              setCategoryFilter(e.target.value);
              setPage(1);
            }}
            aria-label="Filter by category"
            className="h-9 rounded-lg border border-white/[0.08] bg-[#12141a] px-3 text-xs text-zinc-200 focus:border-[#3b82f6]/70 focus:outline-none"
          >
            <option value="all" className="bg-[#0e1017]">
              All Categories
            </option>
            {categories.map((c) => (
              <option key={c.id} value={c.id} className="bg-[#0e1017]">
                {c.name}
              </option>
            ))}
          </select>

          <select
            value={availabilityFilter}
            onChange={(e) => {
              setAvailabilityFilter(
                e.target.value as typeof availabilityFilter
              );
              setPage(1);
            }}
            aria-label="Filter by availability"
            className="h-9 rounded-lg border border-white/[0.08] bg-[#12141a] px-3 text-xs text-zinc-200 focus:border-[#3b82f6]/70 focus:outline-none"
          >
            <option value="all" className="bg-[#0e1017]">
              All Availability
            </option>
            <option value="available" className="bg-[#0e1017]">
              Available
            </option>
            <option value="unavailable" className="bg-[#0e1017]">
              Inactive
            </option>
            <option value="out_of_stock" className="bg-[#0e1017]">
              Out of Stock
            </option>
          </select>

          <div className="flex items-center gap-1.5">
            <ArrowUpDown size={13} className="text-zinc-500" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              aria-label="Sort products"
              className="h-9 rounded-lg border border-white/[0.08] bg-[#12141a] px-3 text-xs text-zinc-200 focus:border-[#3b82f6]/70 focus:outline-none"
            >
              <option value="name" className="bg-[#0e1017]">
                Sort: Name (A–Z)
              </option>
              <option value="price_asc" className="bg-[#0e1017]">
                Price: Low to High
              </option>
              <option value="price_desc" className="bg-[#0e1017]">
                Price: High to Low
              </option>
              <option value="stock" className="bg-[#0e1017]">
                Stock: Low to High
              </option>
            </select>
          </div>
        </div>

        {selectedIds.length > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-zinc-400">
              {selectedIds.length} selected
            </span>
            <button
              type="button"
              onClick={() => {
                onBulkAvailability(selectedIds, true);
                setSelectedIds([]);
              }}
              className="cursor-pointer rounded-lg border border-[#1e3a6e] bg-[#0d1b36] px-3 py-1.5 text-xs font-semibold text-[#60a5fa] hover:bg-[#13264b]"
            >
              Activate
            </button>
            <button
              type="button"
              onClick={() => {
                onBulkAvailability(selectedIds, false);
                setSelectedIds([]);
              }}
              className="cursor-pointer rounded-lg border border-white/[0.08] bg-[#12141c] px-3 py-1.5 text-xs font-semibold text-zinc-300 hover:bg-white/[0.06]"
            >
              Deactivate
            </button>
            <button
              type="button"
              onClick={() => setDeleteTargetIds(selectedIds)}
              className="cursor-pointer rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-rose-700"
            >
              Delete
            </button>
          </div>
        )}
      </div>

      {/* Table */}
      <section className="overflow-hidden rounded-xl border border-white/[0.07] bg-[#0d0f15]">
        <div className="hidden overflow-x-auto md:block">
          <table className="w-full min-w-[880px] text-left text-xs">
            <thead>
              <tr className="border-b border-white/[0.06] bg-[#101219] text-[10px] font-semibold tracking-wider text-zinc-400 uppercase">
                <th className="w-10 px-4 py-3.5">
                  <input
                    type="checkbox"
                    checked={allPageSelected}
                    onChange={toggleSelectAll}
                    aria-label="Select all products"
                    className="h-3.5 w-3.5 cursor-pointer rounded accent-[#2563eb]"
                  />
                </th>
                <th className="px-3 py-3.5">Product</th>
                <th className="px-3 py-3.5">SKU</th>
                <th className="px-3 py-3.5">Category</th>
                <th className="px-3 py-3.5">Selling Price</th>
                <th className="px-3 py-3.5">Variants</th>
                <th className="px-3 py-3.5">Stock Status</th>
                <th className="px-3 py-3.5">Availability</th>
                <th className="px-4 py-3.5 text-right">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-white/[0.05]">
              {paginated.length === 0 ? (
                <tr>
                  <td colSpan={9} className="px-6 py-14 text-center">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-[#1e3a6e] bg-[#0d1b36] text-[#3b82f6]">
                      <Package size={22} />
                    </div>
                    <p className="mt-3 text-sm font-semibold text-white">
                      No products found
                    </p>
                    <p className="mt-1 text-xs text-zinc-400">
                      Adjust your search/filters or add a new product.
                    </p>
                  </td>
                </tr>
              ) : (
                paginated.map((p) => {
                  const cat = categoryMap.get(p.categoryId);
                  return (
                    <tr key={p.id} className="transition hover:bg-white/[0.02]">
                      <td className="px-4 py-3">
                        <input
                          type="checkbox"
                          checked={selectedIds.includes(p.id)}
                          onChange={() => toggleSelectOne(p.id)}
                          aria-label={`Select ${p.name}`}
                          className="h-3.5 w-3.5 cursor-pointer rounded accent-[#2563eb]"
                        />
                      </td>

                      <td className="px-3 py-3">
                        <button
                          type="button"
                          onClick={() => onViewProduct(p)}
                          className="flex cursor-pointer items-center gap-3 text-left"
                        >
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-white/[0.08] bg-[#12141c] text-lg">
                            {p.imageUrl ? (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img
                                src={p.imageUrl}
                                alt={p.name}
                                className="h-full w-full object-cover"
                              />
                            ) : (
                              <span>{cat?.icon ?? "🍽️"}</span>
                            )}
                          </div>
                          <div>
                            <p className="font-semibold text-white hover:text-[#60a5fa]">
                              {p.name}
                            </p>
                            <p className="text-[11px] text-zinc-500">
                              {p.dietary === "veg" ? "Veg" : "Non-Veg"} ·{" "}
                              {p.status === "draft" ? "Draft" : "Published"}
                            </p>
                          </div>
                        </button>
                      </td>

                      <td className="px-3 py-3 font-mono text-[11px] text-zinc-400">
                        {p.sku}
                      </td>

                      <td className="px-3 py-3 text-zinc-300">
                        {cat?.name ?? "—"}
                      </td>

                      <td className="px-3 py-3 font-semibold text-[#60a5fa]">
                        ₹{p.sellingPrice}
                      </td>

                      <td className="px-3 py-3 text-zinc-400">
                        {p.variants.length > 0
                          ? `${p.variants.length} variants`
                          : "Standard"}
                      </td>

                      <td className="px-3 py-3">{stockBadge(p)}</td>

                      <td className="px-3 py-3">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${
                            p.available
                              ? "border-emerald-500/25 bg-emerald-500/10 text-emerald-400"
                              : "border-white/[0.08] bg-white/[0.04] text-zinc-500"
                          }`}
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-current" />
                          {p.available ? "Available" : "Inactive"}
                        </span>
                      </td>

                      <td className="px-4 py-3">
                        <div className="flex items-center justify-end gap-1">
                          <button
                            type="button"
                            onClick={() => onViewProduct(p)}
                            title="View"
                            className="cursor-pointer rounded-md p-1.5 text-zinc-400 hover:bg-white/[0.06] hover:text-[#60a5fa]"
                          >
                            <Eye size={14} />
                          </button>
                          <button
                            type="button"
                            onClick={() => onEditProduct(p)}
                            title="Edit"
                            className="cursor-pointer rounded-md p-1.5 text-zinc-400 hover:bg-white/[0.06] hover:text-white"
                          >
                            <Pencil size={14} />
                          </button>
                          <button
                            type="button"
                            onClick={() => onDuplicateProduct(p)}
                            title="Duplicate"
                            className="cursor-pointer rounded-md p-1.5 text-zinc-400 hover:bg-white/[0.06] hover:text-[#60a5fa]"
                          >
                            <Copy size={14} />
                          </button>
                          <button
                            type="button"
                            onClick={() => onToggleAvailability(p)}
                            title="Toggle availability"
                            className={`cursor-pointer rounded-md p-1.5 hover:bg-white/[0.06] ${
                              p.available
                                ? "text-emerald-400"
                                : "text-zinc-500"
                            }`}
                          >
                            <Power size={14} />
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeleteTargetIds([p.id])}
                            title="Delete"
                            className="cursor-pointer rounded-md p-1.5 text-zinc-400 hover:bg-rose-500/10 hover:text-rose-400"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="divide-y divide-white/[0.06] md:hidden">
          {paginated.map((p) => {
            const cat = categoryMap.get(p.categoryId);
            return (
              <div key={p.id} className="space-y-3 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.08] bg-[#12141c] text-lg">
                      {cat?.icon ?? "🍽️"}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">
                        {p.name}
                      </p>
                      <p className="text-xs text-zinc-400">
                        {cat?.name} · {p.sku}
                      </p>
                    </div>
                  </div>
                  <span className="text-sm font-bold text-[#60a5fa]">
                    ₹{p.sellingPrice}
                  </span>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    {stockBadge(p)}
                    <span className="text-xs text-zinc-400">
                      {p.available ? "Available" : "Inactive"}
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => onViewProduct(p)}
                      className="rounded-md p-1.5 text-zinc-400 hover:bg-white/[0.06]"
                    >
                      <Eye size={14} />
                    </button>
                    <button
                      type="button"
                      onClick={() => onEditProduct(p)}
                      className="rounded-md p-1.5 text-zinc-400 hover:bg-white/[0.06]"
                    >
                      <Pencil size={14} />
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeleteTargetIds([p.id])}
                      className="rounded-md p-1.5 text-rose-400 hover:bg-rose-500/10"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Pagination */}
        {filtered.length > 0 && (
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] px-4 py-3 text-xs text-zinc-400">
            <span>
              Showing{" "}
              <strong className="text-zinc-200">
                {(safePage - 1) * PAGE_SIZE + 1}
              </strong>{" "}
              to{" "}
              <strong className="text-zinc-200">
                {Math.min(safePage * PAGE_SIZE, filtered.length)}
              </strong>{" "}
              of <strong className="text-zinc-200">{filtered.length}</strong>{" "}
              products
            </span>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                disabled={safePage <= 1}
                onClick={() => setPage(safePage - 1)}
                className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-white/[0.08] bg-[#12141c] px-2.5 py-1.5 text-zinc-300 hover:bg-white/[0.05] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft size={14} />
                Prev
              </button>
              <span className="px-2 font-medium text-zinc-300">
                Page {safePage} of {totalPages}
              </span>
              <button
                type="button"
                disabled={safePage >= totalPages}
                onClick={() => setPage(safePage + 1)}
                className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-white/[0.08] bg-[#12141c] px-2.5 py-1.5 text-zinc-300 hover:bg-white/[0.05] disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next
                <ChevronRight size={14} />
              </button>
            </div>
          </div>
        )}
      </section>

      <ProductConfirmDialog
        open={Boolean(deleteTargetIds)}
        title={
          deleteTargetIds && deleteTargetIds.length > 1
            ? `Delete ${deleteTargetIds.length} Products`
            : "Delete Product"
        }
        description="Are you sure you want to delete the selected product(s)? This will remove them from POS, KDS, and QR menus."
        confirmLabel="Delete"
        onConfirm={() => {
          if (deleteTargetIds) {
            onDeleteProducts(deleteTargetIds);
            setSelectedIds((prev) =>
              prev.filter((id) => !deleteTargetIds.includes(id))
            );
          }
          setDeleteTargetIds(null);
        }}
        onCancel={() => setDeleteTargetIds(null)}
      />
    </div>
  );
}
