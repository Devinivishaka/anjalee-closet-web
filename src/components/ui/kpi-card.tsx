import * as React from "react";
import { ArrowDownRight, ArrowUpRight, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

export interface KpiCardProps {
  title: string;
  value: string;
  delta?: string;
  trend?: "up" | "down" | "neutral";
  subtitle?: string;
  icon: React.ReactNode;
  tone?: "default" | "accent" | "warning" | "success";
  className?: string;
}

const iconToneClasses: Record<NonNullable<KpiCardProps["tone"]>, string> = {
  default: "bg-surface-muted text-foreground border-border",
  accent: "bg-accent-soft text-accent border-accent/20",
  warning: "bg-low-stock-bg text-low-stock-fg border-low-stock-border",
  success: "bg-in-stock-bg text-in-stock-fg border-in-stock-border",
};

const trendClasses: Record<NonNullable<KpiCardProps["trend"]>, string> = {
  up: "bg-in-stock-bg text-in-stock-fg border-in-stock-border",
  down: "bg-out-stock-bg text-out-stock-fg border-out-stock-border",
  neutral: "bg-surface-muted text-foreground-muted border-border",
};

export function KpiCard({
  title,
  value,
  delta,
  trend = "neutral",
  subtitle,
  icon,
  tone = "default",
  className,
}: KpiCardProps) {
  const TrendIcon =
    trend === "up"
      ? ArrowUpRight
      : trend === "down"
        ? ArrowDownRight
        : Minus;

  return (
    <div
      className={cn(
        "group relative rounded-2xl border border-border bg-surface p-5 shadow-[0_1px_2px_rgba(28,25,23,0.04)] transition-all duration-150 hover:border-border-strong hover:shadow-[0_4px_14px_rgba(28,25,23,0.06)]",
        className
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 space-y-1.5">
          <p className="text-xs font-medium text-foreground-muted truncate">
            {title}
          </p>
          <p className="text-2xl font-semibold tracking-tight text-foreground font-mono">
            {value}
          </p>
        </div>
        <div
          className={cn(
            "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-transform duration-150 group-hover:scale-[1.03]",
            iconToneClasses[tone]
          )}
        >
          {icon}
        </div>
      </div>

      {(delta || subtitle) && (
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {delta && (
            <span
              className={cn(
                "inline-flex items-center gap-0.5 rounded-full border px-2 py-0.5 text-[11px] font-semibold",
                trendClasses[trend]
              )}
            >
              <TrendIcon className="h-3 w-3" />
              {delta}
            </span>
          )}
          {subtitle && (
            <span className="text-xs text-foreground-muted truncate">
              {subtitle}
            </span>
          )}
        </div>
      )}
    </div>
  );
}

