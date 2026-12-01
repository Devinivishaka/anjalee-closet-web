import { ModulePlaceholder } from "@/components/layout/module-placeholder";

export default function OrdersPage() {
  return (
    <ModulePlaceholder
      title="Orders, Returns & Size Exchanges"
      phase="Scheduled for Phase 5"
      description="Invoice history and apparel-specific return/size-exchange workflows will live here."
      highlights={[
        "Search invoices by bill ID, phone, or cashier",
        "One-step Size Swap (e.g. M → L) with stock sync",
        "Store credit voucher & partial refund support",
        "Reprint thermal or A4 receipt",
      ]}
    />
  );
}

