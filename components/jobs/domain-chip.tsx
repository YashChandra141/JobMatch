"use client";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export function DomainChip({
  label,
  selected,
  onClick,
}: {
  label: string;
  selected?: boolean;
  onClick?: () => void;
}) {
  return (
    <Badge
      variant={selected ? "default" : "outline"}
      className={cn(
        "cursor-pointer transition hover:border-indigo-500/50",
        selected && "bg-indigo-600 hover:bg-indigo-600"
      )}
      onClick={onClick}
    >
      {label}
    </Badge>
  );
}
