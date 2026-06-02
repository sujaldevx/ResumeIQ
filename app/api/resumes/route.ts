import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { connectToDatabase } from "@/lib/mongodb";
import { AnalysisModel } from "@/models/Analysis";
import { ResumeModel } from "@/models/Resume";

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session?.user) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });

  const userId = (session.user as { id: string }).id;
  await connectToDatabase();

  const analyses = await AnalysisModel.find({ userId })
    .sort({ createdAt: -1 })
    .limit(20)
    .lean();

  const resumeIds = analyses.map((a) => a.resumeId);
  const resumes = await ResumeModel.find({ _id: { $in: resumeIds } }).lean();
  const resumeMap = Object.fromEntries(resumes.map((r) => [r._id.toString(), r]));

  const result = analyses.map((a) => ({
    ...a,
    _id: a._id.toString(),
    resumeId: a.resumeId.toString(),
    userId: a.userId.toString(),
    resume: resumeMap[a.resumeId.toString()] ? {
      ...resumeMap[a.resumeId.toString()],
      _id: resumeMap[a.resumeId.toString()]._id.toString(),
    } : null,
  }));

  return NextResponse.json(result);
}
