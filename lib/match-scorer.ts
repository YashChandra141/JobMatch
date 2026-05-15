import { getDomainKeywords } from "@/lib/domains";
import type { Job, ParsedResume, RankedJob } from "@/lib/types/job";

function normalize(text: string): string {
  return text.toLowerCase().replace(/\s+/g, " ");
}

function jaccard(a: string[], b: string[]): number {
  if (a.length === 0 || b.length === 0) return 0;
  const setA = new Set(a.map((s) => s.toLowerCase()));
  const setB = new Set(b.map((s) => s.toLowerCase()));
  let intersection = 0;
  for (const item of setA) {
    if (setB.has(item)) intersection++;
  }
  const union = new Set([...setA, ...setB]).size;
  return union === 0 ? 0 : intersection / union;
}

function countKeywordHits(text: string, keywords: string[]): number {
  const normalized = normalize(text);
  let hits = 0;
  for (const kw of keywords) {
    if (normalized.includes(kw.toLowerCase())) hits++;
  }
  return hits;
}

export function scoreJob(
  job: Job,
  options: {
    query?: string;
    domains?: string[];
    remote?: boolean;
    resume?: ParsedResume;
  }
): RankedJob {
  const blob = normalize(
    `${job.title} ${job.company} ${job.description} ${job.tags.join(" ")}`
  );

  let queryScore = 0;
  if (options.query?.trim()) {
    const q = normalize(options.query);
    queryScore = blob.includes(q) ? 1 : q.split(" ").some((w) => blob.includes(w)) ? 0.6 : 0;
  } else {
    queryScore = 0.5;
  }

  const domainKeywords = getDomainKeywords(options.domains ?? []);
  let domainScore = 0;
  if (domainKeywords.length > 0) {
    const hits = countKeywordHits(blob, domainKeywords);
    domainScore = Math.min(1, hits / Math.max(3, domainKeywords.length * 0.15));
  } else {
    domainScore = 0.5;
  }

  const resumeSkills = options.resume?.skills ?? [];
  const jobSkillPool = [
    ...job.tags,
    ...job.description.split(/[\s,;]+/).filter((w) => w.length > 2),
  ];
  const matchedSkills = resumeSkills.filter((skill) => {
    const s = skill.toLowerCase();
    return blob.includes(s) || jobSkillPool.some((t) => t.toLowerCase().includes(s));
  });
  const skillScore = jaccard(resumeSkills, jobSkillPool);

  let remoteScore = 0.5;
  if (options.remote === true) {
    remoteScore = job.remote ? 1 : 0;
  } else if (options.remote === false) {
    remoteScore = job.remote ? 0.3 : 1;
  }

  const matchScore = Math.round(
    (queryScore * 25 + domainScore * 25 + skillScore * 35 + remoteScore * 15) * 100
  ) / 100;

  return {
    ...job,
    matchScore: Math.min(100, Math.max(0, matchScore)),
    matchedSkills,
  };
}

export function rankJobs(
  jobs: Job[],
  options: {
    query?: string;
    domains?: string[];
    remote?: boolean;
    resume?: ParsedResume;
  }
): RankedJob[] {
  return jobs
    .map((job) => scoreJob(job, options))
    .sort((a, b) => b.matchScore - a.matchScore);
}
