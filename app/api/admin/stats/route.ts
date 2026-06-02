import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { connectToDatabase } from "@/lib/mongodb";
import { UserModel } from "@/models/User";
import { ResumeModel } from "@/models/Resume";
import { AnalysisModel } from "@/models/Analysis";

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session?.user) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });

  const role = (session.user as { role?: string }).role;
  if (role !== "admin") return NextResponse.json({ error: "Forbidden." }, { status: 403 });

  await connectToDatabase();

  const [totalUsers, totalResumes, totalAnalyses, recentUsers, avgResult] = await Promise.all([
    UserModel.countDocuments(),
    ResumeModel.countDocuments(),
    AnalysisModel.countDocuments(),
    UserModel.find().sort({ createdAt: -1 }).limit(10).lean(),
    AnalysisModel.aggregate([{ $group: { _id: null, avg: { $avg: "$atsScore" } } }]),
  ]);

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const activeToday = await AnalysisModel.countDocuments({ createdAt: { $gte: today } });

  const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
  const dailyVolume = await AnalysisModel.aggregate([
    { $match: { createdAt: { $gte: sevenDaysAgo } } },
    {
      $group: {
        _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
        count: { $sum: 1 },
      },
    },
    { $sort: { _id: 1 } },
  ]);

  return NextResponse.json({
    totalUsers,
    totalResumes,
    totalAnalyses,
    avgAtsScore: Math.round(avgResult[0]?.avg ?? 0),
    activeToday,
    dailyVolume: dailyVolume.map((d) => ({ day: d._id, count: d.count })),
    recentUsers: recentUsers.map((u) => ({
      _id: u._id.toString(),
      name: u.name,
      email: u.email,
      plan: u.plan,
      role: u.role,
      createdAt: u.createdAt,
    })),
  });
}
