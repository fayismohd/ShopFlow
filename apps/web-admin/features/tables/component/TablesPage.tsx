"use client";

import { useState } from "react";
import { Utensils, Users, Plus, X } from "lucide-react";

type TableStatus = "Available" | "Occupied" | "Reserved" | "Cleaning";

interface TableItem {
  id: string;
  number: string;
  zone: string;
  seats: number;
  status: TableStatus;
  activeOrder?: string;
}

const INITIAL_TABLES: TableItem[] = [
  { id: "t1", number: "T-01", zone: "Window", seats: 2, status: "Occupied", activeOrder: "#SF-4095" },
  { id: "t2", number: "T-02", zone: "Patio", seats: 4, status: "Occupied", activeOrder: "#SF-4094" },
  { id: "t3", number: "T-03", zone: "Main Hall", seats: 4, status: "Available" },
  { id: "t4", number: "T-04", zone: "Main Hall", seats: 6, status: "Reserved" },
  { id: "t5", number: "T-05", zone: "Patio", seats: 4, status: "Cleaning" },
  { id: "t6", number: "T-06", zone: "VIP Lounge", seats: 8, status: "Available" },
];

const STATUS_STYLE: Record<TableStatus, string> = {
  Available: "border-emerald-500/25 bg-emerald-500/10 text-emerald-400",
  Occupied: "border-[#1e3a6e] bg-[#0d1b36] text-[#60a5fa]",
  Reserved: "border-amber-500/25 bg-amber-500/10 text-amber-400",
  Cleaning: "border-white/[0.08] bg-white/[0.04] text-zinc-400",
};

const CYCLE_ORDER: TableStatus[] = ["Available", "Occupied", "Reserved", "Cleaning"];

export default function TablesPage() {
  const [tables, setTables] = useState<TableItem[]>(INITIAL_TABLES);
  const [zoneFilter, setZoneFilter] = useState("all");
  const [modalOpen, setModalOpen] = useState(false);
  const [number, setNumber] = useState("");
  const [zone, setZone] = useState("Main Hall");
  const [seats, setSeats] = useState("4");

  const filtered =
    zoneFilter === "all"
      ? tables
      : tables.filter((t) => t.zone === zoneFilter);

  const cycleStatus = (id: string) => {
    setTables((prev) =>
      prev.map((t) => {
        if (t.id !== id) return t;
        const nextIdx = (CYCLE_ORDER.indexOf(t.status) + 1) % CYCLE_ORDER.length;
        return { ...t, status: CYCLE_ORDER[nextIdx] };
      })
    );
  };

  const handleAddTable = (e: React.FormEvent) => {
    e.preventDefault();
    if (!number.trim()) return;
    setTables((prev) => [
      ...prev,
      {
        id: `t_${Date.now()}`,
        number: number.trim().toUpperCase(),
        zone,
        seats: Math.max(1, Number(seats) || 4),
        status: "Available",
      },
    ]);
    setNumber("");
    setModalOpen(false);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-xl font-bold text-white sm:text-2xl">Tables</h1>
          <p className="mt-1 text-xs text-zinc-400 sm:text-sm">
            Manage dining floor zones, seating capacity, and live table status.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-lg bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] px-4 text-xs font-semibold text-white shadow-[0_6px_20px_rgba(37,99,235,0.35)] hover:brightness-110"
        >
          <Plus size={15} />
          Add Table
        </button>
      </div>

      {/* Zone filter */}
      <div className="flex flex-wrap gap-2">
        {["all", "Main Hall", "Window", "Patio", "VIP Lounge"].map((z) => (
          <button
            key={z}
            type="button"
            onClick={() => setZoneFilter(z)}
            className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-medium transition ${
              zoneFilter === z
                ? "bg-[#2563eb] text-white"
                : "border border-white/[0.08] bg-[#0d0f15] text-zinc-400 hover:text-white"
            }`}
          >
            {z === "all" ? "All Zones" : z}
          </button>
        ))}
      </div>

      {/* Floor Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((t) => (
          <div
            key={t.id}
            className="flex flex-col justify-between rounded-xl border border-white/[0.07] bg-[#0d0f15] p-5 transition hover:border-[#3b82f6]/35"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#1e3a6e] bg-[#0d1b36] text-[#3b82f6]">
                  <Utensils size={18} />
                </span>
                <div>
                  <h3 className="text-base font-bold text-white">{t.number}</h3>
                  <p className="text-xs text-zinc-400">{t.zone}</p>
                </div>
              </div>

              <span
                className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${
                  STATUS_STYLE[t.status]
                }`}
              >
                {t.status}
              </span>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-white/[0.06] pt-3.5 text-xs">
              <span className="flex items-center gap-1.5 text-zinc-400">
                <Users size={13} /> {t.seats} seats
                {t.activeOrder && (
                  <strong className="ml-2 text-[#60a5fa]">
                    · {t.activeOrder}
                  </strong>
                )}
              </span>

              <button
                type="button"
                onClick={() => cycleStatus(t.id)}
                className="cursor-pointer rounded-md border border-white/[0.08] bg-[#12141c] px-2.5 py-1 text-[11px] font-medium text-zinc-300 hover:bg-white/[0.06]"
              >
                Switch Status
              </button>
            </div>
          </div>
        ))}
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs">
          <form
            onSubmit={handleAddTable}
            className="w-full max-w-sm space-y-4 rounded-2xl border border-white/[0.08] bg-[#0d0f15] p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-white">Add Table</h2>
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
              value={number}
              onChange={(e) => setNumber(e.target.value)}
              placeholder="Table number (e.g. T-07)"
              className="h-10 w-full rounded-lg border border-white/[0.08] bg-[#12141a] px-3 text-xs text-white"
            />
            <select
              value={zone}
              onChange={(e) => setZone(e.target.value)}
              className="h-10 w-full rounded-lg border border-white/[0.08] bg-[#12141a] px-3 text-xs text-white"
            >
              <option value="Main Hall" className="bg-[#0e1017]">Main Hall</option>
              <option value="Window" className="bg-[#0e1017]">Window</option>
              <option value="Patio" className="bg-[#0e1017]">Patio</option>
              <option value="VIP Lounge" className="bg-[#0e1017]">VIP Lounge</option>
            </select>
            <input
              type="number"
              min={1}
              value={seats}
              onChange={(e) => setSeats(e.target.value)}
              placeholder="Seats"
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
                Add Table
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
