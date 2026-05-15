"use client";

import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { DOMAINS } from "@/lib/domains";
import { cn } from "@/lib/utils";

export type SearchFiltersState = {
  minScore: number;
  selectedDomains: string[];
  salaryMin: string;
  salaryMax: string;
  remoteOnly: boolean;
  hybrid: boolean;
};

export function SearchFilters({
  filters,
  onChange,
  onReset,
}: {
  filters: SearchFiltersState;
  onChange: (next: SearchFiltersState) => void;
  onReset: () => void;
}) {
  const roleDomains = DOMAINS.filter((d) =>
    ["sde", "ai-ml", "devops", "data"].includes(d.id)
  );

  return (
    <aside className="w-full shrink-0 space-y-8 lg:w-64">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Filters</h2>
        <button
          type="button"
          onClick={onReset}
          className="text-sm text-primary hover:underline"
        >
          Reset
        </button>
      </div>

      <div className="space-y-3">
        <Label>Minimum Match Score</Label>
        <Slider
          value={[filters.minScore]}
          onValueChange={(value) => {
            const v = Array.isArray(value) ? value[0] : value;
            onChange({ ...filters, minScore: typeof v === "number" ? v : filters.minScore });
          }}
          min={0}
          max={100}
          step={5}
        />
        <p className="text-right text-sm font-medium text-primary">
          {filters.minScore}%
        </p>
      </div>

      <div className="space-y-3">
        <Label>Role Focus</Label>
        <div className="space-y-3">
          {roleDomains.map((d) => (
            <label
              key={d.id}
              className="flex cursor-pointer items-center gap-3 text-sm"
            >
              <Checkbox
                checked={filters.selectedDomains.includes(d.id)}
                onCheckedChange={(checked) => {
                  const next = checked
                    ? [...filters.selectedDomains, d.id]
                    : filters.selectedDomains.filter((id) => id !== d.id);
                  onChange({ ...filters, selectedDomains: next });
                }}
              />
              <span>{d.label}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        <Label>Base Salary (USD)</Label>
        <div className="flex items-center gap-2">
          <Input
            placeholder="$120k"
            value={filters.salaryMin}
            onChange={(e) =>
              onChange({ ...filters, salaryMin: e.target.value })
            }
            className="h-9 bg-muted/30"
          />
          <span className="text-muted-foreground">—</span>
          <Input
            placeholder="$200k+"
            value={filters.salaryMax}
            onChange={(e) =>
              onChange({ ...filters, salaryMax: e.target.value })
            }
            className="h-9 bg-muted/30"
          />
        </div>
      </div>

      <div className="space-y-3">
        <Label>Work Model</Label>
        <div className="space-y-3">
          <label className="flex cursor-pointer items-center gap-3 text-sm">
            <input
              type="radio"
              name="work-model"
              checked={filters.remoteOnly}
              onChange={() =>
                onChange({ ...filters, remoteOnly: true, hybrid: false })
              }
              className="accent-primary"
            />
            Remote (Global)
          </label>
          <label className="flex cursor-pointer items-center gap-3 text-sm">
            <input
              type="radio"
              name="work-model"
              checked={filters.hybrid}
              onChange={() =>
                onChange({ ...filters, remoteOnly: false, hybrid: true })
              }
              className="accent-primary"
            />
            Hybrid
          </label>
          <label className="flex cursor-pointer items-center gap-3 text-sm">
            <input
              type="radio"
              name="work-model"
              checked={!filters.remoteOnly && !filters.hybrid}
              onChange={() =>
                onChange({ ...filters, remoteOnly: false, hybrid: false })
              }
              className="accent-primary"
            />
            Any
          </label>
        </div>
      </div>
    </aside>
  );
}
