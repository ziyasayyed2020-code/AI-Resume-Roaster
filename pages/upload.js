
import { useState } from "react";
import Head from "next/head";
import Link from "next/link";

export default function Upload() {
  const [file, setFile] = useState(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [resumeText, setResumeText] = useState("");
  const [feedback, setFeedback] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);

  function handleFileChange(event) {
    const selectedFile = event.target.files[0];

    setError("");
    setMessage("");
    setResumeText("");
    setFeedback(null);
    setFile(null);

    if (!selectedFile) return;

    if (
      selectedFile.type !== "application/pdf" &&
      !selectedFile.name.toLowerCase().endsWith(".pdf")
    ) {
      setError("Please select a PDF file.");
      return;
    }

    if (selectedFile.size > 5 * 1024 * 1024) {
      setError("File size must be less than 5 MB.");
      return;
    }

    setFile(selectedFile);
  }

  
async function handleUpload() {
  if (!file) return;

  setLoading(true);
  setError("");
  setMessage("");
  setResumeText("");
  setFeedback(null);

  try {
    const formData = new FormData();
    formData.append("resume", file);

    const response = await fetch("/api/upload", {
      method: "POST",
      body: formData,
    });

    const responseText = await response.text();

    let data;

    try {
      data = JSON.parse(responseText);
    } catch {
      throw new Error(
        `Server returned an unexpected response (HTTP ${response.status}). Please check the Vercel deployment logs.`
      );
    }

    if (!response.ok) {
      throw new Error(data.error || `Upload failed (HTTP ${response.status}).`);
    }

    setMessage(data.message);
    setResumeText(data.extractedText || "");

  } catch (err) {
    setError(err.message || "Something went wrong.");
  } finally {
    setLoading(false);
  }
}


  async function handleAnalyze() {
    if (!resumeText) return;

    setAnalyzing(true);
    setError("");
    setFeedback(null);

    try {
      const response = await fetch("/api/roast", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          resumeText: resumeText.slice(0, 15000),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "AI analysis failed.");
      }

      setFeedback(data.feedback);
    } catch (err) {
      setError(err.message || "Unable to analyse your resume.");
    } finally {
      setAnalyzing(false);
    }
  }

  return (
    <>
      <Head>
        <title>Upload Resume | AI Resume Roaster</title>
        <meta
          name="description"
          content="Upload your resume and receive AI-powered feedback."
        />
      </Head>

      <main className="min-h-screen bg-gradient-to-br from-[#F9F5CE] via-[#FFF9E8] to-[#FFA0C2]/40 px-5 py-12">

        <div className="max-w-3xl mx-auto">

          <Link
            href="/"
            className="inline-flex items-center text-[#9E7E44] font-semibold hover:text-[#FFA0C2] transition mb-10"
          >
            ← Back to Home
          </Link>

          <div className="text-center mb-10">
            <p className="text-sm uppercase tracking-[0.25em] text-[#9E7E44] font-bold mb-3">
              Your Career Starts Here
            </p>

            <h1 className="text-4xl md:text-5xl font-extrabold text-[#49391F] mb-4">
              Upload Your Resume
            </h1>

            <p className="text-[#806B45] text-lg">
              Let AI review your resume and help you improve it.
            </p>
          </div>

          <div className="bg-white/90 border border-[#E3CE8B] shadow-xl rounded-3xl p-7 md:p-10 text-center">

            <div className="w-20 h-20 mx-auto mb-5 rounded-2xl bg-gradient-to-br from-[#FFA0C2] to-[#E3CE8B] flex items-center justify-center">
              <span className="text-2xl font-extrabold text-[#49391F]">
                PDF
              </span>
            </div>

            <h2 className="text-2xl font-bold text-[#49391F] mb-3">
              Choose Your Resume
            </h2>

            <p className="text-[#806B45] mb-6">
              Select your resume in PDF format.
            </p>

            <input
              type="file"
              accept=".pdf,application/pdf"
              onChange={handleFileChange}
              disabled={loading || analyzing}
              className="block w-full text-sm text-[#806B45] file:mr-4 file:py-3 file:px-5 file:rounded-xl file:border-0 file:bg-[#F9F5CE] file:text-[#9E7E44] file:font-semibold hover:file:bg-[#E3CE8B] file:cursor-pointer cursor-pointer"
            />

            <p className="text-sm text-[#9E7E44] mt-4">
              PDF format only · Maximum size 5 MB
            </p>

            {file && (
              <p className="text-[#9E7E44] bg-[#F9F5CE] rounded-xl p-3 mt-5 font-medium break-words">
                Selected: {file.name}
              </p>
            )}

            <button
              type="button"
              onClick={handleUpload}
              disabled={!file || loading || analyzing}
              className="mt-7 w-full sm:w-auto bg-[#9E7E44] text-white px-10 py-3.5 rounded-xl font-bold shadow-md hover:bg-[#806536] hover:-translate-y-0.5 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Uploading..." : "Upload Resume"}
            </button>

            {message && (
              <p className="text-[#587C45] bg-[#F0F6E9] rounded-xl p-3 mt-5 font-medium">
                {message}
              </p>
            )}

            {error && (
              <p className="text-red-700 bg-red-50 rounded-xl p-3 mt-5">
                {error}
              </p>
            )}

          </div>

          {resumeText && (
            <div className="mt-8 bg-white/90 border border-[#E3CE8B] shadow-lg rounded-3xl p-7">

              <h2 className="text-2xl font-bold text-[#49391F] mb-4">
                Extracted Resume Text
              </h2>

              <pre className="whitespace-pre-wrap break-words text-sm text-[#806B45] bg-[#F9F5CE]/60 rounded-xl p-5 max-h-96 overflow-y-auto">
                {resumeText.slice(0, 3000)}
              </pre>

              {resumeText.length > 3000 && (
                <p className="text-[#9E7E44] text-sm mt-3">
                  Showing the first 3,000 characters.
                </p>
              )}

              <button
                type="button"
                onClick={handleAnalyze}
                disabled={analyzing}
                className="mt-6 w-full bg-gradient-to-r from-[#FFA0C2] to-[#E3CE8B] text-[#49391F] px-8 py-4 rounded-xl font-bold shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all disabled:opacity-50"
              >
                {analyzing ? "AI is analysing..." : "Analyse My Resume"}
              </button>

            </div>
          )}

          {feedback && (
            <div className="mt-8 bg-white/95 border border-[#E3CE8B] shadow-xl rounded-3xl p-7 md:p-9">

              <h2 className="text-3xl font-extrabold text-[#49391F] text-center mb-8">
                Your AI Resume Roast
              </h2>

              <div className="text-center mb-8">
                <p className="text-[#806B45] font-semibold mb-3">
                  Resume Score
                </p>

                <p className="text-6xl font-extrabold text-[#9E7E44]">
                  {feedback.score}/100
                </p>
              </div>

              <div className="bg-[#FFA0C2]/20 border border-[#FFA0C2]/50 rounded-2xl p-6 mb-7">
                <h3 className="text-xl font-bold text-[#49391F] mb-3">
                  AI Roast
                </h3>

                <p className="text-[#665237] leading-relaxed">
                  {feedback.roast}
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold text-[#49391F] mb-5">
                  Three Ways to Improve
                </h3>

                <ul className="space-y-3">
                  {feedback.suggestions?.map((suggestion, index) => (
                    <li
                      key={index}
                      className="bg-[#F9F5CE]/70 border border-[#E3CE8B] rounded-xl p-4 text-[#665237]"
                    >
                      <span className="font-bold text-[#9E7E44]">
                        {index + 1}.{" "}
                      </span>
                      {suggestion}
                    </li>
                  ))}
                </ul>
              </div>

            </div>
          )}

          <p className="text-center text-sm text-[#9E7E44] mt-10">
            AI Resume Roaster · Make your next opportunity count.
          </p>

        </div>
      </main>
    </>
  );
}




