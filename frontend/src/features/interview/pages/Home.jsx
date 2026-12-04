import { useState, useRef } from "react";
import { useInterview } from "../hook/useInterview";
import { useNavigate } from "react-router";
import Navbar from "../../../components/Navbar";
import {
  Briefcase,
  User,
  UploadCloud,
  FileCheck2,
  X,
  Info,
  Sparkles,
  AlertCircle,
  Trash2,
} from "lucide-react";

const Home = () => {
  const { generateReport } = useInterview();
  const [jobDescription, setJobDescription] = useState("");
  const [selfDescription, setSelfDescription] = useState("");
  const [resumeFileName, setResumeFileName] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const resumeInputRef = useRef();
  const navigate = useNavigate();

  const handleFileChange = (e) => {
    setErrorMsg("");
    const file = e.target.files?.[0];
    if (file) {
      setResumeFileName(file.name);
    } else {
      setResumeFileName("");
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    setErrorMsg("");
    const file = e.dataTransfer.files?.[0];
    if (file && file.type === "application/pdf") {
      const dt = new DataTransfer();
      dt.items.add(file);
      if (resumeInputRef.current) {
        resumeInputRef.current.files = dt.files;
      }
      setResumeFileName(file.name);
    } else if (file) {
      setErrorMsg("Please upload a PDF file (.pdf).");
    }
  };

  const clearResumeFile = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (resumeInputRef.current) {
      resumeInputRef.current.value = "";
    }
    setResumeFileName("");
  };

  const handleGenerateReport = async () => {
    setErrorMsg("");
    if (!jobDescription.trim()) {
      setErrorMsg("Please enter a target job description.");
      return;
    }
    const resumeFile = resumeInputRef.current?.files?.[0];
    if (!resumeFile && !selfDescription.trim()) {
      setErrorMsg("Please upload a PDF resume or provide a quick self-description.");
      return;
    }

    setIsGenerating(true);
    try {
      const data = await generateReport({
        jobDescription,
        selfDescription,
        resumeFile,
      });
      if (data?._id) {
        navigate(`/interview/${data._id}`);
      } else {
        setErrorMsg("Failed to generate report. Please try again.");
      }
    } catch (err) {
      console.error(err);
      setErrorMsg(
        err?.response?.data?.message || "Failed to generate report. Please try again."
      );
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="dashboard-font relative min-h-screen flex flex-col bg-[#f8fafc] dark:bg-[#09090b] text-slate-900 dark:text-zinc-100 transition-colors duration-200 overflow-x-clip">
      <div className="relative z-20">
        <Navbar />
      </div>

      <main className="relative z-10 flex-1 w-full max-w-6xl mx-auto px-3.5 sm:px-6 lg:px-8 py-4 sm:py-6 flex flex-col justify-center gap-4 sm:gap-5">
        {/* Page Header */}
        <header className="text-center flex flex-col items-center gap-1.5">
          <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-neutral-700 dark:text-neutral-300 text-xs font-medium">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Strategy Studio</span>
          </div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight font-heading text-neutral-950 dark:text-white">
            Create Your Custom Blueprint
          </h1>
          <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 max-w-xl mx-auto leading-relaxed">
            Evaluate target job requirements against your background to generate a readiness score and tailored path.
          </p>
        </header>

        {/* Inline Error Alert */}
        {errorMsg && (
          <div className="flex items-center justify-between gap-3 p-3 rounded-lg bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/60 text-rose-700 dark:text-rose-400 text-xs sm:text-sm font-medium">
            <div className="flex items-center gap-2.5">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
            <button
              type="button"
              onClick={() => setErrorMsg("")}
              className="p-1 rounded-md hover:bg-rose-100 dark:hover:bg-rose-900/40 cursor-pointer"
              aria-label="Dismiss error"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* ── Main Studio Card ── */}
        <div className="w-full surface-card rounded-xl overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-neutral-200 dark:divide-neutral-800">
            {/* Left Panel - Job Description */}
            <div className="p-4 sm:p-5 flex flex-col gap-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="p-2 rounded-md bg-white dark:bg-black text-neutral-800 dark:text-neutral-200 border border-neutral-200 dark:border-neutral-800">
                    <Briefcase className="w-4 h-4" />
                  </span>
                  <h2 className="text-base sm:text-lg font-semibold font-heading text-neutral-950 dark:text-white">
                    Target Job Description
                  </h2>
                </div>
                <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-400 border border-rose-200 dark:border-rose-900/60 shrink-0">
                  Required
                </span>
              </div>

              <div className="flex flex-col gap-1.5 flex-1">
                <textarea
                  value={jobDescription}
                  onChange={(e) => setJobDescription(e.target.value)}
                  className="w-full h-40 sm:h-52 lg:h-64 p-3.5 rounded-lg bg-white dark:bg-black border border-neutral-300 dark:border-neutral-800 text-neutral-900 dark:text-neutral-100 placeholder:text-neutral-400 dark:placeholder:text-neutral-600 text-sm focus:outline-none focus:ring-2 focus:ring-neutral-900/20 dark:focus:ring-white/20 focus:border-neutral-900 dark:focus:border-neutral-500 transition-all resize-none leading-relaxed"
                  placeholder={`Paste the full job description here...\ne.g. 'Senior Frontend Engineer requires proficiency in React, TypeScript, and large-scale system design...'`}
                  maxLength={5000}
                />
                <div className="flex items-center justify-between text-xs text-neutral-500">
                  {jobDescription ? (
                    <button
                      type="button"
                      onClick={() => setJobDescription("")}
                      className="inline-flex items-center gap-1 hover:text-neutral-800 dark:hover:text-neutral-200 cursor-pointer"
                    >
                      <Trash2 className="w-3 h-3" />
                      Clear
                    </button>
                  ) : (
                    <span />
                  )}
                  <span className="font-mono tabular-nums">{jobDescription.length} / 5000</span>
                </div>
              </div>
            </div>

            {/* Right Panel - Profile & Resume */}
            <div className="p-4 sm:p-5 flex flex-col gap-3">
              <div className="flex items-center gap-2.5">
                <span className="p-2 rounded-md bg-white dark:bg-black text-neutral-800 dark:text-neutral-200 border border-neutral-200 dark:border-neutral-800">
                  <User className="w-4 h-4" />
                </span>
                <h2 className="text-base sm:text-lg font-semibold font-heading text-neutral-950 dark:text-white">
                  Your Profile
                </h2>
              </div>

              {/* Upload Resume */}
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-medium text-neutral-700 dark:text-neutral-300">
                    Upload Resume
                  </label>
                  <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-900/60">
                    Recommended
                  </span>
                </div>

                <label
                  htmlFor="resume"
                  onDragOver={(e) => {
                    e.preventDefault();
                    setIsDragging(true);
                  }}
                  onDragLeave={() => setIsDragging(false)}
                  onDrop={handleDrop}
                  className={`relative flex flex-col items-center justify-center p-4 sm:p-5 rounded-lg border border-dashed cursor-pointer transition-all duration-150 text-center group ${
                    isDragging
                      ? "border-neutral-900 dark:border-white bg-neutral-200/50 dark:bg-neutral-900"
                      : resumeFileName
                        ? "border-emerald-500/70 bg-emerald-50/40 dark:bg-emerald-950/20"
                        : "border-neutral-300 dark:border-neutral-700 hover:border-neutral-900 dark:hover:border-neutral-400 bg-white dark:bg-black"
                  }`}
                >
                  {resumeFileName && (
                    <button
                      type="button"
                      onClick={clearResumeFile}
                      className="absolute top-2 right-2 p-1 rounded-md bg-white dark:bg-neutral-900 text-neutral-500 hover:text-rose-500 border border-neutral-200 dark:border-neutral-800 cursor-pointer"
                      aria-label="Remove uploaded file"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}

                  <span
                    className={`p-2 rounded-full mb-1.5 transition-transform group-hover:scale-105 ${
                      resumeFileName
                        ? "bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400"
                        : "bg-neutral-100 dark:bg-neutral-900 text-neutral-700 dark:text-neutral-300"
                    }`}
                  >
                    {resumeFileName ? (
                      <FileCheck2 className="w-5 h-5" />
                    ) : (
                      <UploadCloud className="w-5 h-5" />
                    )}
                  </span>
                  <p className="text-sm font-medium text-neutral-800 dark:text-neutral-200 max-w-full truncate px-4">
                    {resumeFileName ? resumeFileName : "Click to upload or drag & drop"}
                  </p>
                  <p className="text-xs text-neutral-500 mt-0.5">
                    {resumeFileName ? "PDF attached (click to replace)" : "PDF document (Max 3MB)"}
                  </p>
                  <input
                    ref={resumeInputRef}
                    onChange={handleFileChange}
                    hidden
                    type="file"
                    id="resume"
                    name="resume"
                    accept=".pdf"
                  />
                </label>
              </div>

              {/* OR Divider */}
              <div className="relative flex items-center justify-center">
                <div className="w-full border-t border-neutral-200 dark:border-neutral-800" />
                <span className="absolute px-3 bg-[#fafafa] dark:bg-[#0a0a0a] text-[11px] uppercase tracking-wider font-medium text-neutral-400">
                  OR
                </span>
              </div>

              {/* Quick Self-Description */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="selfDescription"
                  className="text-xs font-medium text-neutral-700 dark:text-neutral-300"
                >
                  Quick Self-Description
                </label>
                <textarea
                  value={selfDescription}
                  onChange={(e) => setSelfDescription(e.target.value)}
                  id="selfDescription"
                  name="selfDescription"
                  className="w-full h-20 p-3 rounded-lg bg-white dark:bg-black border border-neutral-300 dark:border-neutral-800 text-neutral-900 dark:text-neutral-100 placeholder:text-neutral-400 dark:placeholder:text-neutral-600 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-neutral-900/20 dark:focus:ring-white/20 focus:border-neutral-900 dark:focus:border-neutral-500 transition-all resize-none"
                  placeholder="Briefly describe your experience, key skills, and years in the industry..."
                />
              </div>

              {/* Info Note */}
              <div className="flex items-start gap-2.5 p-2.5 rounded-lg bg-neutral-100 dark:bg-neutral-900/70 border border-neutral-200 dark:border-neutral-800 text-xs text-neutral-600 dark:text-neutral-400">
                <Info className="w-4 h-4 shrink-0 mt-0.5 text-neutral-700 dark:text-neutral-300" />
                <p>
                  Provide a <strong>Resume</strong> or a <strong>Self Description</strong> for tailored AI evaluation.
                </p>
              </div>
            </div>
          </div>

          {/* Card Footer */}
          <div className="px-4 py-3 sm:px-6 sm:py-3.5 border-t border-neutral-200 dark:border-neutral-800 bg-neutral-100/60 dark:bg-neutral-950 flex flex-col sm:flex-row items-center justify-between gap-3">
            <span className="text-xs text-neutral-500 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              AI-Powered Evaluation &bull; Instant Blueprint
            </span>
            <button
              onClick={handleGenerateReport}
              className="primary-button w-full sm:w-auto text-sm py-2 px-5 rounded-md"
              disabled={isGenerating}
            >
              {isGenerating ? (
                <>
                  <div className="btn-spinner" />
                  Generating Strategy...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  Generate Score &amp; Path
                </>
              )}
            </button>
          </div>
        </div>
      </main>

      {/* Page Footer */}
      <footer className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-xs text-neutral-500 py-3 border-t border-neutral-200 dark:border-neutral-800">
        <p>&copy; {new Date().getFullYear()} GapScore. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Home;
