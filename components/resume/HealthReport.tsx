"use client";

import { IHealthMetrics } from "@/types";
import { getGradeColor } from "@/lib/utils";

interface Props {
  grade: string;
  metrics: IHealthMetrics;
  summary: string;
}

const metricColor = (val: string) => {
  if (val === "Excellent") return "text-emerald-400";
  if (val === "Good") return "text-amber-400";
  return "text-red-400";
};

const metricDot = (val: string) => {
  if (val === "Excellent") return "bg-emerald-400";
  if (val === "Good") return "bg-amber-400";
  return "bg-red-400";
};

export function HealthReport({ grade, metrics, summary }: Props) {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-5 rounded-xl border border-border bg-white/[0.02] p-5">
        <div className={`font-display text-6xl font-800 leading-none ${getGradeColor(grade)}`}>
          {grade}
        </div>
        <div className="flex-1 divide-y divide-border">
          {Object.entries(metrics).map(([metric, value]) => (
            <div key={metric} className="flex items-center justify-between py-2">
              <span className="text-sm text-muted-foreground">{metric}</span>
              <div className="flex items-center gap-2">
                <span className={`h-2 w-2 rounded-full ${metricDot(value)}`} />
                <span className={`text-sm font-600 ${metricColor(value)}`}>{value}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
      {summary && (
        <div className="rounded-xl border border-border bg-white/[0.02] p-4">
          <p className="text-sm leading-relaxed text-muted-foreground">{summary}</p>
        </div>
      )}
    </div>
  );
}
