"use client";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export function MatchBadge({
  score,
  className,
}: {
  score: number;
  className?: string;
}) {
  const variant =
    score >= 75 ? "default" : score >= 50 ? "secondary" : "outline";

  return (
    <Badge
      variant={variant}
      className={cn(
        "tabular-nums",
        score >= 75 && "bg-emerald-600/90 hover:bg-emerald-600",
        className
      )}
    >
      {Math.round(score)}% match
    </Badge>
  );
}
