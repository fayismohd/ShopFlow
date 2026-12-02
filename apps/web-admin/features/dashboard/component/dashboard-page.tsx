"use client";

import { useState } from "react";
import Sidebar from "./sidebar";
import Topbar from "./topbar";
import KpiGrid from "./kpi-grid";
import SalesAnalyticsCard from "./sales-analytics-card";
import OrderSummaryCard from "./order-summary-card";
import RecentOrdersCard from "./recent-orders-card";
import BestSellingCard from "./best-selling-card";
import { KPI_BY_BRANCH, type UserRole } from "../data/mock-dashboard";

const NAV_LABELS: Record<string, string> = {
  dashboard: "Dashboard",
  products: "Products",
  categories: "Categories",
  orders: "Orders",
  tables: "Tables & QR Codes",
  inventory: "Inventory",
  suppliers: "Suppliers & Purchases",
  expenses: "Expenses",
  staff: "Staff",
  branches: "Branches",
  reports: "Reports",
  billing: "Subscription & Billing",
  settings: "Settings",
};

export default function DashboardPage() {
  const [role, setRole] = useState<UserRole>("owner");
  const [branchId, setBranchId] = useState<string>("indiranagar");
  const [dateLabel, setDateLabel] = useState<string>("Today, 24 Oct");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activeNav, setActiveNav] = useState<string>("dashboard");
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);

  const handleRoleChange = (nextRole: UserRole) => {
    setRole(nextRole);
    if (nextRole === "manager") {
      setBranchId("indiranagar");
      if (activeNav === "branches" || activeNav === "billing") {
        setActiveNav("dashboard");
      }
    }
  };

  const metrics = KPI_BY_BRANCH[branchId] ?? KPI_BY_BRANCH.indiranagar;

  return (
    <div className="flex min-h-screen w-full bg-[#06070b] text-white">
      <Sidebar
        role={role}
        onRoleChange={handleRoleChange}
        activeNav={activeNav}
        onNavChange={setActiveNav}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />

      <div className="relative flex min-w-0 flex-1 flex-col overflow-hidden">
        {/* Subtle ambient blue glow matching auth page */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 right-10 h-72 w-72 rounded-full bg-[#2563eb]/10 blur-[130px]"
        />

        <Topbar
          role={role}
          branchId={branchId}
          onBranchChange={setBranchId}
          dateLabel={dateLabel}
          onDateChange={setDateLabel}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          activeNavLabel={NAV_LABELS[activeNav] ?? "Dashboard"}
          onOpenMobile={() => setMobileOpen(true)}
        />

        <main className="relative z-10 flex-1 space-y-5 p-4 sm:p-6">
          {activeNav === "dashboard" ? (
            <>
              <KpiGrid metrics={metrics} />

              <div className="grid grid-cols-1 gap-5 xl:grid-cols-[1.85fr_1fr]">
                <SalesAnalyticsCard />
                <OrderSummaryCard />
              </div>

              <div className="grid grid-cols-1 gap-5 xl:grid-cols-[1.85fr_1fr]">
                <RecentOrdersCard searchQuery={searchQuery} />
                <BestSellingCard searchQuery={searchQuery} />
              </div>
            </>
          ) : (
            <section className="rounded-xl border border-white/[0.07] bg-[#0d0f15] p-8 text-center">
              <p className="text-xs font-semibold tracking-wider text-[#3b82f6] uppercase">
                {role === "owner" ? "Owner Access" : "Manager Access"}
              </p>
              <h1 className="mt-2 text-xl font-bold text-white">
                {NAV_LABELS[activeNav]}
              </h1>
              <p className="mx-auto mt-2 max-w-md text-sm text-zinc-400">
                This module is ready to be connected to your ShopFlow backend
                endpoints.
              </p>
              <button
                type="button"
                onClick={() => setActiveNav("dashboard")}
                className="mt-5 inline-flex cursor-pointer items-center rounded-lg bg-[#2563eb] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#1d4ed8]"
              >
                Back to Dashboard
              </button>
            </section>
          )}
        </main>
      </div>
    </div>
  );
}
