import Image from "next/image";
import { cn } from "@/lib/utils";

export interface BrandLogoProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizeClasses: Record<NonNullable<BrandLogoProps["size"]>, string> = {
  sm: "h-9 w-9",
  md: "h-10 w-10",
  lg: "h-12 w-12",
};

export function BrandLogo({ size = "md", className }: BrandLogoProps) {
  return (
    <div
      className={cn(
        "relative shrink-0 overflow-hidden rounded-xl bg-white p-0.5 ring-1 ring-black/10 shadow-xs",
        sizeClasses[size],
        className
      )}
    >
      <Image
        src="/logo.jpg"
        alt="Anjalee's Closet logo"
        width={447}
        height={447}
        priority
        className="h-full w-full object-contain"
      />
    </div>
  );
}
