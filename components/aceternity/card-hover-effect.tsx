"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function HoverEffect({
  items,
  className,
}: {
  items: { title: string; description: string; link: string }[];
  className?: string;
}) {
  return (
    <div className={cn("grid grid-cols-1 gap-4 md:grid-cols-2", className)}>
      {items.map((item, i) => (
        <motion.a
          key={item.link}
          href={item.link}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.05 }}
          whileHover={{ scale: 1.02 }}
          className="relative block rounded-xl border border-white/10 bg-card/50 p-6 backdrop-blur transition hover:border-indigo-500/40"
        >
          <div className="font-semibold">{item.title}</div>
          <p className="mt-2 text-sm text-muted-foreground">{item.description}</p>
        </motion.a>
      ))}
    </div>
  );
}
