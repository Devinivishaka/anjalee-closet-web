import * as React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "neutral" | "accent" | "inStock" | "lowStock" | "outOfStock";
  dot?: boolean;
}

const variantClasses: Record<NonNullable<BadgeProps["variant"]>, string> = {
  neutral: "bg-surface-muted text-foreground-muted border-border",
  accent: "bg-accent-soft text-accent border-accent/20",
  inStock: "bg-in-stock-bg text-in-stock-fg border-in-stock-border",
  lowStock: "bg-low-stock-bg text-low-stock-fg border-low-stock-border",
  outOfStock: "bg-out-stock-bg text-out-stock-fg border-out-stock-border",
};

const dotClasses: Record<NonNullable<BadgeProps["variant"]>, string> = {
  neutral: "bg-foreground-subtle",
  accent: "bg-accent",
  inStock: "bg-in-stock-fg",
  lowStock: "bg-low-stock-fg",
  outOfStock: "bg-out-stock-fg",
};

export function Badge({
  className,
  variant = "neutral",
  dot = false,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium tracking-tight",
        variantClasses[variant],
        className
      )}
      {...props}
    >
      {dot && (
        <span className={cn("h-1.5 w-1.5 rounded-full shrink-0", dotClasses[variant])} />
      )}
      {children}
    </span>
  );
}

