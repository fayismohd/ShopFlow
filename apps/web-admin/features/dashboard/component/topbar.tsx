"use client";

import {
  Search,
  Bell,
  HelpCircle,
  ChevronDown,
  Menu,
  Store,
} from "lucide-react";
import {
  BRANCHES,
  ROLE_PROFILES,
  type UserRole,
} from "../data/mock-dashboard";

interface TopbarProps {
  role: UserRole;
  branchId: string;
  onBranchChange: (id: string) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  activeNavLabel: string;
  onOpenMobile: () => void;
}

export default function Topbar({
  role,
  branchId,
  onBranchChange,
  searchQuery,
  onSearchChange,
  activeNavLabel,
  onOpenMobile,
}: TopbarProps) {
  const profile = ROLE_PROFILES[role];

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b border-white/[0.06] bg-[#090b10]/90 px-4 backdrop-blur-md sm:px-6 print:hidden">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onOpenMobile}
          className="rounded-lg border border-white/[0.08] bg-[#11131a] p-2 text-zinc-300 hover:text-white lg:hidden"
          aria-label="Open navigation"
        >
          <Menu size={18} />
        </button>

        <div className="hidden items-center gap-2 text-xs sm:flex">
          <Store size={15} className="text-[#3b82f6]" />
          <span className="font-semibold text-white">ShopFlow Bistro</span>
          <span className="text-zinc-600">/</span>
          <span className="font-semibold text-[#3b82f6]">
            {activeNavLabel}
          </span>
        </div>

        <div className="relative">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-3 h-2 w-2 -translate-y-1/2 rounded-full bg-[#3b82f6]"
          />
          <select
            value={branchId}
            onChange={(e) => onBranchChange(e.target.value)}
            disabled={role === "manager"}
            aria-label="Select branch"
            className="h-9 appearance-none rounded-lg border border-white/[0.08] bg-[#12141a] pr-8 pl-7 text-xs font-medium text-zinc-200 focus:border-[#3b82f6]/70 focus:outline-none disabled:cursor-not-allowed disabled:opacity-75"
          >
            {BRANCHES.map((b) => (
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
      </div>

      <div className="flex flex-1 items-center justify-end gap-2.5 sm:gap-3">
        <div className="relative hidden w-full max-w-xs md:block">
          <Search
            size={14}
            className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-zinc-500"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search products, SKU, orders..."
            className="h-9 w-full rounded-lg border border-white/[0.08] bg-[#12141a] pr-3 pl-9 text-xs text-white placeholder:text-zinc-500 focus:border-[#3b82f6]/70 focus:ring-1 focus:ring-[#3b82f6]/40 focus:outline-none"
          />
        </div>

        <button
          type="button"
          aria-label="Help"
          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/[0.08] bg-[#12141a] text-zinc-300 hover:border-[#3b82f6]/50 hover:text-white"
        >
          <HelpCircle size={15} />
        </button>

        <button
          type="button"
          aria-label="Notifications"
          className="relative flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/[0.08] bg-[#12141a] text-zinc-300 hover:border-[#3b82f6]/50 hover:text-white"
        >
          <Bell size={15} />
          <span className="absolute top-2 right-2 h-1.5 w-1.5 rounded-full bg-[#3b82f6]" />
        </button>

        <div className="flex items-center gap-2 rounded-lg border border-[#1e3a6e] bg-[#0d1b36] px-2.5 py-1.5">
          <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[#2563eb] text-[10px] font-bold text-white">
            {profile.initials}
          </div>
          <span className="hidden text-xs font-semibold text-[#60a5fa] sm:inline">
            {profile.name}
          </span>
        </div>
      </div>
    </header>
  );
}
