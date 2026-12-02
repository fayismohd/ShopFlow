"use client";

import { Search, Printer, ChevronDown } from "lucide-react";
import type {
  BranchOption,
  QRCodeStatus,
  QRCodeType,
} from "../types/qr.types";

interface QRCodeFiltersProps {
  search: string;
  onSearchChange: (val: string) => void;
  branchFilter: string;
  onBranchFilterChange: (val: string) => void;
  statusFilter: "all" | QRCodeStatus;
  onStatusFilterChange: (val: "all" | QRCodeStatus) => void;
  typeFilter: "all" | QRCodeType;
  onTypeFilterChange: (val: "all" | QRCodeType) => void;
  branches: BranchOption[];
  selectedCount: number;
  onPrintSelected: () => void;
}

export default function QRCodeFilters({
  search,
  onSearchChange,
  branchFilter,
  onBranchFilterChange,
  statusFilter,
  onStatusFilterChange,
  typeFilter,
  onTypeFilterChange,
  branches,
  selectedCount,
  onPrintSelected,
}: QRCodeFiltersProps) {
  return (
    <div className="flex flex-col gap-3 rounded-xl border border-white/[0.07] bg-[#0d0f15] p-4 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex flex-1 flex-wrap items-center gap-3">
        {/* Search */}
        <div className="relative min-w-[220px] flex-1 sm:max-w-xs">
          <Search
            size={14}
            className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-zinc-500"
          />
          <input
            type="text"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search QR name, table, branch..."
            className="h-9 w-full rounded-lg border border-white/[0.08] bg-[#12141a] pr-3 pl-9 text-xs text-white placeholder:text-zinc-500 focus:border-[#3b82f6]/70 focus:ring-1 focus:ring-[#3b82f6]/40 focus:outline-none"
          />
        </div>

        {/* Branch Filter */}
        <div className="relative">
          <select
            value={branchFilter}
            onChange={(e) => onBranchFilterChange(e.target.value)}
            aria-label="Filter by branch"
            className="h-9 appearance-none rounded-lg border border-white/[0.08] bg-[#12141a] pr-8 pl-3 text-xs text-zinc-200 focus:border-[#3b82f6]/70 focus:outline-none"
          >
            <option value="all" className="bg-[#0e1017]">
              All Branches
            </option>
            {branches.map((b) => (
              <option key={b.id} value={b.id} className="bg-[#0e1017]">
                {b.name}
              </option>
            ))}
          </select>
          <ChevronDown
            size={13}
            className="pointer-events-none absolute top-1/2 right-2.5 -translate-y-1/2 text-zinc-500"
          />
        </div>

        {/* Status Filter */}
        <div className="relative">
          <select
            value={statusFilter}
            onChange={(e) =>
              onStatusFilterChange(e.target.value as "all" | QRCodeStatus)
            }
            aria-label="Filter by status"
            className="h-9 appearance-none rounded-lg border border-white/[0.08] bg-[#12141a] pr-8 pl-3 text-xs text-zinc-200 focus:border-[#3b82f6]/70 focus:outline-none"
          >
            <option value="all" className="bg-[#0e1017]">
              All Status
            </option>
            <option value="active" className="bg-[#0e1017]">
              Active
            </option>
            <option value="inactive" className="bg-[#0e1017]">
              Inactive
            </option>
          </select>
          <ChevronDown
            size={13}
            className="pointer-events-none absolute top-1/2 right-2.5 -translate-y-1/2 text-zinc-500"
          />
        </div>

        {/* Type Filter */}
        <div className="relative">
          <select
            value={typeFilter}
            onChange={(e) =>
              onTypeFilterChange(e.target.value as "all" | QRCodeType)
            }
            aria-label="Filter by QR type"
            className="h-9 appearance-none rounded-lg border border-white/[0.08] bg-[#12141a] pr-8 pl-3 text-xs text-zinc-200 focus:border-[#3b82f6]/70 focus:outline-none"
          >
            <option value="all" className="bg-[#0e1017]">
              All Types
            </option>
            <option value="table_ordering" className="bg-[#0e1017]">
              Table Ordering
            </option>
            <option value="menu_only" className="bg-[#0e1017]">
              Menu Only
            </option>
          </select>
          <ChevronDown
            size={13}
            className="pointer-events-none absolute top-1/2 right-2.5 -translate-y-1/2 text-zinc-500"
          />
        </div>
      </div>

      {/* Bulk Print Selected */}
      {selectedCount > 0 && (
        <button
          type="button"
          onClick={onPrintSelected}
          className="inline-flex h-9 cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#1e3a6e] bg-[#0d1b36] px-3.5 text-xs font-semibold text-[#60a5fa] transition hover:bg-[#13264b]"
        >
          <Printer size={14} />
          Print Selected ({selectedCount})
        </button>
      )}
    </div>
  );
}
