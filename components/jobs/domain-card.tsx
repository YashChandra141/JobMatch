"use client";

import { motion } from "framer-motion";
import { DOMAIN_ICONS } from "@/lib/domain-icons";
import type { Domain } from "@/lib/domains";
import { cn } from "@/lib/utils";

export function DomainCard({
  domain,
  onClick,
  index = 0,
}: {
  domain: Domain;
  onClick?: () => void;
  index?: number;
}) {
  const Icon = DOMAIN_ICONS[domain.id];

  return (
    <motion.button
      type="button"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.04 }}
      onClick={onClick}
      className={cn(
        "group flex flex-col gap-3 rounded-xl border border-border/60 bg-card/40 p-5 text-left",
        "transition hover:border-primary/40 hover:bg-card/70"
      )}
    >
      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <p className="font-semibold text-foreground">{domain.label}</p>
        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
          {domain.description}
        </p>
      </div>
    </motion.button>
  );
}
