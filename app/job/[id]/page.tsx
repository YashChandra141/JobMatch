"use client";

import { useEffect, useState, Suspense } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Building2,
  ExternalLink,
  Loader2,
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MatchScoreDisplay } from "@/components/jobs/match-score-display";
import { MatchAnalysis } from "@/components/jobs/match-analysis";
import { cn } from "@/lib/utils";
import type { RankedJob } from "@/lib/types/job";

function stripHtml(html: string): string {
  return html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}

function JobDetailContent() {
  const params = useParams();
  const id = decodeURIComponent(params.id as string);
  const [job, setJob] = useState<RankedJob | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const stored = sessionStorage.getItem(`job-${id}`);
      if (stored) {
        setJob(JSON.parse(stored) as RankedJob);
        setLoading(false);
        return;
      }

      const searchRes = await fetch("/api/jobs/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({}),
      });
      if (searchRes.ok) {
        const data = await searchRes.json();
        const found = data.jobs?.find((j: RankedJob) => j.id === id);
        if (found) setJob(found);
      }
      setLoading(false);
    }
    load();
  }, [id]);

  if (loading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!job) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <p className="text-muted-foreground">Job not found.</p>
        <Link href="/search" className={cn(buttonVariants(), "mt-4 inline-flex")}>
          Back to matches
        </Link>
      </div>
    );
  }

  const plainDescription = stripHtml(job.description);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 lg:px-6">
      <Link
        href="/search"
        className={cn(
          buttonVariants({ variant: "ghost" }),
          "mb-6 inline-flex gap-2 text-muted-foreground"
        )}
      >
        <ArrowLeft className="h-4 w-4" /> Back to matches
      </Link>

      <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
        <div className="space-y-8">
          <div>
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h1 className="text-3xl font-bold">{job.title}</h1>
                <p className="mt-2 text-lg text-muted-foreground">
                  {job.company} • {job.remote ? "Remote" : job.location}
                </p>
              </div>
              <div className="flex gap-2">
                <Badge variant="secondary">Engineering</Badge>
                <Badge variant="outline">Full-time</Badge>
              </div>
            </div>

            <div className="mt-8 grid gap-6 border-y border-border/60 py-6 sm:grid-cols-3">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Salary Range
                </p>
                <p className="mt-1 font-medium">See listing</p>
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Experience
                </p>
                <p className="mt-1 font-medium">See requirements</p>
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Posted
                </p>
                <p className="mt-1 font-medium">
                  {job.postedAt
                    ? new Date(job.postedAt).toLocaleDateString()
                    : "Recently"}
                </p>
              </div>
            </div>
          </div>

          <section>
            <h2 className="text-xl font-semibold">About the Role</h2>
            <p className="mt-4 whitespace-pre-wrap text-muted-foreground leading-relaxed">
              {plainDescription.slice(0, 4000)}
              {plainDescription.length > 4000 ? "…" : ""}
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold">Required Skills</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {[...new Set([...job.matchedSkills, ...job.tags])].slice(0, 12).map(
                (tag) => (
                  <Badge
                    key={tag}
                    variant="secondary"
                    className="rounded-md bg-muted/50"
                  >
                    {tag}
                  </Badge>
                )
              )}
            </div>
          </section>
        </div>

        <aside className="space-y-4">
          <div className="space-y-3">
            <a
              href={job.url}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ size: "lg" }),
                "flex w-full items-center justify-center gap-2 rounded-xl bg-primary text-primary-foreground"
              )}
            >
              Apply Now <ArrowRight className="h-4 w-4" />
            </a>
            <button
              type="button"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "flex w-full items-center justify-center gap-2 rounded-xl"
              )}
            >
              <Bookmark className="h-4 w-4" /> Save for later
            </button>
          </div>

          <Card className="border-border/60 bg-card/50">
            <CardContent className="flex items-center justify-between pt-6">
              <span className="text-sm font-medium">Match Score</span>
              <MatchScoreDisplay score={job.matchScore} size="lg" />
            </CardContent>
          </Card>

          <MatchAnalysis job={job} />

          <Card className="border-border/60 bg-card/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Building2 className="h-4 w-4 text-primary" />
                {job.company}
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              <p>Apply via {job.source} to view full company details.</p>
              <a
                href={job.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1 text-primary hover:underline"
              >
                View listing <ExternalLink className="h-3 w-3" />
              </a>
            </CardContent>
          </Card>
        </aside>
      </div>
    </div>
  );
}

export default function JobDetailPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[50vh] items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      }
    >
      <JobDetailContent />
    </Suspense>
  );
}
