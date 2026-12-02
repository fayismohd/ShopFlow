import { ArrowRight } from "lucide-react";
import { RECENT_ORDERS, type RecentOrder } from "../data/mock-dashboard";

const STATUS_BADGE: Record<RecentOrder["status"], string> = {
  Pending:
    "border-[#1e3a6e] bg-[#0d1b36] text-[#60a5fa]",
  Preparing:
    "border-sky-500/25 bg-sky-500/10 text-sky-400",
  Ready:
    "border-amber-500/25 bg-amber-500/10 text-amber-400",
  Completed:
    "border-emerald-500/25 bg-emerald-500/10 text-emerald-400",
};

interface RecentOrdersCardProps {
  searchQuery: string;
}

export default function RecentOrdersCard({
  searchQuery,
}: RecentOrdersCardProps) {
  const q = searchQuery.trim().toLowerCase();
  const filtered = q
    ? RECENT_ORDERS.filter(
        (o) =>
          o.id.toLowerCase().includes(q) ||
          o.customer.toLowerCase().includes(q) ||
          o.items.toLowerCase().includes(q) ||
          o.status.toLowerCase().includes(q)
      )
    : RECENT_ORDERS;

  return (
    <section className="rounded-xl border border-white/[0.07] bg-[#0d0f15] p-5 sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-white">Recent Orders</h2>
          <p className="mt-0.5 text-xs text-zinc-400">
            Latest dine-in, takeaway &amp; delivery tickets
          </p>
        </div>

        <button
          type="button"
          className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-[#3b82f6] transition hover:text-[#60a5fa]"
        >
          View All
          <ArrowRight size={13} />
        </button>
      </div>

      <div className="mt-5 overflow-x-auto">
        <table className="w-full min-w-[620px] text-left text-xs">
          <thead>
            <tr className="border-b border-white/[0.06] text-[10px] font-semibold tracking-wider text-zinc-500 uppercase">
              <th className="pb-3 pr-3">ORDER ID</th>
              <th className="pb-3 pr-3">CUSTOMER</th>
              <th className="pb-3 pr-3">ITEMS</th>
              <th className="pb-3 pr-3">ORDER TYPE</th>
              <th className="pb-3 pr-3">AMOUNT</th>
              <th className="pb-3 pr-3">PAYMENT</th>
              <th className="pb-3 text-right">STATUS</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-white/[0.05]">
            {filtered.length === 0 ? (
              <tr>
                <td
                  colSpan={7}
                  className="py-8 text-center text-xs text-zinc-500"
                >
                  No orders match &ldquo;{searchQuery}&rdquo;.
                </td>
              </tr>
            ) : (
              filtered.map((order) => (
                <tr
                  key={order.id}
                  className="transition hover:bg-white/[0.02]"
                >
                  <td className="py-3.5 pr-3 font-semibold text-[#60a5fa]">
                    {order.id}
                  </td>
                  <td className="py-3.5 pr-3 font-medium text-zinc-100">
                    {order.customer}
                  </td>
                  <td className="max-w-[210px] truncate py-3.5 pr-3 text-zinc-400">
                    {order.items}
                  </td>
                  <td className="py-3.5 pr-3 text-zinc-300">{order.type}</td>
                  <td className="py-3.5 pr-3 font-semibold text-white">
                    {order.amount}
                  </td>
                  <td className="py-3.5 pr-3 text-zinc-400">{order.payment}</td>
                  <td className="py-3.5 text-right">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${
                        STATUS_BADGE[order.status]
                      }`}
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-current" />
                      {order.status}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
