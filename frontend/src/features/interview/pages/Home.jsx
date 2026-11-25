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
    <div className="dashboard-font relative min-h-screen bg-[#eaedf2] dark:bg-[#070b14] text-slate-800 dark:text-slate-100 transition-colors duration-200 overflow-x-clip">
      {/* Subtle Ambient Glow */}
      <div className="absolute inset-0 pointer-events-none z-0" aria-hidden="true">
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-gradient-to-b from-indigo-500/10 via-purple-500/5 to-transparent dark:from-indigo-600/20 dark:via-purple-600/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-20">
        <Navbar />
      </div>

      <main className="relative z-10 w-full max-w-6xl mx-auto px-3.5 sm:px-6 lg:px-8 py-5 sm:py-12 flex flex-col gap-5 sm:gap-10">
        {/* Page Header */}
        <header className="text-center flex flex-col items-center gap-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-200/80 dark:border-indigo-500/25 text-indigo-700 dark:text-indigo-300 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Strategy Studio</span>
          </div>
          <h1 className="text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-tight font-heading text-slate-900 dark:text-white">
            Create Your Custom <span className="highlight">Interview Strategy</span>
          </h1>
          <p className="text-xs sm:text-base text-slate-600 dark:text-slate-400 max-w-xl mx-auto leading-relaxed">
            Let our AI evaluate the job requirements against your background to build a winning preparation plan.
          </p>
        </header>

        {/* Inline Error Alert */}
        {errorMsg && (
          <div className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/25 text-rose-700 dark:text-rose-400 text-xs sm:text-sm font-medium">
            <div className="flex items-center gap-2.5">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
            <button
              type="button"
              onClick={() => setErrorMsg("")}
              className="p-1 rounded-lg hover:bg-rose-100 dark:hover:bg-rose-500/20 cursor-pointer"
              aria-label="Dismiss error"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* ── Main Studio Card ── */}
        <div className="w-full surface-card rounded-2xl overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-slate-200/80 dark:divide-white/[0.08]">
            {/* Left Panel - Job Description */}
            <div className="p-4 sm:p-7 flex flex-col gap-3.5 sm:gap-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="p-2 rounded-xl bg-indigo-50 dark:bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 border border-indigo-100 dark:border-indigo-500/20">
                    <Briefcase className="w-4 h-4" />
                  </span>
                  <h2 className="text-base sm:text-lg font-bold font-heading text-slate-900 dark:text-white">
                    Target Job Description
                  </h2>
                </div>
                <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-rose-50 dark:bg-rose-500/10 text-rose-700 dark:text-rose-400 border border-rose-200/80 dark:border-rose-500/25 shrink-0">
                  Required
                </span>
              </div>

              <div className="flex flex-col gap-2 flex-1">
                <textarea
                  value={jobDescription}
                  onChange={(e) => setJobDescription(e.target.value)}
                  className="w-full h-44 sm:h-72 lg:h-80 p-3.5 sm:p-4 rounded-xl bg-[#eef1f6] dark:bg-slate-950/60 border border-slate-300/90 dark:border-white/[0.09] text-slate-800 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-600 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all resize-none leading-relaxed"
                  placeholder={`Paste the full job description here...\ne.g. 'Senior Frontend Engineer at Google requires proficiency in React, TypeScript, and large-scale system design...'`}
                  maxLength={5000}
                />
                <div className="flex items-center justify-between text-xs text-slate-400 dark:text-slate-500">
                  {jobDescription ? (
                    <button
                      type="button"
                      onClick={() => setJobDescription("")}
                      className="inline-flex items-center gap-1 hover:text-slate-600 dark:hover:text-slate-300 cursor-pointer"
                    >
                      <Trash2 className="w-3 h-3" />
                      Clear
                    </button>
                  ) : (
                    <span />
                  )}
                  <span className="tabular-nums">{jobDescription.length} / 5000 chars</span>
                </div>
              </div>
            </div>

            {/* Right Panel - Profile & Resume */}
            <div className="p-4 sm:p-7 flex flex-col gap-3.5 sm:gap-4">
              <div className="flex items-center gap-2.5">
                <span className="p-2 rounded-xl bg-purple-50 dark:bg-purple-500/15 text-purple-600 dark:text-purple-400 border border-purple-100 dark:border-purple-500/20">
                  <User className="w-4 h-4" />
                </span>
                <h2 className="text-base sm:text-lg font-bold font-heading text-slate-900 dark:text-white">
                  Your Profile
                </h2>
              </div>

              {/* Upload Resume */}
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Upload Resume
                  </label>
                  <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-200/80 dark:border-emerald-500/25">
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
                  className={`relative flex flex-col items-center justify-center p-5 sm:p-6 rounded-xl border-2 border-dashed cursor-pointer transition-all duration-200 text-center group ${
                    isDragging
                      ? "border-indigo-500 bg-indigo-50/70 dark:bg-indigo-500/15 scale-[1.01]"
                      : resumeFileName
                        ? "border-emerald-400/80 dark:border-emerald-500/40 bg-emerald-50/40 dark:bg-emerald-500/5"
                        : "border-slate-300 dark:border-white/[0.12] hover:border-indigo-500 dark:hover:border-indigo-400 bg-slate-50/70 dark:bg-slate-950/40 hover:bg-indigo-50/40 dark:hover:bg-indigo-500/5"
                  }`}
                >
                  {resumeFileName && (
                    <button
                      type="button"
                      onClick={clearResumeFile}
                      className="absolute top-2.5 right-2.5 p-1 rounded-lg bg-white/90 dark:bg-slate-800 text-slate-500 hover:text-rose-500 border border-slate-200 dark:border-white/10 shadow-xs cursor-pointer"
                      aria-label="Remove uploaded file"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}

                  <span
                    className={`p-3 rounded-full shadow-xs mb-2 group-hover:scale-105 transition-transform ${
                      resumeFileName
                        ? "bg-emerald-100 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400"
                        : "bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-400"
                    }`}
                  >
                    {resumeFileName ? (
                      <FileCheck2 className="w-6 h-6" />
                    ) : (
                      <UploadCloud className="w-6 h-6" />
                    )}
                  </span>
                  <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 max-w-full truncate px-4">
                    {resumeFileName ? resumeFileName : "Click to upload or drag & drop"}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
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
              <div className="relative flex items-center justify-center my-0.5">
                <div className="w-full border-t border-slate-300/80 dark:border-white/[0.08]" />
                <span className="absolute px-3 bg-[#f4f6fa] dark:bg-[#0d1322] text-[11px] uppercase tracking-wider font-bold text-slate-400">
                  OR
                </span>
              </div>

              {/* Quick Self-Description */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="selfDescription"
                  className="text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  Quick Self-Description
                </label>
                <textarea
                  value={selfDescription}
                  onChange={(e) => setSelfDescription(e.target.value)}
                  id="selfDescription"
                  name="selfDescription"
                  className="w-full h-24 p-3.5 rounded-xl bg-[#eef1f6] dark:bg-slate-950/60 border border-slate-300/90 dark:border-white/[0.09] text-slate-800 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-600 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all resize-none"
                  placeholder="Briefly describe your experience, key skills, and years in the industry..."
                />
              </div>

              {/* Info Note */}
              <div className="flex items-start gap-2.5 p-3 rounded-xl bg-indigo-50/80 dark:bg-indigo-500/10 border border-indigo-200/70 dark:border-indigo-500/20 text-xs text-indigo-900 dark:text-indigo-300">
                <Info className="w-4 h-4 shrink-0 mt-0.5 text-indigo-600 dark:text-indigo-400" />
                <p>
                  Provide a <strong>Resume</strong> or a <strong>Self Description</strong> for tailored AI evaluation.
                </p>
              </div>
            </div>
          </div>

          {/* Card Footer */}
          <div className="p-4 sm:px-7 sm:py-5 border-t border-slate-200/80 dark:border-white/[0.08] bg-slate-50/60 dark:bg-white/[0.02] flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
              AI-Powered Analysis &bull; Instant Blueprint
            </span>
            <button
              onClick={handleGenerateReport}
              className="primary-button w-full sm:w-auto text-sm py-2.5 px-6 rounded-xl"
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
                  Generate My Interview Strategy
                </>
              )}
            </button>
          </div>
        </div>

        {/* Page Footer */}
        <footer className="text-center text-xs text-slate-500 dark:text-slate-500 pt-6 pb-2 border-t border-slate-200/80 dark:border-white/[0.08]">
          <p>&copy; {new Date().getFullYear()} InterviewForge. All rights reserved.</p>
        </footer>
      </main>
    </div>
  );
};

export default Home;
