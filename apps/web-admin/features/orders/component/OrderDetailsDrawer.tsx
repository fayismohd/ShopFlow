"use client";

import {
  X,
  Printer,
  CheckCircle2,
  Phone,
  MapPin,
  CreditCard,
} from "lucide-react";
import type { OrderRecord, OrderStatus } from "../types/order.types";

interface OrderDetailsDrawerProps {
  order: OrderRecord | null;
  onClose: () => void;
  onAdvanceStatus: (order: OrderRecord, nextStatus: OrderStatus) => void;
  onMarkPaid: (order: OrderRecord) => void;
}

const NEXT_STATUS_MAP: Partial<
  Record<OrderStatus, { next: OrderStatus; label: string }>
> = {
  pending: { next: "preparing", label: "Accept & Start Preparing" },
  preparing: { next: "ready", label: "Mark Ready to Serve" },
  ready: { next: "completed", label: "Complete Order" },
};

export default function OrderDetailsDrawer({
  order,
  onClose,
  onAdvanceStatus,
  onMarkPaid,
}: OrderDetailsDrawerProps) {
  if (!order) return null;

  const nextStep = NEXT_STATUS_MAP[order.status];

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
    >
      <div className="flex h-full w-full max-w-md flex-col border-l border-white/[0.08] bg-[#0d0f15] text-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/[0.07] px-6 py-4">
          <div>
            <p className="text-[11px] font-semibold tracking-wider text-[#3b82f6] uppercase">
              {order.source} · {order.type}
            </p>
            <h2 className="text-lg font-bold text-white">
              Order {order.orderNumber}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/[0.08] bg-[#12141c] px-3 py-1.5 text-xs font-medium text-zinc-200 hover:bg-white/[0.06]"
            >
              <Printer size={13} />
              KOT
            </button>
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer rounded-lg p-1.5 text-zinc-400 hover:bg-white/[0.06] hover:text-white"
              aria-label="Close order details"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 space-y-5 overflow-y-auto p-6 text-xs">
          {/* Customer & Table */}
          <div className="rounded-xl border border-white/[0.07] bg-[#12141c] p-4 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-white">
                {order.customerName}
              </span>
              {order.tableNumber && (
                <span className="rounded-md border border-[#1e3a6e] bg-[#0d1b36] px-2.5 py-0.5 font-semibold text-[#60a5fa]">
                  Table {order.tableNumber}
                </span>
              )}
            </div>
            <p className="flex items-center gap-1.5 text-zinc-400">
              <Phone size={12} /> {order.customerPhone}
            </p>
            <p className="flex items-center gap-1.5 text-zinc-400">
              <MapPin size={12} /> {order.branchName}
            </p>
          </div>

          {/* Line Items */}
          <div className="rounded-xl border border-white/[0.07] bg-[#12141c] p-4">
            <h3 className="font-semibold text-white">Order Items</h3>
            <div className="mt-3 divide-y divide-white/[0.06]">
              {order.items.map((item) => (
                <div
                  key={item.id}
                  className="flex items-start justify-between gap-3 py-2.5"
                >
                  <div>
                    <p className="font-medium text-zinc-100">
                      {item.quantity}x {item.name}
                    </p>
                    {(item.variant || (item.addons && item.addons.length > 0)) && (
                      <p className="mt-0.5 text-[11px] text-zinc-400">
                        {[item.variant, ...(item.addons ?? [])]
                          .filter(Boolean)
                          .join(" · ")}
                      </p>
                    )}
                  </div>
                  <span className="font-semibold text-white">
                    ₹{item.quantity * item.unitPrice}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-3 space-y-1.5 border-t border-white/[0.07] pt-3">
              <div className="flex justify-between text-zinc-400">
                <span>Subtotal</span>
                <span>₹{order.subtotal}</span>
              </div>
              <div className="flex justify-between text-zinc-400">
                <span>Taxes (GST 5%)</span>
                <span>₹{order.tax}</span>
              </div>
              <div className="flex justify-between pt-1 text-sm font-bold text-white">
                <span>Total</span>
                <span className="text-[#60a5fa]">₹{order.totalAmount}</span>
              </div>
            </div>
          </div>

          {/* Payment */}
          <div className="flex items-center justify-between rounded-xl border border-white/[0.07] bg-[#12141c] p-4">
            <div className="flex items-center gap-2.5">
              <CreditCard size={16} className="text-[#3b82f6]" />
              <div>
                <p className="font-semibold text-white">
                  {order.paymentMethod}
                </p>
                <p className="text-[11px] text-zinc-400">
                  Payment {order.paymentStatus}
                </p>
              </div>
            </div>

            {order.paymentStatus === "Pending" ? (
              <button
                type="button"
                onClick={() => onMarkPaid(order)}
                className="cursor-pointer rounded-lg border border-[#1e3a6e] bg-[#0d1b36] px-3 py-1.5 text-xs font-semibold text-[#60a5fa] hover:bg-[#13264b]"
              >
                Mark Paid
              </button>
            ) : (
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-400">
                <CheckCircle2 size={14} /> Paid
              </span>
            )}
          </div>
        </div>

        {/* Footer Actions */}
        {nextStep && (
          <div className="border-t border-white/[0.07] p-5">
            <button
              type="button"
              onClick={() => onAdvanceStatus(order, nextStep.next)}
              className="flex h-11 w-full cursor-pointer items-center justify-center rounded-lg bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] text-xs font-semibold text-white shadow-[0_6px_20px_rgba(37,99,235,0.35)] hover:brightness-110"
            >
              {nextStep.label}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
