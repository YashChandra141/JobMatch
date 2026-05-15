import { getCached, setCached } from "@/lib/cache";
import { getDomainKeywords } from "@/lib/domains";

export type JSearchJob = {
  job_id: string;
  job_title: string;
  employer_name: string;
  job_apply_link: string;
  job_description: string;
  job_city?: string;
  job_state?: string;
  job_country?: string;
  job_posted_at_datetime_utc?: string;
  job_is_remote?: boolean;
  job_publisher?: string;
  job_employment_type?: string;
};

type JSearchResponse = {
  status: string;
  data: JSearchJob[];
};

export function isJSearchConfigured(): boolean {
  return Boolean(process.env.RAPIDAPI_KEY);
}

function buildQuery(base?: string, domains?: string[]): string {
  const parts: string[] = [];
  if (base?.trim()) parts.push(base.trim());
  const domainKw = getDomainKeywords(domains ?? []).slice(0, 3);
  parts.push(...domainKw);
  return parts.join(" ") || "software engineer";
}

export async function fetchJSearchJobs(options: {
  query?: string;
  domains?: string[];
  querySuffix?: string;
  cacheKeySuffix?: string;
}): Promise<JSearchJob[]> {
  if (!isJSearchConfigured()) return [];

  const query = [buildQuery(options.query, options.domains), options.querySuffix]
    .filter(Boolean)
    .join(" ")
    .trim();

  const cacheKey = `jsearch:${options.cacheKeySuffix ?? "all"}:${query}`;
  const cached = getCached<JSearchJob[]>(cacheKey);
  if (cached) return cached;

  const params = new URLSearchParams({
    query,
    page: "1",
    num_pages: "1",
    date_posted: "month",
  });

  const res = await fetch(
    `https://jsearch.p.rapidapi.com/search?${params.toString()}`,
    {
      headers: {
        "X-RapidAPI-Key": process.env.RAPIDAPI_KEY!,
        "X-RapidAPI-Host": "jsearch.p.rapidapi.com",
      },
      next: { revalidate: 300 },
    }
  );

  if (!res.ok) {
    throw new Error(`JSearch API error: ${res.status}`);
  }

  const json = (await res.json()) as JSearchResponse;
  const jobs = json.data ?? [];
  setCached(cacheKey, jobs, 10 * 60 * 1000);
  return jobs;
}
