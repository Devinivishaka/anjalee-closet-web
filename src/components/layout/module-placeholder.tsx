import Link from "next/link";
import { ArrowLeft, Layers } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface ModulePlaceholderProps {
  title: string;
  phase: string;
  description: string;
  highlights: string[];
}

export function ModulePlaceholder({
  title,
  phase,
  description,
  highlights,
}: ModulePlaceholderProps) {
  return (
    <div className="mx-auto max-w-4xl">
      <Card>
        <CardContent className="p-8 sm:p-10 space-y-6">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent-soft text-accent border border-accent/20">
              <Layers className="h-5 w-5" />
            </div>
            <div>
              <Badge variant="accent">{phase}</Badge>
              <h2 className="font-display text-2xl font-semibold text-foreground mt-1">
                {title}
              </h2>
            </div>
          </div>

          <p className="text-sm text-foreground-muted leading-relaxed">
            {description}
          </p>

          <div className="grid gap-2.5 sm:grid-cols-2">
            {highlights.map((item) => (
              <div
                key={item}
                className="rounded-xl border border-border bg-background/70 px-3.5 py-2.5 text-xs font-medium text-foreground"
              >
                {item}
              </div>
            ))}
          </div>

          <div className="pt-2">
            <Link href="/">
              <Button variant="outline" size="sm">
                <ArrowLeft className="h-3.5 w-3.5" />
                Back to Overview
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

