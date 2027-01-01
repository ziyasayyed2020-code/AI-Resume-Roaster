
const fs = require("fs");
const pdfParse = require("pdf-parse");

async function parsePDF(filePath) {
  try {
    // Read the uploaded PDF file
    const fileBuffer = fs.readFileSync(filePath);

    // Extract text from the PDF
    const data = await pdfParse(fileBuffer);

    const extractedText = data.text.trim();

    if (!extractedText) {
      throw new Error("No readable text found in this PDF.");
    }

    return extractedText;
  } catch (error) {
    console.error("PDF parsing error:", error);
    throw new Error("Unable to read the PDF file.");
  }
}

module.exports = { parsePDF };

