"use client";

import { useState } from "react";
import { ArrowLeft, Plus, Trash2, Upload, Save, Send } from "lucide-react";
import { PRODUCT_BRANCHES } from "../data/mock-products";
import type {
  CategoryItem,
  DietaryType,
  DiscountType,
  ModifierGroup,
  ProductItem,
  ProductStatus,
  ProductVariant,
} from "../types/product.types";

interface ProductFormPageProps {
  initialProduct: ProductItem | null;
  categories: CategoryItem[];
  onCancel: () => void;
  onSave: (product: ProductItem, status: ProductStatus) => void;
}

const INPUT_CLS =
  "h-10 w-full rounded-lg border border-white/[0.08] bg-[#12141a] px-3 text-xs text-white placeholder:text-zinc-500 focus:border-[#3b82f6]/70 focus:outline-none";

export default function ProductFormPage({
  initialProduct,
  categories,
  onCancel,
  onSave,
}: ProductFormPageProps) {
  const [name, setName] = useState(initialProduct?.name ?? "");
  const [description, setDescription] = useState(
    initialProduct?.description ?? ""
  );
  const [imageUrl, setImageUrl] = useState(initialProduct?.imageUrl ?? "");
  const [sku, setSku] = useState(initialProduct?.sku ?? "");
  const [categoryId, setCategoryId] = useState(
    initialProduct?.categoryId ?? categories[0]?.id ?? ""
  );
  const [subcategory, setSubcategory] = useState(
    initialProduct?.subcategory ?? ""
  );

  const [sellingPrice, setSellingPrice] = useState(
    String(initialProduct?.sellingPrice ?? 149)
  );
  const [costPrice, setCostPrice] = useState(
    String(initialProduct?.costPrice ?? 60)
  );
  const [taxCategory, setTaxCategory] = useState(
    initialProduct?.taxCategory ?? "GST 5%"
  );
  const [discountType, setDiscountType] = useState<DiscountType>(
    initialProduct?.discountType ?? "none"
  );
  const [discountValue, setDiscountValue] = useState(
    String(initialProduct?.discountValue ?? 0)
  );

  const [variants, setVariants] = useState<ProductVariant[]>(
    initialProduct?.variants ?? [
      { id: "v_new_1", name: "Regular", price: 149 },
    ]
  );

  const [modifierGroups, setModifierGroups] = useState<ModifierGroup[]>(
    initialProduct?.modifierGroups ?? [
      {
        id: "mg_new_1",
        name: "Add-ons",
        selectionType: "multiple",
        required: false,
        minSelection: 0,
        maxSelection: 3,
        options: [
          { id: "mo_new_1", name: "Extra Cheese", price: 30 },
          { id: "mo_new_2", name: "Extra Sauce", price: 15 },
        ],
      },
    ]
  );

  const [available, setAvailable] = useState(
    initialProduct?.available ?? true
  );
  const [branchIds, setBranchIds] = useState<string[]>(
    initialProduct?.branchIds ?? PRODUCT_BRANCHES.map((b) => b.id)
  );
  const [posAvailable, setPosAvailable] = useState(
    initialProduct?.posAvailable ?? true
  );
  const [qrAvailable, setQrAvailable] = useState(
    initialProduct?.qrAvailable ?? true
  );
  const [prepTimeMins, setPrepTimeMins] = useState(
    String(initialProduct?.prepTimeMins ?? 12)
  );
  const [dietary, setDietary] = useState<DietaryType>(
    initialProduct?.dietary ?? "veg"
  );

  const [trackStock, setTrackStock] = useState(
    initialProduct?.trackStock ?? true
  );
  const [stockQty, setStockQty] = useState(
    String(initialProduct?.stockQty ?? 40)
  );
  const [lowStockThreshold, setLowStockThreshold] = useState(
    String(initialProduct?.lowStockThreshold ?? 10)
  );
  const [ingredientBased, setIngredientBased] = useState(
    initialProduct?.ingredientBased ?? false
  );
  const [error, setError] = useState<string | null>(null);

  const handleImageUpload = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setImageUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const toggleBranch = (id: string) => {
    setBranchIds((prev) =>
      prev.includes(id) ? prev.filter((b) => b !== id) : [...prev, id]
    );
  };

  const addVariant = () => {
    setVariants((prev) => [
      ...prev,
      { id: `v_${Date.now()}`, name: "", price: Number(sellingPrice) || 0 },
    ]);
  };

  const addModifierGroup = () => {
    setModifierGroups((prev) => [
      ...prev,
      {
        id: `mg_${Date.now()}`,
        name: "New Modifier Group",
        selectionType: "single",
        required: false,
        minSelection: 0,
        maxSelection: 1,
        options: [{ id: `mo_${Date.now()}`, name: "", price: 0 }],
      },
    ]);
  };

  const submitWithStatus = (status: ProductStatus) => {
    if (!name.trim()) {
      setError("Product name is required.");
      return;
    }
    if (!sku.trim()) {
      setError("SKU / Product code is required.");
      return;
    }
    if (branchIds.length === 0) {
      setError("Assign the product to at least one branch.");
      return;
    }

    const now = new Date().toISOString();
    const record: ProductItem = {
      id: initialProduct?.id ?? `prod_${Date.now()}`,
      restaurantId: initialProduct?.restaurantId ?? "rest_shopflow_01",
      name: name.trim(),
      description: description.trim(),
      imageUrl,
      sku: sku.trim().toUpperCase(),
      categoryId,
      subcategory: subcategory.trim(),
      sellingPrice: Math.max(0, Number(sellingPrice) || 0),
      costPrice: Math.max(0, Number(costPrice) || 0),
      taxCategory,
      discountType,
      discountValue: Math.max(0, Number(discountValue) || 0),
      variants: variants.filter((v) => v.name.trim()),
      modifierGroups: modifierGroups.map((g) => ({
        ...g,
        options: g.options.filter((o) => o.name.trim()),
      })),
      available,
      branchIds,
      posAvailable,
      qrAvailable,
      prepTimeMins: Math.max(1, Number(prepTimeMins) || 10),
      dietary,
      trackStock,
      stockQty: Math.max(0, Number(stockQty) || 0),
      lowStockThreshold: Math.max(0, Number(lowStockThreshold) || 0),
      ingredientBased,
      status,
      createdAt: initialProduct?.createdAt ?? now,
      updatedAt: now,
    };

    onSave(record, status);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/[0.08] bg-[#12141a] text-zinc-300 hover:bg-white/[0.06]"
            aria-label="Back to products"
          >
            <ArrowLeft size={16} />
          </button>
          <div>
            <h1 className="text-xl font-bold text-white">
              {initialProduct ? `Edit: ${initialProduct.name}` : "Add Product"}
            </h1>
            <p className="text-xs text-zinc-400">
              Configure pricing, variants, modifiers, channels, and inventory.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => submitWithStatus("draft")}
            className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-lg border border-white/[0.08] bg-[#12141a] px-4 text-xs font-semibold text-zinc-200 hover:bg-white/[0.06]"
          >
            <Save size={14} />
            Save as Draft
          </button>
          <button
            type="button"
            onClick={() => submitWithStatus("published")}
            className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-lg bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] px-4 text-xs font-semibold text-white shadow-[0_6px_20px_rgba(37,99,235,0.35)] hover:brightness-110"
          >
            <Send size={14} />
            Publish Product
          </button>
        </div>
      </div>

      {error && (
        <div className="rounded-xl border border-rose-500/35 bg-rose-500/10 px-4 py-3 text-xs font-medium text-rose-200">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.6fr_1fr]">
        <div className="space-y-6">
          {/* 1. Basic Information */}
          <section className="rounded-xl border border-white/[0.07] bg-[#0d0f15] p-5">
            <h2 className="text-sm font-bold text-white">Basic Information</h2>

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-[11px] font-semibold tracking-wider text-zinc-400 uppercase">
                  Product Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Classic Smash Burger"
                  className={INPUT_CLS}
                />
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-[11px] font-semibold tracking-wider text-zinc-400 uppercase">
                  Product Description
                </label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe ingredients, preparation style, and highlights..."
                  className="w-full rounded-lg border border-white/[0.08] bg-[#12141a] p-3 text-xs text-white placeholder:text-zinc-500 focus:border-[#3b82f6]/70 focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-[11px] font-semibold tracking-wider text-zinc-400 uppercase">
                  SKU / Product Code
                </label>
                <input
                  type="text"
                  value={sku}
                  onChange={(e) => setSku(e.target.value)}
                  placeholder="BRG-CLS-001"
                  className={`${INPUT_CLS} font-mono`}
                />
              </div>

              <div>
                <label className="mb-1.5 block text-[11px] font-semibold tracking-wider text-zinc-400 uppercase">
                  Category
                </label>
                <select
                  value={categoryId}
                  onChange={(e) => setCategoryId(e.target.value)}
                  className={INPUT_CLS}
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.id} className="bg-[#0e1017]">
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-[11px] font-semibold tracking-wider text-zinc-400 uppercase">
                  Subcategory
                </label>
                <input
                  type="text"
                  value={subcategory}
                  onChange={(e) => setSubcategory(e.target.value)}
                  placeholder="e.g. Veg Burgers"
                  className={INPUT_CLS}
                />
              </div>

              <div>
                <label className="mb-1.5 block text-[11px] font-semibold tracking-wider text-zinc-400 uppercase">
                  Product Image
                </label>
                <label className="flex h-10 cursor-pointer items-center gap-2 rounded-lg border border-dashed border-white/[0.15] bg-[#12141a] px-3 text-xs font-medium text-zinc-300 hover:border-[#3b82f6]">
                  <Upload size={14} className="text-[#3b82f6]" />
                  <span>{imageUrl ? "Change image" : "Upload image"}</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) handleImageUpload(f);
                    }}
                  />
                </label>
              </div>
            </div>

            {imageUrl && (
              <div className="mt-4 flex items-center gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={imageUrl}
                  alt="Preview"
                  className="h-16 w-16 rounded-lg border border-white/[0.08] object-cover"
                />
                <button
                  type="button"
                  onClick={() => setImageUrl("")}
                  className="cursor-pointer text-xs font-medium text-rose-400 hover:underline"
                >
                  Remove image
                </button>
              </div>
            )}
          </section>

          {/* 2. Pricing */}
          <section className="rounded-xl border border-white/[0.07] bg-[#0d0f15] p-5">
            <h2 className="text-sm font-bold text-white">Pricing</h2>

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <label className="mb-1.5 block text-[11px] font-semibold tracking-wider text-zinc-400 uppercase">
                  Selling Price (₹)
                </label>
                <input
                  type="number"
                  min={0}
                  value={sellingPrice}
                  onChange={(e) => setSellingPrice(e.target.value)}
                  className={INPUT_CLS}
                />
              </div>

              <div>
                <label className="mb-1.5 block text-[11px] font-semibold tracking-wider text-zinc-400 uppercase">
                  Cost Price (₹)
                </label>
                <input
                  type="number"
                  min={0}
                  value={costPrice}
                  onChange={(e) => setCostPrice(e.target.value)}
                  className={INPUT_CLS}
                />
              </div>

              <div>
                <label className="mb-1.5 block text-[11px] font-semibold tracking-wider text-zinc-400 uppercase">
                  Tax Category
                </label>
                <select
                  value={taxCategory}
                  onChange={(e) => setTaxCategory(e.target.value)}
                  className={INPUT_CLS}
                >
                  <option value="GST 5%" className="bg-[#0e1017]">
                    GST 5%
                  </option>
                  <option value="GST 12%" className="bg-[#0e1017]">
                    GST 12%
                  </option>
                  <option value="GST 18%" className="bg-[#0e1017]">
                    GST 18%
                  </option>
                  <option value="Exempt" className="bg-[#0e1017]">
                    Tax Exempt
                  </option>
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-[11px] font-semibold tracking-wider text-zinc-400 uppercase">
                  Discount
                </label>
                <div className="flex gap-1.5">
                  <select
                    value={discountType}
                    onChange={(e) =>
                      setDiscountType(e.target.value as DiscountType)
                    }
                    className="h-10 rounded-lg border border-white/[0.08] bg-[#12141a] px-2 text-xs text-white"
                  >
                    <option value="none" className="bg-[#0e1017]">
                      None
                    </option>
                    <option value="percentage" className="bg-[#0e1017]">
                      %
                    </option>
                    <option value="flat" className="bg-[#0e1017]">
                      ₹
                    </option>
                  </select>
                  {discountType !== "none" && (
                    <input
                      type="number"
                      min={0}
                      value={discountValue}
                      onChange={(e) => setDiscountValue(e.target.value)}
                      className={INPUT_CLS}
                    />
                  )}
                </div>
              </div>
            </div>
          </section>

          {/* 3. Product Variants */}
          <section className="rounded-xl border border-white/[0.07] bg-[#0d0f15] p-5">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-sm font-bold text-white">
                  Product Variants
                </h2>
                <p className="text-xs text-zinc-400">
                  e.g. Regular – ₹149, Large – ₹199, Jumbo – ₹249
                </p>
              </div>
              <button
                type="button"
                onClick={addVariant}
                className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[#1e3a6e] bg-[#0d1b36] px-3 py-1.5 text-xs font-semibold text-[#60a5fa] hover:bg-[#13264b]"
              >
                <Plus size={13} />
                Add Variant
              </button>
            </div>

            <div className="mt-4 space-y-2.5">
              {variants.map((v, idx) => (
                <div key={v.id} className="flex items-center gap-2.5">
                  <input
                    type="text"
                    value={v.name}
                    onChange={(e) =>
                      setVariants((prev) =>
                        prev.map((item, i) =>
                          i === idx ? { ...item, name: e.target.value } : item
                        )
                      )
                    }
                    placeholder="Variant name (e.g. Large)"
                    className="h-9 flex-1 rounded-lg border border-white/[0.08] bg-[#12141a] px-3 text-xs text-white"
                  />
                  <input
                    type="number"
                    min={0}
                    value={v.price}
                    onChange={(e) =>
                      setVariants((prev) =>
                        prev.map((item, i) =>
                          i === idx
                            ? { ...item, price: Number(e.target.value) || 0 }
                            : item
                        )
                      )
                    }
                    className="h-9 w-28 rounded-lg border border-white/[0.08] bg-[#12141a] px-3 text-xs text-white"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setVariants((prev) => prev.filter((_, i) => i !== idx))
                    }
                    className="cursor-pointer rounded-lg p-2 text-zinc-400 hover:bg-rose-500/10 hover:text-rose-400"
                    aria-label="Delete variant"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
            </div>
          </section>

          {/* 4. Add-ons & Modifiers */}
          <section className="rounded-xl border border-white/[0.07] bg-[#0d0f15] p-5">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-sm font-bold text-white">
                  Add-ons &amp; Modifiers
                </h2>
                <p className="text-xs text-zinc-400">
                  Configure single/multiple selection, min/max, and pricing.
                </p>
              </div>
              <button
                type="button"
                onClick={addModifierGroup}
                className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[#1e3a6e] bg-[#0d1b36] px-3 py-1.5 text-xs font-semibold text-[#60a5fa] hover:bg-[#13264b]"
              >
                <Plus size={13} />
                Add Group
              </button>
            </div>

            <div className="mt-4 space-y-4">
              {modifierGroups.map((grp, gIdx) => (
                <div
                  key={grp.id}
                  className="space-y-3 rounded-xl border border-white/[0.07] bg-[#12141c] p-4"
                >
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-4">
                    <input
                      type="text"
                      value={grp.name}
                      onChange={(e) =>
                        setModifierGroups((prev) =>
                          prev.map((g, i) =>
                            i === gIdx ? { ...g, name: e.target.value } : g
                          )
                        )
                      }
                      className="h-9 rounded-lg border border-white/[0.08] bg-[#0d0f15] px-3 text-xs font-semibold text-white sm:col-span-2"
                    />
                    <select
                      value={grp.selectionType}
                      onChange={(e) =>
                        setModifierGroups((prev) =>
                          prev.map((g, i) =>
                            i === gIdx
                              ? {
                                  ...g,
                                  selectionType: e.target.value as
                                    | "single"
                                    | "multiple",
                                }
                              : g
                          )
                        )
                      }
                      className="h-9 rounded-lg border border-white/[0.08] bg-[#0d0f15] px-2 text-xs text-zinc-200"
                    >
                      <option value="single" className="bg-[#0e1017]">
                        Single selection
                      </option>
                      <option value="multiple" className="bg-[#0e1017]">
                        Multiple selection
                      </option>
                    </select>
                    <label className="flex cursor-pointer items-center gap-2 text-xs font-medium text-zinc-300">
                      <input
                        type="checkbox"
                        checked={grp.required}
                        onChange={(e) =>
                          setModifierGroups((prev) =>
                            prev.map((g, i) =>
                              i === gIdx
                                ? { ...g, required: e.target.checked }
                                : g
                            )
                          )
                        }
                        className="accent-[#2563eb]"
                      />
                      Required
                    </label>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 sm:w-64">
                    <div>
                      <label className="mb-1 block text-[10px] text-zinc-400">
                        Min selection
                      </label>
                      <input
                        type="number"
                        min={0}
                        value={grp.minSelection}
                        onChange={(e) =>
                          setModifierGroups((prev) =>
                            prev.map((g, i) =>
                              i === gIdx
                                ? {
                                    ...g,
                                    minSelection: Number(e.target.value) || 0,
                                  }
                                : g
                            )
                          )
                        }
                        className="h-8 w-full rounded-lg border border-white/[0.08] bg-[#0d0f15] px-2 text-xs text-white"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-[10px] text-zinc-400">
                        Max selection
                      </label>
                      <input
                        type="number"
                        min={1}
                        value={grp.maxSelection}
                        onChange={(e) =>
                          setModifierGroups((prev) =>
                            prev.map((g, i) =>
                              i === gIdx
                                ? {
                                    ...g,
                                    maxSelection: Number(e.target.value) || 1,
                                  }
                                : g
                            )
                          )
                        }
                        className="h-8 w-full rounded-lg border border-white/[0.08] bg-[#0d0f15] px-2 text-xs text-white"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    {grp.options.map((opt, oIdx) => (
                      <div key={opt.id} className="flex items-center gap-2">
                        <input
                          type="text"
                          value={opt.name}
                          onChange={(e) =>
                            setModifierGroups((prev) =>
                              prev.map((g, i) =>
                                i === gIdx
                                  ? {
                                      ...g,
                                      options: g.options.map((o, j) =>
                                        j === oIdx
                                          ? { ...o, name: e.target.value }
                                          : o
                                      ),
                                    }
                                  : g
                              )
                            )
                          }
                          placeholder="Option (e.g. Extra Cheese)"
                          className="h-8 flex-1 rounded-lg border border-white/[0.08] bg-[#0d0f15] px-2.5 text-xs text-white"
                        />
                        <input
                          type="number"
                          min={0}
                          value={opt.price}
                          onChange={(e) =>
                            setModifierGroups((prev) =>
                              prev.map((g, i) =>
                                i === gIdx
                                  ? {
                                      ...g,
                                      options: g.options.map((o, j) =>
                                        j === oIdx
                                          ? {
                                              ...o,
                                              price:
                                                Number(e.target.value) || 0,
                                            }
                                          : o
                                      ),
                                    }
                                  : g
                              )
                            )
                          }
                          className="h-8 w-24 rounded-lg border border-white/[0.08] bg-[#0d0f15] px-2.5 text-xs text-white"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setModifierGroups((prev) =>
                              prev.map((g, i) =>
                                i === gIdx
                                  ? {
                                      ...g,
                                      options: g.options.filter(
                                        (_, j) => j !== oIdx
                                      ),
                                    }
                                  : g
                              )
                            )
                          }
                          className="cursor-pointer rounded p-1.5 text-zinc-400 hover:text-rose-400"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    ))}

                    <div className="flex items-center justify-between pt-1">
                      <button
                        type="button"
                        onClick={() =>
                          setModifierGroups((prev) =>
                            prev.map((g, i) =>
                              i === gIdx
                                ? {
                                    ...g,
                                    options: [
                                      ...g.options,
                                      {
                                        id: `mo_${Date.now()}`,
                                        name: "",
                                        price: 0,
                                      },
                                    ],
                                  }
                                : g
                            )
                          )
                        }
                        className="cursor-pointer text-xs font-semibold text-[#60a5fa] hover:underline"
                      >
                        + Add option
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          setModifierGroups((prev) =>
                            prev.filter((_, i) => i !== gIdx)
                          )
                        }
                        className="cursor-pointer text-xs font-medium text-rose-400 hover:underline"
                      >
                        Remove group
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* 5. Availability */}
          <section className="rounded-xl border border-white/[0.07] bg-[#0d0f15] p-5">
            <h2 className="text-sm font-bold text-white">Availability</h2>

            <div className="mt-4 space-y-4 text-xs">
              <label className="flex cursor-pointer items-center justify-between rounded-lg border border-white/[0.07] bg-[#12141c] px-3.5 py-2.5">
                <span className="font-semibold text-zinc-100">
                  Product Available
                </span>
                <input
                  type="checkbox"
                  checked={available}
                  onChange={(e) => setAvailable(e.target.checked)}
                  className="h-4 w-4 accent-[#2563eb]"
                />
              </label>

              <div>
                <p className="mb-2 font-medium text-zinc-300">
                  Branch Availability
                </p>
                <div className="space-y-2">
                  {PRODUCT_BRANCHES.map((b) => (
                    <label
                      key={b.id}
                      className="flex cursor-pointer items-center gap-2 text-zinc-300"
                    >
                      <input
                        type="checkbox"
                        checked={branchIds.includes(b.id)}
                        onChange={() => toggleBranch(b.id)}
                        className="accent-[#2563eb]"
                      />
                      {b.name}
                    </label>
                  ))}
                </div>
              </div>

              <div className="space-y-2 border-t border-white/[0.06] pt-3">
                <p className="font-medium text-zinc-300">Sales Channels</p>
                <label className="flex cursor-pointer items-center gap-2 text-zinc-300">
                  <input
                    type="checkbox"
                    checked={posAvailable}
                    onChange={(e) => setPosAvailable(e.target.checked)}
                    className="accent-[#2563eb]"
                  />
                  Available on POS
                </label>
                <label className="flex cursor-pointer items-center gap-2 text-zinc-300">
                  <input
                    type="checkbox"
                    checked={qrAvailable}
                    onChange={(e) => setQrAvailable(e.target.checked)}
                    className="accent-[#2563eb]"
                  />
                  Available on QR Ordering
                </label>
              </div>

              <div className="grid grid-cols-2 gap-3 border-t border-white/[0.06] pt-3">
                <div>
                  <label className="mb-1 block font-medium text-zinc-300">
                    Prep Time (mins)
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={prepTimeMins}
                    onChange={(e) => setPrepTimeMins(e.target.value)}
                    className="h-9 w-full rounded-lg border border-white/[0.08] bg-[#12141a] px-3 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-medium text-zinc-300">
                    Dietary
                  </label>
                  <select
                    value={dietary}
                    onChange={(e) => setDietary(e.target.value as DietaryType)}
                    className="h-9 w-full rounded-lg border border-white/[0.08] bg-[#12141a] px-2.5 text-xs text-white"
                  >
                    <option value="veg" className="bg-[#0e1017]">
                      Vegetarian
                    </option>
                    <option value="non_veg" className="bg-[#0e1017]">
                      Non-Vegetarian
                    </option>
                  </select>
                </div>
              </div>
            </div>
          </section>

          {/* 6. Inventory */}
          <section className="rounded-xl border border-white/[0.07] bg-[#0d0f15] p-5">
            <h2 className="text-sm font-bold text-white">Inventory Settings</h2>

            <div className="mt-4 space-y-3.5 text-xs">
              <label className="flex cursor-pointer items-center justify-between rounded-lg border border-white/[0.07] bg-[#12141c] px-3.5 py-2.5">
                <span className="font-semibold text-zinc-100">
                  Enable Stock Tracking
                </span>
                <input
                  type="checkbox"
                  checked={trackStock}
                  onChange={(e) => setTrackStock(e.target.checked)}
                  className="h-4 w-4 accent-[#2563eb]"
                />
              </label>

              {trackStock && (
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="mb-1 block font-medium text-zinc-300">
                      Stock Quantity
                    </label>
                    <input
                      type="number"
                      min={0}
                      value={stockQty}
                      onChange={(e) => setStockQty(e.target.value)}
                      className="h-9 w-full rounded-lg border border-white/[0.08] bg-[#12141a] px-3 text-xs text-white"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block font-medium text-zinc-300">
                      Low-stock Threshold
                    </label>
                    <input
                      type="number"
                      min={0}
                      value={lowStockThreshold}
                      onChange={(e) => setLowStockThreshold(e.target.value)}
                      className="h-9 w-full rounded-lg border border-white/[0.08] bg-[#12141a] px-3 text-xs text-white"
                    />
                  </div>
                </div>
              )}

              <label className="flex cursor-pointer items-center gap-2 pt-1 text-zinc-300">
                <input
                  type="checkbox"
                  checked={ingredientBased}
                  onChange={(e) => setIngredientBased(e.target.checked)}
                  className="accent-[#2563eb]"
                />
                Ingredient-based inventory deduction
              </label>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
