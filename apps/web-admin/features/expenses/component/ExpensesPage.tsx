"use client";

import { useState } from "react";
import { Wallet, Plus, Trash2, X } from "lucide-react";

interface ExpenseItem {
  id: string;
  title: string;
  category: "Ingredients" | "Utilities" | "Rent" | "Salaries" | "Maintenance";
  amount: number;
  date: string;
  branch: string;
}

const INITIAL_EXPENSES: ExpenseItem[] = [
  { id: "e1", title: "Fresh Produce & Dairy Restock", category: "Ingredients", amount: 12450, date: "2026-12-02", branch: "Indiranagar Flagship" },
  { id: "e2", title: "Commercial Electricity Bill", category: "Utilities", amount: 8900, date: "2026-12-01", branch: "Indiranagar Flagship" },
  { id: "e3", title: "Espresso Machine Servicing", category: "Maintenance", amount: 3200, date: "2026-11-29", branch: "Koramangala Hub" },
  { id: "e4", title: "Packaging & Takeaway Boxes", category: "Ingredients", amount: 4600, date: "2026-11-28", branch: "Whitefield Express" },
];

export default function ExpensesPage() {
  const [expenses, setExpenses] = useState<ExpenseItem[]>(INITIAL_EXPENSES);
  const [catFilter, setCatFilter] = useState("all");
  const [modalOpen, setModalOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [category, setCategory] =
    useState<ExpenseItem["category"]>("Ingredients");
  const [amount, setAmount] = useState("1500");

  const filtered =
    catFilter === "all"
      ? expenses
      : expenses.filter((e) => e.category === catFilter);

  const totalSpend = filtered.reduce((sum, e) => sum + e.amount, 0);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    setExpenses((prev) => [
      {
        id: `e_${Date.now()}`,
        title: title.trim(),
        category,
        amount: Math.max(0, Number(amount) || 0),
        date: new Date().toISOString().slice(0, 10),
        branch: "Indiranagar Flagship",
      },
      ...prev,
    ]);
    setTitle("");
    setModalOpen(false);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-xl font-bold text-white sm:text-2xl">Expenses</h1>
          <p className="mt-1 text-xs text-zinc-400 sm:text-sm">
            Record ingredient purchases, utilities, maintenance, and overhead.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-lg bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] px-4 text-xs font-semibold text-white shadow-[0_6px_20px_rgba(37,99,235,0.35)] hover:brightness-110"
        >
          <Plus size={15} />
          Add Expense
        </button>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/[0.07] bg-[#0d0f15] p-5">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#1e3a6e] bg-[#0d1b36] text-[#3b82f6]">
            <Wallet size={20} />
          </span>
          <div>
            <p className="text-[11px] font-semibold tracking-wider text-zinc-400 uppercase">
              Filtered Total Expenses
            </p>
            <p className="text-2xl font-bold text-white">
              ₹{totalSpend.toLocaleString("en-IN")}
            </p>
          </div>
        </div>

        <select
          value={catFilter}
          onChange={(e) => setCatFilter(e.target.value)}
          className="h-9 rounded-lg border border-white/[0.08] bg-[#12141a] px-3 text-xs text-zinc-200"
        >
          <option value="all" className="bg-[#0e1017]">All Categories</option>
          <option value="Ingredients" className="bg-[#0e1017]">Ingredients</option>
          <option value="Utilities" className="bg-[#0e1017]">Utilities</option>
          <option value="Rent" className="bg-[#0e1017]">Rent</option>
          <option value="Salaries" className="bg-[#0e1017]">Salaries</option>
          <option value="Maintenance" className="bg-[#0e1017]">Maintenance</option>
        </select>
      </div>

      <div className="overflow-hidden rounded-xl border border-white/[0.07] bg-[#0d0f15]">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-xs">
            <thead>
              <tr className="border-b border-white/[0.06] bg-[#101219] text-[10px] font-semibold tracking-wider text-zinc-400 uppercase">
                <th className="px-4 py-3.5">Description</th>
                <th className="px-3 py-3.5">Category</th>
                <th className="px-3 py-3.5">Branch</th>
                <th className="px-3 py-3.5">Date</th>
                <th className="px-3 py-3.5">Amount</th>
                <th className="px-4 py-3.5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.05]">
              {filtered.map((exp) => (
                <tr key={exp.id} className="hover:bg-white/[0.02]">
                  <td className="px-4 py-3.5 font-semibold text-white">
                    {exp.title}
                  </td>
                  <td className="px-3 py-3.5">
                    <span className="rounded-md border border-[#1e3a6e] bg-[#0d1b36] px-2 py-0.5 text-[11px] text-[#60a5fa]">
                      {exp.category}
                    </span>
                  </td>
                  <td className="px-3 py-3.5 text-zinc-400">{exp.branch}</td>
                  <td className="px-3 py-3.5 text-zinc-400">{exp.date}</td>
                  <td className="px-3 py-3.5 font-semibold text-white">
                    ₹{exp.amount.toLocaleString("en-IN")}
                  </td>
                  <td className="px-4 py-3.5 text-right">
                    <button
                      type="button"
                      onClick={() =>
                        setExpenses((prev) =>
                          prev.filter((item) => item.id !== exp.id)
                        )
                      }
                      className="cursor-pointer rounded-md p-1.5 text-zinc-400 hover:bg-rose-500/10 hover:text-rose-400"
                    >
                      <Trash2 size={14} />
                    </button>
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
            className="w-full max-w-md space-y-4 rounded-2xl border border-white/[0.08] bg-[#0d0f15] p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-white">Add Expense</h2>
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
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Expense description"
              className="h-10 w-full rounded-lg border border-white/[0.08] bg-[#12141a] px-3 text-xs text-white"
            />
            <div className="grid grid-cols-2 gap-3">
              <select
                value={category}
                onChange={(e) =>
                  setCategory(e.target.value as ExpenseItem["category"])
                }
                className="h-10 rounded-lg border border-white/[0.08] bg-[#12141a] px-3 text-xs text-white"
              >
                <option value="Ingredients" className="bg-[#0e1017]">Ingredients</option>
                <option value="Utilities" className="bg-[#0e1017]">Utilities</option>
                <option value="Rent" className="bg-[#0e1017]">Rent</option>
                <option value="Salaries" className="bg-[#0e1017]">Salaries</option>
                <option value="Maintenance" className="bg-[#0e1017]">Maintenance</option>
              </select>
              <input
                type="number"
                min={0}
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="Amount (₹)"
                className="h-10 rounded-lg border border-white/[0.08] bg-[#12141a] px-3 text-xs text-white"
              />
            </div>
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
                Save Expense
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
