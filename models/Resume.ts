import mongoose, { Schema, Document, Model, Types } from "mongoose";

export interface IResumeDocument extends Document {
  userId: Types.ObjectId;
  filename: string;
  fileSize: number;
  parsedData: {
    name: string;
    email: string;
    phone: string;
    location: string;
    title: string;
    summary: string;
    skills: string[];
    experience: {
      company: string;
      role: string;
      duration: string;
      bullets: string[];
    }[];
    education: {
      institution: string;
      degree: string;
      year: string;
      gpa?: string;
    }[];
    certifications: string[];
    projects: {
      name: string;
      description: string;
      tech: string[];
    }[];
    achievements: string[];
  };
  uploadedAt: Date;
}

const ResumeSchema = new Schema<IResumeDocument>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    filename: { type: String, required: true },
    fileSize: { type: Number, required: true },
    parsedData: { type: Schema.Types.Mixed, default: {} },
    uploadedAt: { type: Date, default: Date.now },
  },
  { timestamps: false }
);

ResumeSchema.index({ userId: 1, uploadedAt: -1 });

export const ResumeModel: Model<IResumeDocument> =
  mongoose.models.Resume ?? mongoose.model<IResumeDocument>("Resume", ResumeSchema);
