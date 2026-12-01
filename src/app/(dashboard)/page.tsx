import Link from "next/link";
import {
  ArrowUpRight,
  CheckCircle2,
  CircleDashed,
  LogIn,
  Palette,
  ScanBarcode,
  Shirt,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { SAMPLE_LOW_STOCK_ALERTS } from "@/lib/navigation";

const COLOR_SWATCHES = [
  { name: "Canvas Ivory", token: "--background", hex: "#FAF8F5", className: "bg-background border border-border" },
  { name: "Pure Surface", token: "--surface", hex: "#FFFFFF", className: "bg-surface border border-border" },
  { name: "Espresso Ink", token: "--primary", hex: "#1C1917", className: "bg-primary" },
  { name: "Terracotta", token: "--accent", hex: "#B4533C", className: "bg-accent" },
  { name: "In Stock", token: "--status-in-stock-fg", hex: "#15803D", className: "bg-in-stock-fg" },
  { name: "Low Stock", token: "--status-low-stock-fg", hex: "#B45309", className: "bg-low-stock-fg" },
  { name: "Out of Stock", token: "--status-out-stock-fg", hex: "#BE123C", className: "bg-out-stock-fg" },
];

const PHASES = [
  { phase: "Phase 1", title: "Design System & App Shell", status: "done" as const },
  { phase: "Phase 2", title: "Core Reusable UI Primitives", status: "next" as const },
  { phase: "Phase 3", title: "Inventory & Size × Color Matrix", status: "upcoming" as const },
  { phase: "Phase 4", title: "POS Billing Terminal & Receipt", status: "upcoming" as const },
  { phase: "Phase 5", title: "Orders, Exchanges, CRM & Suppliers", status: "upcoming" as const },
  { phase: "Phase 6", title: "Analytics Dashboard & Reports", status: "upcoming" as const },
];

export default function DashboardOverviewPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-6">
      {/* Welcome / Phase 1 Hero Banner */}
      <section className="relative overflow-hidden rounded-2xl border border-border bg-surface p-6 sm:p-8 shadow-[0_1px_2px_rgba(28,25,23,0.04)]">
        <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent-soft blur-2xl opacity-80" />
        <div className="relative z-10 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-2 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="inStock" dot>
                Phase 1 Ready
              </Badge>
              <Badge variant="neutral">Colombo Flagship</Badge>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-foreground">
              Anjalee Cloth Shop Workspace
            </h2>
            <p className="text-sm text-foreground-muted leading-relaxed">
              Your foundational design system, role-aware authentication,
              collapsible boutique sidebar, mobile drawer, low-stock alert
              popover, and <span className="font-mono text-xs text-foreground">Ctrl+K</span>{" "}
              command search are live. Try switching roles from the top-right
              profile menu or launching the POS shell.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <Link href="/pos">
              <Button variant="accent" size="md">
                <ScanBarcode className="h-4 w-4" />
                Launch POS Shell
              </Button>
            </Link>
            <Link href="/login">
              <Button variant="outline" size="md">
                <LogIn className="h-4 w-4" />
                View Login UI
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Main Grid */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Design Tokens Showcase */}
        <Card className="lg:col-span-7">
          <CardHeader>
            <div>
              <CardTitle className="flex items-center gap-2">
                <Palette className="h-4 w-4 text-accent" />
                Boutique Design System Tokens
              </CardTitle>
              <CardDescription>
                Warm neutral retail surfaces paired with terracotta accents and
                garment stock status semantics
              </CardDescription>
            </div>
            <Badge variant="accent">Tailwind v4</Badge>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Color Swatches */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {COLOR_SWATCHES.map((swatch) => (
                <div
                  key={swatch.name}
                  className="rounded-xl border border-border bg-background/60 p-2.5 space-y-2"
                >
                  <div className={`h-10 w-full rounded-lg ${swatch.className}`} />
                  <div>
                    <p className="text-xs font-semibold text-foreground leading-tight">
                      {swatch.name}
                    </p>
                    <p className="font-mono text-[10px] text-foreground-subtle mt-0.5">
                      {swatch.hex}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Stock Badges & Button System */}
            <div className="grid gap-4 sm:grid-cols-2 border-t border-border pt-4">
              <div className="space-y-2.5">
                <p className="text-xs font-semibold uppercase tracking-wider text-foreground-muted">
                  Stock Status Badges
                </p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="inStock" dot>
                    In Stock (24)
                  </Badge>
                  <Badge variant="lowStock" dot>
                    Low Stock (2)
                  </Badge>
                  <Badge variant="outOfStock" dot>
                    Out of Stock
                  </Badge>
                  <Badge variant="accent">New Arrival</Badge>
                  <Badge variant="neutral">Linen</Badge>
                </div>
              </div>

              <div className="space-y-2.5">
                <p className="text-xs font-semibold uppercase tracking-wider text-foreground-muted">
                  Action Primitives
                </p>
                <div className="flex flex-wrap gap-2">
                  <Button variant="primary" size="sm">
                    Primary
                  </Button>
                  <Button variant="accent" size="sm">
                    POS Accent
                  </Button>
                  <Button variant="outline" size="sm">
                    Outline
                  </Button>
                  <Button variant="secondary" size="sm">
                    Muted
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Build Progress Checklist */}
        <Card className="lg:col-span-5">
          <CardHeader>
            <div>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-accent" />
                UI Creation Roadmap
              </CardTitle>
              <CardDescription>
                Phased rollout of the Anjalee frontend architecture
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2.5">
              {PHASES.map((item) => (
                <li
                  key={item.phase}
                  className="flex items-center justify-between gap-3 rounded-xl border border-border bg-background/50 px-3.5 py-2.5"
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
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-foreground truncate">
                        {item.phase}: {item.title}
                      </p>
                    </div>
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

      {/* Low Stock Watchlist Preview */}
      <Card>
        <CardHeader>
          <div>
            <CardTitle className="flex items-center gap-2">
              <Shirt className="h-4 w-4 text-accent" />
              Variant Reorder Watchlist (Shell Preview)
            </CardTitle>
            <CardDescription>
              Synced with the topbar notification bell — full editable inventory
              lands in Phase 3
            </CardDescription>
          </div>
          <Link href="/inventory">
            <Button variant="outline" size="sm">
              Inventory
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Button>
          </Link>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-border text-xs uppercase tracking-wider text-foreground-subtle">
                  <th className="pb-2.5 font-medium">SKU</th>
                  <th className="pb-2.5 font-medium">Garment</th>
                  <th className="pb-2.5 font-medium">Size &amp; Color</th>
                  <th className="pb-2.5 font-medium text-right">Remaining</th>
                  <th className="pb-2.5 font-medium text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {SAMPLE_LOW_STOCK_ALERTS.map((row) => (
                  <tr key={row.id} className="hover:bg-surface-muted/40">
                    <td className="py-3 pr-4 font-mono text-xs text-foreground-muted">
                      {row.sku}
                    </td>
                    <td className="py-3 pr-4 font-medium text-foreground">
                      {row.productName}
                    </td>
                    <td className="py-3 pr-4 text-xs text-foreground-muted">
                      {row.variant}
                    </td>
                    <td className="py-3 pr-4 text-right font-mono text-xs text-foreground">
                      {row.remaining} / {row.threshold}
                    </td>
                    <td className="py-3 text-right">
                      <Badge
                        variant={row.status === "out" ? "outOfStock" : "lowStock"}
                        dot
                      >
                        {row.status === "out" ? "Out of Stock" : "Low Stock"}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

