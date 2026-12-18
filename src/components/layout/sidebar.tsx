"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  ChevronLeft,
  ChevronRight,
  LayoutDashboard,
  PackagePlus,
  ReceiptText,
  ScanBarcode,
  Settings,
  Shirt,
  Store,
  Truck,
  Users,
  X,
} from "lucide-react";
import { NAV_GROUPS, type NavIconName } from "@/lib/navigation";
import { useAuthStore } from "@/store/use-auth-store";
import { useUIStore } from "@/store/use-ui-store";
import { cn } from "@/lib/utils";

const ICON_MAP: Record<NavIconName, React.ElementType> = {
  LayoutDashboard,
  ScanBarcode,
  Shirt,
  PackagePlus,
  ReceiptText,
  Users,
  Truck,
  BarChart3,
  Settings,
};

function SidebarContent({
  collapsed,
  onNavigate,
}: {
  collapsed: boolean;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  const user = useAuthStore((state) => state.user);
  const role = user?.role ?? "admin";

  const allHrefs = React.useMemo(
    () => NAV_GROUPS.flatMap((group) => group.items.map((item) => item.href)),
    []
  );

  return (
    <div className="flex h-full flex-col bg-sidebar text-sidebar-fg select-none">
      {/* Brand Header */}
      <div
        className={cn(
          "flex h-16 shrink-0 items-center border-b border-sidebar-border px-4",
          collapsed ? "justify-center px-2" : "justify-between"
        )}
      >
        <Link
          href="/"
          onClick={onNavigate}
          className="flex items-center gap-3 min-w-0 group"
        >
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sidebar-accent text-white shadow-xs transition-transform group-hover:scale-[1.03]">
            <Store className="h-4 w-4" />
          </div>
          {!collapsed && (
            <div className="min-w-0">
              <p className="font-display text-xl font-semibold tracking-tight text-sidebar-fg leading-none truncate">
                Anjalee
              </p>
              <p className="text-[10px] uppercase tracking-[0.2em] text-sidebar-muted mt-1 truncate">
                Cloth Shop OS
              </p>
            </div>
          )}
        </Link>
      </div>

      {/* Navigation Groups */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
        {NAV_GROUPS.map((group) => {
          const visibleItems = group.items.filter((item) =>
            item.roles.includes(role)
          );
          if (visibleItems.length === 0) return null;

          return (
            <div key={group.title} className="space-y-1">
              {!collapsed ? (
                <p className="px-2.5 pb-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-sidebar-muted/80">
                  {group.title}
                </p>
              ) : (
                <div className="mx-auto my-2 h-px w-6 bg-sidebar-border" />
              )}

              {visibleItems.map((item) => {
                const Icon = ICON_MAP[item.icon];
                const hasMoreSpecificMatch = allHrefs.some(
                  (href) =>
                    href !== item.href &&
                    href.startsWith(`${item.href}/`) &&
                    (pathname === href || pathname.startsWith(`${href}/`))
                );
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : !hasMoreSpecificMatch &&
                      (pathname === item.href ||
                        pathname.startsWith(`${item.href}/`));

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={onNavigate}
                    title={collapsed ? item.label : undefined}
                    className={cn(
                      "group relative flex items-center rounded-xl text-sm font-medium transition-all duration-150",
                      collapsed
                        ? "h-10 w-10 mx-auto justify-center"
                        : "gap-3 px-3 py-2.5",
                      isActive
                        ? "bg-sidebar-active text-sidebar-fg font-semibold shadow-[inset_0_0_0_1px_rgba(124,58,237,0.16)]"
                        : "text-sidebar-muted hover:bg-sidebar-hover hover:text-sidebar-fg"
                    )}
                  >
                    {isActive && !collapsed && (
                      <span className="absolute left-0 top-2 bottom-2 w-1 rounded-r-full bg-sidebar-accent" />
                    )}
                    <Icon
                      className={cn(
                        "h-[18px] w-[18px] shrink-0 transition-colors",
                        isActive
                          ? "text-sidebar-accent"
                          : "text-sidebar-muted group-hover:text-sidebar-fg"
                      )}
                    />
                    {!collapsed && (
                      <>
                        <span className="flex-1 truncate">{item.label}</span>
                        {item.badge && (
                          <span
                            className={cn(
                              "rounded-md px-1.5 py-0.5 text-[10px] font-mono font-medium",
                              item.href === "/inventory"
                                ? "bg-low-stock-bg text-low-stock-fg border border-low-stock-border"
                                : "bg-white/70 text-sidebar-muted border border-sidebar-border"
                            )}
                          >
                            {item.badge}
                          </span>
                        )}
                      </>
                    )}
                  </Link>
                );
              })}
            </div>
          );
        })}
      </nav>

      {/* Branch Status Footer */}
      <div className="shrink-0 border-t border-sidebar-border p-3">
        {collapsed ? (
          <div
            title={user?.branch ?? "Colombo Flagship"}
            className="mx-auto flex h-9 w-9 items-center justify-center rounded-xl bg-white/75 border border-sidebar-border"
          >
            <span className="h-2 w-2 rounded-full bg-in-stock-fg" />
          </div>
        ) : (
          <div className="rounded-xl bg-white/75 border border-sidebar-border px-3 py-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold text-sidebar-fg truncate">
                {user?.branch ?? "Colombo Flagship"}
              </span>
              <span className="inline-flex items-center gap-1 text-[10px] font-medium text-in-stock-fg">
                <span className="h-1.5 w-1.5 rounded-full bg-in-stock-fg" />
                Live
              </span>
            </div>
            <p className="text-[11px] text-sidebar-muted mt-0.5 truncate">
              Shift open · Counter #01
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export function Sidebar() {
  const { sidebarCollapsed, toggleSidebar, mobileDrawerOpen, setMobileDrawerOpen } =
    useUIStore();

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className={cn(
          "relative hidden lg:flex flex-col shrink-0 border-r border-sidebar-border transition-[width] duration-200 ease-out",
          sidebarCollapsed ? "w-[74px]" : "w-[260px]"
        )}
      >
        <SidebarContent collapsed={sidebarCollapsed} />

        {/* Desktop Collapse Toggle */}
        <button
          type="button"
          onClick={toggleSidebar}
          aria-label={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          className="absolute -right-3 top-20 z-20 flex h-6 w-6 items-center justify-center rounded-full border border-border bg-surface text-foreground-muted shadow-sm hover:text-foreground hover:border-border-strong transition-colors cursor-pointer"
        >
          {sidebarCollapsed ? (
            <ChevronRight className="h-3.5 w-3.5" />
          ) : (
            <ChevronLeft className="h-3.5 w-3.5" />
          )}
        </button>
      </aside>

      {/* Mobile Drawer Overlay */}
      {mobileDrawerOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-[1px]"
            onClick={() => setMobileDrawerOpen(false)}
          />
          <div className="relative z-10 flex w-[272px] max-w-[85vw] flex-col shadow-2xl">
            <button
              type="button"
              onClick={() => setMobileDrawerOpen(false)}
              aria-label="Close navigation menu"
              className="absolute right-3 top-4 z-20 flex h-8 w-8 items-center justify-center rounded-lg text-sidebar-muted hover:bg-sidebar-hover hover:text-sidebar-fg cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
            <SidebarContent
              collapsed={false}
              onNavigate={() => setMobileDrawerOpen(false)}
            />
          </div>
        </div>
      )}
    </>
  );
}

