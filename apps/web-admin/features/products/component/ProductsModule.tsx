"use client";

import { useCallback, useEffect, useState } from "react";
import AllProductsPage from "./AllProductsPage";
import ProductFormPage from "./ProductFormPage";
import ProductDetailsDrawer from "./ProductDetailsDrawer";
import CategoriesPage from "./CategoriesPage";
import VariantsPage from "./VariantsPage";
import AddonsPage from "./AddonsPage";
import CombosPage from "./CombosPage";
import ProductToast, { type ProductToastState } from "./ProductToast";
import {
  INITIAL_ADDONS,
  INITIAL_CATEGORIES,
  INITIAL_COMBOS,
  INITIAL_PRODUCTS,
  INITIAL_VARIANT_GROUPS,
  PRODUCT_BRANCHES,
} from "../data/mock-products";
import type {
  AddonItem,
  CategoryItem,
  ComboDeal,
  ProductItem,
  ProductStatus,
  VariantGroupTemplate,
} from "../types/product.types";

export type ProductSubView =
  | "all"
  | "categories"
  | "variants"
  | "addons"
  | "combos";

interface ProductsModuleProps {
  activeSubView: ProductSubView;
  globalSearch: string;
}

export default function ProductsModule({
  activeSubView,
  globalSearch,
}: ProductsModuleProps) {
  const [products, setProducts] = useState<ProductItem[]>(INITIAL_PRODUCTS);
  const [categories, setCategories] =
    useState<CategoryItem[]>(INITIAL_CATEGORIES);
  const [variantGroups, setVariantGroups] = useState<VariantGroupTemplate[]>(
    INITIAL_VARIANT_GROUPS
  );
  const [addons, setAddons] = useState<AddonItem[]>(INITIAL_ADDONS);
  const [combos, setCombos] = useState<ComboDeal[]>(INITIAL_COMBOS);

  const [formOpen, setFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<ProductItem | null>(
    null
  );
  const [viewingProduct, setViewingProduct] = useState<ProductItem | null>(
    null
  );
  const [toast, setToast] = useState<ProductToastState | null>(null);

  const notify = useCallback((type: "success" | "error", text: string) => {
    setToast({ id: Date.now(), type, text });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3500);
    return () => clearTimeout(t);
  }, [toast]);

  const handleSaveProduct = (item: ProductItem, status: ProductStatus) => {
    setProducts((prev) => {
      const exists = prev.some((p) => p.id === item.id);
      if (exists) {
        return prev.map((p) => (p.id === item.id ? item : p));
      }
      return [item, ...prev];
    });
    setFormOpen(false);
    setEditingProduct(null);
    notify(
      "success",
      status === "draft"
        ? `Saved "${item.name}" as draft.`
        : `Published "${item.name}".`
    );
  };

  const handleDuplicateProduct = (item: ProductItem) => {
    const now = new Date().toISOString();
    const copy: ProductItem = {
      ...item,
      id: `prod_${Date.now()}`,
      name: `${item.name} (Copy)`,
      sku: `${item.sku}-COPY`,
      createdAt: now,
      updatedAt: now,
    };
    setProducts((prev) => [copy, ...prev]);
    notify("success", `Duplicated "${item.name}".`);
  };

  const handleToggleAvailability = (item: ProductItem) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === item.id
          ? { ...p, available: !p.available, updatedAt: new Date().toISOString() }
          : p
      )
    );
    notify(
      "success",
      `"${item.name}" marked ${item.available ? "inactive" : "available"}.`
    );
  };

  const handleDeleteProducts = (ids: string[]) => {
    setProducts((prev) => prev.filter((p) => !ids.includes(p.id)));
    notify("success", `Deleted ${ids.length} product(s).`);
  };

  const handleBulkAvailability = (ids: string[], available: boolean) => {
    setProducts((prev) =>
      prev.map((p) => (ids.includes(p.id) ? { ...p, available } : p))
    );
    notify(
      "success",
      `${ids.length} product(s) marked ${available ? "available" : "inactive"}.`
    );
  };

  const handleImportProducts = async (file: File) => {
    try {
      const text = await file.text();
      const lines = text.split(/\r?\n/).filter((l) => l.trim());
      if (lines.length < 2) {
        notify("error", "Import file has no product rows.");
        return;
      }
      const now = new Date().toISOString();
      const imported: ProductItem[] = lines.slice(1).map((line, idx) => {
        const cols = line.split(",").map((c) => c.replace(/^"|"$/g, "").trim());
        return {
          id: `prod_imp_${Date.now()}_${idx}`,
          restaurantId: "rest_shopflow_01",
          name: cols[0] || `Imported Item ${idx + 1}`,
          description: "Imported via CSV",
          imageUrl: "",
          sku: cols[1] || `IMP-${idx + 1}`,
          categoryId: categories[0]?.id ?? "cat_burgers",
          subcategory: "",
          sellingPrice: Number(cols[3]) || 149,
          costPrice: 50,
          taxCategory: "GST 5%",
          discountType: "none",
          discountValue: 0,
          variants: [],
          modifierGroups: [],
          available: true,
          branchIds: PRODUCT_BRANCHES.map((b) => b.id),
          posAvailable: true,
          qrAvailable: true,
          prepTimeMins: 10,
          dietary: "veg",
          trackStock: true,
          stockQty: 25,
          lowStockThreshold: 5,
          ingredientBased: false,
          status: "published",
          createdAt: now,
          updatedAt: now,
        };
      });
      setProducts((prev) => [...imported, ...prev]);
      notify("success", `Imported ${imported.length} products from ${file.name}.`);
    } catch {
      notify("error", "Could not parse import file.");
    }
  };

  const handleSaveCategory = (cat: CategoryItem) => {
    setCategories((prev) => {
      const exists = prev.some((c) => c.id === cat.id);
      return exists
        ? prev.map((c) => (c.id === cat.id ? cat : c))
        : [...prev, cat];
    });
    notify("success", `Category "${cat.name}" saved.`);
  };

  const handleReorderCategory = (id: string, direction: "up" | "down") => {
    setCategories((prev) => {
      const sorted = [...prev].sort((a, b) => a.displayOrder - b.displayOrder);
      const idx = sorted.findIndex((c) => c.id === id);
      const targetIdx = direction === "up" ? idx - 1 : idx + 1;
      if (idx === -1 || targetIdx < 0 || targetIdx >= sorted.length) return prev;
      const temp = sorted[idx].displayOrder;
      sorted[idx] = { ...sorted[idx], displayOrder: sorted[targetIdx].displayOrder };
      sorted[targetIdx] = { ...sorted[targetIdx], displayOrder: temp };
      return sorted;
    });
  };

  if (formOpen && activeSubView === "all") {
    return (
      <>
        <ProductFormPage
          initialProduct={editingProduct}
          categories={categories}
          onCancel={() => {
            setFormOpen(false);
            setEditingProduct(null);
          }}
          onSave={handleSaveProduct}
        />
        <ProductToast toast={toast} onDismiss={() => setToast(null)} />
      </>
    );
  }

  return (
    <>
      {activeSubView === "all" && (
        <AllProductsPage
          products={products}
          categories={categories}
          globalSearch={globalSearch}
          onAddProduct={() => {
            setEditingProduct(null);
            setFormOpen(true);
          }}
          onEditProduct={(p) => {
            setEditingProduct(p);
            setFormOpen(true);
          }}
          onViewProduct={(p) => setViewingProduct(p)}
          onDuplicateProduct={handleDuplicateProduct}
          onToggleAvailability={handleToggleAvailability}
          onDeleteProducts={handleDeleteProducts}
          onBulkAvailability={handleBulkAvailability}
          onImportProducts={handleImportProducts}
          onNotify={notify}
        />
      )}

      {activeSubView === "categories" && (
        <CategoriesPage
          categories={categories}
          products={products}
          onSaveCategory={handleSaveCategory}
          onDeleteCategory={(id) => {
            setCategories((prev) => prev.filter((c) => c.id !== id));
            notify("success", "Category deleted.");
          }}
          onReorderCategory={handleReorderCategory}
        />
      )}

      {activeSubView === "variants" && (
        <VariantsPage
          variantGroups={variantGroups}
          products={products}
          onSaveGroup={(grp) => {
            setVariantGroups((prev) =>
              prev.some((g) => g.id === grp.id)
                ? prev.map((g) => (g.id === grp.id ? grp : g))
                : [...prev, grp]
            );
            notify("success", `Variant group "${grp.name}" saved.`);
          }}
          onDeleteGroup={(id) => {
            setVariantGroups((prev) => prev.filter((g) => g.id !== id));
            notify("success", "Variant group deleted.");
          }}
        />
      )}

      {activeSubView === "addons" && (
        <AddonsPage
          addons={addons}
          products={products}
          onSaveAddon={(addon) => {
            setAddons((prev) =>
              prev.some((a) => a.id === addon.id)
                ? prev.map((a) => (a.id === addon.id ? addon : a))
                : [...prev, addon]
            );
            notify("success", `Add-on "${addon.name}" saved.`);
          }}
          onDeleteAddon={(id) => {
            setAddons((prev) => prev.filter((a) => a.id !== id));
            notify("success", "Add-on deleted.");
          }}
          onToggleAddon={(id) =>
            setAddons((prev) =>
              prev.map((a) =>
                a.id === id ? { ...a, available: !a.available } : a
              )
            )
          }
        />
      )}

      {activeSubView === "combos" && (
        <CombosPage
          combos={combos}
          products={products}
          onSaveCombo={(combo) => {
            setCombos((prev) =>
              prev.some((c) => c.id === combo.id)
                ? prev.map((c) => (c.id === combo.id ? combo : c))
                : [...prev, combo]
            );
            notify("success", `Combo "${combo.name}" saved.`);
          }}
          onDeleteCombo={(id) => {
            setCombos((prev) => prev.filter((c) => c.id !== id));
            notify("success", "Combo deleted.");
          }}
        />
      )}

      <ProductDetailsDrawer
        product={viewingProduct}
        categories={categories}
        onClose={() => setViewingProduct(null)}
        onEdit={(p) => {
          setViewingProduct(null);
          setEditingProduct(p);
          setFormOpen(true);
        }}
      />

      <ProductToast toast={toast} onDismiss={() => setToast(null)} />
    </>
  );
}
