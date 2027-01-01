v
import formidable from "formidable";
import fs from "fs/promises";
import path from "path";
import { randomUUID } from "crypto";
import { parsePDF } from "../../lib/pdfParser";

export const config = {
  api: {
    bodyParser: false,
  },
};

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Method not allowed",
    });
  }

  try {
    // Use temporary storage on Vercel and local storage on your computer.
    const uploadDir = process.env.VERCEL
      ? path.join("/tmp", "uploads")
      : path.join(process.cwd(), "uploads");

    await fs.mkdir(uploadDir, { recursive: true });

    const form = formidable({
      uploadDir,
      keepExtensions: true,
      maxFileSize: 5 * 1024 * 1024,
      filter: ({ mimetype, originalFilename }) =>
        mimetype === "application/pdf" &&
        originalFilename?.toLowerCase().endsWith(".pdf"),
    });

    const [fields, files] = await form.parse(req);
    const uploadedFile = files.resume?.[0];

    if (!uploadedFile) {
      return res.status(400).json({
        error: "Please upload a valid PDF file.",
      });
    }

    const newFilename = `${randomUUID()}.pdf`;
    const newPath = path.join(uploadDir, newFilename);

    await fs.rename(uploadedFile.filepath, newPath);

    const extractedText = await parsePDF(newPath);

    return res.status(200).json({
      message: "Resume uploaded and text extracted successfully!",
      filename: newFilename,
      extractedText,
    });

  } catch (error) {
    console.error("Upload error:", error);

    return res.status(500).json({
      error: error.message || "Resume upload failed. Please try again.",
    });
  }
}
