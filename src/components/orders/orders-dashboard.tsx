"use client";

import * as React from "react";
import Link from "next/link";
import {
  Banknote,
  Clock,
  Eye,
  MapPin,
  PackageCheck,
  PackagePlus,
  Phone,
  ReceiptText,
  Trash2,
  Truck,
} from "lucide-react";
import { KpiCard } from "@/components/ui/kpi-card";
import {
  DataTable,
  type DataTableColumnDef,
  type DataTableFilter,
} from "@/components/ui/data-table";
import { Drawer } from "@/components/ui/drawer";
import { Badge, type BadgeProps } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  useOrdersStore,
  type CodOrder,
  type OrderStatus,
} from "@/store/use-orders-store";
import { formatCurrency } from "@/lib/utils";

const STATUS_META: Record<
  OrderStatus,
  { label: string; variant: NonNullable<BadgeProps["variant"]> }
> = {
  pending: { label: "Pending", variant: "lowStock" },
  packed: { label: "Packed", variant: "accent" },
  dispatched: { label: "Dispatched", variant: "neutral" },
  delivered: { label: "Delivered", variant: "inStock" },
  returned: { label: "Returned", variant: "outOfStock" },
};

const ALL_STATUSES: OrderStatus[] = [
  "pending",
  "packed",
  "dispatched",
  "delivered",
  "returned",
];

export function OrdersDashboard() {
  const orders = useOrdersStore((state) => state.orders);
  const updateOrderStatus = useOrdersStore((state) => state.updateOrderStatus);
  const deleteOrder = useOrdersStore((state) => state.deleteOrder);

  const [selectedOrderId, setSelectedOrderId] = React.useState<string | null>(
    null
  );

  const selectedOrder = React.useMemo(
    () => orders.find((o) => o.id === selectedOrderId) ?? null,
    [orders, selectedOrderId]
  );

  const stats = React.useMemo(() => {
    const totalOrders = orders.length;
    const pendingCount = orders.filter((o) => o.status === "pending").length;
    const dispatchedCount = orders.filter(
      (o) => o.status === "dispatched" || o.status === "packed"
    ).length;
    const totalCodValue = orders.reduce((sum, o) => sum + o.codPrice, 0);
    return { totalOrders, pendingCount, dispatchedCount, totalCodValue };
  }, [orders]);

  const districtFilterOptions = React.useMemo(() => {
    const unique = Array.from(new Set(orders.map((o) => o.district))).sort();
    return unique.map((district) => ({ label: district, value: district }));
  }, [orders]);

  const filters = React.useMemo<DataTableFilter<CodOrder>[]>(
    () => [
      {
        id: "status",
        label: "Status",
        options: ALL_STATUSES.map((status) => ({
          label: STATUS_META[status].label,
          value: status,
        })),
        accessor: (row) => row.status,
      },
      ...(districtFilterOptions.length > 0
        ? [
            {
              id: "district",
              label: "District",
              options: districtFilterOptions,
              accessor: (row: CodOrder) => row.district,
            },
          ]
        : []),
    ],
    [districtFilterOptions]
  );

  const columns = React.useMemo<DataTableColumnDef<CodOrder>[]>(
    () => [
      {
        accessorKey: "orderNumber",
        header: "Order #",
        cell: ({ row }) => (
          <div className="min-w-[120px]">
            <p className="font-mono text-xs font-semibold text-foreground">
              {row.original.orderNumber}
            </p>
            <p className="text-[11px] text-foreground-subtle mt-0.5">
              {row.original.district} · {row.original.nearCity}
            </p>
          </div>
        ),
      },
      {
        accessorKey: "customerName",
        header: "Customer & Phones",
        cell: ({ row }) => (
          <div className="min-w-[170px]">
            <p className="text-sm font-medium text-foreground">
              {row.original.customerName}
            </p>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 mt-0.5 font-mono text-[11px] text-foreground-muted">
              <span>{row.original.phone1}</span>
              {row.original.phone2 && (
                <>
                  <span className="text-foreground-subtle">/</span>
                  <span>{row.original.phone2}</span>
                </>
              )}
            </div>
          </div>
        ),
      },
      {
        accessorKey: "address",
        header: "Delivery Address",
        cell: ({ row }) => (
          <div className="max-w-[240px]">
            <p className="text-xs text-foreground line-clamp-2">
              {row.original.address}
            </p>
          </div>
        ),
      },
      {
        accessorKey: "description",
        header: "Description",
        cell: ({ row }) => (
          <div className="max-w-[240px]">
            <p className="text-xs text-foreground-muted line-clamp-2">
              {row.original.description}
            </p>
          </div>
        ),
      },
      {
        accessorKey: "codPrice",
        header: "COD Price",
        cell: ({ row }) => (
          <span className="font-mono text-sm font-semibold text-foreground whitespace-nowrap">
            {formatCurrency(row.original.codPrice)}
          </span>
        ),
      },
      {
        accessorKey: "status",
        header: "Status",
        cell: ({ row }) => {
          const meta = STATUS_META[row.original.status];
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
              setSelectedOrderId(row.original.id);
            }}
          >
            <Eye className="h-3.5 w-3.5" />
            Details
          </Button>
        ),
      },
    ],
    []
  );

  const handleDelete = (id: string) => {
    deleteOrder(id);
    if (selectedOrderId === id) {
      setSelectedOrderId(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold tracking-tight text-foreground">
            COD Orders &amp; Dispatch
          </h2>
          <p className="text-xs text-foreground-muted mt-0.5">
            Track Cash on Delivery orders, phone numbers, delivery districts,
            and parcel descriptions.
          </p>
        </div>

        <Link href="/orders/new">
          <Button variant="accent" size="md">
            <PackagePlus className="h-4 w-4" />
            Add New Order
          </Button>
        </Link>
      </div>

      {/* KPI Row */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard
          title="Total COD Orders"
          value={String(stats.totalOrders)}
          subtitle="All saved dispatch entries"
          icon={<ReceiptText className="h-5 w-5" />}
          tone="default"
        />
        <KpiCard
          title="Pending Packing"
          value={String(stats.pendingCount)}
          subtitle="Awaiting parcel prep"
          icon={<Clock className="h-5 w-5" />}
          tone="warning"
        />
        <KpiCard
          title="Packed & Dispatched"
          value={String(stats.dispatchedCount)}
          subtitle="Ready or with courier"
          icon={<Truck className="h-5 w-5" />}
          tone="accent"
        />
        <KpiCard
          title="Total COD Value"
          value={formatCurrency(stats.totalCodValue)}
          subtitle="Combined receivable amount"
          icon={<Banknote className="h-5 w-5" />}
          tone="success"
        />
      </div>

      {/* Orders Table */}
      <DataTable
        data={orders}
        columns={columns}
        searchPlaceholder="Search by order #, name, phone, district, near city, or description..."
        filters={filters}
        initialPageSize={8}
        emptyTitle="No COD orders found"
        emptyDescription="Create your first Cash on Delivery order or clear active search filters."
        csvFilename="anjalee-cod-orders"
        csvColumns={[
          { header: "Order Number", accessor: (row) => row.orderNumber },
          { header: "Customer Name", accessor: (row) => row.customerName },
          { header: "Address", accessor: (row) => row.address },
          { header: "Phone 1", accessor: (row) => row.phone1 },
          { header: "Phone 2", accessor: (row) => row.phone2 },
          { header: "District", accessor: (row) => row.district },
          { header: "Near City", accessor: (row) => row.nearCity },
          { header: "Description", accessor: (row) => row.description },
          { header: "COD Price (LKR)", accessor: (row) => row.codPrice },
          { header: "Status", accessor: (row) => STATUS_META[row.status].label },
        ]}
        onRowClick={(row) => setSelectedOrderId(row.id)}
        toolbarRight={
          <Link href="/orders/new">
            <Button variant="primary" size="sm">
              <PackagePlus className="h-3.5 w-3.5" />
              Add Order
            </Button>
          </Link>
        }
      />

      {/* Order Details Slide-over Drawer */}
      <Drawer
        open={Boolean(selectedOrder)}
        onClose={() => setSelectedOrderId(null)}
        title={selectedOrder ? selectedOrder.orderNumber : "Order Details"}
        description={
          selectedOrder
            ? `${selectedOrder.customerName} · ${selectedOrder.district} (${selectedOrder.nearCity})`
            : undefined
        }
        footer={
          selectedOrder && (
            <>
              <Button
                variant="danger"
                size="sm"
                onClick={() => handleDelete(selectedOrder.id)}
              >
                <Trash2 className="h-3.5 w-3.5" />
                Delete Order
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setSelectedOrderId(null)}
              >
                Close
              </Button>
            </>
          )
        }
      >
        {selectedOrder && (
          <div className="space-y-5">
            {/* COD Price Highlight */}
            <div className="flex items-center justify-between rounded-2xl bg-primary px-5 py-4 text-primary-foreground">
              <div>
                <p className="text-[10px] uppercase tracking-[0.16em] text-primary-foreground/70">
                  COD Price to Collect
                </p>
                <p className="font-mono text-2xl font-bold mt-0.5">
                  {formatCurrency(selectedOrder.codPrice)}
                </p>
              </div>
              <Badge
                variant={STATUS_META[selectedOrder.status].variant}
                dot
                className="shrink-0"
              >
                {STATUS_META[selectedOrder.status].label}
              </Badge>
            </div>

            {/* Status Update Buttons */}
            <div className="space-y-2">
              <p className="text-xs font-semibold text-foreground">
                Update Order Status
              </p>
              <div className="flex flex-wrap gap-1.5">
                {ALL_STATUSES.map((status) => {
                  const active = selectedOrder.status === status;
                  return (
                    <button
                      key={status}
                      type="button"
                      onClick={() => updateOrderStatus(selectedOrder.id, status)}
                      className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                        active
                          ? "border-accent bg-accent-soft text-accent font-semibold"
                          : "border-border bg-surface text-foreground-muted hover:bg-surface-muted hover:text-foreground"
                      }`}
                    >
                      {STATUS_META[status].label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Customer & Phones */}
            <div className="rounded-xl border border-border bg-background/60 p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs text-foreground-muted">Customer</span>
                <span className="text-sm font-semibold text-foreground">
                  {selectedOrder.customerName}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-foreground-muted flex items-center gap-1.5">
                  <Phone className="h-3.5 w-3.5" />
                  Phone Number 1
                </span>
                <span className="font-mono text-xs font-medium text-foreground">
                  {selectedOrder.phone1}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-foreground-muted flex items-center gap-1.5">
                  <Phone className="h-3.5 w-3.5" />
                  Phone Number 2
                </span>
                <span className="font-mono text-xs font-medium text-foreground">
                  {selectedOrder.phone2 || "Not provided"}
                </span>
              </div>
            </div>

            {/* Delivery Location */}
            <div className="rounded-xl border border-border bg-background/60 p-4 space-y-3">
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-foreground">
                    Delivery Address
                  </p>
                  <p className="text-xs text-foreground-muted whitespace-pre-line mt-1 leading-relaxed">
                    {selectedOrder.address}
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 border-t border-border pt-3">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-foreground-subtle">
                    District
                  </p>
                  <p className="text-xs font-medium text-foreground mt-0.5">
                    {selectedOrder.district}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-foreground-subtle">
                    Near City
                  </p>
                  <p className="text-xs font-medium text-foreground mt-0.5">
                    {selectedOrder.nearCity}
                  </p>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="rounded-xl border border-border bg-background/60 p-4 space-y-1.5">
              <p className="text-xs font-semibold text-foreground flex items-center gap-1.5">
                <PackageCheck className="h-3.5 w-3.5 text-accent" />
                Order Description
              </p>
              <p className="text-xs text-foreground-muted whitespace-pre-line leading-relaxed">
                {selectedOrder.description}
              </p>
            </div>
          </div>
        )}
      </Drawer>
    </div>
  );
}
