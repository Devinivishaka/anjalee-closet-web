import type { Metadata } from "next";
import { AddOrderForm } from "@/components/orders/add-order-form";

export const metadata: Metadata = {
  title: "Add Order",
  description: "Create a new Cash on Delivery (COD) customer order.",
};

export default function AddOrderPage() {
  return <AddOrderForm />;
}
