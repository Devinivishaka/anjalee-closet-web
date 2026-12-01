import { ModulePlaceholder } from "@/components/layout/module-placeholder";

export default function InventoryPage() {
  return (
    <ModulePlaceholder
      title="Garment Inventory & Variant Matrix"
      phase="Scheduled for Phase 3"
      description="This route is wired into the Phase 1 App Shell and ready for the full apparel catalog table, category/fabric filters, Size × Color matrix builder, and printable barcode tags."
      highlights={[
        "Grid & Table toggle with multi-filter pills",
        "Auto-generated SKUs for every Size × Color cell",
        "Low-stock threshold alerts & quick stock adjustment",
        "Barcode & hang-tag print preview modal",
      ]}
    />
  );
}

