"use client";

import { cn } from "@/lib/utils";

export function MatchScoreDisplay({
  score,
  size = "md",
  className,
}: {
  score: number;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const rounded = Math.round(score);
  const isHigh = rounded >= 90;
  const isMid = rounded >= 75 && rounded < 90;

  const sizeClasses = {
    sm: "text-lg",
    md: "text-2xl",
    lg: "text-4xl",
  };

  return (
    <div className={cn("text-right", className)}>
      <p
        className={cn(
          "font-bold tabular-nums leading-none",
          sizeClasses[size],
          isHigh && "text-emerald-400",
          isMid && "text-primary",
          !isHigh && !isMid && "text-muted-foreground"
        )}
      >
        {rounded}%
      </p>
      <p className="mt-1 text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
        Match Score
      </p>
    </div>
  );
}
