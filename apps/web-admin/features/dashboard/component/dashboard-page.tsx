"use client";

import { useState } from "react";
import Sidebar from "./sidebar";
import Topbar from "./topbar";
import KpiGrid from "./kpi-grid";
import SalesAnalyticsCard from "./sales-analytics-card";
import OrderSummaryCard from "./order-summary-card";
import RecentOrdersCard from "./recent-orders-card";
import BestSellingCard from "./best-selling-card";
import ProductsModule, {
  type ProductSubView,
} from "@/features/products/component/ProductsModule";
import OrdersPage from "@/features/orders/component/OrdersPage";
import MenuManagementPage from "@/features/menu/component/MenuManagementPage";
import QRManagementPage from "@/features/qr/component/QRManagementPage";
import InventoryPage from "@/features/inventory/component/InventoryPage";
import TablesPage from "@/features/tables/component/TablesPage";
import StaffPage from "@/features/staff/component/StaffPage";
import CustomersPage from "@/features/customers/component/CustomersPage";
import ExpensesPage from "@/features/expenses/component/ExpensesPage";
import ReportsPage from "@/features/reports/component/ReportsPage";
import SettingsPage from "@/features/settings/component/SettingsPage";
import { KPI_BY_BRANCH, type UserRole } from "../data/mock-dashboard";

const NAV_LABELS: Record<string, string> = {
  dashboard: "Dashboard",
  "products-all": "All Products",
  "products-categories": "Categories",
  "products-variants": "Variants",
  "products-addons": "Add-ons",
  "products-combos": "Combos & Deals",
  orders: "Orders",
  menu: "Menu Management",
  qr: "QR Management",
  inventory: "Inventory",
  tables: "Tables",
  staff: "Staff Management",
  customers: "Customers",
  expenses: "Expenses",
  reports: "Reports",
  settings: "Settings",
};

const PRODUCT_SUBVIEW_MAP: Record<string, ProductSubView> = {
  "products-all": "all",
  "products-categories": "categories",
  "products-variants": "variants",
  "products-addons": "addons",
  "products-combos": "combos",
};

export default function DashboardPage() {
  const [role, setRole] = useState<UserRole>("owner");
  const [branchId, setBranchId] = useState<string>("indiranagar");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activeNav, setActiveNav] = useState<string>("dashboard");
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);

  const handleRoleChange = (nextRole: UserRole) => {
    setRole(nextRole);
    if (nextRole === "manager") {
      setBranchId("indiranagar");
    }
  };

  const metrics = KPI_BY_BRANCH[branchId] ?? KPI_BY_BRANCH.indiranagar;
  const productSubView = PRODUCT_SUBVIEW_MAP[activeNav];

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
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 right-10 h-72 w-72 rounded-full bg-[#2563eb]/10 blur-[130px]"
        />

        <Topbar
          role={role}
          branchId={branchId}
          onBranchChange={setBranchId}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          activeNavLabel={NAV_LABELS[activeNav] ?? "Dashboard"}
          onOpenMobile={() => setMobileOpen(true)}
        />

        <main className="relative z-10 flex-1 p-4 sm:p-6">
          {activeNav === "dashboard" && (
            <div className="space-y-5">
              <KpiGrid metrics={metrics} />
              <div className="grid grid-cols-1 gap-5 xl:grid-cols-[1.85fr_1fr]">
                <SalesAnalyticsCard />
                <OrderSummaryCard />
              </div>
              <div className="grid grid-cols-1 gap-5 xl:grid-cols-[1.85fr_1fr]">
                <RecentOrdersCard searchQuery={searchQuery} />
                <BestSellingCard searchQuery={searchQuery} />
              </div>
            </div>
          )}

          {productSubView && (
            <ProductsModule
              activeSubView={productSubView}
              globalSearch={searchQuery}
            />
          )}

          {activeNav === "orders" && (
            <OrdersPage
              role={role}
              branchId={branchId}
              globalSearch={searchQuery}
            />
          )}

          {activeNav === "menu" && (
            <MenuManagementPage globalSearch={searchQuery} />
          )}

          {activeNav === "qr" && (
            <QRManagementPage
              restaurantId="rest_shopflow_01"
              role={role}
              assignedBranchId={branchId}
            />
          )}

          {activeNav === "inventory" && (
            <InventoryPage globalSearch={searchQuery} />
          )}

          {activeNav === "tables" && <TablesPage />}

          {activeNav === "staff" && <StaffPage globalSearch={searchQuery} />}

          {activeNav === "customers" && (
            <CustomersPage globalSearch={searchQuery} />
          )}

          {activeNav === "expenses" && <ExpensesPage />}

          {activeNav === "reports" && <ReportsPage />}

          {activeNav === "settings" && <SettingsPage />}
        </main>
      </div>
    </div>
  );
}
