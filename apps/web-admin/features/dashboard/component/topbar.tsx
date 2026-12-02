"use client";

import {
  Search,
  Calendar,
  Bell,
  ChevronDown,
  Menu,
  ShieldCheck,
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
  dateLabel: string;
  onDateChange: (label: string) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  activeNavLabel: string;
  onOpenMobile: () => void;
}

const DATE_OPTIONS = ["Today, 24 Oct", "Last 7 Days", "This Month"];

export default function Topbar({
  role,
  branchId,
  onBranchChange,
  dateLabel,
  onDateChange,
  searchQuery,
  onSearchChange,
  activeNavLabel,
  onOpenMobile,
}: TopbarProps) {
  const profile = ROLE_PROFILES[role];

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b border-white/[0.06] bg-[#090b10]/90 px-4 backdrop-blur-md sm:px-6">
      {/* Left: Mobile Menu + Breadcrumb */}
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
          <span className="text-zinc-500">ShopFlow</span>
          <span className="text-zinc-600">/</span>
          <span className="font-semibold text-[#3b82f6]">
            {activeNavLabel}
          </span>
        </div>
      </div>

      {/* Right Controls */}
      <div className="flex flex-1 items-center justify-end gap-2.5 sm:gap-3">
        {/* Search */}
        <div className="relative hidden w-full max-w-xs md:block">
          <Search
            size={14}
            className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-zinc-500"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search orders, products..."
            className="h-9 w-full rounded-lg border border-white/[0.08] bg-[#12141a] pr-3 pl-9 text-xs text-white placeholder:text-zinc-500 focus:border-[#3b82f6]/70 focus:ring-1 focus:ring-[#3b82f6]/40 focus:outline-none"
          />
        </div>

        {/* Branch Selector */}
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
            className="h-9 appearance-none rounded-lg border border-white/[0.08] bg-[#12141a] pr-8 pl-7 text-xs font-medium text-zinc-200 focus:border-[#3b82f6]/70 focus:outline-none disabled:cursor-not-allowed disabled:opacity-80"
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

        {/* Date Selector */}
        <div className="relative hidden sm:block">
          <Calendar
            size={13}
            className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-zinc-400"
          />
          <select
            value={dateLabel}
            onChange={(e) => onDateChange(e.target.value)}
            aria-label="Select date range"
            className="h-9 appearance-none rounded-lg border border-white/[0.08] bg-[#12141a] pr-8 pl-8 text-xs font-medium text-zinc-200 focus:border-[#3b82f6]/70 focus:outline-none"
          >
            {DATE_OPTIONS.map((d) => (
              <option key={d} value={d} className="bg-[#0e1017]">
                {d}
              </option>
            ))}
          </select>
          <ChevronDown
            size={13}
            className="pointer-events-none absolute top-1/2 right-2.5 -translate-y-1/2 text-zinc-500"
          />
        </div>

        {/* Role Pill */}
        <span className="hidden items-center gap-1.5 rounded-lg border border-[#1e3a6e] bg-[#0d1b36] px-2.5 py-1.5 text-[11px] font-semibold text-[#60a5fa] xl:inline-flex">
          <ShieldCheck size={13} />
          {profile.title} View
        </span>

        {/* Notification Bell */}
        <button
          type="button"
          aria-label="Notifications"
          className="relative flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/[0.08] bg-[#12141a] text-zinc-300 transition hover:border-[#3b82f6]/50 hover:text-white"
        >
          <Bell size={15} />
          <span className="absolute top-2 right-2 h-1.5 w-1.5 rounded-full bg-[#3b82f6]" />
        </button>

        {/* Avatar */}
        <div
          title={`${profile.name} (${profile.title})`}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#1e3a6e] bg-[#0d1b36] text-xs font-bold text-[#60a5fa]"
        >
          {profile.initials}
        </div>
      </div>
    </header>
  );
}
