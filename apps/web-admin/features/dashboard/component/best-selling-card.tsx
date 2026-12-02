import { Award } from "lucide-react";
import { BEST_SELLING_PRODUCTS } from "../data/mock-dashboard";

interface BestSellingCardProps {
  searchQuery: string;
}

export default function BestSellingCard({
  searchQuery,
}: BestSellingCardProps) {
  const q = searchQuery.trim().toLowerCase();
  const filtered = q
    ? BEST_SELLING_PRODUCTS.filter((p) => p.name.toLowerCase().includes(q))
    : BEST_SELLING_PRODUCTS;

  return (
    <section className="rounded-xl border border-white/[0.07] bg-[#0d0f15] p-5 sm:p-6">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h2 className="text-base font-semibold text-white">
            Best-Selling Products
          </h2>
          <p className="mt-0.5 text-xs text-zinc-400">
            Top performers by revenue today
          </p>
        </div>

        <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#1e3a6e] bg-[#0d1b36] text-[#3b82f6]">
          <Award size={16} />
        </span>
      </div>

      <div className="mt-5 space-y-2.5">
        {filtered.length === 0 ? (
          <p className="py-8 text-center text-xs text-zinc-500">
            No products match &ldquo;{searchQuery}&rdquo;.
          </p>
        ) : (
          filtered.map((product) => (
            <div
              key={product.id}
              className="flex items-center justify-between gap-3 rounded-lg border border-white/[0.05] bg-[#12141c] px-3.5 py-2.5 transition hover:border-[#3b82f6]/30"
            >
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#1e3a6e] bg-[#0d1b36] text-xs font-bold text-[#60a5fa]">
                  {product.tag}
                </div>
                <div className="min-w-0">
                  <p className="truncate text-xs font-semibold text-white">
                    {product.name}
                  </p>
                  <p className="text-[11px] text-zinc-400">
                    {product.unitsSold} units sold
                  </p>
                </div>
              </div>

              <span className="shrink-0 text-xs font-bold text-[#60a5fa]">
                {product.revenue}
              </span>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
