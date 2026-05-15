"use client";

import { CheckCircle2, AlertCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { RankedJob } from "@/lib/types/job";
import { loadResumeProfile } from "@/lib/resume-store";

export function MatchAnalysis({ job }: { job: RankedJob }) {
  const resume = loadResumeProfile();
  const skills = resume?.skills ?? [];

  const aligned = job.matchedSkills.slice(0, 2);
  const missing = skills
    .filter((s) => !job.matchedSkills.includes(s))
    .slice(0, 1);

  return (
    <Card className="border-border/60 bg-card/50">
      <CardHeader className="pb-3">
        <CardTitle className="text-base">Match Analysis</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4 text-sm">
        <p className="text-muted-foreground">
          Based on your uploaded resume, here is why you are a strong fit:
        </p>
        {aligned.map((skill) => (
          <div key={skill} className="flex gap-3">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
            <div>
              <p className="font-medium">Tech Stack Alignment</p>
              <p className="text-muted-foreground">
                Your experience with {skill} matches this role&apos;s requirements.
              </p>
            </div>
          </div>
        ))}
        {job.matchScore >= 80 && (
          <div className="flex gap-3">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
            <div>
              <p className="font-medium">Seniority Match</p>
              <p className="text-muted-foreground">
                Your profile aligns well with the experience level for this position.
              </p>
            </div>
          </div>
        )}
        {missing.length > 0 && (
          <div className="flex gap-3">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
            <div>
              <p className="font-medium">Skill Gap</p>
              <p className="text-muted-foreground">
                Consider highlighting {missing[0]} more prominently on your resume.
              </p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
