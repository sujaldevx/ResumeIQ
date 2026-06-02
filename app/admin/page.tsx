"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { AdminVolumeChart } from "@/components/charts/AdminVolumeChart";
import { DashboardSkeleton } from "@/components/ui/SkeletonCard";
import { formatDate } from "@/lib/utils";
import {
  Users, FileText, BarChart3, Activity, Shield,
} from "lucide-react";
import type { AdminStats } from "@/types";

export default function AdminPage() {
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/admin/stats")
      .then((r) => {
        if (!r.ok) throw new Error("Access denied");
        return r.json();
      })
      .then(setStats)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  if (error) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="flex flex-col items-center justify-center py-32 gap-3 text-center">
          <Shield className="h-10 w-10 text-red-400" />
          <p className="font-display text-xl font-700">Access Denied</p>
          <p className="text-sm text-muted-foreground">You must be an admin to view this page.</p>
        </div>
      </div>
    );
  }

  const statCards = stats
    ? [
        { label: "Total Users", value: stats.totalUsers.toLocaleString(), icon: Users, color: "text-indigo-400", bg: "bg-indigo-500/10" },
        { label: "Resumes Analyzed", value: stats.totalResumes.toLocaleString(), icon: FileText, color: "text-emerald-400", bg: "bg-emerald-500/10" },
        { label: "Avg ATS Score", value: stats.avgAtsScore, icon: BarChart3, color: "text-amber-400", bg: "bg-amber-500/10" },
        { label: "Active Today", value: stats.activeToday, icon: Activity, color: "text-pink-400", bg: "bg-pink-500/10" },
      ]
    : [];

  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="mb-8 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/10">
            <Shield className="h-5 w-5 text-indigo-400" />
          </div>
          <div>
            <h1 className="font-display text-3xl font-800 tracking-tight">Admin Dashboard</h1>
            <p className="text-sm text-muted-foreground">System overview and user management</p>
          </div>
        </div>

        {loading ? (
          <DashboardSkeleton />
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-6"
          >
            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {statCards.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="rounded-2xl border border-border bg-card p-5"
                >
                  <div className="mb-3">
                    <div className={`inline-flex rounded-lg p-2 ${s.bg}`}>
                      <s.icon className={`h-4 w-4 ${s.color}`} />
                    </div>
                  </div>
                  <div className="font-display text-3xl font-800">{s.value}</div>
                  <div className="mt-1 text-xs text-muted-foreground">{s.label}</div>
                </motion.div>
              ))}
            </div>

            {/* Volume Chart */}
            <div className="rounded-2xl border border-border bg-card p-5">
              <h2 className="mb-4 font-display text-sm font-700">Analysis Volume — Last 7 Days</h2>
              <div className="h-56">
                {stats?.dailyVolume?.length ? (
                  <AdminVolumeChart data={stats.dailyVolume} />
                ) : (
                  <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
                    No data available
                  </div>
                )}
              </div>
            </div>

            {/* Users table */}
            <div className="rounded-2xl border border-border bg-card overflow-hidden">
              <div className="border-b border-border px-5 py-4">
                <h2 className="font-display text-sm font-700">Recent Users</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border bg-white/[0.02]">
                      <th className="px-5 py-3 text-left text-xs font-600 uppercase tracking-wider text-muted-foreground">
                        User
                      </th>
                      <th className="px-5 py-3 text-left text-xs font-600 uppercase tracking-wider text-muted-foreground">
                        Email
                      </th>
                      <th className="px-5 py-3 text-left text-xs font-600 uppercase tracking-wider text-muted-foreground">
                        Plan
                      </th>
                      <th className="px-5 py-3 text-left text-xs font-600 uppercase tracking-wider text-muted-foreground">
                        Role
                      </th>
                      <th className="px-5 py-3 text-left text-xs font-600 uppercase tracking-wider text-muted-foreground">
                        Joined
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {stats?.recentUsers?.map((user) => (
                      <tr key={user._id} className="transition-colors hover:bg-accent/20">
                        <td className="px-5 py-3.5">
                          <div className="flex items-center gap-3">
                            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-500/15 font-display text-xs font-700 text-indigo-400">
                              {user.name?.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2)}
                            </div>
                            <span className="font-500">{user.name}</span>
                          </div>
                        </td>
                        <td className="px-5 py-3.5 text-muted-foreground">{user.email}</td>
                        <td className="px-5 py-3.5">
                          <span className={`rounded-md px-2 py-0.5 text-xs font-600 ${
                            user.plan === "pro"
                              ? "bg-indigo-500/15 text-indigo-400"
                              : "bg-white/5 text-muted-foreground"
                          }`}>
                            {user.plan === "pro" ? "Pro" : "Free"}
                          </span>
                        </td>
                        <td className="px-5 py-3.5">
                          <span className={`rounded-md px-2 py-0.5 text-xs font-600 ${
                            user.role === "admin"
                              ? "bg-amber-500/15 text-amber-400"
                              : "bg-white/5 text-muted-foreground"
                          }`}>
                            {user.role}
                          </span>
                        </td>
                        <td className="px-5 py-3.5 text-muted-foreground">
                          {formatDate(user.createdAt)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
