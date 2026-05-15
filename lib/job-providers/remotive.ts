import { getDomain } from "@/lib/domains";
import { getCached, setCached } from "@/lib/cache";
import type { Job } from "@/lib/types/job";

type RemotiveJob = {
  id: number;
  title: string;
  company_name: string;
  candidate_required_location: string;
  job_type: string;
  publication_date: string;
  url: string;
  description: string;
  tags: string[];
  category: string;
};

type RemotiveResponse = {
  "job-count": number;
  jobs: RemotiveJob[];
};

export async function fetchRemotiveJobs(options: {
  query?: string;
  domains?: string[];
}): Promise<Job[]> {
  const category =
    options.domains?.map((d) => getDomain(d)?.remotiveCategory).find(Boolean) ??
    "software-dev";

  const cacheKey = `remotive:${category}:${options.query ?? ""}`;
  const cached = getCached<Job[]>(cacheKey);
  if (cached) return cached;

  const params = new URLSearchParams();
  if (category) params.set("category", category);
  if (options.query?.trim()) params.set("search", options.query.trim());

  const url = `https://remotive.com/api/remote-jobs?${params.toString()}`;
  const res = await fetch(url, {
    headers: { Accept: "application/json" },
    next: { revalidate: 300 },
  });

  if (!res.ok) {
    throw new Error(`Remotive API error: ${res.status}`);
  }

  const data = (await res.json()) as RemotiveResponse;
  const jobs: Job[] = data.jobs.map((j) => ({
    id: `remotive-${j.id}`,
    title: j.title,
    company: j.company_name,
    location: j.candidate_required_location || "Remote",
    remote: true,
    url: j.url,
    description: stripHtml(j.description),
    tags: j.tags ?? [],
    source: "remotive" as const,
    postedAt: j.publication_date,
  }));

  setCached(cacheKey, jobs, 10 * 60 * 1000);
  return jobs;
}

function stripHtml(html: string): string {
  return html
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}
