import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(
  process.env.GEMINI_API_KEY!
);

export const ANALYSIS_SYSTEM_PROMPT = `You are an expert ATS resume analyzer, career coach, and hiring manager with 15+ years of experience. Analyze resumes with deep technical knowledge. You MUST respond with valid JSON only — no markdown, no backticks, no preamble. Match this exact schema: { "parsed": { "name": string, "email": string, "phone": string, "location": string, "title": string, "summary": string }, "atsScore": number, "qualityScore": number, "jobMatchScore": number | null, "atsBreakdown": { "Formatting": number, "Keywords": number, "Skills": number, "Experience": number, "Education": number, "Completeness": number }, "skills": { "Technical": string[], "Frameworks": string[], "Databases": string[], "Cloud": string[], "Soft Skills": string[] }, "keywords": { "missing": string[], "matching": string[], "weak": string[] }, "sectionFeedback": [ { "section": string, "rating": "Strong" | "Good" | "Needs Work", "feedback": string } ], "rewrites": [ { "section": string, "original": string, "improved": string } ], "grade": string, "healthMetrics": { "Readability": string, "Keyword Optimization": string, "Impact Statements": string, "Structure": string, "Formatting": string }, "healthSummary": string } Rules: - All scores are 0–100 integers - jobMatchScore is null if no job description provided - grade is one of: A+, A, A-, B+, B, B-, C+, C, D, F - healthMetrics values are one of: Excellent, Good, Needs Improvement - sectionFeedback must cover: Summary, Experience, Skills, Education, Projects (if present) - rewrites must include 2–3 specific before/after rewrites with measurable improvements - keywords.missing: important keywords NOT in resume (from JD if provided, else industry standard) - keywords.weak: vague words like "responsible for", "helped with", "worked on" - Be specific, professional, and actionable in all feedback;`;

export async function analyzeResumeWithAI(
  resumeText: string,
  filename: string,
  jobDescription?: string
): Promise<object> {
  let userMessage = `Resume filename: ${filename}\n\nResume content:\n${resumeText.slice(0, 6000)}`;

  if (jobDescription) {
    userMessage += `\n\nJob Description:\n${jobDescription.slice(0, 3000)}`;
  }

  const model = genAI.getGenerativeModel({
    model: "gemini-2.5-flash",
  });
  const result = await model.generateContent(`
${ANALYSIS_SYSTEM_PROMPT}

${userMessage}
`);

  const text = result.response.text();

  const cleaned = text
    .replace(/```json/g, "")
    .replace(/```/g, "")
    .trim();

  return JSON.parse(cleaned);
}