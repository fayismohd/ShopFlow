export type UserRole = "owner" | "manager";

export type Timeframe = "Daily" | "Weekly" | "Monthly";

export interface KpiMetric {
  id: string;
  label: string;
  value: string;
  delta: string;
  positive: boolean;
  comparison: string;
  icon: "wallet" | "bag" | "trend" | "clock";
}

export interface AnalyticsPoint {
  label: string;
  revenue: number;
  orders: number;
}

export interface OrderQueueItem {
  label: string;
  count: number;
  total: number;
  tone: "blue" | "sky" | "amber" | "emerald";
}

export interface RecentOrder {
  id: string;
  customer: string;
  items: string;
  type: "Dine-in" | "Takeaway" | "Delivery";
  amount: string;
  payment: "UPI" | "Card" | "Cash";
  status: "Pending" | "Preparing" | "Ready" | "Completed";
}

export interface BestSellingProduct {
  id: string;
  name: string;
  unitsSold: number;
  revenue: string;
  tag: string;
}

export const BRANCHES = [
  { id: "indiranagar", name: "Indiranagar Flagship" },
  { id: "koramangala", name: "Koramangala Hub" },
  { id: "whitefield", name: "Whitefield Express" },
] as const;

export const ROLE_PROFILES: Record<
  UserRole,
  { name: string; title: string; branch: string; initials: string }
> = {
  owner: {
    name: "Arjun Mehta",
    title: "Owner",
    branch: "All Branches",
    initials: "AM",
  },
  manager: {
    name: "Neha Kapoor",
    title: "Manager",
    branch: "Indiranagar Flagship",
    initials: "NK",
  },
};

export const KPI_BY_BRANCH: Record<string, KpiMetric[]> = {
  indiranagar: [
    {
      id: "sales",
      label: "TODAY'S SALES",
      value: "₹24,580",
      delta: "+12.4%",
      positive: true,
      comparison: "vs ₹21,868 yesterday",
      icon: "wallet",
    },
    {
      id: "orders",
      label: "TOTAL ORDERS",
      value: "156",
      delta: "+8.3%",
      positive: true,
      comparison: "vs 144 yesterday",
      icon: "bag",
    },
    {
      id: "aov",
      label: "AVERAGE ORDER VALUE",
      value: "₹157.56",
      delta: "+3.8%",
      positive: true,
      comparison: "vs ₹151.80 yesterday",
      icon: "trend",
    },
    {
      id: "pending",
      label: "PENDING ORDERS",
      value: "12",
      delta: "-4.0%",
      positive: false,
      comparison: "vs 13 yesterday",
      icon: "clock",
    },
  ],
  koramangala: [
    {
      id: "sales",
      label: "TODAY'S SALES",
      value: "₹19,420",
      delta: "+9.1%",
      positive: true,
      comparison: "vs ₹17,800 yesterday",
      icon: "wallet",
    },
    {
      id: "orders",
      label: "TOTAL ORDERS",
      value: "128",
      delta: "+6.7%",
      positive: true,
      comparison: "vs 120 yesterday",
      icon: "bag",
    },
    {
      id: "aov",
      label: "AVERAGE ORDER VALUE",
      value: "₹151.72",
      delta: "+2.2%",
      positive: true,
      comparison: "vs ₹148.45 yesterday",
      icon: "trend",
    },
    {
      id: "pending",
      label: "PENDING ORDERS",
      value: "8",
      delta: "-11.1%",
      positive: false,
      comparison: "vs 9 yesterday",
      icon: "clock",
    },
  ],
  whitefield: [
    {
      id: "sales",
      label: "TODAY'S SALES",
      value: "₹16,890",
      delta: "+14.2%",
      positive: true,
      comparison: "vs ₹14,790 yesterday",
      icon: "wallet",
    },
    {
      id: "orders",
      label: "TOTAL ORDERS",
      value: "109",
      delta: "+10.1%",
      positive: true,
      comparison: "vs 99 yesterday",
      icon: "bag",
    },
    {
      id: "aov",
      label: "AVERAGE ORDER VALUE",
      value: "₹154.95",
      delta: "+3.7%",
      positive: true,
      comparison: "vs ₹149.39 yesterday",
      icon: "trend",
    },
    {
      id: "pending",
      label: "PENDING ORDERS",
      value: "6",
      delta: "-14.3%",
      positive: false,
      comparison: "vs 7 yesterday",
      icon: "clock",
    },
  ],
};

export const ANALYTICS_DATA: Record<Timeframe, AnalyticsPoint[]> = {
  Daily: [
    { label: "9 AM", revenue: 1850, orders: 14 },
    { label: "11 AM", revenue: 2950, orders: 21 },
    { label: "1 PM", revenue: 4850, orders: 34 },
    { label: "3 PM", revenue: 3150, orders: 22 },
    { label: "5 PM", revenue: 3700, orders: 26 },
    { label: "7 PM", revenue: 5400, orders: 38 },
    { label: "9 PM", revenue: 5850, orders: 41 },
    { label: "11 PM", revenue: 3050, orders: 19 },
  ],
  Weekly: [
    { label: "Mon", revenue: 3200, orders: 24 },
    { label: "Tue", revenue: 3650, orders: 27 },
    { label: "Wed", revenue: 4100, orders: 30 },
    { label: "Thu", revenue: 3900, orders: 28 },
    { label: "Fri", revenue: 5250, orders: 39 },
    { label: "Sat", revenue: 5900, orders: 44 },
    { label: "Sun", revenue: 5450, orders: 40 },
  ],
  Monthly: [
    { label: "W1", revenue: 3800, orders: 28 },
    { label: "W2", revenue: 4350, orders: 31 },
    { label: "W3", revenue: 4950, orders: 35 },
    { label: "W4", revenue: 5750, orders: 42 },
  ],
};

export const ORDER_QUEUE: OrderQueueItem[] = [
  { label: "Pending Approval", count: 12, total: 156, tone: "blue" },
  { label: "Preparing", count: 24, total: 156, tone: "sky" },
  { label: "Ready", count: 18, total: 156, tone: "amber" },
  { label: "Completed", count: 102, total: 156, tone: "emerald" },
];

export const RECENT_ORDERS: RecentOrder[] = [
  {
    id: "#SF-4092",
    customer: "Priya Sharma",
    items: "2x Masala Chai, 1x Paneer Tikka...",
    type: "Dine-in",
    amount: "₹420",
    payment: "UPI",
    status: "Pending",
  },
  {
    id: "#SF-4091",
    customer: "Rohan Verma",
    items: "1x Classic Smash Burger, 1x Co...",
    type: "Takeaway",
    amount: "₹380",
    payment: "Card",
    status: "Ready",
  },
  {
    id: "#SF-4090",
    customer: "Ananya Iyer",
    items: "3x Butter Croissant, 2x Filter C...",
    type: "Delivery",
    amount: "₹690",
    payment: "UPI",
    status: "Completed",
  },
  {
    id: "#SF-4089",
    customer: "Vikram Singh",
    items: "1x Peri Peri Fries, 2x Mango Sh...",
    type: "Dine-in",
    amount: "₹410",
    payment: "Cash",
    status: "Preparing",
  },
  {
    id: "#SF-4088",
    customer: "Sneha Patel",
    items: "2x Tandoori Wrap, 1x Mint Mojito",
    type: "Delivery",
    amount: "₹540",
    payment: "UPI",
    status: "Completed",
  },
];

export const BEST_SELLING_PRODUCTS: BestSellingProduct[] = [
  {
    id: "masala-chai",
    name: "Masala Chai",
    unitsSold: 64,
    revenue: "₹5,120",
    tag: "MC",
  },
  {
    id: "smash-burger",
    name: "Classic Smash Burger",
    unitsSold: 38,
    revenue: "₹9,500",
    tag: "SB",
  },
  {
    id: "filter-coffee",
    name: "Filter Coffee",
    unitsSold: 52,
    revenue: "₹4,680",
    tag: "FC",
  },
  {
    id: "paneer-sandwich",
    name: "Paneer Tikka Sandwich",
    unitsSold: 29,
    revenue: "₹5,220",
    tag: "PT",
  },
  {
    id: "butter-croissant",
    name: "Butter Croissant",
    unitsSold: 34,
    revenue: "₹4,080",
    tag: "BC",
  },
];
