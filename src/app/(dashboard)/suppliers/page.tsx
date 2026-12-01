import { ModulePlaceholder } from "@/components/layout/module-placeholder";

export default function SuppliersPage() {
  return (
    <ModulePlaceholder
      title="Suppliers & Purchase Orders"
      phase="Scheduled for Phase 5"
      description="Track garment wholesalers, seasonal restock batches, goods-received verification, and outstanding vendor balances."
      highlights={[
        "Vendor directory & fabric specialization",
        "Draft, ordered, and received PO lifecycle",
        "Batch stock-in directly to Size × Color variants",
        "Supplier payable ledger",
      ]}
    />
  );
}

