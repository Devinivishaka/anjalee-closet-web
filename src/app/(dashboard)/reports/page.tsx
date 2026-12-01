import { ModulePlaceholder } from "@/components/layout/module-placeholder";

export default function ReportsPage() {
  return (
    <ModulePlaceholder
      title="Sales & Stock Analytics"
      phase="Scheduled for Phase 6"
      description="Daily cash register closing summaries, top-selling sizes/categories, profit margins, and slow-moving dead-stock reports."
      highlights={[
        "Daily register open/close reconciliation",
        "Best-selling sizes, colors & categories",
        "Dead-stock aging report for seasonal clearance",
        "Gross margin & discount impact breakdown",
      ]}
    />
  );
}

