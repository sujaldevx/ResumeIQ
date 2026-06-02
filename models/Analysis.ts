import mongoose, { Schema, Document, Model, Types } from "mongoose";

export interface IAnalysisDocument extends Document {
  resumeId: Types.ObjectId;
  userId: Types.ObjectId;
  atsScore: number;
  qualityScore: number;
  jobMatchScore: number | null;
  jobDescription: string | null;
  atsBreakdown: {
    Formatting: number;
    Keywords: number;
    Skills: number;
    Experience: number;
    Education: number;
    Completeness: number;
  };
  skills: {
    Technical: string[];
    Frameworks: string[];
    Databases: string[];
    Cloud: string[];
    "Soft Skills": string[];
  };
  keywords: {
    missing: string[];
    matching: string[];
    weak: string[];
  };
  sectionFeedback: {
    section: string;
    rating: "Strong" | "Good" | "Needs Work";
    feedback: string;
  }[];
  rewrites: {
    section: string;
    original: string;
    improved: string;
  }[];
  grade: string;
  healthMetrics: {
    Readability: string;
    "Keyword Optimization": string;
    "Impact Statements": string;
    Structure: string;
    Formatting: string;
  };
  healthSummary: string;
  createdAt: Date;
}

const AnalysisSchema = new Schema<IAnalysisDocument>(
  {
    resumeId: { type: Schema.Types.ObjectId, ref: "Resume", required: true },
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    atsScore: { type: Number, required: true, min: 0, max: 100 },
    qualityScore: { type: Number, required: true, min: 0, max: 100 },
    jobMatchScore: { type: Number, default: null, min: 0, max: 100 },
    jobDescription: { type: String, default: null },
    atsBreakdown: { type: Schema.Types.Mixed, default: {} },
    skills: { type: Schema.Types.Mixed, default: {} },
    keywords: { type: Schema.Types.Mixed, default: {} },
    sectionFeedback: { type: [Schema.Types.Mixed], default: [] },
    rewrites: { type: [Schema.Types.Mixed], default: [] },
    grade: { type: String, default: "B" },
    healthMetrics: { type: Schema.Types.Mixed, default: {} },
    healthSummary: { type: String, default: "" },
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

AnalysisSchema.index({ userId: 1, createdAt: -1 });
AnalysisSchema.index({ resumeId: 1 });

export const AnalysisModel: Model<IAnalysisDocument> =
  mongoose.models.Analysis ?? mongoose.model<IAnalysisDocument>("Analysis", AnalysisSchema);
