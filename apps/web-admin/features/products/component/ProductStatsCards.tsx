import { Package, CheckCircle2, AlertTriangle, EyeOff } from "lucide-react";
import type { ProductItem } from "../types/product.types";

interface ProductStatsCardsProps {
  products: ProductItem[];
}

export default function ProductStatsCards({
  products,
}: ProductStatsCardsProps) {
  const total = products.length;
  const available = products.filter((p) => p.available).length;
  const outOfStock = products.filter(
    (p) => p.trackStock && p.stockQty <= 0
  ).length;
  const inactive = products.filter((p) => !p.available).length;

  const cards = [
    {
      label: "TOTAL PRODUCTS",
      value: total,
      icon: Package,
      badge: "border-[#1e3a6e] bg-[#0d1b36] text-[#3b82f6]",
    },
    {
      label: "AVAILABLE PRODUCTS",
      value: available,
      icon: CheckCircle2,
      badge: "border-emerald-500/25 bg-emerald-500/10 text-emerald-400",
    },
    {
      label: "OUT OF STOCK",
      value: outOfStock,
      icon: AlertTriangle,
      badge: "border-amber-500/25 bg-amber-500/10 text-amber-400",
    },
    {
      label: "INACTIVE PRODUCTS",
      value: inactive,
      icon: EyeOff,
      badge: "border-white/[0.08] bg-white/[0.04] text-zinc-400",
    },
  ];

  return (
    <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.label}
            className="rounded-xl border border-white/[0.07] bg-[#0d0f15] p-5 transition hover:border-[#3b82f6]/35"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[11px] font-semibold tracking-wider text-zinc-400 uppercase">
                  {card.label}
                </p>
                <p className="mt-2 text-2xl font-bold tracking-tight text-white">
                  {card.value}
                </p>
              </div>
              <span
                className={`flex h-10 w-10 items-center justify-center rounded-xl border ${card.badge}`}
              >
                <Icon size={18} />
              </span>
            </div>
          </div>
        );
      })}
    </section>
  );
}
