import { getCached, setCached } from "@/lib/cache";
import type { Job } from "@/lib/types/job";

type ArbeitnowJob = {
  slug: string;
  title: string;
  company_name: string;
  location: string;
  remote: boolean;
  url: string;
  description: string;
  tags: string[];
  created_at?: string;
};

type ArbeitnowResponse = {
  data: ArbeitnowJob[];
  links?: { next?: string };
  meta?: { current_page?: number; last_page?: number };
};

export async function fetchArbeitnowJobs(options: {
  query?: string;
  domains?: string[];
  maxPages?: number;
}): Promise<Job[]> {
  const cacheKey = `arbeitnow:${options.query ?? ""}:${(options.domains ?? []).join(",")}`;
  const cached = getCached<Job[]>(cacheKey);
  if (cached) return cached;

  const allJobs: Job[] = [];
  let url: string | undefined = "https://www.arbeitnow.com/api/job-board-api";
  let pages = 0;
  const maxPages = options.maxPages ?? 3;

  while (url && pages < maxPages) {
    const res = await fetch(url, {
      headers: { Accept: "application/json" },
      next: { revalidate: 300 },
    });
    if (!res.ok) throw new Error(`Arbeitnow API error: ${res.status}`);

    const data = (await res.json()) as ArbeitnowResponse;
    for (const j of data.data) {
      allJobs.push({
        id: `arbeitnow-${j.slug}`,
        title: j.title,
        company: j.company_name,
        location: j.location || "Unknown",
        remote: j.remote,
        url: j.url,
        description: j.description || "",
        tags: j.tags ?? [],
        source: "arbeitnow",
        postedAt: j.created_at,
      });
    }

    url = data.links?.next;
    pages++;
  }

  const filtered = filterJobs(allJobs, options.query, options.domains);
  setCached(cacheKey, filtered, 10 * 60 * 1000);
  return filtered;
}

function filterJobs(jobs: Job[], query?: string, domains?: string[]): Job[] {
  if (!query?.trim() && (!domains || domains.length === 0)) {
    return jobs.slice(0, 150);
  }

  const q = query?.toLowerCase() ?? "";
  return jobs
    .filter((job) => {
      const blob = `${job.title} ${job.description} ${job.tags.join(" ")}`.toLowerCase();
      const queryMatch = !q || blob.includes(q) || q.split(" ").some((w) => blob.includes(w));
      return queryMatch;
    })
    .slice(0, 150);
}
