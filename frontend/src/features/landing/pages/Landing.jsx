import { useState } from "react";
import { Link } from "react-router";
import Navbar from "../../../components/Navbar";
import BrandLogo from "../../../components/BrandLogo";
import { useAuth } from "../../auth/hooks/useAuth";
import {
  Target,
  MessageSquareCode,
  Map,
  FileText,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  ShieldCheck,
  Zap,
} from "lucide-react";

const SHOWCASE_TABS = [
  { id: "score", label: "Match Score" },
  { id: "gaps", label: "Skill Gaps" },
  { id: "qa", label: "Q&A Briefings" },
  { id: "roadmap", label: "Prep Roadmap" },
];

const FEATURES = [
  {
    title: "Reality-Check Score",
    text: "Find out how your resume actually stacks up against the job post—before an automated filter decides for you.",
    icon: Target,
  },
  {
    title: "Questions They'll Actually Ask",
    text: "Skip the generic trivia. Practice the exact technical traps and behavioral curves this role demands.",
    icon: MessageSquareCode,
  },
  {
    title: "Day-by-Day Catch-Up Path",
    text: "Turn missing requirements into a focused daily checklist you can actually finish before crunch time.",
    icon: Map,
  },
  {
    title: "ATS-Proof Resume",
    text: "Export one clean, single-page PDF tailored to speak the role's keywords without sounding like a robot.",
    icon: FileText,
  },
];

const STEPS = [
  {
    num: "01",
    title: "Drop the Resume & JD",
    text: "Paste the target job description and attach your PDF—or just type a quick rundown of what you've built.",
  },
  {
    num: "02",
    title: "Let the AI Tear It Apart",
    text: "We cross-examine every requirement against your background to score your fit and expose blind spots.",
  },
  {
    num: "03",
    title: "Walk In Overprepared",
    text: "Follow the daily path, rehearse the hard questions, and download a resume built for that exact desk.",
  },
];

const Landing = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState("score");

  return (
    <div className="relative min-h-screen bg-[#f8fafc] dark:bg-[#09090b] text-slate-900 dark:text-zinc-100 transition-colors duration-200 overflow-x-clip">
      <Navbar />

      {/* Subtle Dotted Architectural Canvas */}
      <div className="relative bg-hatch-pattern">
        <div className="max-w-6xl mx-auto border-x border-slate-200/90 dark:border-zinc-800/90 bg-white/95 dark:bg-[#09090b]/95">
          {/* ── Hero Section ── */}
          <section className="px-4 sm:px-8 pt-12 pb-12 sm:pt-20 sm:pb-16 flex flex-col items-center text-center gap-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50/80 dark:bg-indigo-500/10 border border-indigo-200/80 dark:border-indigo-500/25 text-xs text-indigo-700 dark:text-indigo-300 font-medium">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Stop guessing what hiring managers want</span>
            </div>

            <h1 className="text-3xl sm:text-5xl md:text-[54px] font-bold tracking-[-0.035em] font-heading leading-[1.08] text-slate-950 dark:text-white max-w-3xl">
              Don&apos;t apply blind.{" "}
              <br className="hidden sm:inline" />
              Know your{" "}
              <span className="text-[#4f46e5] dark:text-[#818cf8]">GapScore</span>{" "}
              before you submit.
            </h1>

            <p className="text-sm sm:text-base md:text-lg text-slate-600 dark:text-zinc-400 leading-relaxed max-w-2xl">
              Drop in your resume and job post to{" "}
              <strong className="font-semibold text-slate-900 dark:text-zinc-100">
                uncover missing skills
              </strong>
              , generate a day-by-day catch-up path, and export an ATS-proof PDF resume.
            </p>

            {/* Dual CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-3 mt-1 w-full sm:w-auto">
              <Link
                to={user ? "/dashboard" : "/login"}
                className="primary-button text-sm px-6 py-3 rounded-lg w-full sm:w-auto"
              >
                {user ? "Open Strategy Studio" : "Check My Score"}
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="#how-it-works"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg text-sm font-medium text-slate-700 dark:text-zinc-200 bg-white dark:bg-zinc-900 hover:bg-slate-50 dark:hover:bg-zinc-800 border border-slate-200 dark:border-zinc-800 transition-colors w-full sm:w-auto"
              >
                See How It Works
              </a>
            </div>

            {/* Trust Micro-pills */}
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 pt-1 text-xs text-slate-500 dark:text-zinc-400 font-medium">
              <span className="inline-flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5 text-[#4f46e5] dark:text-[#818cf8]" />
                Brutally Honest Match Score
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#4f46e5] dark:text-[#818cf8]" />
                ATS-Proof PDF Export
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#4f46e5] dark:text-[#818cf8]" />
                Zero-Fluff Study Path
              </span>
            </div>
          </section>

          {/* ── Interactive Pill-Switched Blueprint Preview ── */}
          <section className="px-4 sm:px-8 pb-14 sm:pb-20">
            <div className="max-w-4xl mx-auto rounded-2xl border border-slate-200 dark:border-zinc-800 bg-slate-50/80 dark:bg-[#111114] shadow-lg overflow-hidden">
              {/* Showcase Top Bar with Pill Switcher */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 px-4 sm:px-5 py-3.5 border-b border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-950">
                <div className="flex items-center gap-2">
                  <BrandLogo size="sm" textClassName="text-sm" />
                  <span className="text-slate-300 dark:text-zinc-700">/</span>
                  <span className="text-xs font-mono text-slate-500 truncate">
                    senior-frontend-engineer
                  </span>
                </div>

                {/* Pill Tabs */}
                <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-zinc-900 border border-slate-200/70 dark:border-zinc-800 overflow-x-auto">
                  {SHOWCASE_TABS.map((tab) => {
                    const isActive = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveTab(tab.id)}
                        className={`px-3 py-1 rounded-md text-xs font-medium whitespace-nowrap transition-all cursor-pointer ${
                          isActive
                            ? "bg-white dark:bg-zinc-800 text-[#4f46e5] dark:text-[#818cf8] shadow-2xs font-semibold"
                            : "text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white"
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Showcase Split Body */}
              <div className="p-4 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-stretch">
                {/* Persistent Left Summary Card */}
                <div className="md:col-span-4 p-4 rounded-xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 flex flex-col justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div className="w-14 h-14 rounded-full border-4 border-[#4f46e5] flex items-center justify-center font-mono font-bold text-base text-slate-900 dark:text-white shrink-0">
                      88%
                    </div>
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                        GapScore
                      </span>
                      <p className="text-sm font-bold text-slate-900 dark:text-white">
                        Strong Match
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col gap-1.5 pt-3 border-t border-slate-100 dark:border-zinc-800 text-xs">
                    <div className="flex items-center justify-between text-slate-600 dark:text-zinc-400">
                      <span>Keywords Matched</span>
                      <span className="font-mono font-semibold text-emerald-600">14 / 16</span>
                    </div>
                    <div className="flex items-center justify-between text-slate-600 dark:text-zinc-400">
                      <span>Prep Duration</span>
                      <span className="font-mono font-semibold text-slate-900 dark:text-white">7 Days</span>
                    </div>
                  </div>
                </div>

                {/* Dynamic Right Tab Panel */}
                <div className="md:col-span-8 p-4 sm:p-5 rounded-xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 flex flex-col justify-center">
                  {activeTab === "score" && (
                    <div className="flex flex-col gap-3">
                      <span className="text-xs font-mono uppercase tracking-wider text-[#4f46e5] dark:text-[#818cf8]">
                        Competency Audit
                      </span>
                      <p className="text-sm font-semibold text-slate-900 dark:text-white">
                        Your React, TypeScript, and REST API experience strongly aligns with 88% of the core role expectations.
                      </p>
                      <p className="text-xs text-slate-500 dark:text-zinc-400">
                        Focus your prep on distributed caching and WebSocket scaling to close the final 12% gap.
                      </p>
                    </div>
                  )}

                  {activeTab === "gaps" && (
                    <div className="flex flex-col gap-3">
                      <div className="flex items-center gap-2 text-xs font-semibold text-slate-800 dark:text-zinc-200">
                        <AlertTriangle className="w-4 h-4 text-amber-500" />
                        <span>Flagged Skill Gaps</span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <span className="text-xs font-medium px-2.5 py-1 rounded-md bg-rose-50 text-rose-700 border border-rose-200 dark:bg-rose-950/40 dark:text-rose-400 dark:border-rose-900">
                          Distributed Caching (High)
                        </span>
                        <span className="text-xs font-medium px-2.5 py-1 rounded-md bg-amber-50 text-amber-700 border border-amber-200 dark:bg-amber-950/40 dark:text-amber-400 dark:border-amber-900">
                          WebSockets Scaling (Medium)
                        </span>
                        <span className="text-xs font-medium px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-400 dark:border-emerald-900">
                          Performance Profiling (Low)
                        </span>
                      </div>
                    </div>
                  )}

                  {activeTab === "qa" && (
                    <div className="flex flex-col gap-2.5">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-mono font-semibold px-2 py-0.5 rounded bg-indigo-50 dark:bg-indigo-500/15 text-[#4f46e5] dark:text-[#818cf8]">
                          Q1 • Technical
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-600">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Model Answer Ready
                        </span>
                      </div>
                      <p className="text-sm font-semibold text-slate-900 dark:text-white">
                        &ldquo;How would you optimize React rendering performance in a real-time collaborative dashboard?&rdquo;
                      </p>
                      <p className="text-xs text-slate-500 dark:text-zinc-400">
                        Interviewer Intention: Tests state isolation, memoization boundaries, and virtualization under high-frequency updates.
                      </p>
                    </div>
                  )}

                  {activeTab === "roadmap" && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="p-3.5 rounded-lg bg-slate-50 dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 flex flex-col gap-1.5">
                        <span className="self-start text-[11px] font-mono font-semibold px-2 py-0.5 rounded bg-[#4f46e5] text-white">
                          Day 1
                        </span>
                        <p className="text-xs font-semibold text-slate-900 dark:text-white">
                          Close High-Priority Gaps
                        </p>
                        <p className="text-xs text-slate-500">
                          Review Redis caching patterns and latency trade-offs.
                        </p>
                      </div>
                      <div className="p-3.5 rounded-lg bg-slate-50 dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 flex flex-col gap-1.5">
                        <span className="self-start text-[11px] font-mono font-semibold px-2 py-0.5 rounded bg-slate-900 dark:bg-zinc-700 text-white">
                          Day 2
                        </span>
                        <p className="text-xs font-semibold text-slate-900 dark:text-white">
                          Role-Specific Mock Drill
                        </p>
                        <p className="text-xs text-slate-500">
                          Practice 5 technical traps and STAR behavioral stories.
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </section>

          {/* ── Features Grid ── */}
          <section
            id="features"
            className="border-t border-slate-200 dark:border-zinc-800 px-4 sm:px-8 py-14 sm:py-20 flex flex-col gap-10"
          >
            <div className="text-center flex flex-col gap-2">
              <span className="text-xs font-mono uppercase tracking-widest text-[#4f46e5] dark:text-[#818cf8]">
                Under the Hood
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold font-heading text-slate-950 dark:text-white">
                Everything Between &ldquo;Applied&rdquo; and &ldquo;Hired&rdquo;
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-zinc-400 max-w-xl mx-auto">
                No generic pep talks—just cold, role-specific signal.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {FEATURES.map((f) => {
                const Icon = f.icon;
                return (
                  <div
                    key={f.title}
                    className="surface-card rounded-xl p-5 hover:border-indigo-300 dark:hover:border-indigo-500/40 transition-colors duration-150 flex flex-col gap-3"
                  >
                    <div className="w-9 h-9 rounded-lg border border-indigo-100 dark:border-indigo-500/20 bg-indigo-50 dark:bg-indigo-500/10 flex items-center justify-center text-[#4f46e5] dark:text-[#818cf8]">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="font-heading font-semibold text-base text-slate-950 dark:text-white">
                      {f.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
                      {f.text}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>

          {/* ── Workflow Section ── */}
          <section
            id="how-it-works"
            className="border-t border-slate-200 dark:border-zinc-800 px-4 sm:px-8 py-14 sm:py-20 flex flex-col gap-10 bg-slate-50/60 dark:bg-zinc-950/30"
          >
            <div className="text-center flex flex-col gap-2">
              <span className="text-xs font-mono uppercase tracking-widest text-[#4f46e5] dark:text-[#818cf8]">
                30 Seconds Flat
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold font-heading text-slate-950 dark:text-white">
                Three Steps From Guesswork to Gameplan
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-zinc-400">
                Fewer tabs open. More offers closed.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {STEPS.map((step) => (
                <div
                  key={step.num}
                  className="surface-card rounded-xl p-6 hover:border-indigo-300 dark:hover:border-indigo-500/40 transition-colors duration-150 flex flex-col gap-3"
                >
                  <span className="font-mono font-semibold text-xs text-[#4f46e5] dark:text-[#818cf8]">
                    {step.num} /
                  </span>
                  <h3 className="font-heading font-semibold text-lg text-slate-950 dark:text-white">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
                    {step.text}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* ── Bottom CTA Banner ── */}
          <section className="border-t border-slate-200 dark:border-zinc-800 px-4 sm:px-8 py-14 sm:py-16 text-center flex flex-col items-center gap-4">
            <h2 className="text-2xl sm:text-3xl font-bold font-heading text-slate-950 dark:text-white">
              Stop hoping your resume gets read.
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-zinc-400 max-w-lg">
              Run your score, close the gaps, and show up like the obvious hire.
            </p>
            <Link
              to={user ? "/dashboard" : "/register"}
              className="primary-button text-sm px-6 py-2.5 rounded-lg mt-1"
            >
              {user ? "Go to Dashboard" : "Check My Score"}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </section>

          {/* ── Footer ── */}
          <footer className="border-t border-slate-200 dark:border-zinc-800 px-4 sm:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-zinc-500">
            <div className="text-slate-800 dark:text-zinc-200">
              <BrandLogo size="sm" textClassName="text-sm" />
            </div>
            <p>&copy; {new Date().getFullYear()} GapScore. All rights reserved.</p>
          </footer>
        </div>
      </div>
    </div>
  );
};

export default Landing;
