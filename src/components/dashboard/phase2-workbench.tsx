"use client";

import * as React from "react";
import Link from "next/link";
import {
  AlertTriangle,
  Banknote,
  CheckCircle2,
  CircleDashed,
  Eye,
  Grid2x2,
  Loader2,
  PackagePlus,
  ReceiptText,
  ScanBarcode,
  Shirt,
  TrendingUp,
} from "lucide-react";
import { KpiCard } from "@/components/ui/kpi-card";
import { CardGridSkeleton } from "@/components/ui/skeleton";
import {
  DataTable,
  type DataTableColumnDef,
  type DataTableFilter,
} from "@/components/ui/data-table";
import { Drawer } from "@/components/ui/drawer";
import { Modal } from "@/components/ui/modal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  PRESET_COLORS,
  VariantMatrix,
  buildSku,
  buildVariantKey,
  type VariantCellData,
  type VariantColorOption,
} from "@/components/inventory/variant-matrix";
import {
  SAMPLE_GARMENTS,
  type SampleGarment,
  type StockStatus,
} from "@/lib/sample-garments";
import { formatCurrency } from "@/lib/utils";

function statusMeta(status: StockStatus) {
  if (status === "in_stock") {
    return { label: "In Stock", variant: "inStock" as const };
  }
  if (status === "low_stock") {
    return { label: "Low Stock", variant: "lowStock" as const };
  }
  return { label: "Out of Stock", variant: "outOfStock" as const };
}

const INITIAL_SIZES = ["XS", "S", "M", "L"];
const INITIAL_COLORS: VariantColorOption[] = [
  PRESET_COLORS[0], // Ivory
  PRESET_COLORS[2], // Terracotta
  PRESET_COLORS[3], // Sage
];

function createInitialMatrixCells(): Record<string, VariantCellData> {
  const seedStocks: Record<string, number> = {
    "XS::Ivory": 6,
    "S::Ivory": 11,
    "M::Ivory": 2,
    "L::Ivory": 0,
    "XS::Terracotta": 4,
    "S::Terracotta": 8,
    "M::Terracotta": 5,
    "L::Terracotta": 3,
    "XS::Sage": 7,
    "S::Sage": 9,
    "M::Sage": 12,
    "L::Sage": 6,
  };

  const result: Record<string, VariantCellData> = {};
  for (const color of INITIAL_COLORS) {
    for (const size of INITIAL_SIZES) {
      const key = buildVariantKey(size, color.name);
      result[key] = {
        key,
        size,
        color: color.name,
        colorCode: color.code,
        colorHex: color.hex,
        sku: buildSku("ANJ-LIN-014", size, color.code),
        stock: seedStocks[key] ?? 5,
        price: 8950,
      };
    }
  }
  return result;
}

const PHASES = [
  { phase: "Phase 1", title: "Design System & App Shell", status: "done" as const },
  { phase: "Phase 2", title: "Core Reusable UI Primitives", status: "done" as const },
  { phase: "Phase 3", title: "Inventory & Product Catalog UI", status: "next" as const },
  { phase: "Phase 4", title: "POS Billing Terminal & Receipt", status: "upcoming" as const },
  { phase: "Phase 5", title: "Orders, Exchanges, CRM & Suppliers", status: "upcoming" as const },
  { phase: "Phase 6", title: "Analytics Dashboard & Reports", status: "upcoming" as const },
];

export function Phase2Workbench() {
  const [garments, setGarments] = React.useState<SampleGarment[]>(SAMPLE_GARMENTS);
  const [simulateLoading, setSimulateLoading] = React.useState(false);

  // Slide-over Drawer state (quick edit garment)
  const [activeGarment, setActiveGarment] = React.useState<SampleGarment | null>(
    null
  );
  const [drawerStock, setDrawerStock] = React.useState("0");
  const [drawerPrice, setDrawerPrice] = React.useState("0");

  // Modal state (quick restock PO preview)
  const [restockModalOpen, setRestockModalOpen] = React.useState(false);
  const [restockNotice, setRestockNotice] = React.useState<string | null>(null);

  // Interactive Variant Matrix state
  const [matrixSizes, setMatrixSizes] = React.useState<string[]>(INITIAL_SIZES);
  const [matrixColors, setMatrixColors] =
    React.useState<VariantColorOption[]>(INITIAL_COLORS);
  const [matrixCells, setMatrixCells] = React.useState<
    Record<string, VariantCellData>
  >(createInitialMatrixCells);

  const openGarmentDrawer = React.useCallback((garment: SampleGarment) => {
    setActiveGarment(garment);
    setDrawerStock(String(garment.totalStock));
    setDrawerPrice(String(garment.price));
  }, []);

  const handleSaveDrawer = () => {
    if (!activeGarment) return;
    const nextStock = Math.max(0, Number.parseInt(drawerStock, 10) || 0);
    const nextPrice = Math.max(0, Number.parseInt(drawerPrice, 10) || 0);
    const nextStatus: StockStatus =
      nextStock === 0
        ? "out_of_stock"
        : nextStock <= 10
          ? "low_stock"
          : "in_stock";

    setGarments((prev) =>
      prev.map((item) =>
        item.id === activeGarment.id
          ? {
              ...item,
              totalStock: nextStock,
              price: nextPrice,
              status: nextStatus,
            }
          : item
      )
    );
    setActiveGarment(null);
  };

  const lowOrOutCount = React.useMemo(
    () => garments.filter((g) => g.status !== "in_stock").length,
    [garments]
  );

  const columns = React.useMemo<DataTableColumnDef<SampleGarment>[]>(
    () => [
      {
        accessorKey: "name",
        header: "Garment",
        cell: ({ row }) => {
          const item = row.original;
          return (
            <div className="min-w-[200px]">
              <p className="text-sm font-semibold text-foreground leading-tight">
                {item.name}
              </p>
              <p className="mt-0.5 text-xs text-foreground-muted">
                <span className="font-mono text-[11px]">{item.skuPrefix}</span> ·{" "}
                {item.fabric}
              </p>
            </div>
          );
        },
      },
      {
        accessorKey: "category",
        header: "Category",
        cell: ({ row }) => (
          <Badge variant="neutral">{row.original.category}</Badge>
        ),
      },
      {
        accessorKey: "variantsCount",
        header: "Variants",
        cell: ({ row }) => (
          <div className="text-xs text-foreground-muted">
            <span className="font-semibold text-foreground">
              {row.original.variantsCount}
            </span>{" "}
            ({row.original.sizes.length}S × {row.original.colors.length}C)
          </div>
        ),
      },
      {
        accessorKey: "price",
        header: "Retail Price",
        cell: ({ row }) => (
          <span className="font-mono text-xs font-semibold text-foreground">
            {formatCurrency(row.original.price)}
          </span>
        ),
      },
      {
        accessorKey: "totalStock",
        header: "Stock",
        cell: ({ row }) => (
          <span className="font-mono text-xs font-semibold text-foreground">
            {row.original.totalStock} pcs
          </span>
        ),
      },
      {
        accessorKey: "status",
        header: "Status",
        cell: ({ row }) => {
          const meta = statusMeta(row.original.status);
          return (
            <Badge variant={meta.variant} dot>
              {meta.label}
            </Badge>
          );
        },
      },
      {
        id: "actions",
        header: "",
        enableSorting: false,
        cell: ({ row }) => (
          <Button
            variant="ghost"
            size="sm"
            onClick={(e) => {
              e.stopPropagation();
              openGarmentDrawer(row.original);
            }}
            className="h-7 px-2 text-xs"
          >
            <Eye className="h-3.5 w-3.5" />
            Quick Edit
          </Button>
        ),
      },
    ],
    [openGarmentDrawer]
  );

  const tableFilters = React.useMemo<DataTableFilter<SampleGarment>[]>(
    () => [
      {
        id: "category",
        label: "Category",
        accessor: (row) => row.category,
        options: [
          { label: "Women", value: "Women" },
          { label: "Men", value: "Men" },
          { label: "Unisex", value: "Unisex" },
          { label: "Kids", value: "Kids" },
        ],
      },
      {
        id: "status",
        label: "Stock",
        accessor: (row) => row.status,
        options: [
          { label: "In Stock", value: "in_stock" },
          { label: "Low Stock", value: "low_stock" },
          { label: "Out of Stock", value: "out_of_stock" },
        ],
      },
    ],
    []
  );

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      {/* Top Action Strip */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="inStock" dot>
            Phase 2 Complete
          </Badge>
          <span className="text-xs text-foreground-muted">
            KPI Cards · TanStack Data Table · Size × Color Matrix · Drawer &amp;
            Modal · Skeletons
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setSimulateLoading((prev) => !prev)}
          >
            <Loader2
              className={simulateLoading ? "h-3.5 w-3.5 animate-spin text-accent" : "h-3.5 w-3.5"}
            />
            {simulateLoading ? "Exit Skeleton View" : "Preview Skeletons"}
          </Button>
          <Link href="/pos">
            <Button variant="accent" size="sm">
              <ScanBarcode className="h-3.5 w-3.5" />
              Open POS
            </Button>
          </Link>
        </div>
      </div>

      {/* KPI Stat Cards */}
      {simulateLoading ? (
        <CardGridSkeleton count={4} />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <KpiCard
            title="Today's Revenue"
            value={formatCurrency(184500)}
            delta="+14.2%"
            trend="up"
            subtitle="vs yesterday"
            tone="accent"
            icon={<Banknote className="h-5 w-5" />}
          />
          <KpiCard
            title="Completed Orders"
            value="29"
            delta="+6 bills"
            trend="up"
            subtitle="3 size exchanges"
            tone="default"
            icon={<ReceiptText className="h-5 w-5" />}
          />
          <KpiCard
            title="Stock Attention"
            value={`${lowOrOutCount} styles`}
            delta={lowOrOutCount > 0 ? "Reorder soon" : "Healthy"}
            trend={lowOrOutCount > 0 ? "down" : "up"}
            subtitle="low or sold-out"
            tone="warning"
            icon={<AlertTriangle className="h-5 w-5" />}
          />
          <KpiCard
            title="Avg. Gross Margin"
            value="44.8%"
            delta="+1.6%"
            trend="up"
            subtitle="Linen & Silk leading"
            tone="success"
            icon={<TrendingUp className="h-5 w-5" />}
          />
        </div>
      )}

      {/* Reusable Data Table Showcase */}
      <Card>
        <CardHeader>
          <div>
            <CardTitle className="flex items-center gap-2">
              <Shirt className="h-4 w-4 text-accent" />
              Garment Catalog Data Table
            </CardTitle>
            <CardDescription>
              Search, filter by category/stock pills, sort columns, export CSV,
              or click any row to open the Quick-Edit Slide-Over Drawer
            </CardDescription>
          </div>
          {restockNotice && (
            <Badge variant="inStock" dot>
              {restockNotice}
            </Badge>
          )}
        </CardHeader>
        <CardContent>
          <DataTable
            data={garments}
            columns={columns}
            filters={tableFilters}
            isLoading={simulateLoading}
            initialPageSize={5}
            searchPlaceholder="Search garment, SKU prefix, fabric..."
            csvFilename="anjalee-garments"
            csvColumns={[
              { header: "SKU Prefix", accessor: (r) => r.skuPrefix },
              { header: "Garment Name", accessor: (r) => r.name },
              { header: "Category", accessor: (r) => r.category },
              { header: "Fabric", accessor: (r) => r.fabric },
              { header: "Price (LKR)", accessor: (r) => r.price },
              { header: "Total Stock", accessor: (r) => r.totalStock },
              { header: "Status", accessor: (r) => statusMeta(r.status).label },
            ]}
            onRowClick={openGarmentDrawer}
            toolbarRight={
              <Button
                variant="primary"
                size="sm"
                onClick={() => setRestockModalOpen(true)}
              >
                <PackagePlus className="h-3.5 w-3.5" />
                Draft Restock
              </Button>
            }
          />
        </CardContent>
      </Card>

      {/* Interactive Size × Color Variant Matrix + Roadmap */}
      <div className="grid gap-6 xl:grid-cols-12">
        <Card className="xl:col-span-8">
          <CardHeader>
            <div>
              <CardTitle className="flex items-center gap-2">
                <Grid2x2 className="h-4 w-4 text-accent" />
                Interactive Size × Color Variant Matrix
              </CardTitle>
              <CardDescription>
                Toggle sizes &amp; colors, auto-generate garment SKUs, bulk-fill
                stock, or enable per-variant price overrides
              </CardDescription>
            </div>
            <Badge variant="neutral" className="font-mono">
              ANJ-LIN-014
            </Badge>
          </CardHeader>
          <CardContent>
            <VariantMatrix
              skuPrefix="ANJ-LIN-014"
              basePrice={8950}
              lowStockThreshold={4}
              selectedSizes={matrixSizes}
              selectedColors={matrixColors}
              cells={matrixCells}
              onSizesChange={setMatrixSizes}
              onColorsChange={setMatrixColors}
              onCellsChange={setMatrixCells}
            />
          </CardContent>
        </Card>

        <Card className="xl:col-span-4">
          <CardHeader>
            <div>
              <CardTitle>UI Build Roadmap</CardTitle>
              <CardDescription>
                Phases 1 &amp; 2 ready — Inventory catalog &amp; forms are up next
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2.5">
              {PHASES.map((item) => (
                <li
                  key={item.phase}
                  className="flex items-center justify-between gap-2 rounded-xl border border-border bg-background/50 px-3.5 py-2.5"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    {item.status === "done" ? (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-in-stock-fg" />
                    ) : (
                      <CircleDashed
                        className={
                          item.status === "next"
                            ? "h-4 w-4 shrink-0 text-accent"
                            : "h-4 w-4 shrink-0 text-foreground-subtle"
                        }
                      />
                    )}
                    <p className="text-xs font-semibold text-foreground truncate">
                      {item.phase}: {item.title}
                    </p>
                  </div>
                  <Badge
                    variant={
                      item.status === "done"
                        ? "inStock"
                        : item.status === "next"
                          ? "accent"
                          : "neutral"
                    }
                    className="shrink-0"
                  >
                    {item.status === "done"
                      ? "Done"
                      : item.status === "next"
                        ? "Up Next"
                        : "Planned"}
                  </Badge>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>

      {/* Slide-Over Quick-Edit Drawer */}
      <Drawer
        open={Boolean(activeGarment)}
        onClose={() => setActiveGarment(null)}
        title={activeGarment?.name ?? "Garment Details"}
        description={
          activeGarment
            ? `${activeGarment.skuPrefix} · ${activeGarment.brand} · ${activeGarment.fabric}`
            : undefined
        }
        size="md"
        footer={
          <>
            <Button variant="outline" size="sm" onClick={() => setActiveGarment(null)}>
              Cancel
            </Button>
            <Button variant="primary" size="sm" onClick={handleSaveDrawer}>
              Save Stock &amp; Price
            </Button>
          </>
        }
      >
        {activeGarment && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="neutral">{activeGarment.category}</Badge>
              <Badge variant={statusMeta(activeGarment.status).variant} dot>
                {statusMeta(activeGarment.status).label}
              </Badge>
              <Badge variant="accent">
                {activeGarment.variantsCount} variants
              </Badge>
            </div>

            <div className="grid grid-cols-2 gap-3 rounded-xl border border-border bg-background/60 p-4">
              <div>
                <p className="text-[11px] text-foreground-muted">Cost Price</p>
                <p className="font-mono text-sm font-semibold text-foreground mt-0.5">
                  {formatCurrency(activeGarment.costPrice)}
                </p>
              </div>
              <div>
                <p className="text-[11px] text-foreground-muted">Est. Margin</p>
                <p className="font-mono text-sm font-semibold text-in-stock-fg mt-0.5">
                  {Math.round(
                    ((activeGarment.price - activeGarment.costPrice) /
                      Math.max(activeGarment.price, 1)) *
                      100
                  )}
                  %
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <div className="space-y-1.5">
                <label
                  htmlFor="drawer-retail-price"
                  className="text-xs font-medium text-foreground"
                >
                  Retail Price (LKR)
                </label>
                <Input
                  id="drawer-retail-price"
                  type="number"
                  min={0}
                  step={50}
                  value={drawerPrice}
                  onChange={(e) => setDrawerPrice(e.target.value)}
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="drawer-total-stock"
                  className="text-xs font-medium text-foreground"
                >
                  Total Stock Units (Quick Adjust)
                </label>
                <Input
                  id="drawer-total-stock"
                  type="number"
                  min={0}
                  value={drawerStock}
                  onChange={(e) => setDrawerStock(e.target.value)}
                />
                <p className="text-[11px] text-foreground-muted">
                  Setting stock ≤ 10 marks the style as Low Stock; 0 marks Out of
                  Stock.
                </p>
              </div>
            </div>

            <div className="space-y-2 border-t border-border pt-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-foreground-muted">
                Active Sizes &amp; Colors
              </p>
              <div className="flex flex-wrap gap-1.5">
                {activeGarment.sizes.map((size) => (
                  <span
                    key={size}
                    className="rounded-md border border-border bg-surface-muted px-2 py-0.5 font-mono text-xs font-medium text-foreground"
                  >
                    {size}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {activeGarment.colors.map((color) => (
                  <Badge key={color} variant="neutral">
                    {color}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        )}
      </Drawer>

      {/* Reusable Modal Preview (Draft Restock Order) */}
      <Modal
        open={restockModalOpen}
        onClose={() => setRestockModalOpen(false)}
        title="Draft Low-Stock Restock Batch"
        description="Modal primitive preview — review styles below reorder threshold before generating a supplier PO."
        size="md"
        footer={
          <>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setRestockModalOpen(false)}
            >
              Cancel
            </Button>
            <Button
              variant="accent"
              size="sm"
              onClick={() => {
                setRestockModalOpen(false);
                setRestockNotice(`Draft PO queued for ${lowOrOutCount} styles`);
              }}
            >
              Queue Restock Draft
            </Button>
          </>
        }
      >
        <div className="space-y-3">
          {garments
            .filter((g) => g.status !== "in_stock")
            .map((item) => {
              const meta = statusMeta(item.status);
              return (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-border bg-background/60 px-3.5 py-2.5"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-foreground truncate">
                      {item.name}
                    </p>
                    <p className="font-mono text-[11px] text-foreground-muted">
                      {item.skuPrefix} · {item.totalStock} pcs left
                    </p>
                  </div>
                  <Badge variant={meta.variant} dot className="shrink-0">
                    {meta.label}
                  </Badge>
                </div>
              );
            })}
        </div>
      </Modal>
    </div>
  );
}
