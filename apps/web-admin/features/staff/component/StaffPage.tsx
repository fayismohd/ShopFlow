"use client";

import { useState } from "react";
import { Plus, Shield, Power, X } from "lucide-react";

interface StaffMember {
  id: string;
  name: string;
  role: "Owner" | "Manager" | "Cashier" | "Chef" | "Waiter";
  branch: string;
  phone: string;
  onDuty: boolean;
}

const INITIAL_STAFF: StaffMember[] = [
  {
    id: "st_1",
    name: "Arjun Mehta",
    role: "Owner",
    branch: "All Branches",
    phone: "+91 98450 00001",
    onDuty: true,
  },
  {
    id: "st_2",
    name: "Neha Kapoor",
    role: "Manager",
    branch: "Indiranagar Flagship",
    phone: "+91 98450 00002",
    onDuty: true,
  },
  {
    id: "st_3",
    name: "Rahul Nair",
    role: "Chef",
    branch: "Indiranagar Flagship",
    phone: "+91 98450 00003",
    onDuty: true,
  },
  {
    id: "st_4",
    name: "Divya Menon",
    role: "Cashier",
    branch: "Koramangala Hub",
    phone: "+91 98450 00004",
    onDuty: false,
  },
  {
    id: "st_5",
    name: "Suresh Kumar",
    role: "Waiter",
    branch: "Whitefield Express",
    phone: "+91 98450 00005",
    onDuty: true,
  },
];

export default function StaffPage({ globalSearch }: { globalSearch: string }) {
  const [staff, setStaff] = useState<StaffMember[]>(INITIAL_STAFF);
  const [modalOpen, setModalOpen] = useState(false);
  const [name, setName] = useState("");
  const [role, setRole] = useState<StaffMember["role"]>("Cashier");
  const [branch, setBranch] = useState("Indiranagar Flagship");
  const [phone, setPhone] = useState("");

  const q = globalSearch.trim().toLowerCase();
  const filtered = q
    ? staff.filter((s) =>
        `${s.name} ${s.role} ${s.branch}`.toLowerCase().includes(q)
      )
    : staff;

  const toggleShift = (id: string) => {
    setStaff((prev) =>
      prev.map((s) => (s.id === id ? { ...s, onDuty: !s.onDuty } : s))
    );
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setStaff((prev) => [
      ...prev,
      {
        id: `st_${Date.now()}`,
        name: name.trim(),
        role,
        branch,
        phone: phone.trim() || "+91 98000 00000",
        onDuty: true,
      },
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
            Staff Management
          </h1>
          <p className="mt-1 text-xs text-zinc-400 sm:text-sm">
            Manage team roles, branch assignments, and active shift status.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-lg bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] px-4 text-xs font-semibold text-white shadow-[0_6px_20px_rgba(37,99,235,0.35)] hover:brightness-110"
        >
          <Plus size={15} />
          Add Staff Member
        </button>
      </div>

      <div className="overflow-hidden rounded-xl border border-white/[0.07] bg-[#0d0f15]">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] text-left text-xs">
            <thead>
              <tr className="border-b border-white/[0.06] bg-[#101219] text-[10px] font-semibold tracking-wider text-zinc-400 uppercase">
                <th className="px-4 py-3.5">Staff Member</th>
                <th className="px-3 py-3.5">Role</th>
                <th className="px-3 py-3.5">Branch</th>
                <th className="px-3 py-3.5">Phone</th>
                <th className="px-3 py-3.5">Shift Status</th>
                <th className="px-4 py-3.5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.05]">
              {filtered.map((s) => (
                <tr key={s.id} className="hover:bg-white/[0.02]">
                  <td className="px-4 py-3.5 font-semibold text-white">
                    {s.name}
                  </td>
                  <td className="px-3 py-3.5">
                    <span className="inline-flex items-center gap-1 rounded-md border border-[#1e3a6e] bg-[#0d1b36] px-2 py-0.5 text-[11px] font-medium text-[#60a5fa]">
                      <Shield size={11} />
                      {s.role}
                    </span>
                  </td>
                  <td className="px-3 py-3.5 text-zinc-300">{s.branch}</td>
                  <td className="px-3 py-3.5 text-zinc-400">{s.phone}</td>
                  <td className="px-3 py-3.5">
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${
                        s.onDuty
                          ? "border-emerald-500/25 bg-emerald-500/10 text-emerald-400"
                          : "border-white/[0.08] bg-white/[0.04] text-zinc-500"
                      }`}
                    >
                      {s.onDuty ? "On Duty" : "Off Duty"}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-right">
                    <button
                      type="button"
                      onClick={() => toggleShift(s.id)}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-white/[0.08] bg-[#12141c] px-2.5 py-1 text-[11px] text-zinc-300 hover:bg-white/[0.06]"
                    >
                      <Power size={12} />
                      Toggle Shift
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
              <h2 className="text-base font-bold text-white">
                Add Staff Member
              </h2>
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
              placeholder="Full name"
              className="h-10 w-full rounded-lg border border-white/[0.08] bg-[#12141a] px-3 text-xs text-white"
            />
            <div className="grid grid-cols-2 gap-3">
              <select
                value={role}
                onChange={(e) =>
                  setRole(e.target.value as StaffMember["role"])
                }
                className="h-10 rounded-lg border border-white/[0.08] bg-[#12141a] px-3 text-xs text-white"
              >
                <option value="Manager" className="bg-[#0e1017]">Manager</option>
                <option value="Cashier" className="bg-[#0e1017]">Cashier</option>
                <option value="Chef" className="bg-[#0e1017]">Chef</option>
                <option value="Waiter" className="bg-[#0e1017]">Waiter</option>
              </select>
              <select
                value={branch}
                onChange={(e) => setBranch(e.target.value)}
                className="h-10 rounded-lg border border-white/[0.08] bg-[#12141a] px-3 text-xs text-white"
              >
                <option value="Indiranagar Flagship" className="bg-[#0e1017]">
                  Indiranagar Flagship
                </option>
                <option value="Koramangala Hub" className="bg-[#0e1017]">
                  Koramangala Hub
                </option>
                <option value="Whitefield Express" className="bg-[#0e1017]">
                  Whitefield Express
                </option>
              </select>
            </div>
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
                Save Staff
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
