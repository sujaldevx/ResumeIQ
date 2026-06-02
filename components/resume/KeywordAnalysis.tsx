"use client";

import { IKeywordAnalysis } from "@/types";

interface Props {
  keywords: IKeywordAnalysis;
  jobMatchScore: number | null;
}

export function KeywordAnalysis({ keywords, jobMatchScore }: Props) {
  return (
    <div className="space-y-5">
      {jobMatchScore !== null && (
        <div className="rounded-xl border border-indigo-500/20 bg-indigo-500/5 px-4 py-3 text-sm">
          <span className="text-muted-foreground">Job match score: </span>
          <span className="font-700 text-indigo-400">{jobMatchScore}%</span>
          <span className="text-muted-foreground"> — based on keyword and skill overlap with the job description.</span>
        </div>
      )}

      <KeywordGroup
        title="Missing Keywords"
        subtitle="Add these to pass ATS filters"
        items={keywords.missing}
        variant="missing"
      />
      <KeywordGroup
        title="Matching Keywords"
        subtitle="Already present in your resume"
        items={keywords.matching}
        variant="match"
      />
      <KeywordGroup
        title="Weak / Generic Keywords"
        subtitle="Replace with stronger action verbs"
        items={keywords.weak}
        variant="weak"
      />
    </div>
  );
}

function KeywordGroup({
  title,
  subtitle,
  items,
  variant,
}: {
  title: string;
  subtitle: string;
  items: string[];
  variant: "missing" | "match" | "weak";
}) {
  const styles = {
    missing: "bg-red-500/10 text-red-300 border border-red-500/20",
    match: "bg-emerald-500/10 text-emerald-300 border border-emerald-500/20",
    weak: "bg-amber-500/10 text-amber-300 border border-amber-500/20",
  };

  if (!items?.length) return null;

  return (
    <div>
      <div className="mb-2">
        <span className="text-xs font-700 uppercase tracking-wider text-muted-foreground">
          {title}
        </span>
        <span className="ml-2 text-xs text-muted-foreground/60">{subtitle}</span>
      </div>
      <div className="flex flex-wrap gap-2">
        {items.map((kw) => (
          <span key={kw} className={`rounded-full px-3 py-1 text-xs font-500 ${styles[variant]}`}>
            {kw}
          </span>
        ))}
      </div>
    </div>
  );
}
