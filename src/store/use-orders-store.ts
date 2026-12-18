"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export type OrderStatus =
  | "pending"
  | "packed"
  | "dispatched"
  | "delivered"
  | "returned";

export interface CodOrder {
  id: string;
  orderNumber: string;
  customerName: string;
  address: string;
  phone1: string;
  phone2: string;
  district: string;
  nearCity: string;
  description: string;
  codPrice: number;
  status: OrderStatus;
  createdAt: string;
}

export interface CreateCodOrderInput {
  orderNumber: string;
  customerName: string;
  address: string;
  phone1: string;
  phone2: string;
  district: string;
  nearCity: string;
  description: string;
  codPrice: number;
}

const INITIAL_ORDERS: CodOrder[] = [
  {
    id: "ord-seed-1",
    orderNumber: "ORD-2026-1001",
    customerName: "Dilini Jayawardena",
    address: "No. 42/B, Pagoda Road, Nugegoda",
    phone1: "077 412 8890",
    phone2: "071 224 1903",
    district: "Colombo",
    nearCity: "Nugegoda",
    description: "Colombo Linen Wrap Dress (Size M, Ivory) × 1 — Gift wrapped",
    codPrice: 9350,
    status: "dispatched",
    createdAt: "2026-12-18T08:15:00.000Z",
  },
  {
    id: "ord-seed-2",
    orderNumber: "ORD-2026-1002",
    customerName: "Roshan Mendis",
    address: "No. 18, Peradeniya Road, Near Royal Botanical Gardens",
    phone1: "071 903 2214",
    phone2: "081 238 4412",
    district: "Kandy",
    nearCity: "Peradeniya",
    description: "Relaxed Oxford Cotton Shirt (Size L, Sage) × 2",
    codPrice: 11200,
    status: "packed",
    createdAt: "2026-12-18T09:05:00.000Z",
  },
  {
    id: "ord-seed-3",
    orderNumber: "ORD-2026-1003",
    customerName: "Hashini Wickramasinghe",
    address: "No. 105, Colombo Road, Negombo",
    phone1: "076 551 0982",
    phone2: "",
    district: "Gampaha",
    nearCity: "Negombo",
    description: "Kandyan Silk Pleated Blouse (Size S, Terracotta) × 1 — Call before delivery",
    codPrice: 7250,
    status: "pending",
    createdAt: "2026-12-18T09:40:00.000Z",
  },
];

export function generateNextOrderNumber(orders: CodOrder[], year?: number): string {
  let resolvedYear = year ?? 2026;
  let maxSeq = 1000;

  for (const order of orders) {
    const yearMatch = order.orderNumber.match(/^ORD-(\d{4})-/);
    if (!year && yearMatch) {
      const parsedYear = Number.parseInt(yearMatch[1], 10);
      if (Number.isFinite(parsedYear) && parsedYear > resolvedYear) {
        resolvedYear = parsedYear;
      }
    }
    const match = order.orderNumber.match(/(\d+)$/);
    if (match) {
      const parsed = Number.parseInt(match[1], 10);
      if (Number.isFinite(parsed) && parsed > maxSeq) {
        maxSeq = parsed;
      }
    }
  }

  return `ORD-${resolvedYear}-${String(maxSeq + 1).padStart(4, "0")}`;
}

interface OrdersState {
  orders: CodOrder[];
  addOrder: (input: CreateCodOrderInput) => CodOrder;
  updateOrderStatus: (id: string, status: OrderStatus) => void;
  deleteOrder: (id: string) => void;
}

export const useOrdersStore = create<OrdersState>()(
  persist(
    (set) => ({
      orders: INITIAL_ORDERS,
      addOrder: (input) => {
        const newOrder: CodOrder = {
          id: `ord-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          orderNumber: input.orderNumber.trim(),
          customerName: input.customerName.trim(),
          address: input.address.trim(),
          phone1: input.phone1.trim(),
          phone2: input.phone2.trim(),
          district: input.district.trim(),
          nearCity: input.nearCity.trim(),
          description: input.description.trim(),
          codPrice: input.codPrice,
          status: "pending",
          createdAt: new Date().toISOString(),
        };

        set((state) => ({
          orders: [newOrder, ...state.orders],
        }));

        return newOrder;
      },
      updateOrderStatus: (id, status) =>
        set((state) => ({
          orders: state.orders.map((order) =>
            order.id === id ? { ...order, status } : order
          ),
        })),
      deleteOrder: (id) =>
        set((state) => ({
          orders: state.orders.filter((order) => order.id !== id),
        })),
    }),
    {
      name: "anjalee-cod-orders",
    }
  )
);
