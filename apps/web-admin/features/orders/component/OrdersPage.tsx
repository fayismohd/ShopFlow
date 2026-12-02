"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Plus, Download, Search, X } from "lucide-react";
import OrderStatsCards from "./OrderStatsCards";
import OrdersTable from "./OrdersTable";
import OrderDetailsDrawer from "./OrderDetailsDrawer";
import ProductConfirmDialog from "@/features/products/component/ProductConfirmDialog";
import ProductToast, {
  type ProductToastState,
} from "@/features/products/component/ProductToast";
import { INITIAL_ORDERS } from "../data/mock-orders";
import { BRANCHES, type UserRole } from "@/features/dashboard/data/mock-dashboard";
import type {
  OrderRecord,
  OrderSource,
  OrderStatus,
  OrderType,
  PaymentMethod,
} from "../types/order.types";

interface OrdersPageProps {
  role: UserRole;
  branchId: string;
  globalSearch: string;
}

const STATUS_TABS: { id: "all" | OrderStatus; label: string }[] = [
  { id: "all", label: "All Orders" },
  { id: "pending", label: "Pending" },
  { id: "preparing", label: "Preparing" },
  { id: "ready", label: "Ready" },
  { id: "completed", label: "Completed" },
  { id: "cancelled", label: "Cancelled" },
];

const PAGE_SIZE = 6;

export default function OrdersPage({
  role,
  branchId,
  globalSearch,
}: OrdersPageProps) {
  const [orders, setOrders] = useState<OrderRecord[]>(INITIAL_ORDERS);
  const [statusTab, setStatusTab] = useState<"all" | OrderStatus>("all");
  const [typeFilter, setTypeFilter] = useState<"all" | OrderType>("all");
  const [sourceFilter, setSourceFilter] = useState<"all" | OrderSource>("all");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const [viewingOrder, setViewingOrder] = useState<OrderRecord | null>(null);
  const [cancelTarget, setCancelTarget] = useState<OrderRecord | null>(null);
  const [newOrderOpen, setNewOrderOpen] = useState(false);

  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [orderType, setOrderType] = useState<OrderType>("Dine-in");
  const [tableNumber, setTableNumber] = useState("T-03");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("UPI");
  const [itemName, setItemName] = useState("Classic Burger");
  const [itemQty, setItemQty] = useState("2");
  const [itemPrice, setItemPrice] = useState("149");

  const [toast, setToast] = useState<ProductToastState | null>(null);

  const notify = useCallback((type: "success" | "error", text: string) => {
    setToast({ id: Date.now(), type, text });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3500);
    return () => clearTimeout(t);
  }, [toast]);

  const scopedOrders = useMemo(() => {
    if (role === "manager") {
      return orders.filter((o) => o.branchId === branchId);
    }
    return orders;
  }, [orders, role, branchId]);

  const filteredOrders = useMemo(() => {
    const q = (search || globalSearch).trim().toLowerCase();
    return scopedOrders.filter((o) => {
      if (statusTab !== "all" && o.status !== statusTab) return false;
      if (typeFilter !== "all" && o.type !== typeFilter) return false;
      if (sourceFilter !== "all" && o.source !== sourceFilter) return false;
      if (q) {
        const hay = `${o.orderNumber} ${o.customerName} ${o.tableNumber ?? ""} ${o.items
          .map((i) => i.name)
          .join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [scopedOrders, statusTab, typeFilter, sourceFilter, search, globalSearch]);

  const totalPages = Math.max(1, Math.ceil(filteredOrders.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginatedOrders = filteredOrders.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  const handleAdvanceStatus = (order: OrderRecord, nextStatus: OrderStatus) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === order.id ? { ...o, status: nextStatus } : o))
    );
    if (viewingOrder?.id === order.id) {
      setViewingOrder({ ...order, status: nextStatus });
    }
    notify("success", `Order ${order.orderNumber} moved to ${nextStatus}.`);
  };

  const handleMarkPaid = (order: OrderRecord) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === order.id ? { ...o, paymentStatus: "Paid" } : o))
    );
    if (viewingOrder?.id === order.id) {
      setViewingOrder({ ...order, paymentStatus: "Paid" });
    }
    notify("success", `Payment marked Paid for ${order.orderNumber}.`);
  };

  const handleCreatePosOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim()) return;
    const qty = Math.max(1, Number(itemQty) || 1);
    const price = Math.max(1, Number(itemPrice) || 149);
    const subtotal = qty * price;
    const tax = Math.round(subtotal * 0.05);
    const branchName =
      BRANCHES.find((b) => b.id === branchId)?.name ?? "Indiranagar Flagship";

    const created: OrderRecord = {
      id: `ord_${Date.now()}`,
      orderNumber: `#SF-${Math.floor(4096 + Math.random() * 900)}`,
      branchId,
      branchName,
      tableNumber: orderType === "Dine-in" ? tableNumber : null,
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim() || "+91 98000 00000",
      type: orderType,
      source: "POS",
      paymentMethod,
      paymentStatus: "Paid",
      status: "pending",
      items: [
        {
          id: `li_${Date.now()}`,
          name: itemName.trim() || "Classic Burger",
          quantity: qty,
          unitPrice: price,
        },
      ],
      subtotal,
      tax,
      totalAmount: subtotal + tax,
      createdAt: new Date().toISOString(),
    };

    setOrders((prev) => [created, ...prev]);
    setNewOrderOpen(false);
    setCustomerName("");
    setCustomerPhone("");
    notify("success", `Created POS order ${created.orderNumber}.`);
  };

  const handleExportCsv = () => {
    const rows = [
      ["Order ID", "Customer", "Type", "Source", "Amount", "Payment", "Status"],
      ...filteredOrders.map((o) => [
        o.orderNumber,
        o.customerName,
        o.type,
        o.source,
        String(o.totalAmount),
        `${o.paymentMethod} (${o.paymentStatus})`,
        o.status,
      ]),
    ];
    const csv = rows.map((r) => r.map((v) => `"${v}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "shopflow-orders.csv";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    notify("success", `Exported ${filteredOrders.length} orders to CSV.`);
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
            Orders
          </h1>
          <p className="mt-1 text-xs text-zinc-400 sm:text-sm">
            Track live POS &amp; QR orders, kitchen status, and payments.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-lg border border-white/[0.08] bg-[#12141a] px-3.5 text-xs font-semibold text-zinc-200 transition hover:bg-white/[0.06]"
          >
            <Download size={14} />
            Export CSV
          </button>

          <button
            type="button"
            onClick={() => setNewOrderOpen(true)}
            className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-lg bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] px-4 text-xs font-semibold text-white shadow-[0_6px_20px_rgba(37,99,235,0.35)] transition hover:brightness-110"
          >
            <Plus size={15} />
            New POS Order
          </button>
        </div>
      </div>

      {/* Stats */}
      <OrderStatsCards orders={scopedOrders} />

      {/* Status Tabs & Filters */}
      <div className="space-y-3 rounded-xl border border-white/[0.07] bg-[#0d0f15] p-4">
        <div className="flex flex-wrap gap-1.5 border-b border-white/[0.06] pb-3">
          {STATUS_TABS.map((tab) => {
            const active = statusTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setStatusTab(tab.id);
                  setPage(1);
                }}
                className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                  active
                    ? "bg-[#2563eb] text-white"
                    : "text-zinc-400 hover:bg-white/[0.05] hover:text-zinc-100"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative min-w-[220px] flex-1 sm:max-w-xs">
            <Search
              size={14}
              className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-zinc-500"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Search order ID, customer, table..."
              className="h-9 w-full rounded-lg border border-white/[0.08] bg-[#12141a] pr-3 pl-9 text-xs text-white placeholder:text-zinc-500 focus:border-[#3b82f6]/70 focus:outline-none"
            />
          </div>

          <select
            value={typeFilter}
            onChange={(e) => {
              setTypeFilter(e.target.value as "all" | OrderType);
              setPage(1);
            }}
            aria-label="Filter by order type"
            className="h-9 rounded-lg border border-white/[0.08] bg-[#12141a] px-3 text-xs text-zinc-200 focus:border-[#3b82f6]/70 focus:outline-none"
          >
            <option value="all" className="bg-[#0e1017]">
              All Order Types
            </option>
            <option value="Dine-in" className="bg-[#0e1017]">
              Dine-in
            </option>
            <option value="Takeaway" className="bg-[#0e1017]">
              Takeaway
            </option>
            <option value="Delivery" className="bg-[#0e1017]">
              Delivery
            </option>
          </select>

          <select
            value={sourceFilter}
            onChange={(e) => {
              setSourceFilter(e.target.value as "all" | OrderSource);
              setPage(1);
            }}
            aria-label="Filter by source"
            className="h-9 rounded-lg border border-white/[0.08] bg-[#12141a] px-3 text-xs text-zinc-200 focus:border-[#3b82f6]/70 focus:outline-none"
          >
            <option value="all" className="bg-[#0e1017]">
              All Sources
            </option>
            <option value="POS" className="bg-[#0e1017]">
              POS
            </option>
            <option value="QR Ordering" className="bg-[#0e1017]">
              QR Ordering
            </option>
          </select>
        </div>
      </div>

      {/* Orders Table */}
      <OrdersTable
        orders={paginatedOrders}
        page={safePage}
        pageSize={PAGE_SIZE}
        totalCount={filteredOrders.length}
        onPageChange={setPage}
        onView={(order) => setViewingOrder(order)}
        onAdvanceStatus={handleAdvanceStatus}
        onCancelOrder={(order) => setCancelTarget(order)}
      />

      {/* Order Details Drawer */}
      <OrderDetailsDrawer
        order={viewingOrder}
        onClose={() => setViewingOrder(null)}
        onAdvanceStatus={handleAdvanceStatus}
        onMarkPaid={handleMarkPaid}
      />

      {/* New POS Order Modal */}
      {newOrderOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs">
          <form
            onSubmit={handleCreatePosOrder}
            className="w-full max-w-md space-y-4 rounded-2xl border border-white/[0.08] bg-[#0d0f15] p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-white">New POS Order</h2>
              <button
                type="button"
                onClick={() => setNewOrderOpen(false)}
                className="cursor-pointer rounded p-1 text-zinc-400 hover:bg-white/[0.06]"
              >
                <X size={16} />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-xs font-medium text-zinc-300">
                  Customer Name
                </label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Guest name"
                  className="h-10 w-full rounded-lg border border-white/[0.08] bg-[#12141a] px-3 text-xs text-white"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-zinc-300">
                  Phone
                </label>
                <input
                  type="text"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="+91 98..."
                  className="h-10 w-full rounded-lg border border-white/[0.08] bg-[#12141a] px-3 text-xs text-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="mb-1 block text-xs font-medium text-zinc-300">
                  Order Type
                </label>
                <select
                  value={orderType}
                  onChange={(e) => setOrderType(e.target.value as OrderType)}
                  className="h-10 w-full rounded-lg border border-white/[0.08] bg-[#12141a] px-2 text-xs text-white"
                >
                  <option value="Dine-in" className="bg-[#0e1017]">
                    Dine-in
                  </option>
                  <option value="Takeaway" className="bg-[#0e1017]">
                    Takeaway
                  </option>
                  <option value="Delivery" className="bg-[#0e1017]">
                    Delivery
                  </option>
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-zinc-300">
                  Table
                </label>
                <input
                  type="text"
                  disabled={orderType !== "Dine-in"}
                  value={tableNumber}
                  onChange={(e) => setTableNumber(e.target.value)}
                  className="h-10 w-full rounded-lg border border-white/[0.08] bg-[#12141a] px-3 text-xs text-white disabled:opacity-40"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-zinc-300">
                  Payment
                </label>
                <select
                  value={paymentMethod}
                  onChange={(e) =>
                    setPaymentMethod(e.target.value as PaymentMethod)
                  }
                  className="h-10 w-full rounded-lg border border-white/[0.08] bg-[#12141a] px-2 text-xs text-white"
                >
                  <option value="UPI" className="bg-[#0e1017]">
                    UPI
                  </option>
                  <option value="Card" className="bg-[#0e1017]">
                    Card
                  </option>
                  <option value="Cash" className="bg-[#0e1017]">
                    Cash
                  </option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-[1fr_70px_90px] gap-2.5">
              <div>
                <label className="mb-1 block text-xs font-medium text-zinc-300">
                  Item
                </label>
                <input
                  type="text"
                  value={itemName}
                  onChange={(e) => setItemName(e.target.value)}
                  className="h-10 w-full rounded-lg border border-white/[0.08] bg-[#12141a] px-3 text-xs text-white"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-zinc-300">
                  Qty
                </label>
                <input
                  type="number"
                  min={1}
                  value={itemQty}
                  onChange={(e) => setItemQty(e.target.value)}
                  className="h-10 w-full rounded-lg border border-white/[0.08] bg-[#12141a] px-2 text-xs text-white"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-zinc-300">
                  Price (₹)
                </label>
                <input
                  type="number"
                  min={1}
                  value={itemPrice}
                  onChange={(e) => setItemPrice(e.target.value)}
                  className="h-10 w-full rounded-lg border border-white/[0.08] bg-[#12141a] px-2 text-xs text-white"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setNewOrderOpen(false)}
                className="cursor-pointer rounded-lg border border-white/[0.08] bg-[#12141c] px-4 py-2 text-xs font-medium text-zinc-300"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="cursor-pointer rounded-lg bg-[#2563eb] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1d4ed8]"
              >
                Create Order
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Cancel Order Confirmation */}
      <ProductConfirmDialog
        open={Boolean(cancelTarget)}
        title="Cancel Order"
        description={`Are you sure you want to cancel order ${cancelTarget?.orderNumber}?`}
        confirmLabel="Cancel Order"
        onConfirm={() => {
          if (cancelTarget) {
            handleAdvanceStatus(cancelTarget, "cancelled");
          }
          setCancelTarget(null);
        }}
        onCancel={() => setCancelTarget(null)}
      />

      <ProductToast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}
