import OpenAI from "openai";
import { z } from "zod";
import type { ParsedResume } from "@/lib/types/job";

const nimResponseSchema = z.object({
  skills: z.array(z.string()).default([]),
  titles: z.array(z.string()).default([]),
  seniority: z.string().optional(),
  summary: z.string().optional(),
});

export function isNimConfigured(): boolean {
  return Boolean(process.env.NVIDIA_API_KEY);
}

function getNimClient(): OpenAI {
  return new OpenAI({
    apiKey: process.env.NVIDIA_API_KEY,
    baseURL: "https://integrate.api.nvidia.com/v1",
  });
}

export async function enhanceResumeWithNim(
  resumeText: string,
  local: ParsedResume
): Promise<ParsedResume> {
  if (!isNimConfigured()) return local;

  const client = getNimClient();
  const model = process.env.NIM_MODEL ?? "meta/llama-3.1-8b-instruct";
  const truncated = resumeText.slice(0, 8000);

  try {
    const completion = await client.chat.completions.create({
      model,
      temperature: 0.2,
      response_format: { type: "json_object" },
      messages: [
        {
          role: "system",
          content:
            "Extract structured resume data. Return JSON only with keys: skills (string[]), titles (string[]), seniority (string), summary (string).",
        },
        {
          role: "user",
          content: truncated,
        },
      ],
    });

    const raw = completion.choices[0]?.message?.content;
    if (!raw) return local;

    const parsed = nimResponseSchema.parse(JSON.parse(raw));
    const skills = [...new Set([...local.skills, ...parsed.skills])];
    const jobTitles =
      parsed.titles.length > 0
        ? [...new Set([...parsed.titles, ...local.jobTitles])]
        : local.jobTitles;

    return {
      ...local,
      skills,
      jobTitles,
      seniority: parsed.seniority ?? local.seniority,
      summary: parsed.summary ?? local.summary,
    };
  } catch {
    return local;
  }
}
