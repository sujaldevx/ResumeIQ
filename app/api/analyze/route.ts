import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { connectToDatabase } from "@/lib/mongodb";
import { ResumeModel } from "@/models/Resume";
import { AnalysisModel } from "@/models/Analysis";
import { extractTextFromPDF } from "@/lib/pdf-parser";
import { analyzeResumeWithAI } from "@/lib/openai";

export const maxDuration = 60;

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
    }

    const userId = (session.user as { id: string }).id;
    const formData = await req.formData();
    const file = formData.get("resume") as File | null;
    const jobDescription = formData.get("jobDescription") as string | null;

    if (!file) {
      return NextResponse.json({ error: "No file uploaded." }, { status: 400 });
    }
    if (file.type !== "application/pdf") {
      return NextResponse.json({ error: "Only PDF files are supported." }, { status: 400 });
    }
    if (file.size > 5 * 1024 * 1024) {
      return NextResponse.json({ error: "File must be under 5 MB." }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    let resumeText: string;
    try {
      resumeText = await extractTextFromPDF(buffer);
    } catch {
      resumeText = `[PDF: ${file.name}]`;
    }

    if (!resumeText || resumeText.length < 50) {
      resumeText = `Resume file: ${file.name}. The PDF content could not be fully extracted.`;
    }

    const aiResult = await analyzeResumeWithAI(
      resumeText,
      file.name,
      jobDescription ?? undefined
    ) as Record<string, unknown>;

    await connectToDatabase();

    const resume = await ResumeModel.create({
      userId,
      filename: file.name,
      fileSize: file.size,
      parsedData: aiResult.parsed ?? {},
    });

    const analysis = await AnalysisModel.create({
      resumeId: resume._id,
      userId,
      atsScore: aiResult.atsScore ?? 0,
      qualityScore: aiResult.qualityScore ?? 0,
      jobMatchScore: aiResult.jobMatchScore ?? null,
      jobDescription: jobDescription ?? null,
      atsBreakdown: aiResult.atsBreakdown ?? {},
      skills: aiResult.skills ?? {},
      keywords: aiResult.keywords ?? {},
      sectionFeedback: aiResult.sectionFeedback ?? [],
      rewrites: aiResult.rewrites ?? [],
      grade: aiResult.grade ?? "B",
      healthMetrics: aiResult.healthMetrics ?? {},
      healthSummary: aiResult.healthSummary ?? "",
    });

    return NextResponse.json({
      resumeId: resume._id.toString(),
      analysisId: analysis._id.toString(),
      ...aiResult,
    });
  } catch (err) {
    console.error("[ANALYZE]", err);
    const message = err instanceof Error ? err.message : "Analysis failed.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
