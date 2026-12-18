"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  AlertTriangle,
  Bell,
  Check,
  ChevronDown,
  LogOut,
  Menu,
  ScanBarcode,
  Search,
  ShieldCheck,
  UserCheck,
  Package,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";
import { SAMPLE_LOW_STOCK_ALERTS } from "@/lib/navigation";
import { DEMO_STAFF, useAuthStore, type UserRole } from "@/store/use-auth-store";
import { useUIStore } from "@/store/use-ui-store";
import { cn } from "@/lib/utils";

const ROUTE_TITLES: Record<string, { title: string; subtitle: string }> = {
  "/": {
    title: "Store Overview",
    subtitle: "Live KPIs, Catalog Table & Size × Color Matrix",
  },
  "/inventory": {
    title: "Garment Inventory",
    subtitle: "Size × Color matrices, SKUs & reorder alerts",
  },
  "/orders": {
    title: "Orders & Exchanges",
    subtitle: "COD dispatch orders, invoices & status tracking",
  },
  "/orders/new": {
    title: "Add New Order",
    subtitle: "Create a COD delivery order with customer & dispatch details",
  },
  "/customers": {
    title: "Customers",
    subtitle: "Purchase history, loyalty tiers & notes",
  },
  "/suppliers": {
    title: "Suppliers & Purchase Orders",
    subtitle: "Restocking batches & vendor balances",
  },
  "/reports": {
    title: "Reports & Analytics",
    subtitle: "Daily register closing, margins & dead stock",
  },
  "/settings": {
    title: "Store Settings",
    subtitle: "Shop profile, receipt template, tax & staff roles",
  },
};

export function Topbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, loginAsRole, logout } = useAuthStore();
  const { setMobileDrawerOpen, setCommandOpen } = useUIStore();

  const [alertsOpen, setAlertsOpen] = React.useState(false);
  const [profileOpen, setProfileOpen] = React.useState(false);

  const alertsRef = React.useRef<HTMLDivElement>(null);
  const profileRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        alertsRef.current &&
        !alertsRef.current.contains(event.target as Node)
      ) {
        setAlertsOpen(false);
      }
      if (
        profileRef.current &&
        !profileRef.current.contains(event.target as Node)
      ) {
        setProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const routeMeta = ROUTE_TITLES[pathname] ?? {
    title: "Anjalee Workspace",
    subtitle: "Cloth Shop Management System",
  };

  const handleSignOut = () => {
    setProfileOpen(false);
    logout();
    router.push("/login");
  };

  const handleRoleSwitch = (role: UserRole) => {
    loginAsRole(role);
    setProfileOpen(false);
  };

  return (
    <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between gap-3 border-b border-border bg-surface/90 px-4 sm:px-6 backdrop-blur-md">
      {/* Left: Mobile Menu + Page Title */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={() => setMobileDrawerOpen(true)}
          aria-label="Open navigation menu"
          className="inline-flex lg:hidden h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface text-foreground hover:bg-surface-muted cursor-pointer"
        >
          <Menu className="h-4 w-4" />
        </button>

        <div className="min-w-0">
          <h1 className="text-base sm:text-lg font-semibold tracking-tight text-foreground truncate leading-tight">
            {routeMeta.title}
          </h1>
          <p className="hidden md:block text-xs text-foreground-muted truncate">
            {routeMeta.subtitle}
          </p>
        </div>
      </div>

      {/* Center / Right Controls */}
      <div className="flex items-center gap-2 sm:gap-2.5">
        {/* Global Command Search Trigger */}
        <button
          type="button"
          onClick={() => setCommandOpen(true)}
          className="flex items-center gap-2.5 h-9 rounded-xl border border-border bg-background/80 px-3 text-sm text-foreground-muted hover:border-border-strong hover:text-foreground transition-colors cursor-pointer sm:w-64 lg:w-72"
        >
          <Search className="h-4 w-4 shrink-0 text-foreground-subtle" />
          <span className="hidden sm:inline flex-1 text-left text-xs truncate">
            Search SKU, customer, invoice...
          </span>
          <kbd className="hidden sm:inline-flex items-center gap-0.5 rounded-md border border-border bg-surface px-1.5 py-0.5 font-mono text-[10px] text-foreground-subtle">
            Ctrl K
          </kbd>
        </button>

        {/* Quick Open POS Button */}
        <Link href="/pos">
          <Button variant="accent" size="sm" className="h-9 px-3 sm:px-3.5 rounded-xl">
            <ScanBarcode className="h-4 w-4" />
            <span className="hidden sm:inline">Open POS</span>
          </Button>
        </Link>

        {/* Low-Stock Notification Bell */}
        <div className="relative" ref={alertsRef}>
          <button
            type="button"
            onClick={() => {
              setAlertsOpen((prev) => !prev);
              setProfileOpen(false);
            }}
            aria-label="Low stock alerts"
            className={cn(
              "relative flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-surface text-foreground-muted hover:bg-surface-muted hover:text-foreground transition-colors cursor-pointer",
              alertsOpen && "bg-surface-muted text-foreground border-border-strong"
            )}
          >
            <Bell className="h-4 w-4" />
            <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-accent px-1 text-[10px] font-semibold text-white">
              {SAMPLE_LOW_STOCK_ALERTS.length}
            </span>
          </button>

          {alertsOpen && (
            <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded-2xl border border-border bg-surface shadow-xl overflow-hidden z-50">
              <div className="flex items-center justify-between border-b border-border px-4 py-3">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 text-low-stock-fg" />
                  <span className="text-sm font-semibold text-foreground">
                    Stock Alerts
                  </span>
                </div>
                <Badge variant="lowStock">
                  {SAMPLE_LOW_STOCK_ALERTS.length} variants
                </Badge>
              </div>

              <div className="divide-y divide-border max-h-80 overflow-y-auto">
                {SAMPLE_LOW_STOCK_ALERTS.map((alert) => (
                  <Link
                    key={alert.id}
                    href="/inventory"
                    onClick={() => setAlertsOpen(false)}
                    className="flex items-start justify-between gap-3 px-4 py-3 hover:bg-surface-muted/60 transition-colors"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-foreground truncate">
                        {alert.productName}
                      </p>
                      <p className="text-[11px] text-foreground-muted mt-0.5">
                        {alert.variant}
                      </p>
                      <p className="font-mono text-[10px] text-foreground-subtle mt-1">
                        {alert.sku}
                      </p>
                    </div>
                    <Badge
                      variant={alert.status === "out" ? "outOfStock" : "lowStock"}
                      dot
                      className="shrink-0"
                    >
                      {alert.remaining === 0 ? "Out" : `${alert.remaining} left`}
                    </Badge>
                  </Link>
                ))}
              </div>

              <div className="border-t border-border bg-background/60 px-4 py-2.5 flex items-center justify-between">
                <span className="text-[11px] text-foreground-muted">
                  Reorder threshold active
                </span>
                <Link
                  href="/inventory"
                  onClick={() => setAlertsOpen(false)}
                  className="text-xs font-semibold text-accent hover:underline"
                >
                  Open Inventory →
                </Link>
              </div>
            </div>
          )}
        </div>

        {/* User Profile Dropdown */}
        <div className="relative" ref={profileRef}>
          <button
            type="button"
            onClick={() => {
              setProfileOpen((prev) => !prev);
              setAlertsOpen(false);
            }}
            className="flex items-center gap-2 rounded-xl border border-border bg-surface py-1 pl-1.5 pr-2.5 hover:bg-surface-muted transition-colors cursor-pointer"
          >
            <Avatar name={user?.name ?? "Anjalee Perera"} size="sm" />
            <div className="hidden md:block text-left leading-tight">
              <p className="text-xs font-semibold text-foreground max-w-[120px] truncate">
                {user?.name ?? "Anjalee Perera"}
              </p>
              <p className="text-[10px] text-foreground-muted">
                {user?.roleLabel ?? "Store Admin"}
              </p>
            </div>
            <ChevronDown className="h-3.5 w-3.5 text-foreground-subtle" />
          </button>

          {profileOpen && (
            <div className="absolute right-0 mt-2 w-64 rounded-2xl border border-border bg-surface shadow-xl overflow-hidden z-50">
              <div className="border-b border-border px-4 py-3">
                <p className="text-sm font-semibold text-foreground truncate">
                  {user?.name ?? "Anjalee Perera"}
                </p>
                <p className="text-xs text-foreground-muted truncate">
                  {user?.email ?? "anjalee@anjaleefashion.lk"}
                </p>
                <div className="mt-2 flex items-center gap-1.5">
                  <Badge variant="accent">{user?.roleLabel ?? "Store Admin"}</Badge>
                  <Badge variant="neutral">{user?.branch ?? "Colombo"}</Badge>
                </div>
              </div>

              <div className="p-2 border-b border-border">
                <p className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-foreground-subtle">
                  Preview Role View
                </p>
                {(
                  [
                    { role: "admin", icon: ShieldCheck },
                    { role: "cashier", icon: UserCheck },
                    { role: "inventory_manager", icon: Package },
                  ] as const
                ).map(({ role, icon: Icon }) => {
                  const preset = DEMO_STAFF[role];
                  const active = user?.role === role;
                  return (
                    <button
                      key={role}
                      type="button"
                      onClick={() => handleRoleSwitch(role)}
                      className={cn(
                        "flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-xs transition-colors cursor-pointer",
                        active
                          ? "bg-accent-soft text-accent font-semibold"
                          : "text-foreground hover:bg-surface-muted"
                      )}
                    >
                      <span className="flex items-center gap-2">
                        <Icon className="h-3.5 w-3.5" />
                        {preset.roleLabel}
                      </span>
                      {active && <Check className="h-3.5 w-3.5" />}
                    </button>
                  );
                })}
              </div>

              <div className="p-2">
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-xs font-medium text-out-stock-fg hover:bg-out-stock-bg transition-colors cursor-pointer"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  Sign out to Login Screen
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

