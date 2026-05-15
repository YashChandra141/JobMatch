import {
  fetchJSearchJobs,
  isJSearchConfigured,
  type JSearchJob,
} from "@/lib/job-providers/jsearch-client";
import type { Job } from "@/lib/types/job";

export function isLinkedInConfigured(): boolean {
  return isJSearchConfigured();
}

function isLinkedInListing(job: JSearchJob): boolean {
  const link = job.job_apply_link?.toLowerCase() ?? "";
  const publisher = job.job_publisher?.toLowerCase() ?? "";
  return link.includes("linkedin.com") || publisher.includes("linkedin");
}

function mapToJob(job: JSearchJob): Job {
  const location = [job.job_city, job.job_state, job.job_country]
    .filter(Boolean)
    .join(", ");

  return {
    id: `linkedin-${job.job_id}`,
    title: job.job_title,
    company: job.employer_name,
    location: location || "Unknown",
    remote: Boolean(job.job_is_remote),
    url: job.job_apply_link,
    description: job.job_description ?? "",
    tags: job.job_employment_type ? [job.job_employment_type] : [],
    source: "linkedin",
    postedAt: job.job_posted_at_datetime_utc,
  };
}

export async function fetchLinkedInJobs(options: {
  query?: string;
  domains?: string[];
}): Promise<Job[]> {
  if (!isLinkedInConfigured()) return [];

  const jobs = await fetchJSearchJobs({
    ...options,
    cacheKeySuffix: "linkedin",
  });

  return jobs.filter(isLinkedInListing).map(mapToJob).slice(0, 50);
}
