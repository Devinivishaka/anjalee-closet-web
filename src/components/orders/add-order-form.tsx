"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Banknote,
  Building2,
  CheckCircle2,
  FileText,
  Hash,
  MapPin,
  PackageCheck,
  Phone,
  Plus,
  RefreshCw,
  RotateCcw,
  Truck,
  User,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  SRI_LANKA_DISTRICTS,
  getNearCitiesForDistrict,
} from "@/lib/sri-lanka-districts";
import {
  generateNextOrderNumber,
  useOrdersStore,
  type CodOrder,
} from "@/store/use-orders-store";
import { cn, formatCurrency } from "@/lib/utils";

interface OrderFormValues {
  orderNumber: string;
  customerName: string;
  address: string;
  phone1: string;
  phone2: string;
  district: string;
  nearCity: string;
  description: string;
  codPrice: string;
}

type OrderFormErrors = Partial<Record<keyof OrderFormValues, string>>;

const EMPTY_FORM: OrderFormValues = {
  orderNumber: "",
  customerName: "",
  address: "",
  phone1: "",
  phone2: "",
  district: "",
  nearCity: "",
  description: "",
  codPrice: "",
};

function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, "");
  return digits.length >= 9 && digits.length <= 15;
}

export function AddOrderForm() {
  const router = useRouter();
  const orders = useOrdersStore((state) => state.orders);
  const addOrder = useOrdersStore((state) => state.addOrder);

  const [values, setValues] = React.useState<OrderFormValues>(EMPTY_FORM);
  const [customOrderNumber, setCustomOrderNumber] = React.useState<
    string | null
  >(null);
  const [errors, setErrors] = React.useState<OrderFormErrors>({});
  const [lastCreated, setLastCreated] = React.useState<CodOrder | null>(null);

  const suggestedOrderNumber = React.useMemo(
    () => generateNextOrderNumber(orders),
    [orders]
  );

  const effectiveOrderNumber = customOrderNumber ?? suggestedOrderNumber;

  const nearCitySuggestions = React.useMemo(
    () => getNearCitiesForDistrict(values.district),
    [values.district]
  );

  const parsedCodPrice = React.useMemo(() => {
    const cleaned = values.codPrice.replace(/,/g, "").trim();
    if (!cleaned) return null;
    const num = Number(cleaned);
    return Number.isFinite(num) && num >= 0 ? num : null;
  }, [values.codPrice]);

  const setField = <K extends keyof OrderFormValues>(
    field: K,
    value: OrderFormValues[K]
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const handleRegenerateOrderNumber = () => {
    setCustomOrderNumber(null);
    setErrors((prev) => {
      if (!prev.orderNumber) return prev;
      const next = { ...prev };
      delete next.orderNumber;
      return next;
    });
  };

  const handleReset = () => {
    setValues(EMPTY_FORM);
    setCustomOrderNumber(null);
    setErrors({});
    setLastCreated(null);
  };

  const validate = (): OrderFormErrors => {
    const nextErrors: OrderFormErrors = {};

    const trimmedOrderNo = effectiveOrderNumber.trim();
    if (!trimmedOrderNo) {
      nextErrors.orderNumber = "Order number is required.";
    } else if (
      orders.some(
        (existing) =>
          existing.orderNumber.toLowerCase() === trimmedOrderNo.toLowerCase()
      )
    ) {
      nextErrors.orderNumber = `Order number "${trimmedOrderNo}" already exists.`;
    }

    if (!values.customerName.trim()) {
      nextErrors.customerName = "Customer name is required.";
    }

    if (!values.address.trim()) {
      nextErrors.address = "Delivery address is required.";
    }

    if (!values.phone1.trim()) {
      nextErrors.phone1 = "Primary phone number is required.";
    } else if (!isValidPhone(values.phone1)) {
      nextErrors.phone1 = "Enter a valid phone number (9–15 digits).";
    }

    if (values.phone2.trim() && !isValidPhone(values.phone2)) {
      nextErrors.phone2 = "Enter a valid secondary phone number (9–15 digits).";
    }

    if (!values.district.trim()) {
      nextErrors.district = "Please select a district.";
    }

    if (!values.nearCity.trim()) {
      nextErrors.nearCity = "Near city / town is required.";
    }

    if (!values.description.trim()) {
      nextErrors.description = "Order description is required.";
    }

    const cleanedPrice = values.codPrice.replace(/,/g, "").trim();
    const numericPrice = Number(cleanedPrice);
    if (!cleanedPrice) {
      nextErrors.codPrice = "COD price is required.";
    } else if (!Number.isFinite(numericPrice) || numericPrice <= 0) {
      nextErrors.codPrice = "Enter a valid COD amount greater than 0.";
    }

    return nextErrors;
  };

  const submitOrder = (mode: "save" | "save_and_another") => {
    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const numericPrice = Number(values.codPrice.replace(/,/g, "").trim());
    const created = addOrder({
      orderNumber: effectiveOrderNumber,
      customerName: values.customerName,
      address: values.address,
      phone1: values.phone1,
      phone2: values.phone2,
      district: values.district,
      nearCity: values.nearCity,
      description: values.description,
      codPrice: numericPrice,
    });

    if (mode === "save") {
      router.push("/orders");
      return;
    }

    setLastCreated(created);
    setValues(EMPTY_FORM);
    setCustomOrderNumber(null);
    setErrors({});
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitOrder("save");
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Link href="/orders">
            <Button variant="outline" size="sm">
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Orders
            </Button>
          </Link>
          <Badge variant="accent" dot>
            Cash on Delivery (COD)
          </Badge>
        </div>

        <Button variant="ghost" size="sm" onClick={handleReset}>
          <RotateCcw className="h-3.5 w-3.5" />
          Reset Form
        </Button>
      </div>

      {/* Success Banner after "Save & Add Another" */}
      {lastCreated && (
        <div
          role="status"
          className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-in-stock-border bg-in-stock-bg px-4 py-3 text-in-stock-fg"
        >
          <div className="flex items-center gap-2.5 text-sm">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>
              Order{" "}
              <strong className="font-mono font-semibold">
                {lastCreated.orderNumber}
              </strong>{" "}
              for <strong>{lastCreated.customerName}</strong> (
              {formatCurrency(lastCreated.codPrice)}) saved successfully.
            </span>
          </div>
          <Link
            href="/orders"
            className="text-xs font-semibold underline underline-offset-2 hover:opacity-80"
          >
            View All Orders →
          </Link>
        </div>
      )}

      {/* Main 2-Column Layout */}
      <form
        onSubmit={handleFormSubmit}
        noValidate
        className="grid gap-6 lg:grid-cols-12 items-start"
      >
        {/* Left: Form Fields */}
        <div className="lg:col-span-7 xl:col-span-8 space-y-6">
          {/* Section 1: Order & Customer Details */}
          <Card>
            <CardHeader>
              <div>
                <CardTitle>Order &amp; Customer Details</CardTitle>
                <CardDescription>
                  Enter the unique order reference, customer name, and contact
                  numbers.
                </CardDescription>
              </div>
              <Badge variant="neutral">Step 1 of 3</Badge>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                {/* Order Number */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="orderNumber"
                    className="block text-xs font-semibold text-foreground"
                  >
                    Order Number <span className="text-out-stock-fg">*</span>
                  </label>
                  <Input
                    id="orderNumber"
                    name="orderNumber"
                    value={effectiveOrderNumber}
                    onChange={(e) => {
                      setCustomOrderNumber(e.target.value);
                      setErrors((prev) => {
                        if (!prev.orderNumber) return prev;
                        const next = { ...prev };
                        delete next.orderNumber;
                        return next;
                      });
                    }}
                    placeholder="e.g. ORD-2026-1004"
                    leftIcon={<Hash className="h-4 w-4" />}
                    rightElement={
                      <button
                        type="button"
                        onClick={handleRegenerateOrderNumber}
                        title="Generate next order number"
                        className="rounded-md p-1 text-foreground-subtle hover:bg-surface-muted hover:text-foreground transition-colors cursor-pointer"
                      >
                        <RefreshCw className="h-3.5 w-3.5" />
                      </button>
                    }
                    className={cn(
                      "font-mono",
                      errors.orderNumber &&
                        "border-out-stock-fg focus:border-out-stock-fg focus:ring-out-stock-fg/15"
                    )}
                    aria-invalid={Boolean(errors.orderNumber)}
                  />
                  {errors.orderNumber ? (
                    <p className="text-xs text-out-stock-fg">
                      {errors.orderNumber}
                    </p>
                  ) : (
                    <p className="text-[11px] text-foreground-subtle">
                      Auto-generated; click refresh or enter your own reference.
                    </p>
                  )}
                </div>

                {/* Customer Name */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="customerName"
                    className="block text-xs font-semibold text-foreground"
                  >
                    Customer Name <span className="text-out-stock-fg">*</span>
                  </label>
                  <Input
                    id="customerName"
                    name="customerName"
                    value={values.customerName}
                    onChange={(e) => setField("customerName", e.target.value)}
                    placeholder="e.g. Nadeesha Fernando"
                    leftIcon={<User className="h-4 w-4" />}
                    className={cn(
                      errors.customerName &&
                        "border-out-stock-fg focus:border-out-stock-fg focus:ring-out-stock-fg/15"
                    )}
                    aria-invalid={Boolean(errors.customerName)}
                  />
                  {errors.customerName && (
                    <p className="text-xs text-out-stock-fg">
                      {errors.customerName}
                    </p>
                  )}
                </div>
              </div>

              {/* Two Phone Numbers */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label
                    htmlFor="phone1"
                    className="block text-xs font-semibold text-foreground"
                  >
                    Phone Number 1 <span className="text-out-stock-fg">*</span>
                  </label>
                  <Input
                    id="phone1"
                    name="phone1"
                    type="tel"
                    inputMode="tel"
                    value={values.phone1}
                    onChange={(e) => setField("phone1", e.target.value)}
                    placeholder="e.g. 077 123 4567"
                    leftIcon={<Phone className="h-4 w-4" />}
                    className={cn(
                      errors.phone1 &&
                        "border-out-stock-fg focus:border-out-stock-fg focus:ring-out-stock-fg/15"
                    )}
                    aria-invalid={Boolean(errors.phone1)}
                  />
                  {errors.phone1 && (
                    <p className="text-xs text-out-stock-fg">{errors.phone1}</p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="phone2"
                    className="block text-xs font-semibold text-foreground"
                  >
                    Phone Number 2{" "}
                    <span className="font-normal text-foreground-subtle">
                      (Secondary)
                    </span>
                  </label>
                  <Input
                    id="phone2"
                    name="phone2"
                    type="tel"
                    inputMode="tel"
                    value={values.phone2}
                    onChange={(e) => setField("phone2", e.target.value)}
                    placeholder="e.g. 071 987 6543"
                    leftIcon={<Phone className="h-4 w-4" />}
                    className={cn(
                      errors.phone2 &&
                        "border-out-stock-fg focus:border-out-stock-fg focus:ring-out-stock-fg/15"
                    )}
                    aria-invalid={Boolean(errors.phone2)}
                  />
                  {errors.phone2 ? (
                    <p className="text-xs text-out-stock-fg">{errors.phone2}</p>
                  ) : (
                    <p className="text-[11px] text-foreground-subtle">
                      Backup contact for the courier if Phone 1 is unreachable.
                    </p>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Section 2: Delivery Location */}
          <Card>
            <CardHeader>
              <div>
                <CardTitle>Delivery Location</CardTitle>
                <CardDescription>
                  Full street address along with district and nearest main city
                  for courier routing.
                </CardDescription>
              </div>
              <Badge variant="neutral">Step 2 of 3</Badge>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Full Address */}
              <div className="space-y-1.5">
                <label
                  htmlFor="address"
                  className="block text-xs font-semibold text-foreground"
                >
                  Delivery Address <span className="text-out-stock-fg">*</span>
                </label>
                <div className="relative">
                  <MapPin className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-foreground-subtle" />
                  <textarea
                    id="address"
                    name="address"
                    rows={3}
                    value={values.address}
                    onChange={(e) => setField("address", e.target.value)}
                    placeholder="House / Apt No., Street Name, Lane, Landmark..."
                    className={cn(
                      "w-full rounded-lg border border-border bg-surface py-2.5 pl-9 pr-3 text-sm text-foreground placeholder:text-foreground-subtle transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/15 resize-y",
                      errors.address &&
                        "border-out-stock-fg focus:border-out-stock-fg focus:ring-out-stock-fg/15"
                    )}
                    aria-invalid={Boolean(errors.address)}
                  />
                </div>
                {errors.address && (
                  <p className="text-xs text-out-stock-fg">{errors.address}</p>
                )}
              </div>

              {/* District & Near City */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label
                    htmlFor="district"
                    className="block text-xs font-semibold text-foreground"
                  >
                    District <span className="text-out-stock-fg">*</span>
                  </label>
                  <div className="relative">
                    <Building2 className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-foreground-subtle" />
                    <select
                      id="district"
                      name="district"
                      value={values.district}
                      onChange={(e) => {
                        const nextDistrict = e.target.value;
                        setField("district", nextDistrict);
                      }}
                      className={cn(
                        "h-10 w-full appearance-none rounded-lg border border-border bg-surface pl-9 pr-8 text-sm text-foreground transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/15",
                        !values.district && "text-foreground-subtle",
                        errors.district &&
                          "border-out-stock-fg focus:border-out-stock-fg focus:ring-out-stock-fg/15"
                      )}
                      aria-invalid={Boolean(errors.district)}
                    >
                      <option value="">Select district...</option>
                      {SRI_LANKA_DISTRICTS.map((item) => (
                        <option key={item.name} value={item.name}>
                          {item.name} ({item.province})
                        </option>
                      ))}
                    </select>
                  </div>
                  {errors.district && (
                    <p className="text-xs text-out-stock-fg">
                      {errors.district}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="nearCity"
                    className="block text-xs font-semibold text-foreground"
                  >
                    Near City <span className="text-out-stock-fg">*</span>
                  </label>
                  <Input
                    id="nearCity"
                    name="nearCity"
                    list="near-city-suggestions"
                    value={values.nearCity}
                    onChange={(e) => setField("nearCity", e.target.value)}
                    placeholder={
                      values.district
                        ? `e.g. ${nearCitySuggestions[0] ?? values.district}`
                        : "Select a district or type city"
                    }
                    leftIcon={<Truck className="h-4 w-4" />}
                    className={cn(
                      errors.nearCity &&
                        "border-out-stock-fg focus:border-out-stock-fg focus:ring-out-stock-fg/15"
                    )}
                    aria-invalid={Boolean(errors.nearCity)}
                  />
                  <datalist id="near-city-suggestions">
                    {nearCitySuggestions.map((city) => (
                      <option key={city} value={city} />
                    ))}
                  </datalist>
                  {errors.nearCity ? (
                    <p className="text-xs text-out-stock-fg">
                      {errors.nearCity}
                    </p>
                  ) : (
                    <p className="text-[11px] text-foreground-subtle">
                      Pick from suggested towns or type any nearest city.
                    </p>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Section 3: Order Description & COD Price */}
          <Card>
            <CardHeader>
              <div>
                <CardTitle>Order Items &amp; COD Amount</CardTitle>
                <CardDescription>
                  List garments, sizes, colors, special notes, and the total
                  Cash on Delivery amount to collect.
                </CardDescription>
              </div>
              <Badge variant="neutral">Step 3 of 3</Badge>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Description */}
              <div className="space-y-1.5">
                <label
                  htmlFor="description"
                  className="block text-xs font-semibold text-foreground"
                >
                  Description <span className="text-out-stock-fg">*</span>
                </label>
                <div className="relative">
                  <FileText className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-foreground-subtle" />
                  <textarea
                    id="description"
                    name="description"
                    rows={4}
                    value={values.description}
                    onChange={(e) => setField("description", e.target.value)}
                    placeholder="e.g. Linen Wrap Dress (Size M, Ivory) × 1, Cotton Shirt (Size L, Sage) × 1 — Deliver before 5 PM"
                    className={cn(
                      "w-full rounded-lg border border-border bg-surface py-2.5 pl-9 pr-3 text-sm text-foreground placeholder:text-foreground-subtle transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/15 resize-y",
                      errors.description &&
                        "border-out-stock-fg focus:border-out-stock-fg focus:ring-out-stock-fg/15"
                    )}
                    aria-invalid={Boolean(errors.description)}
                  />
                </div>
                {errors.description && (
                  <p className="text-xs text-out-stock-fg">
                    {errors.description}
                  </p>
                )}
              </div>

              {/* COD Price */}
              <div className="space-y-1.5 sm:max-w-xs">
                <label
                  htmlFor="codPrice"
                  className="block text-xs font-semibold text-foreground"
                >
                  COD Price (LKR) <span className="text-out-stock-fg">*</span>
                </label>
                <Input
                  id="codPrice"
                  name="codPrice"
                  type="number"
                  inputMode="decimal"
                  min="0"
                  step="any"
                  value={values.codPrice}
                  onChange={(e) => setField("codPrice", e.target.value)}
                  placeholder="e.g. 8950"
                  leftIcon={<Banknote className="h-4 w-4" />}
                  rightElement={
                    <span className="font-mono text-[11px] font-semibold text-foreground-muted">
                      LKR
                    </span>
                  }
                  className={cn(
                    "font-mono",
                    errors.codPrice &&
                      "border-out-stock-fg focus:border-out-stock-fg focus:ring-out-stock-fg/15"
                  )}
                  aria-invalid={Boolean(errors.codPrice)}
                />
                {errors.codPrice ? (
                  <p className="text-xs text-out-stock-fg">{errors.codPrice}</p>
                ) : parsedCodPrice !== null && parsedCodPrice > 0 ? (
                  <p className="text-[11px] font-medium text-in-stock-fg">
                    Collectible total: {formatCurrency(parsedCodPrice)}
                  </p>
                ) : (
                  <p className="text-[11px] text-foreground-subtle">
                    Total cash amount including any delivery charge.
                  </p>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Submit Footer */}
          <div className="flex flex-wrap items-center justify-end gap-2.5 pt-1">
            <Link href="/orders">
              <Button variant="outline" size="lg">
                Cancel
              </Button>
            </Link>
            <Button
              type="button"
              variant="secondary"
              size="lg"
              onClick={() => submitOrder("save_and_another")}
            >
              <Plus className="h-4 w-4" />
              Save &amp; Add Another
            </Button>
            <Button type="submit" variant="accent" size="lg">
              <PackageCheck className="h-4 w-4" />
              Save Order
            </Button>
          </div>
        </div>

        {/* Right: Live COD Dispatch Slip Preview */}
        <aside className="lg:col-span-5 xl:col-span-4 lg:sticky lg:top-24 space-y-4">
          <Card className="overflow-hidden">
            <div className="border-b border-border bg-surface-muted/60 px-5 py-4 flex items-center justify-between gap-2">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-foreground-subtle">
                  Live Dispatch Preview
                </p>
                <p className="font-mono text-sm font-semibold text-foreground mt-0.5">
                  {effectiveOrderNumber.trim() || "ORD-YYYY-XXXX"}
                </p>
              </div>
              <Badge variant="lowStock" dot>
                Pending COD
              </Badge>
            </div>

            <CardContent className="p-5 space-y-4 text-sm">
              {/* Recipient */}
              <div className="space-y-1">
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-foreground-subtle">
                  Recipient
                </p>
                <p className="font-semibold text-foreground">
                  {values.customerName.trim() || "Customer Name"}
                </p>
                <p className="text-xs text-foreground-muted whitespace-pre-line leading-relaxed">
                  {values.address.trim() ||
                    "Delivery street address will appear here..."}
                </p>
              </div>

              {/* District & Near City */}
              <div className="grid grid-cols-2 gap-3 rounded-xl border border-border bg-background/70 p-3">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-foreground-subtle">
                    District
                  </p>
                  <p className="text-xs font-medium text-foreground mt-0.5 truncate">
                    {values.district || "—"}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-foreground-subtle">
                    Near City
                  </p>
                  <p className="text-xs font-medium text-foreground mt-0.5 truncate">
                    {values.nearCity.trim() || "—"}
                  </p>
                </div>
              </div>

              {/* Phone Numbers */}
              <div className="space-y-1.5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-foreground-subtle">
                  Contact Numbers
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-2.5 py-1 font-mono text-xs text-foreground">
                    <Phone className="h-3 w-3 text-accent" />
                    {values.phone1.trim() || "Primary phone"}
                  </span>
                  {values.phone2.trim() && (
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-2.5 py-1 font-mono text-xs text-foreground-muted">
                      <Phone className="h-3 w-3 text-foreground-subtle" />
                      {values.phone2.trim()}
                    </span>
                  )}
                </div>
              </div>

              {/* Description */}
              <div className="space-y-1">
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-foreground-subtle">
                  Order Description
                </p>
                <p className="rounded-xl border border-dashed border-border-strong bg-background/50 p-3 text-xs text-foreground-muted whitespace-pre-line leading-relaxed min-h-[60px]">
                  {values.description.trim() ||
                    "Garment items, sizes, colors & courier notes..."}
                </p>
              </div>

              {/* COD Price Highlight */}
              <div className="flex items-center justify-between rounded-xl bg-primary px-4 py-3.5 text-primary-foreground">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.16em] text-primary-foreground/70">
                    Cash on Delivery
                  </p>
                  <p className="text-xs text-primary-foreground/80 mt-0.5">
                    Amount to collect
                  </p>
                </div>
                <p className="font-mono text-lg font-bold tracking-tight">
                  {parsedCodPrice !== null
                    ? formatCurrency(parsedCodPrice)
                    : "LKR 0"}
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4 flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-semibold text-foreground">
                  Total Saved Orders
                </p>
                <p className="text-[11px] text-foreground-muted">
                  Stored locally in your browser session
                </p>
              </div>
              <Badge variant="neutral" className="font-mono">
                {orders.length} orders
              </Badge>
            </CardContent>
          </Card>
        </aside>
      </form>
    </div>
  );
}
