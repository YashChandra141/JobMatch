"use client";

import { useCallback, useState } from "react";
import { Upload, FileText, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import type { ParsedResume } from "@/lib/types/job";
import { saveResumeProfile } from "@/lib/resume-store";

export function ResumeDropzone({
  onParsed,
  className,
  id = "resume",
}: {
  onParsed?: (profile: ParsedResume) => void;
  className?: string;
  id?: string;
}) {
  const [loading, setLoading] = useState(false);
  const [profile, setProfile] = useState<ParsedResume | null>(null);

  const handleFile = useCallback(
    async (file: File) => {
      setLoading(true);
      try {
        const formData = new FormData();
        formData.append("file", file);
        const res = await fetch("/api/resume/parse", {
          method: "POST",
          body: formData,
        });
        if (!res.ok) {
          const err = await res.json();
          throw new Error(err.error ?? "Parse failed");
        }
        const parsed = (await res.json()) as ParsedResume;
        setProfile(parsed);
        saveResumeProfile(parsed);
        onParsed?.(parsed);
        toast.success(`Found ${parsed.skills.length} skills on your resume`);
      } catch (e) {
        toast.error(e instanceof Error ? e.message : "Failed to parse resume");
      } finally {
        setLoading(false);
      }
    },
    [onParsed]
  );

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      const file = e.dataTransfer.files[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  return (
    <div
      id={id}
      onDragOver={(e) => e.preventDefault()}
      onDrop={onDrop}
      className={cn(
        "relative flex min-h-[140px] flex-col items-center justify-center rounded-xl border-2 border-dashed border-border/60 bg-card/30 p-8 backdrop-blur transition hover:border-primary/40 hover:bg-card/50",
        className
      )}
    >
      <input
        type="file"
        accept=".pdf,.docx,.txt"
        className="absolute inset-0 cursor-pointer opacity-0"
        disabled={loading}
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) handleFile(file);
        }}
      />
      {loading ? (
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      ) : profile ? (
        <div className="text-center">
          <FileText className="mx-auto h-8 w-8 text-emerald-400" />
          <p className="mt-2 font-medium">Resume loaded</p>
          <p className="mt-1 text-sm text-muted-foreground">
            {profile.skills.slice(0, 5).join(", ")}
            {profile.skills.length > 5 ? "…" : ""}
          </p>
        </div>
      ) : (
        <>
          <Upload className="h-8 w-8 text-muted-foreground" />
          <p className="mt-3 font-medium">Drop your resume here</p>
          <p className="text-sm text-muted-foreground">
            PDF, DOCX, or TXT · max 5MB
          </p>
        </>
      )}
    </div>
  );
}
