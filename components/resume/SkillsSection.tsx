"use client";

import { ISkillCategories } from "@/types";

interface Props {
  skills: ISkillCategories;
}

const categoryColors: Record<string, string> = {
  Technical: "bg-indigo-500/10 text-indigo-300 border-indigo-500/20",
  Frameworks: "bg-purple-500/10 text-purple-300 border-purple-500/20",
  Databases: "bg-cyan-500/10 text-cyan-300 border-cyan-500/20",
  Cloud: "bg-sky-500/10 text-sky-300 border-sky-500/20",
  "Soft Skills": "bg-pink-500/10 text-pink-300 border-pink-500/20",
};

export function SkillsSection({ skills }: Props) {
  const entries = Object.entries(skills).filter(([, v]) => v?.length > 0);

  return (
    <div className="space-y-4">
      {entries.map(([category, items]) => (
        <div key={category} className="rounded-xl bg-white/[0.02] border border-border p-4">
          <div className="mb-3 text-xs font-700 uppercase tracking-wider text-muted-foreground">
            {category}
          </div>
          <div className="flex flex-wrap gap-2">
            {items.map((skill) => (
              <span
                key={skill}
                className={`rounded-md border px-2.5 py-1 text-xs font-500 ${
                  categoryColors[category] ?? "bg-white/5 text-foreground border-border"
                }`}
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
