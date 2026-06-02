"use client";

import { IRewriteSuggestion } from "@/types";
import { ArrowRight } from "lucide-react";

interface Props {
  rewrites: IRewriteSuggestion[];
}

export function RewriteSuggestions({ rewrites }: Props) {
  return (
    <div className="space-y-5">
      {rewrites.map((rw, i) => (
        <div key={i} className="space-y-2">
          <div className="flex items-center gap-2 text-xs font-700 uppercase tracking-wider text-muted-foreground">
            <span>{rw.section}</span>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-red-500/20 bg-red-500/5 p-4">
              <div className="mb-2 text-xs font-700 uppercase tracking-wider text-red-400">
                Original
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">{rw.original}</p>
            </div>
            <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-4">
              <div className="mb-2 flex items-center gap-1.5 text-xs font-700 uppercase tracking-wider text-emerald-400">
                <ArrowRight className="h-3 w-3" />
                AI-Improved
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">{rw.improved}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
