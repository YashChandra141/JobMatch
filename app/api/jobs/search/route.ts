import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { fetchAllJobs } from "@/lib/job-providers";
import { rankJobs } from "@/lib/match-scorer";
import type { JobSearchResponse } from "@/lib/types/job";

const searchSchema = z.object({
  query: z.string().optional(),
  domains: z.array(z.string()).optional(),
  remote: z.boolean().optional(),
  resumeProfile: z
    .object({
      skills: z.array(z.string()),
      jobTitles: z.array(z.string()),
      yearsHint: z.number().optional(),
      seniority: z.string().optional(),
      summary: z.string().optional(),
    })
    .optional(),
  page: z.number().optional(),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = searchSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid request", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const { query, domains, remote, resumeProfile } = parsed.data;

    const { jobs, sources } = await fetchAllJobs({ query, domains });
    const ranked = rankJobs(jobs, {
      query,
      domains,
      remote,
      resume: resumeProfile,
    });

    const response: JobSearchResponse = {
      jobs: ranked,
      total: ranked.length,
      sources,
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error("Job search error:", error);
    return NextResponse.json(
      { error: "Failed to search jobs" },
      { status: 500 }
    );
  }
}
