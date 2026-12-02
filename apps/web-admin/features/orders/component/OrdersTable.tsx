"use client";

import {
  Eye,
  ArrowRight,
  XCircle,
  ChevronLeft,
  ChevronRight,
  ReceiptText,
} from "lucide-react";
import type { OrderRecord, OrderStatus } from "../types/order.types";

const STATUS_BADGE: Record<OrderStatus, string> = {
  pending: "border-[#1e3a6e] bg-[#0d1b36] text-[#60a5fa]",
  preparing: "border-sky-500/25 bg-sky-500/10 text-sky-400",
  ready: "border-amber-500/25 bg-amber-500/10 text-amber-400",
  completed: "border-emerald-500/25 bg-emerald-500/10 text-emerald-400",
  cancelled: "border-rose-500/25 bg-rose-500/10 text-rose-400",
};

const NEXT_STEP: Partial<Record<OrderStatus, { next: OrderStatus; label: string }>> = {
  pending: { next: "preparing", label: "Prepare" },
  preparing: { next: "ready", label: "Ready" },
  ready: { next: "completed", label: "Complete" },
};

interface OrdersTableProps {
  orders: OrderRecord[];
  page: number;
  pageSize: number;
  totalCount: number;
  onPageChange: (page: number) => void;
  onView: (order: OrderRecord) => void;
  onAdvanceStatus: (order: OrderRecord, next: OrderStatus) => void;
  onCancelOrder: (order: OrderRecord) => void;
}

export default function OrdersTable({
  orders,
  page,
  pageSize,
  totalCount,
  onPageChange,
  onView,
  onAdvanceStatus,
  onCancelOrder,
}: OrdersTableProps) {
  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));

  return (
    <section className="overflow-hidden rounded-xl border border-white/[0.07] bg-[#0d0f15]">
      <div className="hidden overflow-x-auto md:block">
        <table className="w-full min-w-[900px] text-left text-xs">
          <thead>
            <tr className="border-b border-white/[0.06] bg-[#101219] text-[10px] font-semibold tracking-wider text-zinc-400 uppercase">
              <th className="px-4 py-3.5">Order ID</th>
              <th className="px-3 py-3.5">Customer &amp; Table</th>
              <th className="px-3 py-3.5">Items</th>
              <th className="px-3 py-3.5">Type / Source</th>
              <th className="px-3 py-3.5">Amount</th>
              <th className="px-3 py-3.5">Payment</th>
              <th className="px-3 py-3.5">Status</th>
              <th className="px-4 py-3.5 text-right">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-white/[0.05]">
            {orders.length === 0 ? (
              <tr>
                <td colSpan={8} className="px-6 py-14 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-[#1e3a6e] bg-[#0d1b36] text-[#3b82f6]">
                    <ReceiptText size={22} />
                  </div>
                  <p className="mt-3 text-sm font-semibold text-white">
                    No orders found
                  </p>
                  <p className="mt-1 text-xs text-zinc-400">
                    Try adjusting your status tab or search filters.
                  </p>
                </td>
              </tr>
            ) : (
              orders.map((order) => {
                const itemsSummary = order.items
                  .map((i) => `${i.quantity}x ${i.name}`)
                  .join(", ");
                const step = NEXT_STEP[order.status];

                return (
                  <tr
                    key={order.id}
                    className="transition hover:bg-white/[0.02]"
                  >
                    <td className="px-4 py-3.5">
                      <button
                        type="button"
                        onClick={() => onView(order)}
                        className="cursor-pointer font-semibold text-[#60a5fa] hover:underline"
                      >
                        {order.orderNumber}
                      </button>
                      <p className="mt-0.5 text-[10px] text-zinc-500">
                        {order.branchName}
                      </p>
                    </td>

                    <td className="px-3 py-3.5">
                      <p className="font-medium text-white">
                        {order.customerName}
                      </p>
                      <p className="text-[11px] text-zinc-400">
                        {order.tableNumber
                          ? `Table ${order.tableNumber}`
                          : order.customerPhone}
                      </p>
                    </td>

                    <td className="max-w-[230px] truncate px-3 py-3.5 text-zinc-300">
                      {itemsSummary}
                    </td>

                    <td className="px-3 py-3.5">
                      <p className="text-zinc-200">{order.type}</p>
                      <p className="text-[10px] text-zinc-500">
                        {order.source}
                      </p>
                    </td>

                    <td className="px-3 py-3.5 font-semibold text-white">
                      ₹{order.totalAmount}
                    </td>

                    <td className="px-3 py-3.5">
                      <span className="text-zinc-300">
                        {order.paymentMethod}
                      </span>
                      <span
                        className={`ml-1.5 text-[10px] font-semibold ${
                          order.paymentStatus === "Paid"
                            ? "text-emerald-400"
                            : "text-amber-400"
                        }`}
                      >
                        · {order.paymentStatus}
                      </span>
                    </td>

                    <td className="px-3 py-3.5">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium capitalize ${
                          STATUS_BADGE[order.status]
                        }`}
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-current" />
                        {order.status}
                      </span>
                    </td>

                    <td className="px-4 py-3.5">
                      <div className="flex items-center justify-end gap-1.5">
                        {step && (
                          <button
                            type="button"
                            onClick={() => onAdvanceStatus(order, step.next)}
                            className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-[#1e3a6e] bg-[#0d1b36] px-2.5 py-1 text-[11px] font-semibold text-[#60a5fa] hover:bg-[#13264b]"
                          >
                            {step.label}
                            <ArrowRight size={11} />
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => onView(order)}
                          title="View order details"
                          className="cursor-pointer rounded-md p-1.5 text-zinc-400 hover:bg-white/[0.06] hover:text-white"
                        >
                          <Eye size={14} />
                        </button>
                        {(order.status === "pending" ||
                          order.status === "preparing") && (
                          <button
                            type="button"
                            onClick={() => onCancelOrder(order)}
                            title="Cancel order"
                            className="cursor-pointer rounded-md p-1.5 text-zinc-400 hover:bg-rose-500/10 hover:text-rose-400"
                          >
                            <XCircle size={14} />
                          </button>
                        )}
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
        {orders.map((order) => (
          <div key={order.id} className="space-y-2.5 p-4">
            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={() => onView(order)}
                className="text-sm font-bold text-[#60a5fa]"
              >
                {order.orderNumber}
              </button>
              <span
                className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium capitalize ${
                  STATUS_BADGE[order.status]
                }`}
              >
                {order.status}
              </span>
            </div>
            <p className="text-xs text-zinc-300">
              {order.customerName} · {order.type}
              {order.tableNumber ? ` (${order.tableNumber})` : ""}
            </p>
            <div className="flex items-center justify-between pt-1">
              <span className="text-sm font-bold text-white">
                ₹{order.totalAmount}
              </span>
              <button
                type="button"
                onClick={() => onView(order)}
                className="rounded-lg border border-white/[0.08] bg-[#12141c] px-3 py-1 text-xs text-zinc-200"
              >
                Details
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      {totalCount > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] px-4 py-3 text-xs text-zinc-400">
          <span>
            Showing{" "}
            <strong className="text-zinc-200">
              {(page - 1) * pageSize + 1}
            </strong>{" "}
            to{" "}
            <strong className="text-zinc-200">
              {Math.min(page * pageSize, totalCount)}
            </strong>{" "}
            of <strong className="text-zinc-200">{totalCount}</strong> orders
          </span>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => onPageChange(page - 1)}
              className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-white/[0.08] bg-[#12141c] px-2.5 py-1.5 text-zinc-300 hover:bg-white/[0.05] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft size={14} />
              Prev
            </button>
            <span className="px-2 text-zinc-300">
              Page {page} of {totalPages}
            </span>
            <button
              type="button"
              disabled={page >= totalPages}
              onClick={() => onPageChange(page + 1)}
              className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-white/[0.08] bg-[#12141c] px-2.5 py-1.5 text-zinc-300 hover:bg-white/[0.05] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
