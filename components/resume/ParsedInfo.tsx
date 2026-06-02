"use client";

import { IParsedResume } from "@/types";

interface Props {
  parsed: IParsedResume;
}

export function ParsedInfo({ parsed }: Props) {
  const fields: [string, string | undefined][] = [
    ["Name", parsed.name],
    ["Email", parsed.email],
    ["Phone", parsed.phone],
    ["Location", parsed.location],
    ["Title", parsed.title],
  ];

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {fields.map(([label, value]) => (
          <div key={label} className="rounded-lg border border-border bg-white/[0.02] px-3.5 py-3">
            <div className="mb-0.5 text-xs text-muted-foreground">{label}</div>
            <div className="text-sm font-500 truncate">{value || "—"}</div>
          </div>
        ))}
      </div>
      {parsed.summary && (
        <div className="rounded-lg border border-border bg-white/[0.02] px-3.5 py-3">
          <div className="mb-1 text-xs text-muted-foreground">Summary</div>
          <p className="text-sm leading-relaxed text-muted-foreground line-clamp-3">{parsed.summary}</p>
        </div>
      )}
    </div>
  );
}
