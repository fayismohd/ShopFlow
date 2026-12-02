"use client";

import { useState } from "react";
import Link from "next/link";
import {
  LayoutDashboard,
  Package,
  ReceiptText,
  BookOpen,
  QrCode,
  Warehouse,
  Utensils,
  Users,
  UserCheck,
  Wallet,
  BarChart3,
  Settings,
  ChevronDown,
  ChevronRight,
  LogOut,
  X,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { ROLE_PROFILES, type UserRole } from "../data/mock-dashboard";

interface NavItem {
  id: string;
  label: string;
  icon: LucideIcon;
  children?: { id: string; label: string }[];
}

const NAV_ITEMS: NavItem[] = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  {
    id: "products",
    label: "Products",
    icon: Package,
    children: [
      { id: "products-all", label: "All Products" },
      { id: "products-categories", label: "Categories" },
      { id: "products-variants", label: "Variants" },
      { id: "products-addons", label: "Add-ons" },
      { id: "products-combos", label: "Combos & Deals" },
    ],
  },
  { id: "orders", label: "Orders", icon: ReceiptText },
  { id: "menu", label: "Menu Management", icon: BookOpen },
  { id: "qr", label: "QR Management", icon: QrCode },
  { id: "inventory", label: "Inventory", icon: Warehouse },
  { id: "tables", label: "Tables", icon: Utensils },
  { id: "staff", label: "Staff Management", icon: Users },
  { id: "customers", label: "Customers", icon: UserCheck },
  { id: "expenses", label: "Expenses", icon: Wallet },
  { id: "reports", label: "Reports", icon: BarChart3 },
  { id: "settings", label: "Settings", icon: Settings },
];

interface SidebarProps {
  role: UserRole;
  onRoleChange: (role: UserRole) => void;
  activeNav: string;
  onNavChange: (id: string) => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export default function Sidebar({
  role,
  onRoleChange,
  activeNav,
  onNavChange,
  mobileOpen,
  onCloseMobile,
}: SidebarProps) {
  const [productsExpanded, setProductsExpanded] = useState(true);
  const profile = ROLE_PROFILES[role];

  const sidebarContent = (
    <aside className="flex h-full w-64 flex-col border-r border-white/[0.07] bg-[#080a0f] text-zinc-300">
      {/* Brand */}
      <div className="flex h-16 items-center justify-between border-b border-white/[0.06] px-5">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white shadow-sm">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-4 w-4"
              aria-hidden="true"
            >
              <path
                d="M5 6.5C8.5 6.5 9.5 17.5 13 17.5M19 6.5C15.5 6.5 14.5 17.5 11 17.5"
                stroke="#2563eb"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <path
                d="M5 17.5C8.5 17.5 9.5 6.5 13 6.5M19 17.5C15.5 17.5 14.5 6.5 11 6.5"
                stroke="#3b82f6"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeOpacity="0.65"
              />
            </svg>
          </div>
          <span className="text-base font-semibold tracking-tight text-white">
            ShopFlow
          </span>
        </div>

        <button
          type="button"
          onClick={onCloseMobile}
          className="rounded-md p-1 text-zinc-400 hover:bg-white/[0.06] hover:text-white lg:hidden"
          aria-label="Close navigation"
        >
          <X size={18} />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
        {NAV_ITEMS.map(({ id, label, icon: Icon, children }) => {
          if (children) {
            const isChildActive = children.some((c) => c.id === activeNav);
            return (
              <div key={id} className="space-y-1">
                <button
                  type="button"
                  onClick={() => setProductsExpanded((prev) => !prev)}
                  className={`flex w-full cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-left text-[13px] font-medium transition ${
                    isChildActive
                      ? "border border-[#1e3a6e] bg-[#0d1b36] text-[#60a5fa]"
                      : "text-zinc-400 hover:bg-white/[0.05] hover:text-zinc-100"
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon
                      size={16}
                      className={
                        isChildActive ? "text-[#3b82f6]" : "text-zinc-500"
                      }
                    />
                    <span>{label}</span>
                  </span>
                  {productsExpanded ? (
                    <ChevronDown size={14} />
                  ) : (
                    <ChevronRight size={14} />
                  )}
                </button>

                {productsExpanded && (
                  <div className="ml-5 space-y-0.5 border-l border-white/[0.08] pl-3">
                    {children.map((sub) => {
                      const subActive = activeNav === sub.id;
                      return (
                        <button
                          key={sub.id}
                          type="button"
                          onClick={() => {
                            onNavChange(sub.id);
                            onCloseMobile();
                          }}
                          className={`block w-full cursor-pointer rounded-lg px-2.5 py-1.5 text-left text-xs font-medium transition ${
                            subActive
                              ? "bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] text-white shadow-[0_4px_14px_rgba(37,99,235,0.35)]"
                              : "text-zinc-400 hover:bg-white/[0.05] hover:text-zinc-100"
                          }`}
                        >
                          {sub.label}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          }

          const isActive = activeNav === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => {
                onNavChange(id);
                onCloseMobile();
              }}
              className={`flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-left text-[13px] font-medium transition ${
                isActive
                  ? "bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] text-white shadow-[0_6px_20px_rgba(37,99,235,0.35)]"
                  : "text-zinc-400 hover:bg-white/[0.05] hover:text-zinc-100"
              }`}
            >
              <Icon
                size={16}
                className={isActive ? "text-white" : "text-zinc-500"}
              />
              <span>{label}</span>
            </button>
          );
        })}
      </nav>

      {/* Role Switcher & Profile */}
      <div className="border-t border-white/[0.06] p-3.5">
        <div className="mb-2.5 grid grid-cols-2 rounded-lg border border-white/[0.07] bg-[#0e1017] p-1">
          {(["owner", "manager"] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => onRoleChange(r)}
              className={`cursor-pointer rounded-md py-1 text-[11px] font-semibold capitalize transition ${
                role === r
                  ? "bg-[#2563eb] text-white shadow-sm"
                  : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              {r}
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between gap-2 rounded-lg border border-white/[0.06] bg-[#0e1017] px-3 py-2">
          <div className="flex min-w-0 items-center gap-2.5">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#1e3a6e] bg-[#0d1b36] text-xs font-bold text-[#60a5fa]">
              {profile.initials}
            </div>
            <div className="min-w-0">
              <p className="truncate text-xs font-semibold text-white">
                {profile.name}
              </p>
              <p className="truncate text-[10px] text-zinc-400">
                {profile.title} · {profile.branch}
              </p>
            </div>
          </div>

          <Link
            href="/auth/login"
            title="Sign out"
            className="rounded-md p-1.5 text-zinc-500 hover:bg-white/[0.06] hover:text-zinc-200"
          >
            <LogOut size={14} />
          </Link>
        </div>
      </div>
    </aside>
  );

  return (
    <>
      <div className="hidden lg:block lg:shrink-0 print:hidden">
        {sidebarContent}
      </div>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden print:hidden">
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-xs"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div className="relative z-10 h-full">{sidebarContent}</div>
        </div>
      )}
    </>
  );
}
