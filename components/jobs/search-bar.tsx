"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function SearchBar({
  defaultQuery = "",
  defaultDomains = [] as string[],
  className,
}: {
  defaultQuery?: string;
  defaultDomains?: string[];
  className?: string;
}) {
  const router = useRouter();
  const [query, setQuery] = useState(defaultQuery);

  function handleSearch() {
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    if (defaultDomains.length) params.set("domain", defaultDomains.join(","));
    router.push(`/search?${params.toString()}`);
  }

  return (
    <div
      className={cn(
        "flex w-full items-center gap-0 overflow-hidden rounded-full border border-border/60 bg-card/40 p-1 backdrop-blur",
        className
      )}
    >
      <Search className="ml-4 h-4 w-4 shrink-0 text-muted-foreground" />
      <Input
        placeholder="e.g. SDE, AI engineer, DevOps..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleSearch()}
        className="h-12 flex-1 border-0 bg-transparent shadow-none focus-visible:ring-0"
      />
      <button
        type="button"
        onClick={handleSearch}
        className={cn(
          buttonVariants(),
          "mr-1 h-10 shrink-0 rounded-full px-6"
        )}
      >
        Find jobs
      </button>
    </div>
  );
}
