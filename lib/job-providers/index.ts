import { fetchAdzunaJobs, isAdzunaConfigured } from "@/lib/job-providers/adzuna";
import { fetchArbeitnowJobs } from "@/lib/job-providers/arbeitnow";
import {
  fetchLinkedInJobs,
  isLinkedInConfigured,
} from "@/lib/job-providers/linkedin";
import { fetchRemotiveJobs } from "@/lib/job-providers/remotive";
import { fetchXJobs } from "@/lib/job-providers/xjobs";
import { isJSearchConfigured } from "@/lib/job-providers/jsearch-client";
import type { Job, JobSource } from "@/lib/types/job";

export async function fetchAllJobs(options: {
  query?: string;
  domains?: string[];
}): Promise<{ jobs: Job[]; sources: JobSource[] }> {
  const results = await Promise.allSettled([
    fetchRemotiveJobs(options),
    fetchArbeitnowJobs(options),
    isAdzunaConfigured() ? fetchAdzunaJobs(options) : Promise.resolve([]),
    isLinkedInConfigured() ? fetchLinkedInJobs(options) : Promise.resolve([]),
    isJSearchConfigured() ? fetchXJobs(options) : Promise.resolve([]),
  ]);

  const jobs: Job[] = [];
  const sources: JobSource[] = [];

  const labels: JobSource[] = [
    "remotive",
    "arbeitnow",
    "adzuna",
    "linkedin",
    "xjobs",
  ];
  results.forEach((result, i) => {
    if (result.status === "fulfilled" && result.value.length > 0) {
      jobs.push(...result.value);
      sources.push(labels[i]);
    }
  });

  return { jobs: dedupeJobs(jobs), sources: [...new Set(sources)] };
}

function dedupeJobs(jobs: Job[]): Job[] {
  const seen = new Set<string>();
  return jobs.filter((job) => {
    const key = `${job.title.toLowerCase()}|${job.company.toLowerCase()}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}
