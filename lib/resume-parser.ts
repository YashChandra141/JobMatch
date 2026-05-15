import mammoth from "mammoth";
import skillsTaxonomy from "@/lib/skills-taxonomy.json";
import { enhanceResumeWithNim } from "@/lib/nim-client";
import type { ParsedResume } from "@/lib/types/job";

const ALL_SKILLS = [
  ...skillsTaxonomy.languages,
  ...skillsTaxonomy.frameworks,
  ...skillsTaxonomy.cloud,
  ...skillsTaxonomy.data,
  ...skillsTaxonomy.ai,
  ...skillsTaxonomy.mobile,
  ...skillsTaxonomy.tools,
  ...skillsTaxonomy.roles,
];

export async function parseResumeFile(
  buffer: Buffer,
  filename: string,
  mimeType?: string
): Promise<ParsedResume> {
  const ext = filename.split(".").pop()?.toLowerCase() ?? "";
  let text = "";

  if (ext === "pdf" || mimeType === "application/pdf") {
    text = await extractPdfText(buffer);
  } else if (
    ext === "docx" ||
    mimeType ===
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
  ) {
    const result = await mammoth.extractRawText({ buffer });
    text = result.value;
  } else {
    text = buffer.toString("utf-8");
  }

  const local = extractLocally(text);
  const enhanced = await enhanceResumeWithNim(text, local);
  return {
    ...enhanced,
    rawTextPreview: text.slice(0, 500),
  };
}

async function extractPdfText(buffer: Buffer): Promise<string> {
  const { PDFParse } = await import("pdf-parse");
  const parser = new PDFParse({ data: buffer });
  try {
    const result = await parser.getText();
    return result.text;
  } finally {
    await parser.destroy();
  }
}

function extractLocally(text: string): ParsedResume {
  const normalized = text.toLowerCase();
  const skills: string[] = [];
  const jobTitles: string[] = [];

  for (const skill of ALL_SKILLS) {
    const pattern = new RegExp(`\\b${escapeRegex(skill)}\\b`, "i");
    if (pattern.test(normalized) && !skills.includes(skill)) {
      skills.push(skill);
    }
  }

  const titlePatterns = [
    /(?:^|\n)\s*([A-Z][a-z]+(?:\s+[A-Z][a-z]+){0,4}\s+(?:Engineer|Developer|Architect|Manager|Analyst|Designer|Scientist))/g,
  ];
  for (const pattern of titlePatterns) {
    let match: RegExpExecArray | null;
    while ((match = pattern.exec(text)) !== null) {
      const title = match[1].trim();
      if (title.length < 60 && !jobTitles.includes(title)) {
        jobTitles.push(title);
      }
    }
  }

  const yearsMatch = normalized.match(/(\d+)\+?\s*years?\s+(?:of\s+)?experience/);
  const seniority = inferSeniority(normalized);

  return {
    skills: skills.slice(0, 50),
    jobTitles: jobTitles.slice(0, 10),
    yearsHint: yearsMatch ? parseInt(yearsMatch[1], 10) : undefined,
    seniority,
    summary: text.slice(0, 280).replace(/\s+/g, " ").trim(),
  };
}

function inferSeniority(text: string): string | undefined {
  if (/\b(principal|staff|distinguished)\b/.test(text)) return "principal";
  if (/\b(senior|sr\.?)\b/.test(text)) return "senior";
  if (/\b(junior|jr\.?|entry)\b/.test(text)) return "junior";
  if (/\b(lead|manager|director)\b/.test(text)) return "lead";
  return undefined;
}

function escapeRegex(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
