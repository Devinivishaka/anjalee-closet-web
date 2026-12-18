"use client";

import * as React from "react";
import {
  columnFilteringFeature,
  createFilteredRowModel,
  createPaginatedRowModel,
  createSortedRowModel,
  filterFns,
  globalFilteringFeature,
  rowPaginationFeature,
  rowSortingFeature,
  sortFns,
  tableFeatures,
  useTable,
  type ColumnDef,
  type RowData,
  type SortingState,
} from "@tanstack/react-table";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  Download,
  RotateCcw,
  Search,
  SlidersHorizontal,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { EmptyState } from "@/components/ui/empty-state";
import { TableSkeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

export const dataTableFeatures = tableFeatures({
  columnFilteringFeature,
  globalFilteringFeature,
  rowSortingFeature,
  rowPaginationFeature,
  filteredRowModel: createFilteredRowModel(),
  sortedRowModel: createSortedRowModel(),
  paginatedRowModel: createPaginatedRowModel(),
  filterFns,
  sortFns,
});

export type DataTableFeatures = typeof dataTableFeatures;
export type DataTableColumnDef<TData extends RowData> = ColumnDef<
  DataTableFeatures,
  TData,
  unknown
>;

export interface FilterOption {
  label: string;
  value: string;
}

export interface DataTableFilter<TData extends RowData> {
  id: string;
  label: string;
  options: FilterOption[];
  accessor: (row: TData) => string;
}

export interface DataTableProps<TData extends RowData> {
  data: TData[];
  columns: DataTableColumnDef<TData>[];
  searchPlaceholder?: string;
  filters?: DataTableFilter<TData>[];
  initialPageSize?: number;
  isLoading?: boolean;
  emptyTitle?: string;
  emptyDescription?: string;
  csvFilename?: string;
  csvColumns?: { header: string; accessor: (row: TData) => string | number }[];
  onRowClick?: (row: TData) => void;
  toolbarRight?: React.ReactNode;
}

function escapeCsvCell(value: string | number) {
  const str = String(value ?? "");
  if (str.includes(",") || str.includes('"') || str.includes("\n")) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function DataTable<TData extends RowData>({
  data,
  columns,
  searchPlaceholder = "Search records...",
  filters = [],
  initialPageSize = 6,
  isLoading = false,
  emptyTitle = "No matching items",
  emptyDescription = "Try adjusting your search query or clearing active filter pills.",
  csvFilename,
  csvColumns,
  onRowClick,
  toolbarRight,
}: DataTableProps<TData>) {
  const [globalFilter, setGlobalFilter] = React.useState("");
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [activeFilters, setActiveFilters] = React.useState<
    Record<string, string>
  >({});

  const filteredByPills = React.useMemo(() => {
    const entries = Object.entries(activeFilters).filter(
      ([, val]) => val && val !== "all"
    );
    if (entries.length === 0) return data;

    return data.filter((row) =>
      entries.every(([filterId, expectedValue]) => {
        const filterDef = filters.find((f) => f.id === filterId);
        if (!filterDef) return true;
        return filterDef.accessor(row) === expectedValue;
      })
    );
  }, [data, activeFilters, filters]);

  const table = useTable({
    features: dataTableFeatures,
    data: filteredByPills,
    columns,
    state: {
      globalFilter,
      sorting,
    },
    onGlobalFilterChange: setGlobalFilter,
    onSortingChange: setSorting,
    initialState: {
      pagination: {
        pageIndex: 0,
        pageSize: initialPageSize,
      },
    },
  });

  const hasActiveControls =
    globalFilter.trim().length > 0 ||
    Object.values(activeFilters).some((v) => v && v !== "all");

  const handleReset = () => {
    setGlobalFilter("");
    setActiveFilters({});
    table.setPageIndex(0);
  };

  const handleExportCsv = () => {
    if (!csvColumns || csvColumns.length === 0) return;
    const rowsToExport = table
      .getFilteredRowModel()
      .rows.map((row) => row.original);

    const headerRow = csvColumns
      .map((col) => escapeCsvCell(col.header))
      .join(",");
    const bodyRows = rowsToExport.map((row) =>
      csvColumns.map((col) => escapeCsvCell(col.accessor(row))).join(",")
    );
    const csvContent = [headerRow, ...bodyRows].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${csvFilename ?? "anjalee-export"}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const totalFiltered = table.getFilteredRowModel().rows.length;
  const pagination = table.state.pagination;
  const pageIndex = pagination?.pageIndex ?? 0;
  const pageSize = pagination?.pageSize ?? initialPageSize;
  const rangeStart = totalFiltered === 0 ? 0 : pageIndex * pageSize + 1;
  const rangeEnd = Math.min((pageIndex + 1) * pageSize, totalFiltered);

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-1 flex-wrap items-center gap-2.5">
          <div className="w-full sm:max-w-xs">
            <Input
              value={globalFilter}
              onChange={(e) => {
                setGlobalFilter(e.target.value);
                table.setPageIndex(0);
              }}
              placeholder={searchPlaceholder}
              leftIcon={<Search className="h-4 w-4" />}
              className="h-9 rounded-xl"
            />
          </div>

          {hasActiveControls && (
            <Button
              variant="ghost"
              size="sm"
              onClick={handleReset}
              className="text-xs"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </Button>
          )}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {csvColumns && csvColumns.length > 0 && (
            <Button
              variant="outline"
              size="sm"
              onClick={handleExportCsv}
              disabled={totalFiltered === 0 || isLoading}
            >
              <Download className="h-3.5 w-3.5" />
              Export CSV
            </Button>
          )}
          {toolbarRight}
        </div>
      </div>

      {/* Multi-Filter Pills */}
      {filters.length > 0 && (
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 rounded-xl border border-border bg-background/60 px-3.5 py-2.5">
          <div className="flex items-center gap-1.5 text-xs font-medium text-foreground-muted">
            <SlidersHorizontal className="h-3.5 w-3.5" />
            <span>Filter:</span>
          </div>

          {filters.map((filter) => {
            const currentVal = activeFilters[filter.id] ?? "all";
            return (
              <div
                key={filter.id}
                className="flex flex-wrap items-center gap-1.5"
              >
                <span className="text-[11px] font-semibold uppercase tracking-wider text-foreground-subtle mr-0.5">
                  {filter.label}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setActiveFilters((prev) => ({
                      ...prev,
                      [filter.id]: "all",
                    }));
                    table.setPageIndex(0);
                  }}
                  className={cn(
                    "rounded-full px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer",
                    currentVal === "all"
                      ? "bg-primary text-primary-foreground"
                      : "bg-surface text-foreground-muted border border-border hover:text-foreground"
                  )}
                >
                  All
                </button>
                {filter.options.map((opt) => {
                  const active = currentVal === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => {
                        setActiveFilters((prev) => ({
                          ...prev,
                          [filter.id]: active ? "all" : opt.value,
                        }));
                        table.setPageIndex(0);
                      }}
                      className={cn(
                        "rounded-full px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer",
                        active
                          ? "bg-accent text-white"
                          : "bg-surface text-foreground-muted border border-border hover:text-foreground"
                      )}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            );
          })}
        </div>
      )}

      {/* Table / Loading / Empty State */}
      {isLoading ? (
        <TableSkeleton rows={initialPageSize} columns={columns.length} />
      ) : table.getRowModel().rows.length === 0 ? (
        <EmptyState
          title={emptyTitle}
          description={emptyDescription}
          action={
            hasActiveControls ? (
              <Button variant="outline" size="sm" onClick={handleReset}>
                <RotateCcw className="h-3.5 w-3.5" />
                Clear all filters
              </Button>
            ) : undefined
          }
        />
      ) : (
        <div className="overflow-hidden rounded-2xl border border-border bg-surface">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                {table.getHeaderGroups().map((headerGroup) => (
                  <tr
                    key={headerGroup.id}
                    className="border-b border-border bg-background/70"
                  >
                    {headerGroup.headers.map((header) => {
                      const canSort = header.column.getCanSort();
                      const sorted = header.column.getIsSorted();
                      return (
                        <th
                          key={header.id}
                          className="px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-foreground-muted whitespace-nowrap"
                        >
                          {header.isPlaceholder ? null : canSort ? (
                            <button
                              type="button"
                              onClick={header.column.getToggleSortingHandler()}
                              className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors cursor-pointer"
                            >
                              <table.FlexRender header={header} />
                              {sorted === "asc" ? (
                                <ArrowUp className="h-3 w-3 text-accent" />
                              ) : sorted === "desc" ? (
                                <ArrowDown className="h-3 w-3 text-accent" />
                              ) : (
                                <ArrowUpDown className="h-3 w-3 opacity-45" />
                              )}
                            </button>
                          ) : (
                            <table.FlexRender header={header} />
                          )}
                        </th>
                      );
                    })}
                  </tr>
                ))}
              </thead>

              <tbody className="divide-y divide-border">
                {table.getRowModel().rows.map((row) => (
                  <tr
                    key={row.id}
                    onClick={
                      onRowClick ? () => onRowClick(row.original) : undefined
                    }
                    className={cn(
                      "transition-colors hover:bg-surface-muted/45",
                      onRowClick && "cursor-pointer"
                    )}
                  >
                    {row.getAllCells().map((cell) => (
                      <td
                        key={cell.id}
                        className="px-4 py-3.5 align-middle whitespace-nowrap"
                      >
                        <table.FlexRender cell={cell} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination Footer */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-t border-border bg-background/50 px-4 py-3 text-xs text-foreground-muted">
            <div className="flex items-center gap-3">
              <span>
                Showing{" "}
                <strong className="font-semibold text-foreground">
                  {rangeStart}–{rangeEnd}
                </strong>{" "}
                of{" "}
                <strong className="font-semibold text-foreground">
                  {totalFiltered}
                </strong>
              </span>

              <select
                aria-label="Rows per page"
                value={pageSize}
                onChange={(e) => table.setPageSize(Number(e.target.value))}
                className="h-7 rounded-lg border border-border bg-surface px-2 text-xs text-foreground focus:border-accent focus:outline-none cursor-pointer"
              >
                {[5, 6, 10, 25].map((size) => (
                  <option key={size} value={size}>
                    {size} / page
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-1.5">
              <Button
                variant="outline"
                size="sm"
                onClick={() => table.previousPage()}
                disabled={!table.getCanPreviousPage()}
                className="h-7 px-2.5"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
                Prev
              </Button>
              <span className="px-2 font-mono text-[11px] text-foreground">
                {pageIndex + 1} / {Math.max(table.getPageCount(), 1)}
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => table.nextPage()}
                disabled={!table.getCanNextPage()}
                className="h-7 px-2.5"
              >
                Next
                <ChevronRight className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
