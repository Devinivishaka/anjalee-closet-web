import { ModulePlaceholder } from "@/components/layout/module-placeholder";

export default function CustomersPage() {
  return (
    <ModulePlaceholder
      title="Customer CRM & Loyalty"
      phase="Scheduled for Phase 5"
      description="Manage repeat shoppers, VIP tiers, phone-number lookup, and optional boutique alteration notes."
      highlights={[
        "Phone lookup & instant purchase timeline",
        "Loyalty points & tier badges",
        "Preferred garment sizes & tailoring notes",
        "Quick attach to active POS cart",
      ]}
    />
  );
}

