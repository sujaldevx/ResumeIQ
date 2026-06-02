"use client";

import { IAtsBreakdown } from "@/types";

interface Props {
  breakdown: IAtsBreakdown;
}

export function ScoreBreakdown({ breakdown }: Props) {
  return (
    <div className="space-y-3.5">
      {Object.entries(breakdown).map(([key, value]) => {
        const color =
          value >= 80 ? "#10b981" : value >= 60 ? "#f59e0b" : "#ef4444";
        return (
          <div key={key} className="flex items-center gap-3">
            <div className="w-28 shrink-0 text-sm text-muted-foreground">{key}</div>
            <div className="flex-1 h-2 rounded-full bg-white/5 overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-1000 ease-out"
                style={{ width: `${value}%`, background: color }}
              />
            </div>
            <div
              className="w-8 text-right text-sm font-700 font-display"
              style={{ color }}
            >
              {value}
            </div>
          </div>
        );
      })}
    </div>
  );
}
