import type { Metadata } from "next";
import { OrdersDashboard } from "@/components/orders/orders-dashboard";

export const metadata: Metadata = {
  title: "Orders & COD Dispatch",
  description: "Manage Cash on Delivery orders, phone numbers, districts, and dispatch statuses.",
};

export default function OrdersPage() {
  return <OrdersDashboard />;
}
