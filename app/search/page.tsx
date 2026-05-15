"use client";

import { useCallback, useEffect, useMemo, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { JobCard } from "@/components/jobs/job-card";
import {
  SearchFilters,
  type SearchFiltersState,
} from "@/components/jobs/search-filters";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { loadResumeProfile } from "@/lib/resume-store";
import type { JobSearchResponse, ParsedResume, RankedJob } from "@/lib/types/job";

const DEFAULT_FILTERS: SearchFiltersState = {
  minScore: 0,
  selectedDomains: [],
  salaryMin: "",
  salaryMax: "",
  remoteOnly: false,
  hybrid: false,
};

function SearchContent() {
  const searchParams = useSearchParams();
  const query = searchParams.get("q") ?? "";
  const domainParam = searchParams.get("domain") ?? "";
  const initialDomains = domainParam ? domainParam.split(",") : [];

  const [filters, setFilters] = useState<SearchFiltersState>({
    ...DEFAULT_FILTERS,
    selectedDomains: initialDomains,
  });
  const [jobs, setJobs] = useState<RankedJob[]>([]);
  const [loading, setLoading] = useState(true);
  const [sources, setSources] = useState<string[]>([]);
  const [resume] = useState<ParsedResume | null>(() => loadResumeProfile());
  const [visibleCount, setVisibleCount] = useState(10);

  const fetchJobs = useCallback(async () => {
    setLoading(true);
    const profile = resume ?? loadResumeProfile();
    try {
      const res = await fetch("/api/jobs/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: query || undefined,
          domains: filters.selectedDomains.length
            ? filters.selectedDomains
            : undefined,
          remote: filters.remoteOnly || undefined,
          resumeProfile: profile ?? undefined,
        }),
      });
      if (!res.ok) throw new Error("Search failed");
      const data = (await res.json()) as JobSearchResponse;
      setJobs(data.jobs);
      setSources(data.sources);
      setVisibleCount(10);
    } catch {
      toast.error("Could not load jobs. Try again.");
      setJobs([]);
    } finally {
      setLoading(false);
    }
  }, [query, filters.selectedDomains, filters.remoteOnly, resume]);

  useEffect(() => {
    fetchJobs();
  }, [fetchJobs]);

  const filteredJobs = useMemo(() => {
    return jobs.filter((j) => j.matchScore >= filters.minScore);
  }, [jobs, filters.minScore]);

  const displayed = filteredJobs.slice(0, visibleCount);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 lg:px-6">
      <div className="flex flex-col gap-10 lg:flex-row">
        <SearchFilters
          filters={filters}
          onChange={setFilters}
          onReset={() => setFilters({ ...DEFAULT_FILTERS, selectedDomains: [] })}
        />

        <div className="min-w-0 flex-1">
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="text-3xl font-bold">Top Engineering Matches</h1>
              <p className="mt-2 text-muted-foreground">
                {resume
                  ? `Based on your uploaded resume and preferences. ${filteredJobs.length} compatible roles found.`
                  : `Upload a resume for better matches. ${filteredJobs.length} roles found.`}
              </p>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>Sort by</span>
              <select className="rounded-lg border border-border/60 bg-card/50 px-3 py-2 text-foreground">
                <option>Highest Match Score</option>
                <option>Most Recent</option>
              </select>
            </div>
          </div>

          {sources.length > 0 && (
            <p className="mb-4 text-xs text-muted-foreground">
              Sources: {sources.join(", ")}
            </p>
          )}

          <div className="space-y-4">
            {loading ? (
              [...Array(4)].map((_, i) => (
                <Skeleton key={i} className="h-44 w-full rounded-xl" />
              ))
            ) : displayed.length === 0 ? (
              <p className="py-16 text-center text-muted-foreground">
                No jobs match your filters. Try lowering the match score or
                broadening role focus.
              </p>
            ) : (
              displayed.map((job, i) => (
                <JobCard
                  key={job.id}
                  job={job}
                  index={i}
                  featured={i === 0 && job.matchScore >= 90}
                />
              ))
            )}
          </div>

          {!loading && visibleCount < filteredJobs.length && (
            <div className="mt-8 text-center">
              <Button
                variant="outline"
                className="rounded-full px-8"
                onClick={() => setVisibleCount((c) => c + 10)}
              >
                Load More Matches
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[50vh] items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      }
    >
      <SearchContent />
    </Suspense>
  );
}
