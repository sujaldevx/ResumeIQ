"use client";

import { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { motion, AnimatePresence } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { ScoreRing } from "@/components/ui/ScoreRing";
import { ScoreBreakdown } from "@/components/resume/ScoreBreakdown";
import { KeywordAnalysis } from "@/components/resume/KeywordAnalysis";
import { SkillsSection } from "@/components/resume/SkillsSection";
import { SectionFeedback } from "@/components/resume/SectionFeedback";
import { RewriteSuggestions } from "@/components/resume/RewriteSuggestions";
import { HealthReport } from "@/components/resume/HealthReport";
import { ParsedInfo } from "@/components/resume/ParsedInfo";
import { formatFileSize, getScoreLabel } from "@/lib/utils";
import { toast } from "sonner";
import {
  Upload, FileText, X, Loader2, CheckCircle2,
  RotateCcw, Cpu, FileSearch, Tags, Wand2, HeartPulse,
} from "lucide-react";
import type {
  IAtsBreakdown, ISkillCategories, IKeywordAnalysis,
  ISectionFeedback, IRewriteSuggestion, IHealthMetrics, IParsedResume,
} from "@/types";

interface AnalysisResult {
  parsed: IParsedResume;
  atsScore: number;
  qualityScore: number;
  jobMatchScore: number | null;
  atsBreakdown: IAtsBreakdown;
  skills: ISkillCategories;
  keywords: IKeywordAnalysis;
  sectionFeedback: ISectionFeedback[];
  rewrites: IRewriteSuggestion[];
  grade: string;
  healthMetrics: IHealthMetrics;
  healthSummary: string;
}

const LOADING_STEPS = [
  { icon: FileSearch, label: "Parsing resume content" },
  { icon: Cpu, label: "Running ATS scoring engine" },
  { icon: Tags, label: "Extracting keyword analysis" },
  { icon: Wand2, label: "Generating AI rewrites" },
  { icon: HeartPulse, label: "Building health report" },
];

export default function UploadPage() {
  const [file, setFile] = useState<File | null>(null);
  const [jobDescription, setJobDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const onDrop = useCallback((accepted: File[]) => {
    const f = accepted[0];
    if (!f) return;
    if (f.type !== "application/pdf") {
      toast.error("Only PDF files are supported.");
      return;
    }
    if (f.size > 5 * 1024 * 1024) {
      toast.error("File must be under 5 MB.");
      return;
    }
    setFile(f);
    setResult(null);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "application/pdf": [".pdf"] },
    maxFiles: 1,
    noClick: false,
  });

  async function handleAnalyze() {
    if (!file) return;
    setLoading(true);
    setLoadingStep(0);

    const interval = setInterval(() => {
      setLoadingStep((s) => Math.min(s + 1, LOADING_STEPS.length - 1));
    }, 5000);

    try {
      const form = new FormData();
      form.append("resume", file);
      if (jobDescription.trim()) form.append("jobDescription", jobDescription.trim());

      const res = await fetch("/api/analyze", { method: "POST", body: form });
      const data = await res.json();

      if (!res.ok) throw new Error(data.error ?? "Analysis failed");
      setResult(data);
      toast.success("Analysis complete!");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      clearInterval(interval);
      setLoading(false);
    }
  }

  function reset() {
    setFile(null);
    setResult(null);
    setJobDescription("");
    setLoadingStep(0);
  }

  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="mx-auto max-w-3xl px-4 py-10">
        <AnimatePresence mode="wait">
          {/* Upload form */}
          {!loading && !result && (
            <motion.div
              key="upload"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
            >
              <div className="mb-8">
                <h1 className="font-display text-3xl font-800 tracking-tight">
                  Analyze your resume
                </h1>
                <p className="mt-2 text-muted-foreground">
                  Upload a PDF resume. Optionally paste a job description for match scoring.
                </p>
              </div>

              {/* Dropzone */}
              <div
                {...getRootProps()}
                className={`relative cursor-pointer rounded-2xl border-2 border-dashed p-12 text-center transition-all ${
                  isDragActive
                    ? "border-indigo-500 bg-indigo-500/8"
                    : file
                    ? "border-emerald-500/50 bg-emerald-500/5"
                    : "border-border hover:border-indigo-500/50 hover:bg-indigo-500/4"
                }`}
              >
                <input {...getInputProps()} />
                {file ? (
                  <div className="flex flex-col items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/15">
                      <CheckCircle2 className="h-6 w-6 text-emerald-400" />
                    </div>
                    <div>
                      <p className="font-600">{file.name}</p>
                      <p className="text-sm text-muted-foreground">{formatFileSize(file.size)}</p>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => { e.stopPropagation(); setFile(null); }}
                      className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"
                    >
                      <X className="h-3 w-3" /> Remove
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-col items-center gap-3">
                    <div className={`flex h-14 w-14 items-center justify-center rounded-2xl transition-colors ${
                      isDragActive ? "bg-indigo-500/20" : "bg-white/5"
                    }`}>
                      <Upload className={`h-7 w-7 ${isDragActive ? "text-indigo-400" : "text-muted-foreground"}`} />
                    </div>
                    <div>
                      <p className="font-600">
                        {isDragActive ? "Drop your PDF here" : "Drop your PDF here or click to browse"}
                      </p>
                      <p className="mt-1 text-sm text-muted-foreground">PDF only · Max 5 MB</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Job description */}
              <div className="mt-5">
                <label className="mb-2 flex items-center gap-1.5 text-sm font-500 text-muted-foreground">
                  <FileText className="h-4 w-4" />
                  Job Description{" "}
                  <span className="text-xs font-400 text-muted-foreground/60">(optional — for match scoring)</span>
                </label>
                <textarea
                  value={jobDescription}
                  onChange={(e) => setJobDescription(e.target.value)}
                  placeholder="Paste the full job description here to get a match score and tailored keyword analysis..."
                  rows={5}
                  className="w-full resize-y rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/20"
                />
              </div>

              <button
                onClick={handleAnalyze}
                disabled={!file}
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 py-3.5 font-display text-base font-700 text-white transition-all hover:bg-indigo-500 hover:shadow-lg hover:shadow-indigo-500/20 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Cpu className="h-4 w-4" />
                Analyze with AI
              </button>
            </motion.div>
          )}

          {/* Loading */}
          {loading && (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="py-16 text-center"
            >
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-500/15 ring-1 ring-indigo-500/20">
                <Loader2 className="h-8 w-8 animate-spin text-indigo-400" />
              </div>
              <h2 className="font-display text-xl font-700">Analyzing your resume…</h2>
              <p className="mt-1 text-sm text-muted-foreground">This takes 15–30 seconds</p>

              <div className="mx-auto mt-8 max-w-xs space-y-2.5">
                {LOADING_STEPS.map((step, i) => {
                  const isDone = i < loadingStep;
                  const isActive = i === loadingStep;
                  return (
                    <div
                      key={step.label}
                      className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-sm transition-all ${
                        isDone
                          ? "border-emerald-500/20 bg-emerald-500/5 text-emerald-400"
                          : isActive
                          ? "border-indigo-500/30 bg-indigo-500/8 text-foreground"
                          : "border-border text-muted-foreground"
                      }`}
                    >
                      {isDone ? (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                      ) : isActive ? (
                        <Loader2 className="h-4 w-4 shrink-0 animate-spin text-indigo-400" />
                      ) : (
                        <step.icon className="h-4 w-4 shrink-0 opacity-30" />
                      )}
                      {step.label}
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* Results */}
          {!loading && result && (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-5"
            >
              {/* Header */}
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="font-display text-2xl font-800 tracking-tight">Analysis Complete</h1>
                  <p className="mt-0.5 text-sm text-muted-foreground">{file?.name}</p>
                </div>
                <button
                  onClick={reset}
                  className="flex items-center gap-1.5 rounded-xl border border-border px-4 py-2 text-sm font-500 transition-colors hover:bg-accent"
                >
                  <RotateCcw className="h-4 w-4" />
                  New analysis
                </button>
              </div>

              {/* Score overview */}
              <div className="grid grid-cols-3 gap-3">
                <ScoreCard
                  label="ATS Score"
                  score={result.atsScore}
                  color="#818cf8"
                />
                <ScoreCard
                  label="Resume Quality"
                  score={result.qualityScore}
                  color="#34d399"
                />
                <ScoreCard
                  label="Job Match"
                  score={result.jobMatchScore ?? 0}
                  color="#f472b6"
                  na={result.jobMatchScore === null}
                  showPercent
                />
              </div>

              {/* Parsed info */}
              <ResultSection title="Parsed Resume Info" icon={FileSearch}>
                <ParsedInfo parsed={result.parsed} />
              </ResultSection>

              {/* ATS Breakdown */}
              <ResultSection title="ATS Score Breakdown" icon={Cpu}>
                <ScoreBreakdown breakdown={result.atsBreakdown} />
              </ResultSection>

              {/* Skills */}
              <ResultSection title="Skill Analysis" icon={Tags}>
                <SkillsSection skills={result.skills} />
              </ResultSection>

              {/* Keywords */}
              <ResultSection title="Keyword Gap Analysis" icon={Tags}>
                <KeywordAnalysis
                  keywords={result.keywords}
                  jobMatchScore={result.jobMatchScore}
                />
              </ResultSection>

              {/* Section feedback */}
              <ResultSection title="Section-by-Section Feedback" icon={CheckCircle2}>
                <SectionFeedback feedback={result.sectionFeedback} />
              </ResultSection>

              {/* Rewrites */}
              <ResultSection title="AI Rewrite Suggestions" icon={Wand2}>
                <RewriteSuggestions rewrites={result.rewrites} />
              </ResultSection>

              {/* Health report */}
              <ResultSection title="Resume Health Report" icon={HeartPulse}>
                <HealthReport
                  grade={result.grade}
                  metrics={result.healthMetrics}
                  summary={result.healthSummary}
                />
              </ResultSection>

              <div className="pt-2 text-center">
                <button
                  onClick={reset}
                  className="inline-flex items-center gap-2 rounded-xl border border-border px-6 py-2.5 text-sm font-600 transition-colors hover:bg-accent"
                >
                  <RotateCcw className="h-4 w-4" />
                  Analyze another resume
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function ScoreCard({
  label, score, color, na = false, showPercent = false,
}: {
  label: string;
  score: number;
  color: string;
  na?: boolean;
  showPercent?: boolean;
}) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-5 text-center">
      <div className="absolute inset-0 bg-gradient-to-b from-white/[0.03] to-transparent" />
      <div className="relative">
        {na ? (
          <div className="flex flex-col items-center py-3">
            <div className="font-display text-3xl font-800 text-muted-foreground">—</div>
            <div className="mt-2 text-xs text-muted-foreground">No JD provided</div>
          </div>
        ) : (
          <ScoreRing
            score={score}
            size={88}
            color={color}
            label={label}
            sublabel={getScoreLabel(score)}
            showPercent={showPercent}
            className="mx-auto"
          />
        )}
        {!na && (
          <div className="mt-2 text-xs font-700 uppercase tracking-wider text-muted-foreground">
            {label}
          </div>
        )}
      </div>
    </div>
  );
}

function ResultSection({
  title, icon: Icon, children,
}: {
  title: string;
  icon: React.ElementType;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-border bg-card p-5">
      <h2 className="mb-4 flex items-center gap-2 font-display text-base font-700">
        <Icon className="h-4 w-4 text-indigo-400" />
        {title}
      </h2>
      {children}
    </div>
  );
}
