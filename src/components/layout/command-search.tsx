"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  ReceiptText,
  ScanBarcode,
  Search,
  Shirt,
  Users,
  X,
} from "lucide-react";
import { QUICK_SEARCH_ITEMS, type QuickSearchItem } from "@/lib/navigation";
import { useUIStore } from "@/store/use-ui-store";
import { cn } from "@/lib/utils";

const CATEGORY_ICONS: Record<QuickSearchItem["category"], React.ElementType> = {
  SKU: Shirt,
  Invoice: ReceiptText,
  Customer: Users,
  Navigation: ScanBarcode,
};

function CommandSearchDialog({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const [query, setQuery] = React.useState("");
  const [activeIndex, setActiveIndex] = React.useState(0);
  const inputRef = React.useRef<HTMLInputElement>(null);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return QUICK_SEARCH_ITEMS;
    return QUICK_SEARCH_ITEMS.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
    );
  }, [query]);

  React.useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleSelect = React.useCallback(
    (item: QuickSearchItem) => {
      onClose();
      router.push(item.href);
    },
    [router, onClose]
  );

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length ? (prev + 1) % filtered.length : 0
        );
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === "Enter" && filtered[activeIndex]) {
        e.preventDefault();
        handleSelect(filtered[activeIndex]);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [filtered, activeIndex, handleSelect, onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/45 px-4 pt-[12vh] backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Global quick search"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-border bg-surface shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Header */}
        <div className="flex items-center gap-3 border-b border-border px-4 py-3.5">
          <Search className="h-4 w-4 text-foreground-subtle shrink-0" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder="Search garment SKU, customer phone, invoice ID, or screen..."
            className="flex-1 bg-transparent text-sm text-foreground placeholder:text-foreground-subtle focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="flex h-7 w-7 items-center justify-center rounded-lg text-foreground-subtle hover:bg-surface-muted hover:text-foreground cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Results */}
        <div className="max-h-96 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="py-10 text-center">
              <p className="text-sm font-medium text-foreground">
                No matching records found
              </p>
              <p className="text-xs text-foreground-muted mt-1">
                Try searching by SKU (e.g. ANJ-LIN), customer name, or invoice ID.
              </p>
            </div>
          ) : (
            <ul className="space-y-0.5">
              {filtered.map((item, idx) => {
                const Icon = CATEGORY_ICONS[item.category];
                const isSelected = idx === activeIndex;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => handleSelect(item)}
                      className={cn(
                        "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors cursor-pointer",
                        isSelected
                          ? "bg-accent-soft/80 text-foreground"
                          : "hover:bg-surface-muted/70 text-foreground"
                      )}
                    >
                      <div
                        className={cn(
                          "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border",
                          isSelected
                            ? "border-accent/25 bg-surface text-accent"
                            : "border-border bg-background text-foreground-muted"
                        )}
                      >
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium truncate">
                            {item.title}
                          </span>
                          <span className="rounded bg-surface-muted px-1.5 py-0.5 text-[10px] font-medium text-foreground-muted">
                            {item.category}
                          </span>
                        </div>
                        <p className="text-xs text-foreground-muted truncate mt-0.5">
                          {item.subtitle}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="font-mono text-xs text-foreground-muted">
                          {item.meta}
                        </span>
                        <ArrowRight
                          className={cn(
                            "h-3.5 w-3.5 transition-opacity",
                            isSelected ? "opacity-100 text-accent" : "opacity-0"
                          )}
                        />
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Footer Hints */}
        <div className="flex items-center justify-between border-t border-border bg-background/70 px-4 py-2 text-[11px] text-foreground-muted">
          <div className="flex items-center gap-3">
            <span>
              <kbd className="rounded border border-border bg-surface px-1 py-0.5 font-mono text-[10px]">
                ↑↓
              </kbd>{" "}
              navigate
            </span>
            <span>
              <kbd className="rounded border border-border bg-surface px-1 py-0.5 font-mono text-[10px]">
                Enter
              </kbd>{" "}
              open
            </span>
          </div>
          <span>
            <kbd className="rounded border border-border bg-surface px-1 py-0.5 font-mono text-[10px]">
              Esc
            </kbd>{" "}
            close
          </span>
        </div>
      </div>
    </div>
  );
}

export function CommandSearch() {
  const { commandOpen, setCommandOpen } = useUIStore();

  if (!commandOpen) return null;

  return <CommandSearchDialog onClose={() => setCommandOpen(false)} />;
}
