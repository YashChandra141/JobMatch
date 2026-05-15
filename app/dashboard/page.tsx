"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Briefcase, Loader2, TrendingUp, User } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { JobCard } from "@/components/jobs/job-card";
import { cn } from "@/lib/utils";
import { loadResumeProfile } from "@/lib/resume-store";
import type { JobSearchResponse, ParsedResume, RankedJob } from "@/lib/types/job";

export default function DashboardPage() {
  const [resume, setResume] = useState<ParsedResume | null>(null);
  const [jobs, setJobs] = useState<RankedJob[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setResume(loadResumeProfile());
    void (async () => {
      try {
        const profile = loadResumeProfile();
        const res = await fetch("/api/jobs/search", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            resumeProfile: profile ?? undefined,
            domains: ["sde"],
          }),
        });
        if (res.ok) {
          const data = (await res.json()) as JobSearchResponse;
          setJobs(data.jobs.slice(0, 5));
        }
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const profileStrength = resume
    ? Math.min(100, 50 + resume.skills.length * 3)
    : 35;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 lg:px-6">
      <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
        <div className="space-y-10">
          <div>
            <h1 className="text-3xl font-bold">
              Welcome back{resume ? ", Engineer" : ""}
            </h1>
            <p className="mt-2 max-w-2xl text-muted-foreground">
              {resume
                ? `Your profile is indexing against remote opportunities. We found ${jobs.length} high-probability matches for you.`
                : "Upload your resume to unlock personalized match scores and top role recommendations."}
            </p>
          </div>

          <section>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-xl font-semibold">Top Matches</h2>
              <Link href="/search" className="text-sm text-primary hover:underline">
                View all matches
              </Link>
            </div>
            {loading ? (
              <div className="flex justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            ) : jobs.length === 0 ? (
              <Card className="border-border/60 bg-card/50 p-8 text-center">
                <p className="text-muted-foreground">
                  No matches yet.{" "}
                  <Link href="/" className="text-primary hover:underline">
                    Upload your resume
                  </Link>{" "}
                  to get started.
                </p>
              </Card>
            ) : (
              <div className="space-y-4">
                {jobs.slice(0, 2).map((job, i) => (
                  <JobCard key={job.id} job={job} index={i} featured={i === 0} />
                ))}
              </div>
            )}
          </section>

          <section>
            <h2 className="mb-4 flex items-center gap-2 text-xl font-semibold">
              <Briefcase className="h-5 w-5" />
              Recent Applications
            </h2>
            <Card className="overflow-hidden border-border/60 bg-card/50">
              <div className="grid grid-cols-3 gap-4 border-b border-border/60 px-4 py-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                <span>Role & Company</span>
                <span>Status</span>
                <span>Date</span>
              </div>
              <div className="px-4 py-8 text-center text-sm text-muted-foreground">
                Applications you save or apply to will appear here.
              </div>
            </Card>
          </section>
        </div>

        <aside className="space-y-4">
          <div className="flex gap-2">
            <Link
              href="/search"
              className={cn(buttonVariants({ variant: "outline" }), "flex-1 rounded-xl")}
            >
              Preferences
            </Link>
            <Link
              href="/#resume"
              className={cn(buttonVariants(), "flex-1 rounded-xl")}
            >
              Update Resume
            </Link>
          </div>

          <Card className="border-border/60 bg-card/50">
            <CardHeader className="flex flex-row items-center gap-2 pb-2">
              <User className="h-4 w-4 text-primary" />
              <CardTitle className="text-base">Profile Strength</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{profileStrength}% Optimized</p>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-primary transition-all"
                  style={{ width: `${profileStrength}%` }}
                />
              </div>
              <p className="mt-4 text-sm text-muted-foreground">
                {resume
                  ? "Add more skills to your resume to increase match precision."
                  : "Upload a resume to boost match accuracy by up to 50%."}
              </p>
              <Link
                href="/#resume"
                className={cn(
                  buttonVariants({ variant: "outline" }),
                  "mt-4 flex w-full justify-center rounded-xl"
                )}
              >
                Complete Profile
              </Link>
            </CardContent>
          </Card>

          <Card className="border-border/60 bg-card/50">
            <CardHeader className="flex flex-row items-center gap-2 pb-2">
              <TrendingUp className="h-4 w-4 text-primary" />
              <CardTitle className="text-base">Match Trends</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex h-24 items-end justify-between gap-2">
                {[12, 18, 15, 22, jobs.length || 8].map((h, i) => (
                  <div
                    key={i}
                    className={`flex-1 rounded-t ${i === 4 ? "bg-primary" : "bg-muted"}`}
                    style={{ height: `${(h / 25) * 100}%` }}
                  />
                ))}
              </div>
              <p className="mt-4 text-sm text-emerald-400">
                ↑ Matches improve when your resume is uploaded
              </p>
            </CardContent>
          </Card>
        </aside>
      </div>
    </div>
  );
}
