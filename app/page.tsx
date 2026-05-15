"use client";

import { useRouter } from "next/navigation";
import { Globe } from "lucide-react";
import { HeroScene } from "@/components/motion/hero-scene";
import { ResumeDropzone } from "@/components/jobs/resume-dropzone";
import { SearchBar } from "@/components/jobs/search-bar";
import { DomainCard } from "@/components/jobs/domain-card";
import { DOMAINS } from "@/lib/domains";

export default function HomePage() {
  const router = useRouter();

  return (
    <div className="relative min-h-[calc(100vh-8rem)]">
      <HeroScene>
        <section className="relative mx-auto max-w-6xl px-4 pb-24 pt-12 lg:px-6">
          <div className="hero-glow mx-auto max-w-3xl text-center">
            <p className="hero-fade mb-6 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
              <Globe className="h-3.5 w-3.5 text-primary" />
              Resume-powered job search
            </p>
            <h1 className="hero-fade font-heading text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Find your dream job in seconds
            </h1>
            <p className="hero-fade mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
              Upload your resume, pick a domain — SDE, AI, DevOps, and more —
              and get ranked matches from top remote job boards instantly.
            </p>
          </div>

          <div className="hero-fade mx-auto mt-10 max-w-2xl">
            <SearchBar />
          </div>

          <div id="resume" className="hero-fade mx-auto mt-6 max-w-xl scroll-mt-24">
            <ResumeDropzone />
          </div>

          <div className="hero-fade mt-20">
            <h2 className="mb-8 text-center text-2xl font-semibold">
              Browse by domain
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
              {DOMAINS.map((domain, i) => (
                <DomainCard
                  key={domain.id}
                  domain={domain}
                  index={i}
                  onClick={() =>
                    router.push(
                      `/search?domain=${domain.id}&q=${encodeURIComponent(domain.keywords[0])}`
                    )
                  }
                />
              ))}
            </div>
          </div>
        </section>
      </HeroScene>
    </div>
  );
}
