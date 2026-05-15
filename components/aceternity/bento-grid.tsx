"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function BentoGrid({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.08 } },
      }}
      className={cn(
        "grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5",
        className
      )}
    >
      {children}
    </motion.div>
  );
}

export function BentoGridItem({
  className,
  title,
  description,
  header,
  onClick,
}: {
  className?: string;
  title: string;
  description: string;
  header?: React.ReactNode;
  onClick?: () => void;
}) {
  return (
    <motion.button
      type="button"
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 },
      }}
      onClick={onClick}
      className={cn(
        "group relative flex flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-white/5 p-4 text-left backdrop-blur-sm transition hover:border-indigo-500/50 hover:bg-white/10",
        className
      )}
    >
      {header}
      <motion.div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 opacity-0 transition group-hover:opacity-100" />
      <motion.div className="relative z-10">
        <div className="font-semibold text-foreground">{title}</div>
        <p className="mt-1 text-xs text-muted-foreground">{description}</p>
      </motion.div>
    </motion.button>
  );
}
