"use client";

import * as React from "react";
import { Layers, Plus, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn, formatCurrency } from "@/lib/utils";

export interface VariantColorOption {
  name: string;
  code: string;
  hex: string;
}

export interface VariantCellData {
  key: string;
  size: string;
  color: string;
  colorCode: string;
  colorHex: string;
  sku: string;
  stock: number;
  price: number;
}

export const PRESET_SIZES_APPAREL = ["XS", "S", "M", "L", "XL", "XXL"];
export const PRESET_SIZES_WAIST = ["28", "30", "32", "34", "36"];

export const PRESET_COLORS: VariantColorOption[] = [
  { name: "Ivory", code: "IVO", hex: "#F5F0E6" },
  { name: "Obsidian", code: "OBS", hex: "#1C1917" },
  { name: "Terracotta", code: "TER", hex: "#B4533C" },
  { name: "Sage", code: "SAG", hex: "#6D8B74" },
  { name: "Indigo", code: "IND", hex: "#2E4057" },
  { name: "Sand", code: "SND", hex: "#D8C3A5" },
  { name: "Burgundy", code: "BRG", hex: "#7A263A" },
];

export function buildVariantKey(size: string, colorName: string) {
  return `${size}::${colorName}`;
}

export function buildSku(prefix: string, size: string, colorCode: string) {
  return `${prefix.toUpperCase()}-${size.toUpperCase()}-${colorCode.toUpperCase()}`;
}

export interface VariantMatrixProps {
  skuPrefix: string;
  basePrice: number;
  lowStockThreshold?: number;
  selectedSizes: string[];
  selectedColors: VariantColorOption[];
  cells: Record<string, VariantCellData>;
  onSizesChange: (sizes: string[]) => void;
  onColorsChange: (colors: VariantColorOption[]) => void;
  onCellsChange: (cells: Record<string, VariantCellData>) => void;
  readOnly?: boolean;
}

export function VariantMatrix({
  skuPrefix,
  basePrice,
  lowStockThreshold = 4,
  selectedSizes,
  selectedColors,
  cells,
  onSizesChange,
  onColorsChange,
  onCellsChange,
  readOnly = false,
}: VariantMatrixProps) {
  const [sizeMode, setSizeMode] = React.useState<"apparel" | "waist">("apparel");
  const [bulkStock, setBulkStock] = React.useState("8");
  const [showPrices, setShowPrices] = React.useState(false);

  const availableSizes =
    sizeMode === "apparel" ? PRESET_SIZES_APPAREL : PRESET_SIZES_WAIST;

  const ensureCell = React.useCallback(
    (size: string, color: VariantColorOption): VariantCellData => {
      const key = buildVariantKey(size, color.name);
      const existing = cells[key];
      if (existing) {
        return {
          ...existing,
          sku: buildSku(skuPrefix, size, color.code),
        };
      }
      return {
        key,
        size,
        color: color.name,
        colorCode: color.code,
        colorHex: color.hex,
        sku: buildSku(skuPrefix, size, color.code),
        stock: 0,
        price: basePrice,
      };
    },
    [cells, skuPrefix, basePrice]
  );

  const toggleSize = (size: string) => {
    if (readOnly) return;
    if (selectedSizes.includes(size)) {
      if (selectedSizes.length === 1) return;
      onSizesChange(selectedSizes.filter((s) => s !== size));
    } else {
      onSizesChange([...selectedSizes, size]);
    }
  };

  const toggleColor = (color: VariantColorOption) => {
    if (readOnly) return;
    const exists = selectedColors.some((c) => c.name === color.name);
    if (exists) {
      if (selectedColors.length === 1) return;
      onColorsChange(selectedColors.filter((c) => c.name !== color.name));
    } else {
      onColorsChange([...selectedColors, color]);
    }
  };

  const updateCell = (
    size: string,
    color: VariantColorOption,
    patch: Partial<Pick<VariantCellData, "stock" | "price">>
  ) => {
    if (readOnly) return;
    const current = ensureCell(size, color);
    const updated: VariantCellData = {
      ...current,
      ...patch,
      stock: Math.max(0, patch.stock ?? current.stock),
      price: Math.max(0, patch.price ?? current.price),
    };
    onCellsChange({
      ...cells,
      [current.key]: updated,
    });
  };

  const handleBulkFill = () => {
    if (readOnly) return;
    const qty = Math.max(0, Number.parseInt(bulkStock, 10) || 0);
    const next = { ...cells };
    for (const color of selectedColors) {
      for (const size of selectedSizes) {
        const current = ensureCell(size, color);
        next[current.key] = { ...current, stock: qty };
      }
    }
    onCellsChange(next);
  };

  // Live summary metrics
  const summary = React.useMemo(() => {
    let totalVariants = 0;
    let totalUnits = 0;
    let lowCount = 0;
    let outCount = 0;

    for (const color of selectedColors) {
      for (const size of selectedSizes) {
        totalVariants += 1;
        const cell = ensureCell(size, color);
        totalUnits += cell.stock;
        if (cell.stock === 0) outCount += 1;
        else if (cell.stock <= lowStockThreshold) lowCount += 1;
      }
    }
    return { totalVariants, totalUnits, lowCount, outCount };
  }, [selectedColors, selectedSizes, ensureCell, lowStockThreshold]);

  return (
    <div className="space-y-4">
      {/* Selector Controls */}
      {!readOnly && (
        <div className="grid gap-4 rounded-2xl border border-border bg-background/60 p-4 lg:grid-cols-2">
          {/* Sizes */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-foreground-muted">
                Sizes ({selectedSizes.length})
              </span>
              <div className="inline-flex rounded-lg border border-border bg-surface p-0.5 text-[11px]">
                <button
                  type="button"
                  onClick={() => setSizeMode("apparel")}
                  className={cn(
                    "rounded-md px-2 py-0.5 font-medium transition-colors cursor-pointer",
                    sizeMode === "apparel"
                      ? "bg-primary text-primary-foreground"
                      : "text-foreground-muted hover:text-foreground"
                  )}
                >
                  XS–XXL
                </button>
                <button
                  type="button"
                  onClick={() => setSizeMode("waist")}
                  className={cn(
                    "rounded-md px-2 py-0.5 font-medium transition-colors cursor-pointer",
                    sizeMode === "waist"
                      ? "bg-primary text-primary-foreground"
                      : "text-foreground-muted hover:text-foreground"
                  )}
                >
                  Waist 28–36
                </button>
              </div>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {availableSizes.map((size) => {
                const active = selectedSizes.includes(size);
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => toggleSize(size)}
                    className={cn(
                      "h-8 min-w-11 rounded-lg border px-2.5 text-xs font-semibold transition-all cursor-pointer",
                      active
                        ? "border-primary bg-primary text-primary-foreground shadow-xs"
                        : "border-border bg-surface text-foreground-muted hover:border-border-strong hover:text-foreground"
                    )}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Colors */}
          <div className="space-y-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-foreground-muted block">
              Colors ({selectedColors.length})
            </span>
            <div className="flex flex-wrap gap-1.5">
              {PRESET_COLORS.map((color) => {
                const active = selectedColors.some((c) => c.name === color.name);
                return (
                  <button
                    key={color.name}
                    type="button"
                    onClick={() => toggleColor(color)}
                    className={cn(
                      "inline-flex h-8 items-center gap-2 rounded-lg border px-2.5 text-xs font-medium transition-all cursor-pointer",
                      active
                        ? "border-accent bg-accent-soft text-accent"
                        : "border-border bg-surface text-foreground-muted hover:border-border-strong hover:text-foreground"
                    )}
                  >
                    <span
                      className="h-3.5 w-3.5 rounded-full border border-black/15 shrink-0"
                      style={{ backgroundColor: color.hex }}
                    />
                    {color.name}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Summary & Bulk Fill Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="neutral">
            <Layers className="h-3 w-3" />
            {summary.totalVariants} variants
          </Badge>
          <Badge variant="inStock" dot>
            {summary.totalUnits} total units
          </Badge>
          {summary.lowCount > 0 && (
            <Badge variant="lowStock" dot>
              {summary.lowCount} low
            </Badge>
          )}
          {summary.outCount > 0 && (
            <Badge variant="outOfStock" dot>
              {summary.outCount} out
            </Badge>
          )}
        </div>

        {!readOnly && (
          <div className="flex flex-wrap items-center gap-2">
            <label className="inline-flex items-center gap-1.5 text-xs text-foreground-muted cursor-pointer select-none">
              <input
                type="checkbox"
                checked={showPrices}
                onChange={(e) => setShowPrices(e.target.checked)}
                className="h-3.5 w-3.5 rounded accent-accent"
              />
              Price overrides
            </label>

            <div className="flex items-center gap-1.5 rounded-xl border border-border bg-surface p-1">
              <input
                type="number"
                min={0}
                value={bulkStock}
                onChange={(e) => setBulkStock(e.target.value)}
                aria-label="Bulk stock quantity"
                className="h-7 w-14 rounded-lg bg-background px-2 text-center font-mono text-xs text-foreground focus:outline-none"
              />
              <Button variant="secondary" size="sm" onClick={handleBulkFill} className="h-7 px-2.5 text-[11px]">
                <Sparkles className="h-3 w-3 text-accent" />
                Fill All
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Size × Color Matrix Table */}
      <div className="overflow-x-auto rounded-2xl border border-border bg-surface">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-border bg-background/70">
              <th className="sticky left-0 z-10 bg-background/95 px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-foreground-muted min-w-[140px]">
                Color / Size
              </th>
              {selectedSizes.map((size) => (
                <th
                  key={size}
                  className="px-3 py-3 text-center text-[11px] font-semibold uppercase tracking-wider text-foreground min-w-[136px]"
                >
                  Size {size}
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-border">
            {selectedColors.map((color) => (
              <tr key={color.name} className="hover:bg-background/30">
                {/* Color Row Header */}
                <td className="sticky left-0 z-10 bg-surface px-4 py-3 border-r border-border">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="h-5 w-5 rounded-full border border-black/15 shrink-0 shadow-2xs"
                      style={{ backgroundColor: color.hex }}
                    />
                    <div>
                      <p className="text-xs font-semibold text-foreground leading-tight">
                        {color.name}
                      </p>
                      <p className="font-mono text-[10px] text-foreground-subtle">
                        {color.code}
                      </p>
                    </div>
                  </div>
                </td>

                {/* Variant Cells */}
                {selectedSizes.map((size) => {
                  const cell = ensureCell(size, color);
                  const status =
                    cell.stock === 0
                      ? "out"
                      : cell.stock <= lowStockThreshold
                        ? "low"
                        : "in";

                  return (
                    <td key={size} className="p-2.5 align-top">
                      <div
                        className={cn(
                          "rounded-xl border p-2.5 space-y-2 transition-colors",
                          status === "in" &&
                            "border-in-stock-border/80 bg-in-stock-bg/35",
                          status === "low" &&
                            "border-low-stock-border bg-low-stock-bg/50",
                          status === "out" &&
                            "border-out-stock-border/90 bg-out-stock-bg/40"
                        )}
                      >
                        <div className="flex items-center justify-between gap-1.5">
                          <span className="font-mono text-[10px] text-foreground-muted truncate">
                            {cell.sku}
                          </span>
                          <span
                            className={cn(
                              "h-2 w-2 rounded-full shrink-0",
                              status === "in" && "bg-in-stock-fg",
                              status === "low" && "bg-low-stock-fg",
                              status === "out" && "bg-out-stock-fg"
                            )}
                          />
                        </div>

                        {readOnly ? (
                          <div className="flex items-baseline justify-between">
                            <span className="font-mono text-sm font-semibold text-foreground">
                              {cell.stock} pcs
                            </span>
                            <span className="font-mono text-[10px] text-foreground-muted">
                              {formatCurrency(cell.price)}
                            </span>
                          </div>
                        ) : (
                          <div className="space-y-1.5">
                            <div className="flex items-center gap-1">
                              <input
                                type="number"
                                min={0}
                                value={cell.stock}
                                aria-label={`Stock for ${color.name} size ${size}`}
                                onChange={(e) =>
                                  updateCell(size, color, {
                                    stock: Number.parseInt(e.target.value, 10) || 0,
                                  })
                                }
                                className="h-8 w-full rounded-lg border border-border bg-surface px-2 font-mono text-xs font-semibold text-foreground focus:border-accent focus:outline-none"
                              />
                              <button
                                type="button"
                                title="Add 1 unit"
                                onClick={() =>
                                  updateCell(size, color, {
                                    stock: cell.stock + 1,
                                  })
                                }
                                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-foreground-muted hover:text-foreground hover:bg-surface-muted cursor-pointer"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>

                            {showPrices && (
                              <input
                                type="number"
                                min={0}
                                step={50}
                                value={cell.price}
                                aria-label={`Price for ${color.name} size ${size}`}
                                onChange={(e) =>
                                  updateCell(size, color, {
                                    price: Number.parseInt(e.target.value, 10) || 0,
                                  })
                                }
                                className="h-7 w-full rounded-md border border-border bg-surface/90 px-2 font-mono text-[11px] text-foreground-muted focus:border-accent focus:text-foreground focus:outline-none"
                              />
                            )}
                          </div>
                        )}
                      </div>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

