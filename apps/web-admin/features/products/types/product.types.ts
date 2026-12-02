export type ProductStatus = "published" | "draft";
export type DietaryType = "veg" | "non_veg";
export type DiscountType = "none" | "percentage" | "flat";

export interface ProductVariant {
  id: string;
  name: string;
  price: number;
}

export interface ModifierOption {
  id: string;
  name: string;
  price: number;
}

export interface ModifierGroup {
  id: string;
  name: string;
  selectionType: "single" | "multiple";
  required: boolean;
  minSelection: number;
  maxSelection: number;
  options: ModifierOption[];
}

export interface ProductItem {
  id: string;
  restaurantId: string;
  name: string;
  description: string;
  imageUrl: string;
  sku: string;
  categoryId: string;
  subcategory: string;
  sellingPrice: number;
  costPrice: number;
  taxCategory: string;
  discountType: DiscountType;
  discountValue: number;
  variants: ProductVariant[];
  modifierGroups: ModifierGroup[];
  available: boolean;
  branchIds: string[];
  posAvailable: boolean;
  qrAvailable: boolean;
  prepTimeMins: number;
  dietary: DietaryType;
  trackStock: boolean;
  stockQty: number;
  lowStockThreshold: number;
  ingredientBased: boolean;
  status: ProductStatus;
  createdAt: string;
  updatedAt: string;
}

export interface CategoryItem {
  id: string;
  name: string;
  description: string;
  icon: string;
  displayOrder: number;
  active: boolean;
}

export interface VariantGroupOption {
  id: string;
  label: string;
  priceDelta: number;
}

export interface VariantGroupTemplate {
  id: string;
  name: string;
  options: VariantGroupOption[];
  assignedProductIds: string[];
}

export interface AddonItem {
  id: string;
  name: string;
  description: string;
  price: number;
  required: boolean;
  available: boolean;
  assignedProductIds: string[];
}

export interface ComboDeal {
  id: string;
  name: string;
  imageUrl: string;
  includedProductIds: string[];
  comboPrice: number;
  originalPrice: number;
  active: boolean;
  validFrom: string;
  validTo: string;
}
