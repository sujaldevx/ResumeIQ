import { config } from "dotenv";
config({ path: ".env.local" });

import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const MONGODB_URI = process.env.MONGODB_URI!;

// Inline schemas to avoid Next.js module issues in script context
const UserSchema = new mongoose.Schema(
  {
    name: String,
    email: { type: String, unique: true },
    password: String,
    role: { type: String, default: "user" },
    plan: { type: String, default: "free" },
  },
  { timestamps: true }
);

const ResumeSchema = new mongoose.Schema({
  userId: mongoose.Schema.Types.ObjectId,
  filename: String,
  fileSize: Number,
  parsedData: mongoose.Schema.Types.Mixed,
  uploadedAt: { type: Date, default: Date.now },
});

const AnalysisSchema = new mongoose.Schema(
  {
    resumeId: mongoose.Schema.Types.ObjectId,
    userId: mongoose.Schema.Types.ObjectId,
    atsScore: Number,
    qualityScore: Number,
    jobMatchScore: { type: Number, default: null },
    jobDescription: { type: String, default: null },
    atsBreakdown: mongoose.Schema.Types.Mixed,
    skills: mongoose.Schema.Types.Mixed,
    keywords: mongoose.Schema.Types.Mixed,
    sectionFeedback: [mongoose.Schema.Types.Mixed],
    rewrites: [mongoose.Schema.Types.Mixed],
    grade: String,
    healthMetrics: mongoose.Schema.Types.Mixed,
    healthSummary: String,
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

const User = mongoose.models.User ?? mongoose.model("User", UserSchema);
const Resume = mongoose.models.Resume ?? mongoose.model("Resume", ResumeSchema);
const Analysis = mongoose.models.Analysis ?? mongoose.model("Analysis", AnalysisSchema);

async function seed() {
  await mongoose.connect(MONGODB_URI);
  console.log("✓ Connected to MongoDB");

  const userCount = await User.countDocuments();
  if (userCount > 0) {
    console.log("✓ Database already seeded. Skipping.");
    await mongoose.disconnect();
    return;
  }

  // Demo users
  const password = await bcrypt.hash("password123", 12);
  const users = await User.insertMany([
    { name: "Admin User", email: "admin@resumeiq.com", password, role: "admin", plan: "pro" },
    { name: "Priya Sharma", email: "priya@example.com", password, role: "user", plan: "pro" },
    { name: "Marcus Lee", email: "marcus@example.com", password, role: "user", plan: "free" },
    { name: "Anya Patel", email: "anya@example.com", password, role: "user", plan: "pro" },
    { name: "David Kim", email: "david@example.com", password, role: "user", plan: "free" },
  ]);
  console.log(`✓ Created ${users.length} users`);

  const sampleParsed = {
    name: "Priya Sharma",
    email: "priya@example.com",
    phone: "+1-555-0102",
    location: "San Francisco, CA",
    title: "Software Engineer",
    summary: "Full-stack software engineer with 4 years of experience building scalable web applications.",
    skills: ["Python", "React", "Node.js", "SQL", "Docker"],
    experience: [
      {
        company: "Stripe",
        role: "Software Engineer",
        duration: "2022–Present",
        bullets: ["Built payment APIs serving 1M+ daily transactions", "Reduced latency by 40% through query optimization"],
      },
    ],
    education: [{ institution: "UC Berkeley", degree: "B.S. Computer Science", year: "2021", gpa: "3.8" }],
    certifications: ["AWS Certified Developer"],
    projects: [{ name: "ResumeIQ", description: "AI-powered resume analyzer", tech: ["Next.js", "OpenAI"] }],
    achievements: ["Dean's List 2019–2021"],
  };

  const sampleBreakdown = { Formatting: 88, Keywords: 82, Skills: 79, Experience: 91, Education: 85, Completeness: 87 };
  const sampleSkills = {
    Technical: ["Python", "JavaScript", "TypeScript", "SQL"],
    Frameworks: ["React", "Next.js", "Node.js", "Express"],
    Databases: ["PostgreSQL", "MongoDB", "Redis"],
    Cloud: ["AWS", "Vercel", "Docker"],
    "Soft Skills": ["Communication", "Problem Solving", "Collaboration"],
  };
  const sampleKeywords = {
    missing: ["Kubernetes", "Terraform", "GraphQL"],
    matching: ["Python", "React", "SQL", "Docker", "AWS"],
    weak: ["helped with", "worked on", "responsible for"],
  };
  const sampleFeedback = [
    { section: "Summary", rating: "Good", feedback: "Clear and professional but could include more quantified achievements upfront." },
    { section: "Experience", rating: "Strong", feedback: "Excellent use of action verbs and measurable outcomes. Strong impact statements." },
    { section: "Skills", rating: "Good", feedback: "Well organized. Consider grouping by proficiency level for better ATS parsing." },
    { section: "Education", rating: "Strong", feedback: "Complete and well-formatted. GPA inclusion is appropriate for recent grad." },
    { section: "Projects", rating: "Needs Work", feedback: "Projects lack measurable outcomes. Add user counts, performance improvements, or scale data." },
  ];
  const sampleRewrites = [
    {
      section: "Experience Bullet",
      original: "Worked on backend APIs for the payment team.",
      improved: "Architected and deployed 12 RESTful payment APIs using Python and FastAPI, processing $2M+ daily transactions with 99.99% uptime across 3 AWS regions.",
    },
    {
      section: "Project Description",
      original: "Built a website for managing tasks.",
      improved: "Developed a full-stack task management platform using Next.js, PostgreSQL, and Redis, supporting 500+ concurrent users with real-time collaboration via WebSockets.",
    },
  ];
  const sampleHealthMetrics = {
    Readability: "Excellent",
    "Keyword Optimization": "Good",
    "Impact Statements": "Good",
    Structure: "Excellent",
    Formatting: "Excellent",
  };

  // Create resumes and analyses for user[1] (Priya)
  const resumeFiles = [
    { filename: "resume_google_swe.pdf", atsScore: 88, qualityScore: 85, jobMatchScore: 91, grade: "A" },
    { filename: "resume_meta_pm.pdf", atsScore: 82, qualityScore: 79, jobMatchScore: 74, grade: "B+" },
    { filename: "resume_amazon_sde.pdf", atsScore: 71, qualityScore: 68, jobMatchScore: 65, grade: "B" },
    { filename: "resume_v1_general.pdf", atsScore: 58, qualityScore: 55, jobMatchScore: null, grade: "C+" },
  ];

  for (const rf of resumeFiles) {
    const resume = await Resume.create({
      userId: users[1]._id,
      filename: rf.filename,
      fileSize: Math.floor(Math.random() * 400000) + 100000,
      parsedData: sampleParsed,
      uploadedAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000),
    });

    await Analysis.create({
      resumeId: resume._id,
      userId: users[1]._id,
      atsScore: rf.atsScore,
      qualityScore: rf.qualityScore,
      jobMatchScore: rf.jobMatchScore,
      jobDescription: rf.jobMatchScore ? "Software Engineer role requiring Python, React, SQL, Docker, and cloud experience." : null,
      atsBreakdown: sampleBreakdown,
      skills: sampleSkills,
      keywords: sampleKeywords,
      sectionFeedback: sampleFeedback,
      rewrites: sampleRewrites,
      grade: rf.grade,
      healthMetrics: sampleHealthMetrics,
      healthSummary: "Strong overall resume with excellent structure and formatting. Focus on adding measurable outcomes to project descriptions and eliminating weak action verbs to push your score above 90.",
    });
  }

  console.log("✓ Created 4 sample resumes and analyses");
  console.log("\n🎉 Seed complete! Demo accounts:");
  console.log("   Admin:  admin@resumeiq.com  / password123");
  console.log("   User:   priya@example.com   / password123");
  await mongoose.disconnect();
}

seed().catch((e) => {
  console.error("Seed failed:", e);
  process.exit(1);
});
