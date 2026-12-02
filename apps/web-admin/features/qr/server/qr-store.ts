import crypto from "node:crypto";
import type {
  BranchOption,
  CreateQRPayload,
  CustomerMenuItem,
  CustomerOrderConfirmation,
  CustomerOrderItemInput,
  PublicQRSession,
  QRCodeRecord,
  QRDashboardResponse,
  QRStats,
  RestaurantTenant,
  TableOption,
  TenantRole,
  UpdateQRPayload,
} from "../types/qr.types";

export interface TenantAuthContext {
  restaurantId: string;
  role: TenantRole;
  assignedBranchId?: string;
}

interface QRStoreState {
  restaurants: RestaurantTenant[];
  branches: BranchOption[];
  tables: TableOption[];
  qrCodes: QRCodeRecord[];
  menuByRestaurant: Record<string, CustomerMenuItem[]>;
  orders: CustomerOrderConfirmation[];
}

function generateSecureToken(): string {
  return crypto.randomBytes(12).toString("base64url");
}

function createInitialState(): QRStoreState {
  const restaurants: RestaurantTenant[] = [
    { id: "rest_shopflow_01", slug: "shopflow-bistro", name: "ShopFlow Bistro" },
    { id: "rest_other_02", slug: "saffron-kitchen", name: "Saffron Kitchen" },
  ];

  const branches: BranchOption[] = [
    { id: "indiranagar", restaurantId: "rest_shopflow_01", name: "Indiranagar Flagship" },
    { id: "koramangala", restaurantId: "rest_shopflow_01", name: "Koramangala Hub" },
    { id: "whitefield", restaurantId: "rest_shopflow_01", name: "Whitefield Express" },
    { id: "mg-road", restaurantId: "rest_other_02", name: "MG Road" },
  ];

  const tables: TableOption[] = [
    { id: "tbl_ind_01", restaurantId: "rest_shopflow_01", branchId: "indiranagar", tableNumber: "T-01", seats: 2 },
    { id: "tbl_ind_02", restaurantId: "rest_shopflow_01", branchId: "indiranagar", tableNumber: "T-02", seats: 4 },
    { id: "tbl_ind_03", restaurantId: "rest_shopflow_01", branchId: "indiranagar", tableNumber: "T-03", seats: 4 },
    { id: "tbl_ind_04", restaurantId: "rest_shopflow_01", branchId: "indiranagar", tableNumber: "T-04", seats: 6 },
    { id: "tbl_kor_01", restaurantId: "rest_shopflow_01", branchId: "koramangala", tableNumber: "K-01", seats: 2 },
    { id: "tbl_kor_02", restaurantId: "rest_shopflow_01", branchId: "koramangala", tableNumber: "K-02", seats: 4 },
    { id: "tbl_whi_01", restaurantId: "rest_shopflow_01", branchId: "whitefield", tableNumber: "W-01", seats: 4 },
    { id: "tbl_whi_02", restaurantId: "rest_shopflow_01", branchId: "whitefield", tableNumber: "W-02", seats: 6 },
    { id: "tbl_other_01", restaurantId: "rest_other_02", branchId: "mg-road", tableNumber: "M-01", seats: 4 },
  ];

  const now = "2026-12-01T10:00:00.000Z";

  const qrCodes: QRCodeRecord[] = [
    {
      id: "qr_01",
      restaurantId: "rest_shopflow_01",
      restaurantSlug: "shopflow-bistro",
      restaurantName: "ShopFlow Bistro",
      branchId: "indiranagar",
      branchName: "Indiranagar Flagship",
      tableId: "tbl_ind_01",
      tableNumber: "T-01",
      name: "Window Table 01",
      type: "table_ordering",
      status: "active",
      token: "sf_ind_t01_9xK2mP4q",
      expiresAt: null,
      createdAt: now,
      updatedAt: now,
      scanCount: null,
    },
    {
      id: "qr_02",
      restaurantId: "rest_shopflow_01",
      restaurantSlug: "shopflow-bistro",
      restaurantName: "ShopFlow Bistro",
      branchId: "indiranagar",
      branchName: "Indiranagar Flagship",
      tableId: "tbl_ind_02",
      tableNumber: "T-02",
      name: "Patio Table 02",
      type: "table_ordering",
      status: "active",
      token: "sf_ind_t02_7vR8nL3w",
      expiresAt: null,
      createdAt: now,
      updatedAt: now,
      scanCount: null,
    },
    {
      id: "qr_03",
      restaurantId: "rest_shopflow_01",
      restaurantSlug: "shopflow-bistro",
      restaurantName: "ShopFlow Bistro",
      branchId: "koramangala",
      branchName: "Koramangala Hub",
      tableId: "tbl_kor_01",
      tableNumber: "K-01",
      name: "Counter Menu Stand",
      type: "menu_only",
      status: "active",
      token: "sf_kor_k01_4bT6yH9z",
      expiresAt: null,
      createdAt: now,
      updatedAt: now,
      scanCount: null,
    },
    {
      id: "qr_04",
      restaurantId: "rest_shopflow_01",
      restaurantSlug: "shopflow-bistro",
      restaurantName: "ShopFlow Bistro",
      branchId: "whitefield",
      branchName: "Whitefield Express",
      tableId: "tbl_whi_01",
      tableNumber: "W-01",
      name: "Lounge Booth W1",
      type: "table_ordering",
      status: "inactive",
      token: "sf_whi_w01_2cM5jD8p",
      expiresAt: null,
      createdAt: now,
      updatedAt: now,
      scanCount: null,
    },
    {
      id: "qr_05",
      restaurantId: "rest_other_02",
      restaurantSlug: "saffron-kitchen",
      restaurantName: "Saffron Kitchen",
      branchId: "mg-road",
      branchName: "MG Road",
      tableId: "tbl_other_01",
      tableNumber: "M-01",
      name: "Saffron Private Table",
      type: "table_ordering",
      status: "active",
      token: "sk_mgr_m01_8qW3zN1r",
      expiresAt: null,
      createdAt: now,
      updatedAt: now,
      scanCount: null,
    },
  ];

  const menuByRestaurant: Record<string, CustomerMenuItem[]> = {
    rest_shopflow_01: [
      {
        id: "item_1",
        name: "Masala Chai",
        category: "Beverages",
        description: "Slow-brewed Assam tea infused with crushed cardamom and ginger.",
        price: 80,
        isVeg: true,
      },
      {
        id: "item_2",
        name: "Filter Coffee",
        category: "Beverages",
        description: "South Indian chicory blend served piping hot in brassware.",
        price: 90,
        isVeg: true,
      },
      {
        id: "item_3",
        name: "Classic Smash Burger",
        category: "Mains",
        description: "Double seared patty, aged cheddar, house pickles, and brioche bun.",
        price: 250,
        isVeg: false,
      },
      {
        id: "item_4",
        name: "Paneer Tikka Sandwich",
        category: "Mains",
        description: "Char-grilled cottage cheese, mint chutney, and toasted sourdough.",
        price: 180,
        isVeg: true,
      },
      {
        id: "item_5",
        name: "Butter Croissant",
        category: "Bakery",
        description: "Flaky laminated French-butter pastry baked fresh every morning.",
        price: 120,
        isVeg: true,
      },
      {
        id: "item_6",
        name: "Peri Peri Fries",
        category: "Sides",
        description: "Crispy hand-cut fries tossed in house smoked chili spice.",
        price: 130,
        isVeg: true,
      },
    ],
  };

  return {
    restaurants,
    branches,
    tables,
    qrCodes,
    menuByRestaurant,
    orders: [],
  };
}

const globalForQR = globalThis as unknown as { __shopflowQRStore?: QRStoreState };

function getStore(): QRStoreState {
  if (!globalForQR.__shopflowQRStore) {
    globalForQR.__shopflowQRStore = createInitialState();
  }
  return globalForQR.__shopflowQRStore;
}

export class QRStoreError extends Error {
  status: number;
  constructor(message: string, status = 400) {
    super(message);
    this.status = status;
  }
}

function assertAuthorized(auth: TenantAuthContext): RestaurantTenant {
  if (auth.role !== "owner" && auth.role !== "manager") {
    throw new QRStoreError("Unauthorized: insufficient permissions.", 403);
  }
  const store = getStore();
  const restaurant = store.restaurants.find((r) => r.id === auth.restaurantId);
  if (!restaurant) {
    throw new QRStoreError("Restaurant tenant not found.", 404);
  }
  return restaurant;
}

function isExpired(expiresAt: string | null): boolean {
  if (!expiresAt) return false;
  return new Date(expiresAt).getTime() < Date.now();
}

export function getQRDashboardForTenant(auth: TenantAuthContext): QRDashboardResponse {
  const restaurant = assertAuthorized(auth);
  const store = getStore();

  const tenantBranches = store.branches.filter(
    (b) =>
      b.restaurantId === restaurant.id &&
      (auth.role === "owner" || !auth.assignedBranchId || b.id === auth.assignedBranchId)
  );

  const allowedBranchIds = new Set(tenantBranches.map((b) => b.id));

  const tenantTables = store.tables.filter(
    (t) => t.restaurantId === restaurant.id && allowedBranchIds.has(t.branchId)
  );

  const tenantQRCodes = store.qrCodes.filter(
    (q) => q.restaurantId === restaurant.id && allowedBranchIds.has(q.branchId)
  );

  const activeQRCodes = tenantQRCodes.filter((q) => q.status === "active").length;
  const inactiveQRCodes = tenantQRCodes.filter((q) => q.status === "inactive").length;
  const recordedScans = tenantQRCodes.reduce<number | null>((acc, q) => {
    if (q.scanCount === null) return acc;
    return (acc ?? 0) + q.scanCount;
  }, null);

  const stats: QRStats = {
    totalQRCodes: tenantQRCodes.length,
    activeQRCodes,
    inactiveQRCodes,
    totalTables: tenantTables.length,
    totalScans: recordedScans,
  };

  return {
    restaurant,
    branches: tenantBranches,
    tables: tenantTables,
    qrCodes: tenantQRCodes,
    stats,
  };
}

export function createQRCodeForTenant(
  auth: TenantAuthContext,
  payload: CreateQRPayload
): QRCodeRecord {
  const restaurant = assertAuthorized(auth);
  const store = getStore();

  if (auth.role === "manager" && auth.assignedBranchId && payload.branchId !== auth.assignedBranchId) {
    throw new QRStoreError("Managers can only create QR codes for their assigned branch.", 403);
  }

  const branch = store.branches.find(
    (b) => b.id === payload.branchId && b.restaurantId === restaurant.id
  );
  if (!branch) {
    throw new QRStoreError("Selected branch does not belong to this restaurant.", 404);
  }

  const table = store.tables.find(
    (t) =>
      t.id === payload.tableId &&
      t.branchId === branch.id &&
      t.restaurantId === restaurant.id
  );
  if (!table) {
    throw new QRStoreError("Selected table does not belong to this branch.", 404);
  }

  const trimmedName = payload.name.trim();
  if (!trimmedName) {
    throw new QRStoreError("QR code name is required.", 400);
  }

  if (payload.status === "active" && !payload.allowDuplicateActive) {
    const duplicate = store.qrCodes.find(
      (q) =>
        q.restaurantId === restaurant.id &&
        q.tableId === table.id &&
        q.status === "active"
    );
    if (duplicate) {
      throw new QRStoreError(
        `Table ${table.tableNumber} already has an active QR code ("${duplicate.name}"). Deactivate it or enable duplicate override.`,
        409
      );
    }
  }

  const now = new Date().toISOString();
  const record: QRCodeRecord = {
    id: `qr_${crypto.randomBytes(6).toString("hex")}`,
    restaurantId: restaurant.id,
    restaurantSlug: restaurant.slug,
    restaurantName: restaurant.name,
    branchId: branch.id,
    branchName: branch.name,
    tableId: table.id,
    tableNumber: table.tableNumber,
    name: trimmedName,
    type: payload.type,
    status: payload.status,
    token: generateSecureToken(),
    expiresAt: payload.expiresAt || null,
    createdAt: now,
    updatedAt: now,
    scanCount: null,
  };

  store.qrCodes.unshift(record);
  return record;
}

export function updateQRCodeForTenant(
  auth: TenantAuthContext,
  qrId: string,
  payload: UpdateQRPayload
): QRCodeRecord {
  const restaurant = assertAuthorized(auth);
  const store = getStore();

  const idx = store.qrCodes.findIndex(
    (q) => q.id === qrId && q.restaurantId === restaurant.id
  );
  if (idx === -1) {
    throw new QRStoreError("QR code not found for this restaurant.", 404);
  }

  const existing = store.qrCodes[idx];
  if (auth.role === "manager" && auth.assignedBranchId && existing.branchId !== auth.assignedBranchId) {
    throw new QRStoreError("Managers can only modify QR codes in their assigned branch.", 403);
  }

  const nextBranchId = payload.branchId ?? existing.branchId;
  const nextTableId = payload.tableId ?? existing.tableId;
  const nextStatus = payload.status ?? existing.status;

  if (auth.role === "manager" && auth.assignedBranchId && nextBranchId !== auth.assignedBranchId) {
    throw new QRStoreError("Managers cannot move QR codes to another branch.", 403);
  }

  const branch = store.branches.find(
    (b) => b.id === nextBranchId && b.restaurantId === restaurant.id
  );
  if (!branch) {
    throw new QRStoreError("Selected branch does not belong to this restaurant.", 404);
  }

  const table = store.tables.find(
    (t) =>
      t.id === nextTableId &&
      t.branchId === branch.id &&
      t.restaurantId === restaurant.id
  );
  if (!table) {
    throw new QRStoreError("Selected table does not belong to this branch.", 404);
  }

  if (nextStatus === "active" && !payload.allowDuplicateActive) {
    const duplicate = store.qrCodes.find(
      (q) =>
        q.id !== existing.id &&
        q.restaurantId === restaurant.id &&
        q.tableId === table.id &&
        q.status === "active"
    );
    if (duplicate) {
      throw new QRStoreError(
        `Table ${table.tableNumber} already has an active QR code ("${duplicate.name}").`,
        409
      );
    }
  }

  const updated: QRCodeRecord = {
    ...existing,
    branchId: branch.id,
    branchName: branch.name,
    tableId: table.id,
    tableNumber: table.tableNumber,
    name: payload.name !== undefined ? payload.name.trim() || existing.name : existing.name,
    type: payload.type ?? existing.type,
    status: nextStatus,
    expiresAt: payload.expiresAt !== undefined ? payload.expiresAt : existing.expiresAt,
    token: payload.regenerateToken ? generateSecureToken() : existing.token,
    updatedAt: new Date().toISOString(),
  };

  store.qrCodes[idx] = updated;
  return updated;
}

export function deleteQRCodeForTenant(auth: TenantAuthContext, qrId: string): void {
  const restaurant = assertAuthorized(auth);
  const store = getStore();

  const idx = store.qrCodes.findIndex(
    (q) => q.id === qrId && q.restaurantId === restaurant.id
  );
  if (idx === -1) {
    throw new QRStoreError("QR code not found for this restaurant.", 404);
  }

  const existing = store.qrCodes[idx];
  if (auth.role === "manager" && auth.assignedBranchId && existing.branchId !== auth.assignedBranchId) {
    throw new QRStoreError("Managers can only delete QR codes in their assigned branch.", 403);
  }

  store.qrCodes.splice(idx, 1);
}

export function resolvePublicQRSession(
  restaurantSlug: string,
  qrToken: string,
  recordScan = true
): PublicQRSession {
  const store = getStore();
  const qr = store.qrCodes.find(
    (q) => q.token === qrToken && q.restaurantSlug === restaurantSlug
  );

  if (!qr) {
    throw new QRStoreError("Invalid QR code or restaurant link.", 404);
  }

  if (qr.status !== "active") {
    throw new QRStoreError("This QR code has been deactivated by the restaurant.", 403);
  }

  if (isExpired(qr.expiresAt)) {
    throw new QRStoreError("This QR code has expired. Please ask staff for assistance.", 410);
  }

  if (recordScan) {
    qr.scanCount = (qr.scanCount ?? 0) + 1;
  }

  const menu = store.menuByRestaurant[qr.restaurantId] ?? [];

  return {
    restaurantName: qr.restaurantName,
    restaurantSlug: qr.restaurantSlug,
    branchName: qr.branchName,
    tableNumber: qr.tableNumber,
    qrType: qr.type,
    menu,
  };
}

export function placePublicOrder(
  restaurantSlug: string,
  qrToken: string,
  items: CustomerOrderItemInput[]
): CustomerOrderConfirmation {
  const session = resolvePublicQRSession(restaurantSlug, qrToken, false);

  if (session.qrType !== "table_ordering") {
    throw new QRStoreError(
      "This QR code is configured for menu viewing only. Please order with your server.",
      403
    );
  }

  if (!Array.isArray(items) || items.length === 0) {
    throw new QRStoreError("Please add at least one item to your order.", 400);
  }

  const menuMap = new Map(session.menu.map((m) => [m.id, m]));
  let totalAmount = 0;
  let itemCount = 0;

  for (const entry of items) {
    const menuItem = menuMap.get(entry.menuItemId);
    if (!menuItem || entry.quantity <= 0) {
      throw new QRStoreError("Invalid menu item or quantity in cart.", 400);
    }
    totalAmount += menuItem.price * entry.quantity;
    itemCount += entry.quantity;
  }

  const confirmation: CustomerOrderConfirmation = {
    orderNumber: `#SF-${Math.floor(4100 + Math.random() * 899)}`,
    tableNumber: session.tableNumber,
    restaurantName: session.restaurantName,
    totalAmount,
    itemCount,
    createdAt: new Date().toISOString(),
  };

  getStore().orders.unshift(confirmation);
  return confirmation;
}
