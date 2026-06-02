import type { Metadata } from "next";
import { DM_Sans, Syne } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/layout/Providers";
import { Toaster } from "sonner";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  weight: ["300", "400", "500", "600"],
});

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: {
    default: "ResumeIQ — AI Resume Analyzer & ATS Optimizer",
    template: "%s | ResumeIQ",
  },
  description:
    "Analyze your resume with AI, get your ATS score, identify keyword gaps, and receive GPT-4 powered rewrite suggestions to land more interviews.",
  keywords: ["resume analyzer", "ATS score", "resume optimization", "job search", "AI resume"],
  authors: [{ name: "ResumeIQ" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: process.env.NEXT_PUBLIC_APP_URL,
    siteName: "ResumeIQ",
    title: "ResumeIQ — AI Resume Analyzer & ATS Optimizer",
    description:
      "Analyze your resume with AI, get your ATS score, and land more interviews.",
  },
  twitter: {
    card: "summary_large_image",
    title: "ResumeIQ — AI Resume Analyzer",
    description: "AI-powered resume analysis, ATS scoring, and GPT-4 rewrite suggestions.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className={`${dmSans.variable} ${syne.variable} font-sans min-h-screen`}>
        <Providers>
          {children}
          <Toaster
            theme="dark"
            position="bottom-right"
            toastOptions={{
              style: {
                background: "hsl(222 47% 9%)",
                border: "1px solid hsl(217 33% 14%)",
                color: "hsl(210 40% 96%)",
              },
            }}
          />
        </Providers>
      </body>
    </html>
  );
}
