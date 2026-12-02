import { ReceiptText, Flame, BellRing, IndianRupee } from "lucide-react";
import type { OrderRecord } from "../types/order.types";

interface OrderStatsCardsProps {
  orders: OrderRecord[];
}

export default function OrderStatsCards({ orders }: OrderStatsCardsProps) {
  const total = orders.length;
  const activeKitchen = orders.filter(
    (o) => o.status === "pending" || o.status === "preparing"
  ).length;
  const readyCount = orders.filter((o) => o.status === "ready").length;
  const completedRevenue = orders
    .filter((o) => o.status !== "cancelled")
    .reduce((sum, o) => sum + o.totalAmount, 0);

  const cards = [
    {
      label: "TOTAL ORDERS",
      value: total,
      icon: ReceiptText,
      badge: "border-[#1e3a6e] bg-[#0d1b36] text-[#3b82f6]",
    },
    {
      label: "IN KITCHEN",
      value: activeKitchen,
      icon: Flame,
      badge: "border-sky-500/25 bg-sky-500/10 text-sky-400",
    },
    {
      label: "READY TO SERVE",
      value: readyCount,
      icon: BellRing,
      badge: "border-amber-500/25 bg-amber-500/10 text-amber-400",
    },
    {
      label: "ORDER REVENUE",
      value: `₹${completedRevenue.toLocaleString("en-IN")}`,
      icon: IndianRupee,
      badge: "border-emerald-500/25 bg-emerald-500/10 text-emerald-400",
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
