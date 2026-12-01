import { ModulePlaceholder } from "@/components/layout/module-placeholder";

export default function SettingsPage() {
  return (
    <ModulePlaceholder
      title="Store Profile & Role Settings"
      phase="Scheduled for Phase 5"
      description="Configure shop details, thermal receipt headers/footers, tax rates, currency formatting, and staff access roles."
      highlights={[
        "Store name, branch address & VAT/tax rules",
        "80mm thermal receipt header & return policy text",
        "Staff accounts & role-based permissions",
        "Default low-stock threshold configuration",
      ]}
    />
  );
}

