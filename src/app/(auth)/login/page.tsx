"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Eye,
  EyeOff,
  Lock,
  Mail,
  ShieldCheck,
  Sparkles,
  Store,
  UserCheck,
  Package,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { DEMO_STAFF, useAuthStore, type UserRole } from "@/store/use-auth-store";
import { cn } from "@/lib/utils";

const ROLE_CARDS: {
  role: UserRole;
  title: string;
  desc: string;
  icon: React.ElementType;
}[] = [
  {
    role: "admin",
    title: "Store Admin",
    desc: "Full access to POS, stock, reports & staff",
    icon: ShieldCheck,
  },
  {
    role: "cashier",
    title: "POS Cashier",
    desc: "Billing counter, exchanges & customer lookup",
    icon: UserCheck,
  },
  {
    role: "inventory_manager",
    title: "Inventory",
    desc: "Garment variants, SKUs & supplier POs",
    icon: Package,
  },
];

export default function LoginPage() {
  const router = useRouter();
  const { loginWithCredentials, loginAsRole } = useAuthStore();

  const [selectedRole, setSelectedRole] = React.useState<UserRole>("admin");
  const [email, setEmail] = React.useState(DEMO_STAFF.admin.email);
  const [password, setPassword] = React.useState("anjalee@2026");
  const [showPassword, setShowPassword] = React.useState(false);
  const [rememberMe, setRememberMe] = React.useState(true);
  const [error, setError] = React.useState("");
  const [submitting, setSubmitting] = React.useState(false);

  const handleRoleSelect = (role: UserRole) => {
    setSelectedRole(role);
    setEmail(DEMO_STAFF[role].email);
    setError("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError("Please enter both your staff email and password.");
      return;
    }

    setSubmitting(true);
    setError("");

    window.setTimeout(() => {
      loginWithCredentials(email, selectedRole);
      router.push(selectedRole === "cashier" ? "/pos" : "/");
    }, 260);
  };

  const handleQuickEnter = (role: UserRole) => {
    loginAsRole(role);
    router.push(role === "cashier" ? "/pos" : "/");
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-12 bg-background">
      {/* Left Editorial Brand Showcase */}
      <section className="relative hidden lg:flex lg:col-span-6 xl:col-span-7 flex-col justify-between overflow-hidden bg-sidebar p-10 xl:p-14 text-sidebar-fg">
        {/* Subtle Warm Atmospheric Accents */}
        <div className="pointer-events-none absolute -top-28 -right-24 h-96 w-96 rounded-full bg-accent/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-24 h-96 w-96 rounded-full bg-amber-700/15 blur-3xl" />

        {/* Brand Header */}
        <div className="relative z-10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent text-white shadow-sm">
              <Store className="h-5 w-5" />
            </div>
            <div>
              <p className="font-display text-2xl font-semibold tracking-tight text-white leading-none">
                Anjalee
              </p>
              <p className="text-xs tracking-[0.2em] uppercase text-sidebar-muted mt-1">
                Cloth Shop OS
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-sidebar-border bg-sidebar-hover/80 px-3 py-1 text-xs text-sidebar-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Colombo Flagship · Online
          </span>
        </div>

        {/* Editorial Headline & Preview Card */}
        <div className="relative z-10 max-w-xl space-y-8">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-sidebar-border bg-sidebar-hover/70 px-3.5 py-1 text-xs font-medium text-amber-200/90">
              <Sparkles className="h-3.5 w-3.5 text-accent" />
              Tailored for Apparel Retail &amp; Boutiques
            </div>
            <h1 className="font-display text-4xl xl:text-5xl font-semibold leading-[1.12] tracking-tight text-white">
              Every size, color, and counter bill in one calm workspace.
            </h1>
            <p className="text-sm xl:text-base text-sidebar-muted leading-relaxed">
              Manage garment variant matrices, scan barcodes at the counter,
              handle instant size exchanges, and keep low-stock racks replenished
              before your bestsellers run dry.
            </p>
          </div>

          {/* Live Boutique Snapshot Card */}
          <div className="rounded-2xl border border-sidebar-border bg-[#201c19]/90 p-5 backdrop-blur-sm space-y-4">
            <div className="flex items-center justify-between border-b border-sidebar-border pb-3">
              <div>
                <p className="text-xs uppercase tracking-wider text-sidebar-muted">
                  Featured Garment Matrix
                </p>
                <p className="text-sm font-medium text-white mt-0.5">
                  Colombo Linen Wrap Dress · Ivory
                </p>
              </div>
              <span className="font-mono text-xs text-sidebar-muted">
                ANJ-LIN-014
              </span>
            </div>

            <div className="grid grid-cols-4 gap-2.5">
              {[
                { size: "XS", qty: 6, tone: "in" },
                { size: "S", qty: 11, tone: "in" },
                { size: "M", qty: 2, tone: "low" },
                { size: "L", qty: 0, tone: "out" },
              ].map((variant) => (
                <div
                  key={variant.size}
                  className="rounded-xl border border-sidebar-border bg-sidebar/70 p-3 text-center"
                >
                  <p className="text-xs font-medium text-sidebar-muted">
                    Size {variant.size}
                  </p>
                  <p className="mt-1 font-mono text-lg font-semibold text-white">
                    {variant.qty}
                  </p>
                  <span
                    className={cn(
                      "mt-1 inline-block rounded-full px-2 py-0.5 text-[10px] font-medium",
                      variant.tone === "in" &&
                        "bg-emerald-500/15 text-emerald-300",
                      variant.tone === "low" &&
                        "bg-amber-500/15 text-amber-300",
                      variant.tone === "out" && "bg-rose-500/15 text-rose-300"
                    )}
                  >
                    {variant.tone === "in"
                      ? "In Stock"
                      : variant.tone === "low"
                        ? "Low Stock"
                        : "Sold Out"}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="relative z-10 flex items-center justify-between text-xs text-sidebar-muted">
          <span>Phase 1 · Design System &amp; App Shell</span>
          <span>v1.0 · Retail Workspace</span>
        </div>
      </section>

      {/* Right Authentication Form Panel */}
      <section className="lg:col-span-6 xl:col-span-5 flex flex-col justify-center px-6 py-10 sm:px-12 lg:px-14">
        <div className="mx-auto w-full max-w-md space-y-7">
          {/* Mobile Brand Header */}
          <div className="flex items-center gap-3 lg:hidden">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-white">
              <Store className="h-5 w-5" />
            </div>
            <div>
              <p className="font-display text-xl font-semibold leading-none">
                Anjalee
              </p>
              <p className="text-[11px] uppercase tracking-[0.18em] text-foreground-muted mt-0.5">
                Cloth Shop OS
              </p>
            </div>
          </div>

          <div className="space-y-1.5">
            <Badge variant="accent" dot>
              Staff Portal
            </Badge>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-foreground pt-1">
              Welcome back
            </h2>
            <p className="text-sm text-foreground-muted">
              Sign in with your staff account or select a role preset to enter
              the workspace.
            </p>
          </div>

          {/* Role Preset Switcher */}
          <div className="space-y-2">
            <label className="text-xs font-medium uppercase tracking-wider text-foreground-muted">
              Select Staff Role
            </label>
            <div className="grid grid-cols-3 gap-2">
              {ROLE_CARDS.map((card) => {
                const Icon = card.icon;
                const active = selectedRole === card.role;
                return (
                  <button
                    key={card.role}
                    type="button"
                    onClick={() => handleRoleSelect(card.role)}
                    className={cn(
                      "flex flex-col items-start rounded-xl border p-2.5 text-left transition-all cursor-pointer",
                      active
                        ? "border-accent bg-accent-soft/70 ring-1 ring-accent/30"
                        : "border-border bg-surface hover:border-border-strong hover:bg-surface-muted/60"
                    )}
                  >
                    <Icon
                      className={cn(
                        "h-4 w-4 mb-1.5",
                        active ? "text-accent" : "text-foreground-muted"
                      )}
                    />
                    <span className="text-xs font-semibold text-foreground leading-tight">
                      {card.title}
                    </span>
                    <span className="text-[10px] text-foreground-muted mt-0.5 line-clamp-2 leading-snug">
                      {card.desc}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Sign-in Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label
                htmlFor="staff-email"
                className="text-xs font-medium text-foreground"
              >
                Staff Email
              </label>
              <Input
                id="staff-email"
                type="email"
                autoComplete="email"
                placeholder="name@anjaleefashion.lk"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                leftIcon={<Mail className="h-4 w-4" />}
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="staff-password"
                  className="text-xs font-medium text-foreground"
                >
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => setPassword("anjalee@2026")}
                  className="text-xs text-accent hover:underline cursor-pointer"
                >
                  Use demo PIN
                </button>
              </div>
              <Input
                id="staff-password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                leftIcon={<Lock className="h-4 w-4" />}
                rightElement={
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="text-foreground-subtle hover:text-foreground transition-colors cursor-pointer"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                }
              />
            </div>

            <div className="flex items-center justify-between pt-0.5">
              <label className="flex items-center gap-2 text-xs text-foreground-muted cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-3.5 w-3.5 rounded border-border accent-accent"
                />
                Keep shift signed in on this terminal
              </label>
            </div>

            {error && (
              <div className="rounded-lg border border-out-stock-border bg-out-stock-bg px-3 py-2 text-xs text-out-stock-fg">
                {error}
              </div>
            )}

            <Button
              type="submit"
              variant="primary"
              size="lg"
              disabled={submitting}
              className="w-full"
            >
              {submitting ? "Opening workspace..." : "Sign in to Anjalee"}
              <ArrowRight className="h-4 w-4" />
            </Button>
          </form>

          {/* Instant Demo Access */}
          <div className="border-t border-border pt-4 flex items-center justify-between gap-2 text-xs text-foreground-muted">
            <span>Quick demo jump:</span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => handleQuickEnter("admin")}
                className="rounded-md bg-surface-muted px-2.5 py-1 font-medium text-foreground hover:bg-border/70 transition-colors cursor-pointer"
              >
                Dashboard
              </button>
              <button
                type="button"
                onClick={() => handleQuickEnter("cashier")}
                className="rounded-md bg-accent-soft px-2.5 py-1 font-medium text-accent hover:bg-accent/15 transition-colors cursor-pointer"
              >
                POS Counter
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

