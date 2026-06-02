import pdfParse from "pdf-parse";

export async function extractTextFromPDF(buffer: Buffer): Promise<string> {
  const data = await pdfParse(buffer, {
    max: 0,
  });
  return data.text.trim();
}

export function validatePDFFile(file: File): { valid: boolean; error?: string } {
  if (file.type !== "application/pdf") {
    return { valid: false, error: "Only PDF files are supported." };
  }
  if (file.size > 5 * 1024 * 1024) {
    return { valid: false, error: "File size must be under 5 MB." };
  }
  if (file.size < 1024) {
    return { valid: false, error: "File appears to be empty or invalid." };
  }
  return { valid: true };
}
