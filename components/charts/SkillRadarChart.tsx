"use client";

import {
  RadarChart, PolarGrid, PolarAngleAxis,
  Radar, ResponsiveContainer, Tooltip,
} from "recharts";
import { ISkillCategories } from "@/types";

interface Props {
  skills: ISkillCategories;
}

export function SkillRadarChart({ skills }: Props) {
  const data = Object.entries(skills).map(([category, items]) => ({
    category: category === "Soft Skills" ? "Soft Skills" : category,
    count: items?.length ?? 0,
  }));

  const max = Math.max(...data.map((d) => d.count), 1);

  return (
    <ResponsiveContainer width="100%" height="100%">
      <RadarChart data={data} margin={{ top: 10, right: 20, bottom: 10, left: 20 }}>
        <PolarGrid stroke="rgba(255,255,255,0.06)" />
        <PolarAngleAxis
          dataKey="category"
          tick={{ fontSize: 11, fill: "#94a3b8" }}
        />
        <Tooltip
          contentStyle={{
            background: "hsl(222 47% 7%)",
            border: "1px solid hsl(217 33% 14%)",
            borderRadius: 8,
            fontSize: 12,
          }}
        />
        <Radar
          dataKey="count"
          stroke="#34d399"
          fill="#34d399"
          fillOpacity={0.15}
          strokeWidth={2}
          dot={{ fill: "#34d399", r: 3, strokeWidth: 0 }}
        />
      </RadarChart>
    </ResponsiveContainer>
  );
}
