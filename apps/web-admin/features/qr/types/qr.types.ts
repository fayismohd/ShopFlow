export type QRCodeType = "table_ordering" | "menu_only";
export type QRCodeStatus = "active" | "inactive";
export type TenantRole = "owner" | "manager";

export interface RestaurantTenant {
  id: string;
  slug: string;
  name: string;
}

export interface BranchOption {
  id: string;
  restaurantId: string;
  name: string;
}

export interface TableOption {
  id: string;
  restaurantId: string;
  branchId: string;
  tableNumber: string;
  seats: number;
}

export interface QRCodeRecord {
  id: string;
  restaurantId: string;
  restaurantSlug: string;
  restaurantName: string;
  branchId: string;
  branchName: string;
  tableId: string;
  tableNumber: string;
  name: string;
  type: QRCodeType;
  status: QRCodeStatus;
  token: string;
  expiresAt: string | null;
  createdAt: string;
  updatedAt: string;
  scanCount: number | null;
}

export interface QRStats {
  totalQRCodes: number;
  activeQRCodes: number;
  inactiveQRCodes: number;
  totalTables: number;
  totalScans: number | null;
}

export interface QRDashboardResponse {
  restaurant: RestaurantTenant;
  branches: BranchOption[];
  tables: TableOption[];
  qrCodes: QRCodeRecord[];
  stats: QRStats;
}

export interface CreateQRPayload {
  branchId: string;
  tableId: string;
  name: string;
  type: QRCodeType;
  status: QRCodeStatus;
  expiresAt: string | null;
  allowDuplicateActive?: boolean;
}

export interface UpdateQRPayload {
  branchId?: string;
  tableId?: string;
  name?: string;
  type?: QRCodeType;
  status?: QRCodeStatus;
  expiresAt?: string | null;
  regenerateToken?: boolean;
  allowDuplicateActive?: boolean;
}

export interface CustomerMenuItem {
  id: string;
  name: string;
  category: string;
  description: string;
  price: number;
  isVeg: boolean;
}

export interface PublicQRSession {
  restaurantName: string;
  restaurantSlug: string;
  branchName: string;
  tableNumber: string;
  qrType: QRCodeType;
  menu: CustomerMenuItem[];
}

export interface CustomerOrderItemInput {
  menuItemId: string;
  quantity: number;
}

export interface CustomerOrderConfirmation {
  orderNumber: string;
  tableNumber: string;
  restaurantName: string;
  totalAmount: number;
  itemCount: number;
  createdAt: string;
}
