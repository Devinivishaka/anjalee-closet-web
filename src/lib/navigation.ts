import type { UserRole } from "@/store/use-auth-store";

export type NavIconName =
  | "LayoutDashboard"
  | "ScanBarcode"
  | "Shirt"
  | "PackagePlus"
  | "ReceiptText"
  | "Users"
  | "Truck"
  | "BarChart3"
  | "Settings";

export interface NavItem {
  label: string;
  href: string;
  icon: NavIconName;
  badge?: string;
  roles: UserRole[];
}

export interface NavGroup {
  title: string;
  items: NavItem[];
}

export const NAV_GROUPS: NavGroup[] = [
  {
    title: "Storefront",
    items: [
      {
        label: "Overview",
        href: "/",
        icon: "LayoutDashboard",
        roles: ["admin", "cashier", "inventory_manager"],
      },
      {
        label: "POS Terminal",
        href: "/pos",
        icon: "ScanBarcode",
        badge: "F2",
        roles: ["admin", "cashier"],
      },
    ],
  },
  {
    title: "Catalog & Stock",
    items: [
      {
        label: "Inventory",
        href: "/inventory",
        icon: "Shirt",
        badge: "4 low",
        roles: ["admin", "inventory_manager"],
      },
      {
        label: "Suppliers & POs",
        href: "/suppliers",
        icon: "Truck",
        roles: ["admin", "inventory_manager"],
      },
    ],
  },
  {
    title: "Sales & CRM",
    items: [
      {
        label: "Add Order",
        href: "/orders/new",
        icon: "PackagePlus",
        badge: "COD",
        roles: ["admin", "cashier"],
      },
      {
        label: "Orders & Exchanges",
        href: "/orders",
        icon: "ReceiptText",
        roles: ["admin", "cashier"],
      },
      {
        label: "Customers",
        href: "/customers",
        icon: "Users",
        roles: ["admin", "cashier"],
      },
    ],
  },
  {
    title: "Insights & Admin",
    items: [
      {
        label: "Reports",
        href: "/reports",
        icon: "BarChart3",
        roles: ["admin"],
      },
      {
        label: "Settings",
        href: "/settings",
        icon: "Settings",
        roles: ["admin"],
      },
    ],
  },
];

export interface LowStockAlert {
  id: string;
  sku: string;
  productName: string;
  variant: string;
  remaining: number;
  threshold: number;
  status: "low" | "out";
}

export const SAMPLE_LOW_STOCK_ALERTS: LowStockAlert[] = [
  {
    id: "ALT-1",
    sku: "ANJ-LIN-014-M-IVO",
    productName: "Colombo Linen Wrap Dress",
    variant: "Size M · Ivory",
    remaining: 2,
    threshold: 5,
    status: "low",
  },
  {
    id: "ALT-2",
    sku: "ANJ-DNM-088-32-IND",
    productName: "Selvedge Slim Tapered Denim",
    variant: "Size 32 · Indigo",
    remaining: 0,
    threshold: 4,
    status: "out",
  },
  {
    id: "ALT-3",
    sku: "ANJ-SLK-029-S-TER",
    productName: "Kandyan Silk Pleated Blouse",
    variant: "Size S · Terracotta",
    remaining: 1,
    threshold: 5,
    status: "low",
  },
  {
    id: "ALT-4",
    sku: "ANJ-CTN-105-L-SAG",
    productName: "Relaxed Oxford Cotton Shirt",
    variant: "Size L · Sage",
    remaining: 3,
    threshold: 6,
    status: "low",
  },
];

export interface QuickSearchItem {
  id: string;
  category: "SKU" | "Invoice" | "Customer" | "Navigation";
  title: string;
  subtitle: string;
  meta: string;
  href: string;
}

export const QUICK_SEARCH_ITEMS: QuickSearchItem[] = [
  {
    id: "QS-1",
    category: "SKU",
    title: "Colombo Linen Wrap Dress",
    subtitle: "ANJ-LIN-014-M-IVO · Size M · Ivory",
    meta: "LKR 8,950",
    href: "/inventory",
  },
  {
    id: "QS-2",
    category: "SKU",
    title: "Relaxed Oxford Cotton Shirt",
    subtitle: "ANJ-CTN-105-L-SAG · Size L · Sage",
    meta: "LKR 5,400",
    href: "/inventory",
  },
  {
    id: "QS-3",
    category: "Invoice",
    title: "INV-2026-0842",
    subtitle: "Dilini Jayawardena · 3 items · Card",
    meta: "LKR 21,600",
    href: "/orders",
  },
  {
    id: "QS-4",
    category: "Invoice",
    title: "INV-2026-0841",
    subtitle: "Walk-in Customer · Size Exchange (M → L)",
    meta: "LKR 6,800",
    href: "/orders",
  },
  {
    id: "QS-5",
    category: "Customer",
    title: "Dilini Jayawardena",
    subtitle: "+94 77 412 8890 · VIP Tier · 420 pts",
    meta: "14 orders",
    href: "/customers",
  },
  {
    id: "QS-6",
    category: "Customer",
    title: "Roshan Mendis",
    subtitle: "+94 71 903 2214 · Regular · 110 pts",
    meta: "5 orders",
    href: "/customers",
  },
  {
    id: "QS-7",
    category: "Navigation",
    title: "Open POS Billing Terminal",
    subtitle: "Fast barcode scan, variant picker & receipt print",
    meta: "Shortcut F2",
    href: "/pos",
  },
  {
    id: "QS-8",
    category: "Navigation",
    title: "Manage Garment Inventory",
    subtitle: "Browse Size × Color matrix, SKUs & low-stock items",
    meta: "Inventory",
    href: "/inventory",
  },
  {
    id: "QS-9",
    category: "Navigation",
    title: "Add New COD Order",
    subtitle: "Enter order #, customer, address, phones, district, near city & COD price",
    meta: "COD",
    href: "/orders/new",
  },
];

