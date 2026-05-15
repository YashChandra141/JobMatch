import {
  fetchJSearchJobs,
  isJSearchConfigured,
  type JSearchJob,
} from "@/lib/job-providers/jsearch-client";
import type { Job } from "@/lib/types/job";

const X_EMPLOYER_PATTERN =
  /^(x|twitter|x corp\.?|twitter inc\.?|x\.? corp\.?)$/i;

function isXEmployerJob(job: JSearchJob): boolean {
  const name = job.employer_name?.trim() ?? "";
  if (X_EMPLOYER_PATTERN.test(name)) return true;
  if (/\btwitter\b/i.test(name) && name.length < 40) return true;

  const link = job.job_apply_link?.toLowerCase() ?? "";
  return (
    link.includes("careers.x.com") ||
    link.includes("twitter.wd5.myworkdayjobs.com") ||
    link.includes("x.wd5.myworkdayjobs.com")
  );
}

function mapToJob(job: JSearchJob): Job {
  const location = [job.job_city, job.job_state, job.job_country]
    .filter(Boolean)
    .join(", ");

  return {
    id: `xjobs-${job.job_id}`,
    title: job.job_title,
    company: job.employer_name,
    location: location || "Unknown",
    remote: Boolean(job.job_is_remote),
    url: job.job_apply_link,
    description: job.job_description ?? "",
    tags: job.job_employment_type ? [job.job_employment_type] : [],
    source: "xjobs",
    postedAt: job.job_posted_at_datetime_utc,
  };
}

export async function fetchXJobs(options: {
  query?: string;
  domains?: string[];
}): Promise<Job[]> {
  if (!isJSearchConfigured()) return [];

  const jobs = await fetchJSearchJobs({
    query: options.query,
    domains: options.domains,
    querySuffix: "Twitter X careers",
    cacheKeySuffix: "xjobs",
  });

  return jobs.filter(isXEmployerJob).map(mapToJob).slice(0, 30);
}
