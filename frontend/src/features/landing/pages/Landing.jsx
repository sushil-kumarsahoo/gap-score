import { Link } from "react-router";
import Navbar from "../../../components/Navbar";
import { useAuth } from "../../auth/hooks/useAuth";
import {
  Target,
  MessageSquareCode,
  Map,
  FileText,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Layers,
  ShieldCheck,
  Zap,
} from "lucide-react";

const FEATURES = [
  {
    title: "Role Alignment Score",
    text: "Benchmark your experience against core job requirements to surface strengths and high-impact gaps.",
    icon: Target,
    accent:
      "bg-indigo-50 text-indigo-600 border-indigo-100 group-hover:bg-indigo-600 group-hover:text-white dark:bg-indigo-500/10 dark:text-indigo-400 dark:border-indigo-500/20 group-hover:dark:bg-indigo-500/20",
  },
  {
    title: "Role-Specific Q&A Briefings",
    text: "Prepare with curated technical and behavioral questions, interviewer intent notes, and structured model responses.",
    icon: MessageSquareCode,
    accent:
      "bg-purple-50 text-purple-600 border-purple-100 group-hover:bg-purple-600 group-hover:text-white dark:bg-purple-500/10 dark:text-purple-400 dark:border-purple-500/20 group-hover:dark:bg-purple-500/20",
  },
  {
    title: "Structured Prep Roadmap",
    text: "Execute a focused, day-by-day study schedule engineered to close critical skill gaps before interview day.",
    icon: Map,
    accent:
      "bg-cyan-50 text-cyan-600 border-cyan-100 group-hover:bg-cyan-600 group-hover:text-white dark:bg-cyan-500/10 dark:text-cyan-400 dark:border-cyan-500/20 group-hover:dark:bg-cyan-500/20",
  },
  {
    title: "ATS-Compliant Resume",
    text: "Export a clean, single-page PDF resume formatted for optimal parsing by Applicant Tracking Systems.",
    icon: FileText,
    accent:
      "bg-emerald-50 text-emerald-600 border-emerald-100 group-hover:bg-emerald-600 group-hover:text-white dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20 group-hover:dark:bg-emerald-500/20",
  },
];

const STEPS = [
  {
    num: "01",
    title: "Provide Role & Background",
    text: "Paste the target job description alongside your PDF resume or a concise summary of your experience.",
    gradient: "from-indigo-600 to-purple-600 dark:from-cyan-400 dark:to-indigo-400",
  },
  {
    num: "02",
    title: "Competency & Gap Audit",
    text: "Our AI maps your background against role expectations to calculate alignment and isolate priority study areas.",
    gradient: "from-purple-600 to-pink-600 dark:from-indigo-400 dark:to-purple-400",
  },
  {
    num: "03",
    title: "Execute Your Briefing",
    text: "Master targeted interview questions, follow your daily preparation schedule, and download your tailored resume.",
    gradient: "from-cyan-600 to-indigo-600 dark:from-purple-400 dark:to-pink-400",
  },
];

const Landing = () => {
  const { user } = useAuth();

  return (
    <div className="relative min-h-screen bg-[#eaedf2] dark:bg-[#070b14] text-slate-800 dark:text-slate-100 transition-colors duration-200 overflow-x-clip">
      {/* ── Ambient Blueprint Background ── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
        <div className="absolute -top-36 left-1/2 -translate-x-1/2 w-[680px] sm:w-[980px] h-[420px] sm:h-[560px] bg-gradient-to-b from-indigo-500/15 via-purple-500/10 to-transparent dark:from-indigo-600/25 dark:via-purple-600/15 rounded-full blur-3xl opacity-85" />
        <div className="absolute top-1/4 -left-36 w-80 h-80 bg-cyan-400/10 dark:bg-cyan-500/15 rounded-full blur-3xl opacity-60" />
        <div className="absolute top-2/3 -right-36 w-80 h-80 bg-purple-500/10 dark:bg-purple-600/15 rounded-full blur-3xl opacity-60" />
        <div className="absolute inset-0 bg-craft-grid opacity-75 dark:opacity-60 mask-radial-vignette" />
        <div className="absolute inset-0 bg-craft-dots opacity-55 dark:opacity-40 mask-radial-vignette" />
      </div>

      {/* Navigation */}
      <div className="relative z-20">
        <Navbar />
      </div>

      {/* Main Content */}
      <main className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-16 flex flex-col gap-14 sm:gap-24">
        {/* ── Hero Section ── */}
        <section className="flex flex-col items-center text-center gap-5 sm:gap-6 max-w-3xl mx-auto pt-1 sm:pt-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50/90 text-indigo-700 border border-indigo-200/90 shadow-xs dark:bg-indigo-950/70 dark:text-cyan-300 dark:border-cyan-500/30 dark:shadow-[0_0_15px_rgba(6,182,212,0.15)] text-xs font-semibold backdrop-blur-xs">
            <span className="w-2 h-2 rounded-full bg-cyan-500 dark:bg-cyan-400 animate-pulse" />
            <span>Precision Interview Intelligence</span>
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight font-heading leading-[1.12] text-slate-900 dark:text-white">
            Turn Any Job Description Into a{" "}
            <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-600 dark:from-indigo-400 dark:via-purple-300 dark:to-cyan-300 bg-clip-text text-transparent">
              Winning Interview Blueprint
            </span>
          </h1>

          <p className="text-sm sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
            Upload your resume and target role to receive an objective skill-gap audit,
            role-calibrated technical and behavioral briefings, and an ATS-ready resume tailored
            to pass automated screening.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-3.5 mt-2 w-full sm:w-auto">
            <Link
              to={user ? "/dashboard" : "/login"}
              className="primary-button text-sm sm:text-base px-7 py-3.5 rounded-xl w-full sm:w-auto"
            >
              {user ? "Open Dashboard" : "Build Your Strategy"}
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="#how-it-works"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm sm:text-base font-semibold text-slate-700 dark:text-slate-200 bg-white/80 dark:bg-white/[0.05] hover:bg-white dark:hover:bg-white/[0.09] border border-slate-200/90 dark:border-white/[0.1] backdrop-blur-md transition-all w-full sm:w-auto"
            >
              Explore Workflow
            </a>
          </div>

          {/* Trust Micro-pills */}
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 pt-2 text-xs text-slate-500 dark:text-slate-400 font-medium">
            <span className="inline-flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-indigo-500" />
              Role-Calibrated Briefings
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
              ATS-Compliant PDF Export
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-purple-500" />
              Structured Study Roadmaps
            </span>
          </div>
        </section>

        {/* ── Strategy Preview Showcase ── */}
        <section className="max-w-4xl w-full mx-auto -mt-4 sm:-mt-10">
          <div className="surface-card rounded-2xl p-3.5 sm:p-6 shadow-2xl border border-slate-300/70 dark:border-white/[0.1]">
            {/* Window Chrome */}
            <div className="flex items-center justify-between gap-2 pb-3 sm:pb-4 mb-4 sm:mb-5 border-b border-slate-200/70 dark:border-white/[0.08]">
              <div className="flex items-center gap-1.5 shrink-0">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
              </div>
              <span className="text-[10px] sm:text-[11px] font-mono text-slate-400 dark:text-slate-500 truncate min-w-0">
                strategy-report / senior-frontend-engineer
              </span>
              <span className="shrink-0 text-[10px] sm:text-[11px] font-semibold px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                Ready
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Preview Match Score */}
              <div className="p-4 rounded-xl bg-slate-50/90 dark:bg-white/[0.03] border border-slate-200/70 dark:border-white/[0.06] flex items-center gap-3.5">
                <div className="w-14 h-14 rounded-full border-4 border-emerald-500 bg-emerald-500/10 flex items-center justify-center font-heading font-extrabold text-emerald-600 dark:text-emerald-400 text-lg shrink-0">
                  88%
                </div>
                <div className="flex flex-col">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Match Score
                  </span>
                  <span className="text-sm font-bold text-slate-900 dark:text-white">
                    Strong Match
                  </span>
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    2 minor skill gaps
                  </span>
                </div>
              </div>

              {/* Preview Question */}
              <div className="md:col-span-2 p-4 rounded-xl bg-slate-50/90 dark:bg-white/[0.03] border border-slate-200/70 dark:border-white/[0.06] flex flex-col justify-between gap-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded-md bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20">
                    Q1 • Technical
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Model Answer Included
                  </span>
                </div>
                <p className="text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200">
                  &ldquo;How would you optimize React rendering performance in a real-time collaborative dashboard?&rdquo;
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── Features Section ── */}
        <section id="features" className="flex flex-col gap-10">
          <div className="text-center flex flex-col gap-2">
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-cyan-400">
              Platform Capabilities
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-slate-900 dark:text-white">
              Engineered for High-Stakes Hiring Loops
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
              Every deliverable is calibrated against the exact competency matrix of your target role.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {FEATURES.map((f) => {
              const Icon = f.icon;
              return (
                <div
                  key={f.title}
                  className="surface-card p-6 rounded-2xl hover:border-indigo-400/70 dark:hover:border-cyan-500/40 hover:-translate-y-1 transition-all duration-200 flex flex-col gap-3.5 group"
                >
                  <div
                    className={`w-11 h-11 rounded-xl border flex items-center justify-center transition-all duration-200 ${f.accent}`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-heading font-bold text-lg text-slate-900 dark:text-slate-100 group-hover:text-indigo-600 dark:group-hover:text-cyan-300 transition-colors">
                    {f.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {f.text}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* ── How It Works Section ── */}
        <section id="how-it-works" className="flex flex-col gap-10">
          <div className="text-center flex flex-col gap-2">
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-cyan-400">
              Process
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-slate-900 dark:text-white">
              From Job Posting to Interview Readiness
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
              Three focused steps to replace guesswork with structured preparation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {STEPS.map((step) => (
              <div
                key={step.num}
                className="surface-card p-6 rounded-2xl hover:border-indigo-400/60 dark:hover:border-indigo-500/40 transition-all duration-200 flex flex-col gap-3 group"
              >
                <span
                  className={`font-heading font-extrabold text-3xl bg-gradient-to-br ${step.gradient} bg-clip-text text-transparent`}
                >
                  {step.num}
                </span>
                <h3 className="font-heading font-bold text-lg text-slate-900 dark:text-slate-100">
                  {step.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {step.text}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Bottom CTA Banner ── */}
        <section className="surface-card rounded-2xl p-6 sm:p-10 text-center flex flex-col items-center gap-4 border border-indigo-200/70 dark:border-indigo-500/20 bg-gradient-to-b from-indigo-50/70 to-white dark:from-indigo-950/30 dark:to-[#0d1322]">
          <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-slate-900 dark:text-white">
            Approach your next interview with clarity.
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-lg">
            Generate your role alignment report, study schedule, and tailored ATS resume in seconds.
          </p>
          <Link
            to={user ? "/dashboard" : "/register"}
            className="primary-button text-sm sm:text-base px-7 py-3 rounded-xl mt-1"
          >
            {user ? "Go to Dashboard" : "Build Your Strategy"}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </section>

        {/* ── Footer ── */}
        <footer className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-500 pt-8 pb-4 border-t border-slate-200/80 dark:border-white/[0.08]">
          <div className="flex items-center gap-2 font-heading font-semibold text-slate-700 dark:text-slate-300">
            <Layers className="w-4 h-4 text-indigo-500" />
            <span>InterviewForge</span>
          </div>
          <p>&copy; {new Date().getFullYear()} InterviewForge. All rights reserved.</p>
        </footer>
      </main>
    </div>
  );
};

export default Landing;
