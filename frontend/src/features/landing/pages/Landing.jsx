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
  ShieldCheck,
  Zap,
  Sparkles,
} from "lucide-react";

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

  return (
    <div className="relative min-h-screen bg-[#f3f4f6] dark:bg-black text-neutral-900 dark:text-neutral-100 transition-colors duration-200 overflow-x-clip">
      {/* ── Vercel Architectural 1px Grid Backdrop ── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
        <div className="absolute inset-0 bg-craft-grid opacity-90 mask-radial-vignette" />
        <div className="absolute inset-0 bg-craft-dots opacity-50 mask-radial-vignette" />
      </div>

      {/* Navigation */}
      <div className="relative z-20">
        <Navbar />
      </div>

      {/* Main Content */}
      <main className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-16 flex flex-col gap-16 sm:gap-24">
        {/* ── Hero Section ── */}
        <section className="flex flex-col items-center text-center gap-5 sm:gap-6 max-w-3xl mx-auto pt-2 sm:pt-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white dark:bg-neutral-950 text-neutral-700 dark:text-neutral-300 border border-neutral-200 dark:border-neutral-800 text-xs font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            <span>Stop Guessing What Hiring Managers Want</span>
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-[-0.04em] font-heading leading-[1.08] text-neutral-950 dark:text-white">
            Don&apos;t Apply Blind.{" "}
            <span className="bg-gradient-to-b from-neutral-950 via-neutral-700 to-neutral-500 dark:from-white dark:via-neutral-200 dark:to-neutral-500 bg-clip-text text-transparent">
              Know Your Score Before You Hit Submit.
            </span>
          </h1>

          <p className="text-sm sm:text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-2xl">
            Drop in your resume and the job post. We&apos;ll calculate your real odds,
            expose the exact skills you&apos;re missing, map out a day-by-day catch-up path,
            and hand you an ATS-proof resume.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-3 mt-2 w-full sm:w-auto">
            <Link
              to={user ? "/dashboard" : "/login"}
              className="primary-button text-sm px-6 py-3 rounded-md w-full sm:w-auto"
            >
              {user ? "Open Dashboard" : "Check My Score"}
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="#how-it-works"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md text-sm font-medium text-neutral-800 dark:text-neutral-200 bg-white dark:bg-neutral-950 hover:bg-neutral-100 dark:hover:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 transition-colors w-full sm:w-auto"
            >
              See How It Works
            </a>
          </div>

          {/* Trust Micro-pills */}
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 pt-2 text-xs text-neutral-500 dark:text-neutral-400 font-medium">
            <span className="inline-flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-neutral-700 dark:text-neutral-300" />
              Brutally Honest Match Score
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-neutral-700 dark:text-neutral-300" />
              ATS-Proof PDF Export
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-neutral-700 dark:text-neutral-300" />
              Zero-Fluff Study Path
            </span>
          </div>
        </section>

        {/* ── Vercel-Style Preview Frame ── */}
        <section className="max-w-4xl w-full mx-auto -mt-4 sm:-mt-10">
          <div className="surface-card rounded-xl p-3.5 sm:p-5 shadow-xl">
            <div className="flex items-center justify-between gap-2 pb-3 sm:pb-4 mb-4 border-b border-neutral-200 dark:border-neutral-800">
              <div className="flex items-center gap-1.5 shrink-0">
                <span className="w-2.5 h-2.5 rounded-full bg-neutral-300 dark:bg-neutral-700" />
                <span className="w-2.5 h-2.5 rounded-full bg-neutral-300 dark:bg-neutral-700" />
                <span className="w-2.5 h-2.5 rounded-full bg-neutral-300 dark:bg-neutral-700" />
              </div>
              <span className="text-[10px] sm:text-xs font-mono text-neutral-500 truncate min-w-0">
                blueprint / senior-frontend-engineer
              </span>
              <span className="shrink-0 inline-flex items-center gap-1.5 text-[11px] font-medium px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                Ready
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4">
              <div className="p-4 rounded-lg bg-white dark:bg-black border border-neutral-200 dark:border-neutral-800 flex items-center gap-3.5">
                <div className="w-14 h-14 rounded-full border-2 border-emerald-500 flex items-center justify-center font-mono font-bold text-neutral-900 dark:text-white text-base shrink-0">
                  88%
                </div>
                <div className="flex flex-col">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-500">
                    Match Score
                  </span>
                  <span className="text-sm font-semibold text-neutral-900 dark:text-white">
                    Strong Alignment
                  </span>
                  <span className="text-xs text-neutral-500">2 minor gaps</span>
                </div>
              </div>

              <div className="md:col-span-2 p-4 rounded-lg bg-white dark:bg-black border border-neutral-200 dark:border-neutral-800 flex flex-col justify-between gap-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-mono font-medium px-2 py-0.5 rounded bg-neutral-100 dark:bg-neutral-900 text-neutral-700 dark:text-neutral-300 border border-neutral-200 dark:border-neutral-800">
                    Q1 • Technical
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Model Response Included
                  </span>
                </div>
                <p className="text-xs sm:text-sm font-medium text-neutral-800 dark:text-neutral-200">
                  &ldquo;How would you optimize React rendering performance in a real-time collaborative dashboard?&rdquo;
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── Connected 1px Bento Capabilities Grid ── */}
        <section id="features" className="flex flex-col gap-8">
          <div className="text-center flex flex-col gap-2">
            <span className="text-xs font-mono uppercase tracking-widest text-neutral-500">
              Under the Hood
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold font-heading text-neutral-950 dark:text-white">
              Everything Between &ldquo;Applied&rdquo; and &ldquo;Hired&rdquo;
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 max-w-xl mx-auto">
              No generic pep talks—just cold, role-specific signal.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-neutral-200 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-800 rounded-xl overflow-hidden">
            {FEATURES.map((f) => {
              const Icon = f.icon;
              return (
                <div
                  key={f.title}
                  className="bg-[#fafafa] dark:bg-[#0a0a0a] hover:bg-white dark:hover:bg-[#111111] p-6 transition-colors duration-150 flex flex-col gap-3.5"
                >
                  <div className="w-9 h-9 rounded-md border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-black flex items-center justify-center text-neutral-800 dark:text-neutral-200">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h3 className="font-heading font-semibold text-base text-neutral-950 dark:text-white">
                    {f.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                    {f.text}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* ── Connected 1px Process Grid ── */}
        <section id="how-it-works" className="flex flex-col gap-8">
          <div className="text-center flex flex-col gap-2">
            <span className="text-xs font-mono uppercase tracking-widest text-neutral-500">
              30 Seconds Flat
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold font-heading text-neutral-950 dark:text-white">
              Three Steps From Guesswork to Gameplan
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400">
              Fewer tabs open. More offers closed.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-neutral-200 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-800 rounded-xl overflow-hidden">
            {STEPS.map((step) => (
              <div
                key={step.num}
                className="bg-[#fafafa] dark:bg-[#0a0a0a] hover:bg-white dark:hover:bg-[#111111] p-6 transition-colors duration-150 flex flex-col gap-3"
              >
                <span className="font-mono font-semibold text-xs text-neutral-500">
                  {step.num} /
                </span>
                <h3 className="font-heading font-semibold text-lg text-neutral-950 dark:text-white">
                  {step.title}
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  {step.text}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Bottom CTA Banner ── */}
        <section className="surface-card rounded-xl p-6 sm:p-10 text-center flex flex-col items-center gap-4">
          <h2 className="text-2xl sm:text-3xl font-bold font-heading text-neutral-950 dark:text-white">
            Stop hoping your resume gets read.
          </h2>
          <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 max-w-lg">
            Run your score, close the gaps, and show up like the obvious hire.
          </p>
          <Link
            to={user ? "/dashboard" : "/register"}
            className="primary-button text-sm px-6 py-2.5 rounded-md mt-1"
          >
            {user ? "Go to Dashboard" : "Check My Score"}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </section>

        {/* ── Footer ── */}
        <footer className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500 pt-8 pb-4 border-t border-neutral-200 dark:border-neutral-800">
          <div className="text-neutral-800 dark:text-neutral-200">
            <BrandLogo size="sm" textClassName="text-sm" />
          </div>
          <p>&copy; {new Date().getFullYear()} GapScore. All rights reserved.</p>
        </footer>
      </main>
    </div>
  );
};

export default Landing;
