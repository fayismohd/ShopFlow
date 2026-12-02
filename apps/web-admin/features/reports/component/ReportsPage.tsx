"use client";

import { useState } from "react";
import { Download, TrendingUp, CreditCard, Store } from "lucide-react";

const BRANCH_PERFORMANCE = [
  { branch: "Indiranagar Flagship", orders: 1240, revenue: 198400, share: 48 },
  { branch: "Koramangala Hub", orders: 860, revenue: 132600, share: 32 },
  { branch: "Whitefield Express", orders: 540, revenue: 84200, share: 20 },
];

const PAYMENT_SPLIT = [
  { method: "UPI", amount: "₹2,48,500", pct: 60 },
  { method: "Card", amount: "₹1,08,200", pct: 26 },
  { method: "Cash", amount: "₹58,500", pct: 14 },
];

export default function ReportsPage() {
  const [period, setPeriod] = useState("This Month");

  const handleDownloadReport = () => {
    const rows = [
      ["Branch", "Orders", "Revenue", "Share %"],
      ...BRANCH_PERFORMANCE.map((b) => [
        b.branch,
        String(b.orders),
        String(b.revenue),
        `${b.share}%`,
      ]),
    ];
    const csv = rows.map((r) => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "shopflow-sales-report.csv";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-xl font-bold text-white sm:text-2xl">Reports</h1>
          <p className="mt-1 text-xs text-zinc-400 sm:text-sm">
            Revenue, tax, payment method breakdown, and branch performance.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <select
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
            className="h-9 rounded-lg border border-white/[0.08] bg-[#12141a] px-3 text-xs text-zinc-200"
          >
            <option value="Today" className="bg-[#0e1017]">Today</option>
            <option value="This Week" className="bg-[#0e1017]">This Week</option>
            <option value="This Month" className="bg-[#0e1017]">This Month</option>
          </select>

          <button
            type="button"
            onClick={handleDownloadReport}
            className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-lg bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] px-4 text-xs font-semibold text-white shadow-[0_6px_20px_rgba(37,99,235,0.35)] hover:brightness-110"
          >
            <Download size={14} />
            Export CSV
          </button>
        </div>
      </div>

      {/* Summary KPIs */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-white/[0.07] bg-[#0d0f15] p-5">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-zinc-400 uppercase">
              Gross Sales ({period})
            </span>
            <TrendingUp size={16} className="text-[#3b82f6]" />
          </div>
          <p className="mt-2 text-2xl font-bold text-white">₹4,15,200</p>
          <p className="mt-1 text-xs text-emerald-400">+14.8% vs prior period</p>
        </div>

        <div className="rounded-xl border border-white/[0.07] bg-[#0d0f15] p-5">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-zinc-400 uppercase">
              GST Collected (5%)
            </span>
            <CreditCard size={16} className="text-[#3b82f6]" />
          </div>
          <p className="mt-2 text-2xl font-bold text-white">₹20,760</p>
          <p className="mt-1 text-xs text-zinc-400">Ready for tax filing</p>
        </div>

        <div className="rounded-xl border border-white/[0.07] bg-[#0d0f15] p-5">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-zinc-400 uppercase">
              Active Branches
            </span>
            <Store size={16} className="text-[#3b82f6]" />
          </div>
          <p className="mt-2 text-2xl font-bold text-white">3</p>
          <p className="mt-1 text-xs text-zinc-400">2,640 total orders</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {/* Branch Comparison */}
        <section className="rounded-xl border border-white/[0.07] bg-[#0d0f15] p-5">
          <h2 className="text-sm font-bold text-white">
            Branch Revenue Breakdown
          </h2>
          <div className="mt-4 space-y-4">
            {BRANCH_PERFORMANCE.map((b) => (
              <div key={b.branch} className="space-y-1.5 text-xs">
                <div className="flex justify-between">
                  <span className="font-semibold text-white">{b.branch}</span>
                  <span className="font-semibold text-[#60a5fa]">
                    ₹{b.revenue.toLocaleString("en-IN")} ({b.orders} orders)
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-white/[0.06]">
                  <div
                    className="h-full rounded-full bg-[#2563eb]"
                    style={{ width: `${b.share}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Payment Split */}
        <section className="rounded-xl border border-white/[0.07] bg-[#0d0f15] p-5">
          <h2 className="text-sm font-bold text-white">
            Payment Method Split
          </h2>
          <div className="mt-4 space-y-4">
            {PAYMENT_SPLIT.map((p) => (
              <div key={p.method} className="space-y-1.5 text-xs">
                <div className="flex justify-between">
                  <span className="font-semibold text-white">{p.method}</span>
                  <span className="text-zinc-300">
                    {p.amount} ({p.pct}%)
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-white/[0.06]">
                  <div
                    className="h-full rounded-full bg-[#3b82f6]"
                    style={{ width: `${p.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
