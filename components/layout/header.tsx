"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Briefcase, Search, User } from "lucide-react";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const NAV = [
  { href: "/", label: "Browse" },
  { href: "/search", label: "Matches" },
  { href: "/dashboard", label: "History" },
] as const;

export function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/90 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-6 px-4 lg:px-6">
        <Link href="/" className="font-heading flex shrink-0 items-center gap-2 font-semibold">
          <Briefcase className="h-5 w-5 text-primary" />
          <span>JobMatch</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {NAV.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "text-sm transition-colors",
                  active
                    ? "text-foreground underline decoration-primary decoration-2 underline-offset-8"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="ml-auto flex flex-1 items-center justify-end gap-3 md:max-w-md">
          <div className="relative hidden w-full sm:block">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search roles..."
              className="h-10 rounded-full border-border/60 bg-muted/30 pl-10"
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  const q = (e.target as HTMLInputElement).value;
                  window.location.href = `/search?q=${encodeURIComponent(q)}`;
                }
              }}
            />
          </div>
          <Link
            href="/#resume"
            className={cn(
              buttonVariants(),
              "rounded-full bg-primary px-5 font-medium text-primary-foreground hover:bg-primary/90"
            )}
          >
            Upload Resume
          </Link>
          <button
            type="button"
            className="inline-flex h-10 w-10 min-h-10 min-w-10 max-h-10 max-w-10 shrink-0 items-center justify-center rounded-full border border-border/60 bg-muted/30 p-0 text-muted-foreground"
            aria-label="Account"
          >
            <User className="h-4 w-4 shrink-0" />
          </button>
        </div>
      </div>
    </header>
  );
}
