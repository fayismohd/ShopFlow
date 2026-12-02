export type OrderStatus =
  | "pending"
  | "preparing"
  | "ready"
  | "completed"
  | "cancelled";

export type OrderType = "Dine-in" | "Takeaway" | "Delivery";
export type OrderSource = "POS" | "QR Ordering";
export type PaymentMethod = "UPI" | "Card" | "Cash";
export type PaymentStatus = "Paid" | "Pending";

export interface OrderLineItem {
  id: string;
  name: string;
  variant?: string;
  addons?: string[];
  quantity: number;
  unitPrice: number;
}

export interface OrderRecord {
  id: string;
  orderNumber: string;
  branchId: string;
  branchName: string;
  tableNumber: string | null;
  customerName: string;
  customerPhone: string;
  type: OrderType;
  source: OrderSource;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  status: OrderStatus;
  items: OrderLineItem[];
  subtotal: number;
  tax: number;
  totalAmount: number;
  createdAt: string;
}
