import { getCached, setCached } from "@/lib/cache";
import type { Job } from "@/lib/types/job";

type AdzunaJob = {
  id: string;
  title: string;
  company: { display_name: string };
  location: { display_name: string };
  redirect_url: string;
  description: string;
  created: string;
  contract_type?: string;
};

type AdzunaResponse = {
  results: AdzunaJob[];
  count: number;
};

export function isAdzunaConfigured(): boolean {
  return Boolean(process.env.ADZUNA_APP_ID && process.env.ADZUNA_APP_KEY);
}

export async function fetchAdzunaJobs(options: {
  query?: string;
  country?: string;
}): Promise<Job[]> {
  if (!isAdzunaConfigured()) return [];

  const country = options.country ?? "us";
  const what = options.query?.trim() || "software engineer";
  const cacheKey = `adzuna:${country}:${what}`;
  const cached = getCached<Job[]>(cacheKey);
  if (cached) return cached;

  const appId = process.env.ADZUNA_APP_ID!;
  const appKey = process.env.ADZUNA_APP_KEY!;
  const params = new URLSearchParams({
    app_id: appId,
    app_key: appKey,
    what,
    results_per_page: "50",
  });

  const url = `https://api.adzuna.com/v1/api/jobs/${country}/search/1?${params}`;
  const res = await fetch(url, { next: { revalidate: 300 } });
  if (!res.ok) throw new Error(`Adzuna API error: ${res.status}`);

  const data = (await res.json()) as AdzunaResponse;
  const jobs: Job[] = data.results.map((j) => ({
    id: `adzuna-${j.id}`,
    title: j.title,
    company: j.company.display_name,
    location: j.location.display_name,
    remote: /remote/i.test(j.location.display_name),
    url: j.redirect_url,
    description: j.description,
    tags: j.contract_type ? [j.contract_type] : [],
    source: "adzuna" as const,
    postedAt: j.created,
  }));

  setCached(cacheKey, jobs, 10 * 60 * 1000);
  return jobs;
}
