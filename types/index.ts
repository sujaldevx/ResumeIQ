export interface IUser {
  _id: string;
  name: string;
  email: string;
  password: string;
  role: "user" | "admin";
  plan: "free" | "pro";
  createdAt: Date;
  updatedAt: Date;
}

export interface IParsedResume {
  name: string;
  email: string;
  phone: string;
  location: string;
  title: string;
  summary: string;
  skills: string[];
  experience: IExperience[];
  education: IEducation[];
  certifications: string[];
  projects: IProject[];
  achievements: string[];
}

export interface IExperience {
  company: string;
  role: string;
  duration: string;
  bullets: string[];
}

export interface IEducation {
  institution: string;
  degree: string;
  year: string;
  gpa?: string;
}

export interface IProject {
  name: string;
  description: string;
  tech: string[];
}

export interface IResume {
  _id: string;
  userId: string;
  filename: string;
  fileSize: number;
  parsedData: IParsedResume;
  uploadedAt: Date;
}

export interface IAtsBreakdown {
  Formatting: number;
  Keywords: number;
  Skills: number;
  Experience: number;
  Education: number;
  Completeness: number;
}

export interface ISkillCategories {
  Technical: string[];
  Frameworks: string[];
  Databases: string[];
  Cloud: string[];
  "Soft Skills": string[];
}

export interface IKeywordAnalysis {
  missing: string[];
  matching: string[];
  weak: string[];
}

export interface ISectionFeedback {
  section: string;
  rating: "Strong" | "Good" | "Needs Work";
  feedback: string;
}

export interface IRewriteSuggestion {
  section: string;
  original: string;
  improved: string;
}

export interface IHealthMetrics {
  Readability: string;
  "Keyword Optimization": string;
  "Impact Statements": string;
  Structure: string;
  Formatting: string;
}

export interface IAnalysis {
  _id: string;
  resumeId: string;
  userId: string;
  atsScore: number;
  qualityScore: number;
  jobMatchScore: number | null;
  jobDescription: string | null;
  atsBreakdown: IAtsBreakdown;
  skills: ISkillCategories;
  keywords: IKeywordAnalysis;
  sectionFeedback: ISectionFeedback[];
  rewrites: IRewriteSuggestion[];
  grade: string;
  healthMetrics: IHealthMetrics;
  healthSummary: string;
  createdAt: Date;
}

export interface DashboardStats {
  totalAnalyses: number;
  avgAtsScore: number;
  bestMatchScore: number;
  totalSkills: number;
  recentAnalyses: (IAnalysis & { resume: IResume })[];
  scoreHistory: { month: string; score: number }[];
}

export interface AdminStats {
  totalUsers: number;
  totalResumes: number;
  totalAnalyses: number;
  avgAtsScore: number;
  activeToday: number;
  dailyVolume: { day: string; count: number }[];
  recentUsers: IUser[];
}
