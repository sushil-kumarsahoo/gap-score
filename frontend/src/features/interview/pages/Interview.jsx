import { useState, useEffect } from "react";
import { useInterview } from "../hook/useInterview";
import { useParams, Link } from "react-router";
import Navbar from "../../../components/Navbar";
import {
  Code2,
  MessageSquare,
  Map,
  ChevronDown,
  Lightbulb,
  CheckCircle2,
  ArrowLeft,
  Sparkles,
  Download,
  AlertTriangle,
} from "lucide-react";

const NAV_ITEMS = [
  {
    id: "technical",
    label: "Technical Questions",
    icon: Code2,
  },
  {
    id: "behavioral",
    label: "Behavioral Questions",
    icon: MessageSquare,
  },
  {
    id: "roadmap",
    label: "Road Map",
    icon: Map,
  },
];

// ── Question Card Accordion ──
const QuestionCard = ({ item, index }) => {
  const [open, setOpen] = useState(false);

  return (
    <div
      className={`w-full surface-card rounded-2xl overflow-hidden transition-all duration-200 ${
        open ? "ring-1 ring-indigo-500/30 dark:ring-indigo-400/25" : ""
      }`}
    >
      <button
        type="button"
        className="w-full p-3.5 sm:p-5 flex items-start justify-between gap-2.5 sm:gap-3 text-left cursor-pointer hover:bg-slate-50/70 dark:hover:bg-white/[0.02] transition-colors"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
      >
        <div className="flex items-start gap-2.5 sm:gap-3 min-w-0 flex-1">
          <span className="shrink-0 text-xs font-bold px-2 sm:px-2.5 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border border-indigo-200/80 dark:border-indigo-500/25 font-mono tabular-nums">
            Q{index + 1}
          </span>
          <p className="text-sm sm:text-base font-semibold text-slate-800 dark:text-slate-100 leading-snug break-words">
            {item.question}
          </p>
        </div>
        <span
          className={`shrink-0 p-1.5 rounded-lg text-slate-400 dark:text-slate-500 transition-transform duration-200 ${
            open ? "rotate-180 text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-500/10" : ""
          }`}
        >
          <ChevronDown className="w-4 h-4" />
        </span>
      </button>

      {open && (
        <div className="p-4 sm:p-5 pt-3 flex flex-col gap-3 border-t border-slate-200/80 dark:border-white/[0.07] bg-[#e6eaf0]/60 dark:bg-black/20">
          <div className="flex flex-col gap-1.5 p-3.5 rounded-xl bg-[#f4f6fa] dark:bg-slate-900/90 border border-slate-300/70 dark:border-white/[0.06]">
            <span className="inline-flex items-center gap-1.5 self-start text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-amber-100/90 dark:bg-amber-500/15 text-amber-800 dark:text-amber-300">
              <Lightbulb className="w-3 h-3" />
              Interviewer Intention
            </span>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {item.intention}
            </p>
          </div>

          <div className="flex flex-col gap-1.5 p-3.5 rounded-xl bg-[#f4f6fa] dark:bg-slate-900/90 border border-slate-300/70 dark:border-white/[0.06]">
            <span className="inline-flex items-center gap-1.5 self-start text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-emerald-100/90 dark:bg-emerald-500/15 text-emerald-800 dark:text-emerald-300">
              <CheckCircle2 className="w-3 h-3" />
              Model Answer
            </span>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre-line">
              {item.answer}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

// ── Road Map Day Card ──
const RoadMapDay = ({ day }) => (
  <div className="w-full surface-card rounded-2xl p-4 sm:p-5 flex flex-col gap-3">
    <div className="flex flex-wrap items-center gap-2 sm:gap-3">
      <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-heading tabular-nums shadow-xs shrink-0">
        Day {day.day}
      </span>
      <h3 className="font-heading font-bold text-sm sm:text-lg text-slate-900 dark:text-white">
        {day.focus}
      </h3>
    </div>
    <ul className="flex flex-col gap-2 pl-1">
      {day.tasks.map((task, i) => (
        <li
          key={i}
          className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300"
        >
          <CheckCircle2 className="w-4 h-4 text-indigo-500 dark:text-indigo-400 mt-0.5 shrink-0" />
          <span className="leading-relaxed">
            {typeof task === "string" ? task : task?.text}
          </span>
        </li>
      ))}
    </ul>
  </div>
);

// ── SVG Circular Score Ring ──
const ScoreRing = ({ score }) => {
  const radius = 36;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.max(0, Math.min(100, Number(score) || 0));
  const offset = circumference - (clamped / 100) * circumference;

  const strokeColor =
    clamped >= 80
      ? "stroke-emerald-500"
      : clamped >= 60
        ? "stroke-amber-500"
        : "stroke-rose-500";

  const textColor =
    clamped >= 80
      ? "text-emerald-600 dark:text-emerald-400"
      : clamped >= 60
        ? "text-amber-600 dark:text-amber-400"
        : "text-rose-600 dark:text-rose-400";

  return (
    <div className="relative w-22 h-22 flex items-center justify-center shrink-0">
      <svg className="w-full h-full -rotate-90" viewBox="0 0 84 84">
        <circle
          cx="42"
          cy="42"
          r={radius}
          fill="none"
          strokeWidth="6"
          className="stroke-slate-200 dark:stroke-white/[0.08]"
        />
        <circle
          cx="42"
          cy="42"
          r={radius}
          fill="none"
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className={`${strokeColor} transition-all duration-700 ease-out`}
        />
      </svg>
      <div className={`absolute flex flex-col items-center justify-center font-heading ${textColor}`}>
        <span className="text-2xl font-black leading-none tabular-nums">{clamped}</span>
        <span className="text-[10px] font-bold">%</span>
      </div>
    </div>
  );
};

// ── Main Component ──
const Interview = () => {
  const [activeNav, setActiveNav] = useState("technical");
  const [downloadingPdf, setDownloadingPdf] = useState(false);
  const { report, getReportById, loading, getResumePdf } = useInterview();
  const { interviewId } = useParams();

  useEffect(() => {
    if (interviewId) {
      getReportById(interviewId);
    }
  }, [interviewId, getReportById]);

  const handleDownload = async () => {
    setDownloadingPdf(true);
    try {
      await getResumePdf(interviewId);
    } finally {
      setDownloadingPdf(false);
    }
  };

  if (loading && !report) {
    return (
      <div className="min-h-screen bg-[#eaedf2] dark:bg-[#070b14] text-slate-800 dark:text-slate-100 flex flex-col">
        <Navbar />
        <main className="flex-1 flex flex-col items-center justify-center gap-4 p-8">
          <div className="btn-spinner !w-10 !h-10 !border-indigo-600 !border-t-transparent dark:!border-indigo-400" />
          <h1 className="text-lg font-semibold font-heading text-slate-700 dark:text-slate-300">
            Loading your interview plan...
          </h1>
        </main>
      </div>
    );
  }

  if (!report) {
    return (
      <div className="min-h-screen bg-[#eaedf2] dark:bg-[#070b14] text-slate-800 dark:text-slate-100 flex flex-col">
        <Navbar />
        <main className="flex-1 flex flex-col items-center justify-center gap-4 p-8 text-center">
          <h1 className="text-xl font-bold font-heading text-slate-800 dark:text-slate-200">
            Interview report not found.
          </h1>
          <Link to="/dashboard" className="primary-button text-sm py-2 px-5 rounded-xl">
            Return to Dashboard
          </Link>
        </main>
      </div>
    );
  }

  const isHigh = report.matchScore >= 80;
  const isMid = report.matchScore >= 60 && !isHigh;

  const scoreBadgeColor = isHigh
    ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-400 border-emerald-200 dark:border-emerald-500/25"
    : isMid
      ? "bg-amber-100 text-amber-800 dark:bg-amber-500/15 dark:text-amber-400 border-amber-200 dark:border-amber-500/25"
      : "bg-rose-100 text-rose-800 dark:bg-rose-500/15 dark:text-rose-400 border-rose-200 dark:border-rose-500/25";

  return (
    <div className="dashboard-font min-h-screen bg-[#eaedf2] dark:bg-[#070b14] text-slate-800 dark:text-slate-100 transition-colors duration-200">
      <Navbar />

      <div className="w-full max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-4 sm:py-8 flex flex-col gap-4 sm:gap-6">
        {/* Breadcrumb Bar */}
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <div className="flex items-center gap-2 text-xs sm:text-sm min-w-0">
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-1.5 font-semibold text-indigo-600 dark:text-indigo-400 hover:underline shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
              Dashboard
            </Link>
            <span className="text-slate-400 dark:text-slate-600">/</span>
            <span className="text-slate-700 dark:text-slate-300 font-medium truncate">
              {report.title || "Interview Strategy"}
            </span>
          </div>
        </div>

        {/* ── Top Match Score & Section Switcher Banner ── */}
        <section className="w-full surface-card rounded-2xl p-4 sm:p-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 sm:gap-6">
          <div className="flex items-center gap-3.5 sm:gap-5">
            <ScoreRing score={report.matchScore} />

            <div className="flex flex-col gap-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Match Score
                </span>
                <span className={`text-[11px] sm:text-xs font-bold px-2.5 py-0.5 rounded-full border ${scoreBadgeColor}`}>
                  {isHigh ? "Strong Match" : isMid ? "Good Potential" : "Focus on Skill Gaps"}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-md leading-relaxed">
                {isHigh
                  ? "Strong match for this role based on your profile and skills."
                  : isMid
                    ? "Good potential with targeted preparation on key areas."
                    : "Prioritize practicing the recommended questions to close skill gaps."}
              </p>
            </div>
          </div>

          {/* Quick Section Selectors (Compact 3-col tabs on mobile, full cards on sm+) */}
          <div className="grid grid-cols-3 gap-1.5 sm:gap-2.5 w-full lg:w-auto">
            <button
              type="button"
              className={`flex flex-col sm:flex-row items-center sm:items-center gap-1 sm:gap-3 p-2.5 sm:p-3 rounded-xl border transition-all duration-200 text-center sm:text-left cursor-pointer ${
                activeNav === "technical"
                  ? "bg-indigo-50/90 dark:bg-indigo-500/15 border-indigo-400 dark:border-indigo-500/50 shadow-xs ring-1 ring-indigo-400/30"
                  : "bg-slate-100/70 dark:bg-white/[0.03] border-slate-300/70 dark:border-white/[0.08] hover:border-slate-400 dark:hover:border-white/[0.15]"
              }`}
              onClick={() => setActiveNav("technical")}
            >
              <span className="p-1.5 sm:p-2 rounded-lg bg-indigo-100 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 shrink-0">
                <Code2 className="w-4 h-4" />
              </span>
              <div className="flex flex-col min-w-0">
                <span className="text-[10px] sm:text-xs text-slate-500 dark:text-slate-400 font-medium tabular-nums truncate">
                  {report.technicalQuestions?.length || 0} Qs
                </span>
                <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white truncate">Technical</span>
              </div>
            </button>

            <button
              type="button"
              className={`flex flex-col sm:flex-row items-center sm:items-center gap-1 sm:gap-3 p-2.5 sm:p-3 rounded-xl border transition-all duration-200 text-center sm:text-left cursor-pointer ${
                activeNav === "behavioral"
                  ? "bg-purple-50/90 dark:bg-purple-500/15 border-purple-400 dark:border-purple-500/50 shadow-xs ring-1 ring-purple-400/30"
                  : "bg-slate-100/70 dark:bg-white/[0.03] border-slate-300/70 dark:border-white/[0.08] hover:border-slate-400 dark:hover:border-white/[0.15]"
              }`}
              onClick={() => setActiveNav("behavioral")}
            >
              <span className="p-1.5 sm:p-2 rounded-lg bg-purple-100 dark:bg-purple-500/20 text-purple-600 dark:text-purple-400 shrink-0">
                <MessageSquare className="w-4 h-4" />
              </span>
              <div className="flex flex-col min-w-0">
                <span className="text-[10px] sm:text-xs text-slate-500 dark:text-slate-400 font-medium tabular-nums truncate">
                  {report.behavioralQuestions?.length || 0} Qs
                </span>
                <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white truncate">Behavioral</span>
              </div>
            </button>

            <button
              type="button"
              className={`flex flex-col sm:flex-row items-center sm:items-center gap-1 sm:gap-3 p-2.5 sm:p-3 rounded-xl border transition-all duration-200 text-center sm:text-left cursor-pointer ${
                activeNav === "roadmap"
                  ? "bg-cyan-50/90 dark:bg-cyan-500/15 border-cyan-400 dark:border-cyan-500/50 shadow-xs ring-1 ring-cyan-400/30"
                  : "bg-slate-100/70 dark:bg-white/[0.03] border-slate-300/70 dark:border-white/[0.08] hover:border-slate-400 dark:hover:border-white/[0.15]"
              }`}
              onClick={() => setActiveNav("roadmap")}
            >
              <span className="p-1.5 sm:p-2 rounded-lg bg-cyan-100 dark:bg-cyan-500/20 text-cyan-600 dark:text-cyan-400 shrink-0">
                <Map className="w-4 h-4" />
              </span>
              <div className="flex flex-col min-w-0">
                <span className="text-[10px] sm:text-xs text-slate-500 dark:text-slate-400 font-medium tabular-nums truncate">
                  {report.preparationPlan?.length || 0} Days
                </span>
                <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white truncate">Road Map</span>
              </div>
            </button>
          </div>
        </section>

        {/* ── Main Content Layout ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-start">
          {/* Left Navigation Column (Hidden section list on mobile to avoid duplicate tabs) */}
          <nav className="lg:col-span-3 lg:sticky lg:top-24 flex flex-col gap-3">
            <div className="hidden lg:flex flex-col gap-1.5 p-2.5 rounded-2xl surface-card">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 px-3 py-1.5">
                Sections
              </span>
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all text-left cursor-pointer ${
                      activeNav === item.id
                        ? "text-indigo-600 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-500/15 font-semibold border border-indigo-200/80 dark:border-indigo-500/25 shadow-2xs"
                        : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/80 dark:hover:bg-white/[0.04]"
                    }`}
                    onClick={() => setActiveNav(item.id)}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    {item.label}
                  </button>
                );
              })}
            </div>

            {/* Download Tailored Resume Card */}
            <div className="surface-card rounded-2xl p-4 flex flex-col gap-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300">
                <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
                <span>ATS Resume Export</span>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                Generate a single-page, ATS-optimized PDF tailored specifically to this job description.
              </p>
              <button
                onClick={handleDownload}
                className="primary-button w-full py-2.5 px-4 rounded-xl text-xs sm:text-sm font-semibold"
                disabled={downloadingPdf}
              >
                {downloadingPdf ? (
                  <>
                    <div className="btn-spinner" />
                    Generating PDF...
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4" />
                    Download Tailored Resume
                  </>
                )}
              </button>
            </div>
          </nav>

          {/* Center Content Column */}
          <main className="lg:col-span-6 flex flex-col gap-4">
            {activeNav === "technical" && (
              <section className="flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-bold font-heading text-slate-900 dark:text-white">
                    Technical Questions
                  </h2>
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-slate-200/70 dark:bg-white/[0.06] text-slate-600 dark:text-slate-300 tabular-nums">
                    {report.technicalQuestions?.length || 0} questions
                  </span>
                </div>
                <div className="flex flex-col gap-3">
                  {report.technicalQuestions?.map((q, i) => (
                    <QuestionCard key={i} item={q} index={i} />
                  ))}
                </div>
              </section>
            )}

            {activeNav === "behavioral" && (
              <section className="flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-bold font-heading text-slate-900 dark:text-white">
                    Behavioral Questions
                  </h2>
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-slate-200/70 dark:bg-white/[0.06] text-slate-600 dark:text-slate-300 tabular-nums">
                    {report.behavioralQuestions?.length || 0} questions
                  </span>
                </div>
                <div className="flex flex-col gap-3">
                  {report.behavioralQuestions?.map((q, i) => (
                    <QuestionCard key={i} item={q} index={i} />
                  ))}
                </div>
              </section>
            )}

            {activeNav === "roadmap" && (
              <section className="flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-bold font-heading text-slate-900 dark:text-white">
                    Preparation Road Map
                  </h2>
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-slate-200/70 dark:bg-white/[0.06] text-slate-600 dark:text-slate-300 tabular-nums">
                    {report.preparationPlan?.length || 0}-day plan
                  </span>
                </div>
                <div className="flex flex-col gap-3">
                  {report.preparationPlan?.map((day) => (
                    <RoadMapDay key={day.day} day={day} />
                  ))}
                </div>
              </section>
            )}
          </main>

          {/* Right Column - Identified Skill Gaps */}
          <aside className="lg:col-span-3 lg:sticky lg:top-24 flex flex-col gap-4">
            <div className="p-5 rounded-2xl surface-card flex flex-col gap-3.5">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-500" />
                <span className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                  Identified Skill Gaps
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Areas flagged by AI where extra preparation will maximize interview success:
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {report.skillGaps?.map((gap, i) => {
                  const severityClass =
                    gap.severity === "high"
                      ? "bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-400 border-rose-200 dark:border-rose-500/25"
                      : gap.severity === "medium"
                        ? "bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-400 border-amber-200 dark:border-amber-500/25"
                        : "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400 border-emerald-200 dark:border-emerald-500/25";

                  return (
                    <span
                      key={i}
                      className={`text-xs font-semibold px-2.5 py-1 rounded-lg border ${severityClass}`}
                    >
                      {gap.skill}
                    </span>
                  );
                })}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default Interview;
