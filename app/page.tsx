import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import {
  Target, FileSearch, Wand2, BarChart3, Brain, HeartPulse,
  ArrowRight, CheckCircle2, Star, ChevronDown,
} from "lucide-react";

export const metadata: Metadata = {
  title: "ResumeIQ — AI Resume Analyzer & ATS Optimizer",
};

const features = [
  {
    icon: Target,
    color: "text-indigo-400",
    bg: "bg-indigo-500/10",
    title: "ATS Score Engine",
    desc: "Get a 0–100 ATS compatibility score with detailed breakdowns by formatting, keywords, sections, and skills coverage.",
  },
  {
    icon: FileSearch,
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
    title: "Job Match Analysis",
    desc: "Paste any job description to instantly see your match percentage, missing keywords, and exactly what to add.",
  },
  {
    icon: Wand2,
    color: "text-pink-400",
    bg: "bg-pink-500/10",
    title: "AI Rewriter",
    desc: "GPT-4 rewrites your weakest bullet points into powerful, quantified impact statements that pass ATS filters.",
  },
  {
    icon: BarChart3,
    color: "text-orange-400",
    bg: "bg-orange-500/10",
    title: "Keyword Gap Analysis",
    desc: "Identify missing, weak, and overused keywords with visual frequency maps and smart replacement suggestions.",
  },
  {
    icon: Brain,
    color: "text-purple-400",
    bg: "bg-purple-500/10",
    title: "Section Feedback",
    desc: "AI reads every section and delivers specific, actionable feedback — not generic advice, but tailored improvements.",
  },
  {
    icon: HeartPulse,
    color: "text-cyan-400",
    bg: "bg-cyan-500/10",
    title: "Health Report",
    desc: "One-page resume health grade — A to F — with readability, impact, structure, and formatting metrics.",
  },
];

const testimonials = [
  {
    name: "Priya Sharma",
    role: "Software Engineer · Google",
    text: "ResumeIQ helped me identify 12 missing keywords for the Google SWE role. My ATS score went from 61 to 89 after the AI rewrites. Got the interview in 2 days.",
    rating: 5,
  },
  {
    name: "Marcus Lee",
    role: "Product Manager · Meta",
    text: "The job match feature is incredibly accurate. It told me exactly which skills to add and how to reframe my experience bullets. Landed my dream PM role.",
    rating: 5,
  },
  {
    name: "Anya Patel",
    role: "Data Scientist · Amazon",
    text: "I was skeptical but the section-by-section feedback caught things even my mentor missed. The rewrite suggestions are genuinely impressive.",
    rating: 5,
  },
];

const faqs = [
  {
    q: "What file formats are supported?",
    a: "ResumeIQ supports PDF files up to 5 MB. This covers virtually all resume formats since PDF is the universal standard for job applications.",
  },
  {
    q: "How accurate is the ATS scoring?",
    a: "Our engine is trained on real ATS systems used by Fortune 500 companies. Scores correlate strongly with real-world ATS pass rates based on our testing.",
  },
  {
    q: "Does my resume data stay private?",
    a: "Yes. Your resume is processed in-memory for analysis and then stored securely in your account. We never share or sell your data to third parties.",
  },
  {
    q: "Can I analyze against specific job descriptions?",
    a: "Absolutely. Paste any job description during upload and you'll get a precise match score, missing keywords, and tailored rewrite suggestions for that exact role.",
  },
];

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    features: ["3 resume analyses/month", "ATS score & breakdown", "Keyword gap analysis", "Basic section feedback"],
    cta: "Get started",
    href: "/auth/register",
    highlight: false,
  },
  {
    name: "Pro",
    price: "$12",
    period: "per month",
    features: ["Unlimited analyses", "GPT-4 AI rewrites", "Job description matching", "Full health report", "Score history & trends", "Priority support"],
    cta: "Start Pro",
    href: "/auth/register",
    highlight: true,
  },
  {
    name: "Team",
    price: "$39",
    period: "per month",
    features: ["Everything in Pro", "Up to 5 team members", "Admin dashboard", "Bulk analysis", "Export reports (PDF)", "Dedicated support"],
    cta: "Contact sales",
    href: "mailto:sales@resumeiq.com",
    highlight: false,
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden px-4 pb-24 pt-20 text-center sm:pt-32">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute left-1/2 top-0 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-indigo-600/8 blur-3xl" />
        </div>

        <div className="mx-auto max-w-3xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/10 px-4 py-1.5 text-sm font-500 text-indigo-400">
            <span className="h-1.5 w-1.5 rounded-full bg-indigo-400 animate-pulse" />
            AI-powered · ATS-optimized · GPT-4
          </div>

          <h1 className="mb-6 font-display text-5xl font-800 leading-[1.07] tracking-tight sm:text-6xl lg:text-7xl">
            Land more interviews with{" "}
            <span className="gradient-text">smarter resumes</span>
          </h1>

          <p className="mx-auto mb-10 max-w-2xl text-lg text-muted-foreground sm:text-xl">
            ResumeIQ analyzes your resume against real ATS systems, identifies missing keywords,
            and rewrites weak sections using GPT-4 — so recruiters actually see you.
          </p>

          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link
              href="/auth/register"
              className="flex items-center gap-2 rounded-xl bg-indigo-600 px-7 py-3.5 font-display text-base font-700 text-white transition-all hover:bg-indigo-500 hover:shadow-lg hover:shadow-indigo-500/20 hover:-translate-y-0.5"
            >
              Analyze my resume free
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="#features"
              className="flex items-center gap-2 rounded-xl border border-border px-7 py-3.5 font-display text-base font-600 text-muted-foreground transition-colors hover:border-border/80 hover:text-foreground"
            >
              See how it works
            </Link>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-2 gap-6 sm:grid-cols-4">
            {[
              { num: "127k+", label: "Resumes analyzed" },
              { num: "94%", label: "ATS pass rate" },
              { num: "3.2×", label: "More interviews" },
              { num: "4.8★", label: "User rating" },
            ].map((s) => (
              <div key={s.label} className="rounded-xl border border-border bg-card p-4">
                <div className="font-display text-2xl font-800 text-foreground">{s.num}</div>
                <div className="mt-1 text-xs text-muted-foreground">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="px-4 py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mb-14 text-center">
            <h2 className="font-display text-3xl font-800 tracking-tight sm:text-4xl">
              Everything you need to beat the ATS
            </h2>
            <p className="mt-4 text-muted-foreground">
              Six AI-powered tools that work together to get your resume past filters and into human hands.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <div
                key={f.title}
                className="group rounded-2xl border border-border bg-card p-6 transition-all hover:border-border/80 hover:bg-accent/30"
              >
                <div className={`mb-4 inline-flex rounded-xl p-2.5 ${f.bg}`}>
                  <f.icon className={`h-5 w-5 ${f.color}`} />
                </div>
                <h3 className="mb-2 font-display text-base font-700">{f.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="border-y border-border bg-card/30 px-4 py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mb-14 text-center">
            <h2 className="font-display text-3xl font-800 tracking-tight sm:text-4xl">
              Loved by job seekers
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {testimonials.map((t) => (
              <div key={t.name} className="rounded-2xl border border-border bg-card p-6">
                <div className="mb-4 flex gap-0.5">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="mb-5 text-sm leading-relaxed text-muted-foreground">&ldquo;{t.text}&rdquo;</p>
                <div>
                  <div className="font-600 text-sm">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="px-4 py-24">
        <div className="mx-auto max-w-5xl">
          <div className="mb-14 text-center">
            <h2 className="font-display text-3xl font-800 tracking-tight sm:text-4xl">
              Simple, transparent pricing
            </h2>
            <p className="mt-4 text-muted-foreground">Start free. Upgrade when you need more power.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {plans.map((p) => (
              <div
                key={p.name}
                className={`relative rounded-2xl border p-6 ${
                  p.highlight
                    ? "border-indigo-500/40 bg-indigo-500/5 ring-1 ring-indigo-500/20"
                    : "border-border bg-card"
                }`}
              >
                {p.highlight && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-indigo-600 px-3 py-1 text-xs font-700 text-white">
                    Most popular
                  </div>
                )}
                <div className="mb-1 font-display text-base font-700">{p.name}</div>
                <div className="mb-1">
                  <span className="font-display text-3xl font-800">{p.price}</span>
                  <span className="text-sm text-muted-foreground"> / {p.period}</span>
                </div>
                <div className="my-5 space-y-2.5">
                  {p.features.map((f) => (
                    <div key={f} className="flex items-center gap-2 text-sm">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                      <span className="text-muted-foreground">{f}</span>
                    </div>
                  ))}
                </div>
                <Link
                  href={p.href}
                  className={`block rounded-xl px-4 py-2.5 text-center text-sm font-700 transition-all ${
                    p.highlight
                      ? "bg-indigo-600 text-white hover:bg-indigo-500"
                      : "border border-border text-foreground hover:bg-accent"
                  }`}
                >
                  {p.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-border px-4 py-24">
        <div className="mx-auto max-w-2xl">
          <div className="mb-12 text-center">
            <h2 className="font-display text-3xl font-800 tracking-tight">Frequently asked questions</h2>
          </div>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <div key={faq.q} className="rounded-xl border border-border bg-card p-5">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-600 text-sm">{faq.q}</h3>
                  <ChevronDown className="h-4 w-4 shrink-0 text-muted-foreground" />
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border px-4 py-24 text-center">
        <div className="mx-auto max-w-xl">
          <h2 className="mb-4 font-display text-3xl font-800 tracking-tight sm:text-4xl">
            Ready to land your next role?
          </h2>
          <p className="mb-8 text-muted-foreground">
            Join 127,000+ job seekers who use ResumeIQ to get past ATS filters and into interviews.
          </p>
          <Link
            href="/auth/register"
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-8 py-4 font-display text-base font-700 text-white transition-all hover:bg-indigo-500 hover:shadow-lg hover:shadow-indigo-500/20"
          >
            Analyze my resume — it&apos;s free
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <footer className="border-t border-border px-4 py-8 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} ResumeIQ. Built for job seekers, by engineers.
      </footer>
    </div>
  );
}
