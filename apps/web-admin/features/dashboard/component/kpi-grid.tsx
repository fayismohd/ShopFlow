import {
  Wallet,
  ShoppingBag,
  TrendingUp,
  TrendingDown,
  Clock,
} from "lucide-react";
import type { KpiMetric } from "../data/mock-dashboard";

const ICON_MAP = {
  wallet: Wallet,
  bag: ShoppingBag,
  trend: TrendingUp,
  clock: Clock,
};

interface KpiGridProps {
  metrics: KpiMetric[];
}

export default function KpiGrid({ metrics }: KpiGridProps) {
  return (
    <section
      aria-label="Key performance indicators"
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
    >
      {metrics.map((item) => {
        const Icon = ICON_MAP[item.icon];
        const isPending = item.icon === "clock";

        return (
          <div
            key={item.id}
            className="rounded-xl border border-white/[0.07] bg-[#0d0f15] p-5 transition hover:border-[#3b82f6]/35"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[11px] font-semibold tracking-wider text-zinc-400 uppercase">
                  {item.label}
                </p>
                <p className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-[26px]">
                  {item.value}
                </p>
              </div>

              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
                  isPending
                    ? "border-amber-500/25 bg-amber-500/10 text-amber-400"
                    : "border-[#1e3a6e] bg-[#0d1b36] text-[#3b82f6]"
                }`}
              >
                <Icon size={18} />
              </div>
            </div>

            <div className="mt-4 flex items-center gap-2 text-xs">
              <span
                className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-semibold ${
                  item.positive
                    ? "border border-[#1e3a6e] bg-[#0d1b36] text-[#60a5fa]"
                    : "border border-rose-500/25 bg-rose-500/10 text-rose-400"
                }`}
              >
                {item.positive ? (
                  <TrendingUp size={11} />
                ) : (
                  <TrendingDown size={11} />
                )}
                {item.delta}
              </span>
              <span className="truncate text-zinc-500">{item.comparison}</span>
            </div>
          </div>
        );
      })}
    </section>
  );
}
