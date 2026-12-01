import Link from "next/link";
import { ArrowLeft, ScanBarcode, Store } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function PosTerminalStubPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <header className="flex h-16 items-center justify-between border-b border-border bg-surface px-5">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent text-white">
            <Store className="h-4 w-4" />
          </div>
          <div>
            <p className="font-display text-lg font-semibold leading-none">
              Anjalee POS
            </p>
            <p className="text-[11px] text-foreground-muted mt-0.5">
              Counter #01 · Distraction-Free Billing Shell
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <Badge variant="inStock" dot>
            Register Ready
          </Badge>
          <Link href="/">
            <Button variant="outline" size="sm">
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Dashboard
            </Button>
          </Link>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center p-6">
        <Card className="max-w-lg w-full">
          <CardContent className="p-8 text-center space-y-4">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-accent-soft text-accent border border-accent/20">
              <ScanBarcode className="h-6 w-6" />
            </div>
            <Badge variant="accent">Scheduled for Phase 4</Badge>
            <h1 className="font-display text-2xl font-semibold text-foreground">
              POS Billing Terminal Shell
            </h1>
            <p className="text-sm text-foreground-muted leading-relaxed">
              This dedicated fullscreen layout bypasses the admin sidebar so
              cashiers get maximum screen room for barcode scanning, quick
              Size/Color variant picking, split payments, and thermal receipt
              printing.
            </p>
            <div className="pt-2">
              <Link href="/">
                <Button variant="primary" size="md">
                  Return to Overview
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}

