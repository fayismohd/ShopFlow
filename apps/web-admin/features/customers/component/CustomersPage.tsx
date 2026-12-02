"use client";

import { useState } from "react";
import { UserCheck, Award, IndianRupee, Plus, X } from "lucide-react";

interface CustomerItem {
  id: string;
  name: string;
  phone: string;
  orders: number;
  totalSpent: number;
  points: number;
  lastVisit: string;
}

const INITIAL_CUSTOMERS: CustomerItem[] = [
  { id: "c1", name: "Priya Sharma", phone: "+91 98450 11223", orders: 18, totalSpent: 9420, points: 470, lastVisit: "Today" },
  { id: "c2", name: "Rohan Verma", phone: "+91 98801 44556", orders: 12, totalSpent: 6180, points: 310, lastVisit: "Today" },
  { id: "c3", name: "Ananya Iyer", phone: "+91 99002 77889", orders: 24, totalSpent: 14290, points: 715, lastVisit: "Yesterday" },
  { id: "c4", name: "Vikram Singh", phone: "+91 97411 33445", orders: 9, totalSpent: 4320, points: 215, lastVisit: "2 days ago" },
  { id: "c5", name: "Sneha Patel", phone: "+91 96112 99001", orders: 15, totalSpent: 7850, points: 390, lastVisit: "3 days ago" },
];

export default function CustomersPage({
  globalSearch,
}: {
  globalSearch: string;
}) {
  const [customers, setCustomers] = useState<CustomerItem[]>(INITIAL_CUSTOMERS);
  const [modalOpen, setModalOpen] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const q = globalSearch.trim().toLowerCase();
  const filtered = q
    ? customers.filter((c) =>
        `${c.name} ${c.phone}`.toLowerCase().includes(q)
      )
    : customers;

  const totalSpent = customers.reduce((s, c) => s + c.totalSpent, 0);
  const totalPoints = customers.reduce((s, c) => s + c.points, 0);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setCustomers((prev) => [
      {
        id: `c_${Date.now()}`,
        name: name.trim(),
        phone: phone.trim() || "+91 98000 00000",
        orders: 0,
        totalSpent: 0,
        points: 50,
        lastVisit: "Just added",
      },
      ...prev,
    ]);
    setName("");
    setPhone("");
    setModalOpen(false);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-xl font-bold text-white sm:text-2xl">
            Customers
          </h1>
          <p className="mt-1 text-xs text-zinc-400 sm:text-sm">
            View guest order history, lifetime spend, and loyalty points.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-lg bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] px-4 text-xs font-semibold text-white shadow-[0_6px_20px_rgba(37,99,235,0.35)] hover:brightness-110"
        >
          <Plus size={15} />
          Add Customer
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-white/[0.07] bg-[#0d0f15] p-4">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-zinc-400 uppercase">
              Total Customers
            </span>
            <UserCheck size={16} className="text-[#3b82f6]" />
          </div>
          <p className="mt-2 text-2xl font-bold text-white">
            {customers.length}
          </p>
        </div>

        <div className="rounded-xl border border-white/[0.07] bg-[#0d0f15] p-4">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-zinc-400 uppercase">
              Lifetime Spend
            </span>
            <IndianRupee size={16} className="text-emerald-400" />
          </div>
          <p className="mt-2 text-2xl font-bold text-white">
            ₹{totalSpent.toLocaleString("en-IN")}
          </p>
        </div>

        <div className="rounded-xl border border-white/[0.07] bg-[#0d0f15] p-4">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-zinc-400 uppercase">
              Active Loyalty Points
            </span>
            <Award size={16} className="text-amber-400" />
          </div>
          <p className="mt-2 text-2xl font-bold text-white">{totalPoints}</p>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-white/[0.07] bg-[#0d0f15]">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[660px] text-left text-xs">
            <thead>
              <tr className="border-b border-white/[0.06] bg-[#101219] text-[10px] font-semibold tracking-wider text-zinc-400 uppercase">
                <th className="px-4 py-3.5">Customer</th>
                <th className="px-3 py-3.5">Phone</th>
                <th className="px-3 py-3.5">Orders</th>
                <th className="px-3 py-3.5">Total Spent</th>
                <th className="px-3 py-3.5">Loyalty Points</th>
                <th className="px-4 py-3.5 text-right">Last Visit</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.05]">
              {filtered.map((c) => (
                <tr key={c.id} className="hover:bg-white/[0.02]">
                  <td className="px-4 py-3.5 font-semibold text-white">
                    {c.name}
                  </td>
                  <td className="px-3 py-3.5 text-zinc-400">{c.phone}</td>
                  <td className="px-3 py-3.5 text-zinc-300">{c.orders}</td>
                  <td className="px-3 py-3.5 font-semibold text-[#60a5fa]">
                    ₹{c.totalSpent.toLocaleString("en-IN")}
                  </td>
                  <td className="px-3 py-3.5">
                    <span className="rounded-full border border-[#1e3a6e] bg-[#0d1b36] px-2.5 py-0.5 text-[11px] font-semibold text-[#60a5fa]">
                      {c.points} pts
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-right text-zinc-400">
                    {c.lastVisit}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs">
          <form
            onSubmit={handleAdd}
            className="w-full max-w-sm space-y-4 rounded-2xl border border-white/[0.08] bg-[#0d0f15] p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-white">Add Customer</h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="cursor-pointer rounded p-1 text-zinc-400"
              >
                <X size={16} />
              </button>
            </div>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Customer name"
              className="h-10 w-full rounded-lg border border-white/[0.08] bg-[#12141a] px-3 text-xs text-white"
            />
            <input
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Phone number"
              className="h-10 w-full rounded-lg border border-white/[0.08] bg-[#12141a] px-3 text-xs text-white"
            />
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="cursor-pointer rounded-lg border border-white/[0.08] bg-[#12141c] px-4 py-2 text-xs text-zinc-300"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="cursor-pointer rounded-lg bg-[#2563eb] px-4 py-2 text-xs font-semibold text-white"
              >
                Save Customer
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
