"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { ScoreTrendChart } from "@/components/charts/ScoreTrendChart";
import { SkillRadarChart } from "@/components/charts/SkillRadarChart";
import { DashboardSkeleton } from "@/components/ui/SkeletonCard";
import { getScoreColor, getScoreBg, formatDate } from "@/lib/utils";
import { Plus, FileText, TrendingUp, Target, Layers, Calendar } from "lucide-react";
import type { IAnalysis, IResume, ISkillCategories } from "@/types";

interface AnalysisWithResume extends IAnalysis {
  resume: IResume | null;
}

export default function DashboardPage() {
  const { data: session } = useSession();
  const [analyses, setAnalyses] = useState<AnalysisWithResume[]>([]);
  const [loading, setLoading] = useState(true);

  const user = session?.user as { name?: string; plan?: string } | undefined;

  useEffect(() => {
    fetch("/api/resumes")
      .then((r) => r.json())
      .then((data) => {
        setAnalyses(Array.isArray(data) ? data : []);
      })
      .catch(() => setAnalyses([]))
      .finally(() => setLoading(false));
  }, []);

  // Derived stats
  const avgScore = analyses.length
    ? Math.round(analyses.reduce((s, a) => s + a.atsScore, 0) / analyses.length)
    : 0;
  const bestMatch = analyses.length
    ? Math.max(...analyses.map((a) => a.jobMatchScore ?? 0))
    : 0;
  const allSkills = analyses.reduce<string[]>((acc, a) => {
    const cats = a.skills as ISkillCategories;
    return acc.concat(Object.values(cats).flat());
  }, []);
  const uniqueSkills = new Set(allSkills).size;

  // Score trend: last 6 analyses in chronological order
  const trendData = [...analyses]
    .reverse()
    .slice(-6)
    .map((a) => ({
      month: formatDate(a.createdAt),
      score: a.atsScore,
    }));

  // Skill radar from most recent analysis
  const latestSkills = analyses[0]?.skills as ISkillCategories | undefined;

  const stats = [
    { label: "Total Analyses", value: analyses.length, icon: FileText, color: "text-indigo-400", bg: "bg-indigo-500/10" },
    { label: "Avg ATS Score", value: avgScore, icon: TrendingUp, color: "text-emerald-400", bg: "bg-emerald-500/10" },
    { label: "Best Match Score", value: bestMatch ? `${bestMatch}%` : "—", icon: Target, color: "text-pink-400", bg: "bg-pink-500/10" },
    { label: "Skills Identified", value: uniqueSkills, icon: Layers, color: "text-amber-400", bg: "bg-amber-500/10" },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="mx-auto max-w-6xl px-4 py-10">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="font-display text-3xl font-800 tracking-tight">Dashboard</h1>
            <p className="mt-1 text-muted-foreground">
              Welcome back, {user?.name?.split(" ")[0] ?? "there"} 👋
            </p>
          </div>
          <Link
            href="/upload"
            className="flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 font-display text-sm font-700 text-white transition-all hover:bg-indigo-500 hover:shadow-lg hover:shadow-indigo-500/20"
          >
            <Plus className="h-4 w-4" />
            New analysis
          </Link>
        </div>

        {loading ? (
          <DashboardSkeleton />
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="space-y-6"
          >
            {/* Stats cards */}
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {stats.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="rounded-2xl border border-border bg-card p-5"
                >
                  <div className="mb-3 flex items-center gap-2">
                    <div className={`rounded-lg p-2 ${s.bg}`}>
                      <s.icon className={`h-4 w-4 ${s.color}`} />
                    </div>
                  </div>
                  <div className="font-display text-3xl font-800">{s.value}</div>
                  <div className="mt-1 text-xs text-muted-foreground">{s.label}</div>
                </motion.div>
              ))}
            </div>

            {/* Charts */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-border bg-card p-5">
                <h2 className="mb-4 font-display text-sm font-700">ATS Score Trend</h2>
                <div className="h-52">
                  <ScoreTrendChart data={trendData} />
                </div>
              </div>
              <div className="rounded-2xl border border-border bg-card p-5">
                <h2 className="mb-4 font-display text-sm font-700">Skill Coverage</h2>
                <div className="h-52">
                  {latestSkills ? (
                    <SkillRadarChart skills={latestSkills} />
                  ) : (
                    <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
                      Analyze a resume to see skill coverage
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Recent analyses */}
            <div className="rounded-2xl border border-border bg-card overflow-hidden">
              <div className="flex items-center justify-between border-b border-border px-5 py-4">
                <h2 className="font-display text-sm font-700">Recent Analyses</h2>
                <span className="text-xs text-muted-foreground">Last 20 analyses</span>
              </div>

              {analyses.length === 0 ? (
                <div className="flex flex-col items-center gap-4 py-16 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/5">
                    <FileText className="h-7 w-7 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="font-600">No analyses yet</p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Upload your first resume to get started
                    </p>
                  </div>
                  <Link
                    href="/upload"
                    className="mt-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-700 text-white transition-colors hover:bg-indigo-500"
                  >
                    Analyze a resume
                  </Link>
                </div>
              ) : (
                <div className="divide-y divide-border">
                  {analyses.map((analysis) => (
                    <div
                      key={analysis._id}
                      className="flex items-center gap-4 px-5 py-4 transition-colors hover:bg-accent/30"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-500/10">
                        <FileText className="h-5 w-5 text-red-400" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="truncate font-500 text-sm">
                          {analysis.resume?.filename ?? "resume.pdf"}
                        </p>
                        <div className="mt-0.5 flex items-center gap-2 text-xs text-muted-foreground">
                          <Calendar className="h-3 w-3" />
                          {formatDate(analysis.createdAt)}
                          {analysis.jobMatchScore !== null && (
                            <span className="text-muted-foreground/60">
                              · Match: {analysis.jobMatchScore}%
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className={`rounded-full border px-3 py-1 text-xs font-700 ${getScoreBg(analysis.atsScore)} ${getScoreColor(analysis.atsScore)}`}>
                          ATS {analysis.atsScore}
                        </span>
                        <span className={`hidden font-display text-xl font-800 sm:block ${
                          analysis.grade?.startsWith("A") ? "text-emerald-400" :
                          analysis.grade?.startsWith("B") ? "text-blue-400" :
                          analysis.grade?.startsWith("C") ? "text-amber-400" : "text-red-400"
                        }`}>
                          {analysis.grade}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
