"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Building2, DollarSign } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { MatchScoreDisplay } from "@/components/jobs/match-score-display";
import { cn } from "@/lib/utils";
import type { RankedJob } from "@/lib/types/job";

function companyInitial(name: string) {
  return name.charAt(0).toUpperCase();
}

export function JobCard({
  job,
  index = 0,
  featured = false,
}: {
  job: RankedJob;
  index?: number;
  featured?: boolean;
}) {
  const skills = [
    ...job.matchedSkills.slice(0, 3),
    ...(job.tags.slice(0, 2).filter((t) => !job.matchedSkills.includes(t))),
  ];
  const extraSkills = Math.max(
    0,
    job.matchedSkills.length + job.tags.length - skills.length
  );

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className={cn(
        "relative overflow-hidden rounded-xl border bg-card/50 p-6 backdrop-blur-sm transition hover:bg-card/80",
        featured
          ? "border-l-4 border-l-emerald-500 border-border/60"
          : "border-border/60"
      )}
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-muted/50 text-lg font-bold text-primary">
            {companyInitial(job.company)}
          </div>
          <div className="min-w-0">
            <Link
              href={`/job/${encodeURIComponent(job.id)}`}
              onClick={() =>
                sessionStorage.setItem(`job-${job.id}`, JSON.stringify(job))
              }
              className="text-lg font-semibold hover:text-primary"
            >
              {job.title}
            </Link>
            <p className="mt-1 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <Building2 className="h-3.5 w-3.5" />
                {job.company}
              </span>
              <span>•</span>
              <span>
                {job.remote ? "Remote" : job.location}
                {job.remote && job.location !== "Remote" ? `, ${job.location}` : ""}
              </span>
            </p>
            <p className="mt-2 flex items-center gap-1 text-sm text-muted-foreground">
              <DollarSign className="h-3.5 w-3.5" />
              Compensation varies — see listing
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {skills.map((skill) => (
                <Badge
                  key={skill}
                  variant="secondary"
                  className="rounded-md bg-muted/50 text-xs font-normal"
                >
                  {skill}
                </Badge>
              ))}
              {extraSkills > 0 && (
                <Badge variant="outline" className="text-xs font-normal">
                  +{extraSkills} skills match
                </Badge>
              )}
            </div>
          </div>
        </div>

        <div className="flex shrink-0 flex-col items-end gap-3 sm:min-w-[140px]">
          <MatchScoreDisplay score={job.matchScore} size="md" />
          {featured || job.matchScore >= 85 ? (
            <Link
              href={job.url}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants(),
                "rounded-lg bg-primary text-primary-foreground hover:bg-primary/90"
              )}
            >
              Apply Now
            </Link>
          ) : (
            <Link
              href={`/job/${encodeURIComponent(job.id)}`}
              onClick={() =>
                sessionStorage.setItem(`job-${job.id}`, JSON.stringify(job))
              }
              className="text-sm font-medium text-primary hover:underline"
            >
              View Details
            </Link>
          )}
        </div>
      </div>
    </motion.article>
  );
}
