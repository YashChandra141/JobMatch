export type JobSource =
  | "remotive"
  | "arbeitnow"
  | "adzuna"
  | "linkedin"
  | "xjobs";

export type Job = {
  id: string;
  title: string;
  company: string;
  location: string;
  remote: boolean;
  url: string;
  description: string;
  tags: string[];
  source: JobSource;
  postedAt?: string;
};

export type RankedJob = Job & {
  matchScore: number;
  matchedSkills: string[];
};

export type ParsedResume = {
  skills: string[];
  jobTitles: string[];
  yearsHint?: number;
  seniority?: string;
  summary?: string;
  rawTextPreview?: string;
};

export type JobSearchRequest = {
  query?: string;
  domains?: string[];
  remote?: boolean;
  resumeProfile?: ParsedResume;
  page?: number;
};

export type JobSearchResponse = {
  jobs: RankedJob[];
  total: number;
  sources: JobSource[];
};
