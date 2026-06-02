"use client";

import { ISectionFeedback } from "@/types";
import { getRatingBadgeClass } from "@/lib/utils";
import { CheckCircle2, AlertCircle, XCircle } from "lucide-react";

interface Props {
  feedback: ISectionFeedback[];
}

const ratingIcon = {
  Strong: <CheckCircle2 className="h-4 w-4 text-emerald-400" />,
  Good: <AlertCircle className="h-4 w-4 text-amber-400" />,
  "Needs Work": <XCircle className="h-4 w-4 text-red-400" />,
};

export function SectionFeedback({ feedback }: Props) {
  return (
    <div className="space-y-3">
      {feedback.map((item) => (
        <div
          key={item.section}
          className="rounded-xl border border-border bg-white/[0.02] p-4 transition-colors hover:bg-white/[0.04]"
        >
          <div className="mb-2 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              {ratingIcon[item.rating]}
              <span className="font-600 text-sm">{item.section}</span>
            </div>
            <span className={`rounded-md px-2 py-0.5 text-xs font-600 ${getRatingBadgeClass(item.rating)}`}>
              {item.rating}
            </span>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground">{item.feedback}</p>
        </div>
      ))}
    </div>
  );
}
