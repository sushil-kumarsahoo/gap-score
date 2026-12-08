import { useState, useEffect } from "react";
import { useInterview } from "../hook/useInterview";
import { useParams, Link } from "react-router";
import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";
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
  Copy,
  Check,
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

// ── Interactive Tabbed Prep Card ──
const QuestionCard = ({ item, index }) => {
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState("answer");
  const [copied, setCopied] = useState(false);

  const handleCopy = (e) => {
    e.stopPropagation();
    const text = tab === "answer" ? item.answer : item.intention;
    if (!text) return;
    navigator.clipboard?.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div
      className={`w-full surface-card rounded-xl overflow-hidden transition-all duration-150 ${
        open
          ? "border-l-[3px] border-l-[#4f46e5] dark:border-l-[#818cf8] border-neutral-300 dark:border-neutral-700 shadow-md"
          : "hover:border-neutral-300 dark:hover:border-neutral-700"
      }`}
    >
      <button
        type="button"
        className="w-full p-4 sm:p-5 flex items-start justify-between gap-3 text-left cursor-pointer hover:bg-neutral-50 dark:hover:bg-neutral-900/40 transition-colors"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
      >
        <div className="flex items-start gap-3 min-w-0 flex-1">
          <span
            className={`shrink-0 w-7 h-7 rounded-lg text-xs font-mono font-bold flex items-center justify-center tabular-nums transition-colors ${
              open
                ? "bg-[#4f46e5] text-white"
                : "bg-neutral-100 dark:bg-neutral-800/80 text-neutral-600 dark:text-neutral-300 border border-neutral-200 dark:border-neutral-700"
            }`}
          >
            {String(index + 1).padStart(2, "0")}
          </span>
          <p className="text-sm sm:text-base font-semibold text-neutral-900 dark:text-neutral-100 leading-snug break-words pt-0.5">
            {item.question}
          </p>
        </div>

        <span
          className={`shrink-0 inline-flex items-center gap-1 text-[11px] font-medium px-2.5 py-1 rounded-md border transition-colors ${
            open
              ? "bg-indigo-50 dark:bg-indigo-500/15 text-[#4f46e5] dark:text-[#818cf8] border-indigo-200 dark:border-indigo-500/30"
              : "bg-neutral-100 dark:bg-neutral-900 text-neutral-600 dark:text-neutral-400 border-neutral-200 dark:border-neutral-800"
          }`}
        >
          <span className="hidden sm:inline">{open ? "Hide" : "Prep"}</span>
          <ChevronDown
            className={`w-3.5 h-3.5 transition-transform duration-150 ${
              open ? "rotate-180" : ""
            }`}
          />
        </span>
      </button>

      {open && (
        <div className="border-t border-neutral-200 dark:border-neutral-800 bg-neutral-50/70 dark:bg-[#09090b]">
          {/* Card Tab Bar + Copy */}
          <div className="flex items-center justify-between gap-2 px-3.5 sm:px-5 pt-3 pb-2 border-b border-neutral-200/70 dark:border-neutral-800/80">
            <div className="flex items-center gap-1 sm:gap-1.5">
              <button
                type="button"
                onClick={() => setTab("answer")}
                className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-md text-[11px] sm:text-xs font-medium transition-colors cursor-pointer ${
                  tab === "answer"
                    ? "bg-white dark:bg-neutral-900 text-emerald-700 dark:text-emerald-400 border border-neutral-200 dark:border-neutral-700 shadow-2xs font-semibold"
                    : "text-neutral-500 dark:text-neutral-400 hover:text-neutral-800 dark:hover:text-neutral-200"
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                Model Answer
              </button>
              <button
                type="button"
                onClick={() => setTab("intention")}
                className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-md text-[11px] sm:text-xs font-medium transition-colors cursor-pointer ${
                  tab === "intention"
                    ? "bg-white dark:bg-neutral-900 text-amber-700 dark:text-amber-400 border border-neutral-200 dark:border-neutral-700 shadow-2xs font-semibold"
                    : "text-neutral-500 dark:text-neutral-400 hover:text-neutral-800 dark:hover:text-neutral-200"
                }`}
              >
                <Lightbulb className="w-3.5 h-3.5 shrink-0" />
                Why They Ask
              </button>
            </div>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-medium text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-200/60 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
              title="Copy to clipboard"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-500" />
                  <span className="text-emerald-600 dark:text-emerald-400">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Copy</span>
                </>
              )}
            </button>
          </div>

          {/* Active Tab Body */}
          <div className="p-4 sm:p-5">
            <p className="text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed whitespace-pre-line">
              {tab === "answer" ? item.answer : item.intention}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

// ── Road Map Day Card ──
const RoadMapDay = ({ day }) => (
  <div className="w-full surface-card rounded-xl p-4 sm:p-5 flex flex-col gap-3">
    <div className="flex flex-wrap items-center gap-2 sm:gap-3">
      <span className="text-xs font-mono font-semibold px-2.5 py-0.5 rounded bg-neutral-900 dark:bg-white text-white dark:text-black tabular-nums shrink-0">
        Day {day.day}
      </span>
      <h3 className="font-heading font-semibold text-sm sm:text-base text-neutral-950 dark:text-white">
        {day.focus}
      </h3>
    </div>
    <ul className="flex flex-col gap-2 pl-1">
      {day.tasks.map((task, i) => (
        <li
          key={i}
          className="flex items-start gap-2.5 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300"
        >
          <CheckCircle2 className="w-4 h-4 text-neutral-500 dark:text-neutral-400 mt-0.5 shrink-0" />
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

  return (
    <div className="relative w-20 h-20 sm:w-22 sm:h-22 flex items-center justify-center shrink-0">
      <svg className="w-full h-full -rotate-90" viewBox="0 0 84 84">
        <circle
          cx="42"
          cy="42"
          r={radius}
          fill="none"
          strokeWidth="5"
          className="stroke-neutral-200 dark:stroke-neutral-800"
        />
        <circle
          cx="42"
          cy="42"
          r={radius}
          fill="none"
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className={`${strokeColor} transition-all duration-700 ease-out`}
        />
      </svg>
      <div className="absolute flex flex-col items-center justify-center font-mono text-neutral-950 dark:text-white">
        <span className="text-xl sm:text-2xl font-bold leading-none tabular-nums">{clamped}</span>
        <span className="text-[10px] text-neutral-500 font-semibold">%</span>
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
      <div className="dashboard-font min-h-screen bg-[#f3f4f6] dark:bg-black text-neutral-900 dark:text-neutral-100 flex flex-col">
        <Navbar />
        <main className="flex-1 flex flex-col items-center justify-center gap-4 p-8">
          <div className="btn-spinner !w-9 !h-9" />
          <h1 className="text-base font-medium font-heading text-neutral-600 dark:text-neutral-400">
            Loading your blueprint...
          </h1>
        </main>
      </div>
    );
  }

  if (!report) {
    return (
      <div className="dashboard-font min-h-screen bg-[#f3f4f6] dark:bg-black text-neutral-900 dark:text-neutral-100 flex flex-col">
        <Navbar />
        <main className="flex-1 flex flex-col items-center justify-center gap-4 p-8 text-center">
          <h1 className="text-xl font-bold font-heading text-neutral-900 dark:text-white">
            Report not found.
          </h1>
          <Link to="/dashboard" className="primary-button text-sm py-2 px-4 rounded-md">
            Return to Dashboard
          </Link>
        </main>
      </div>
    );
  }

  const isHigh = report.matchScore >= 80;
  const isMid = report.matchScore >= 60 && !isHigh;

  const scoreBadgeColor = isHigh
    ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400 border-emerald-200 dark:border-emerald-900/60"
    : isMid
      ? "bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-400 border-amber-200 dark:border-amber-900/60"
      : "bg-rose-50 text-rose-700 dark:bg-rose-950/50 dark:text-rose-400 border-rose-200 dark:border-rose-900/60";

  return (
    <div className="dashboard-font min-h-screen flex flex-col bg-[#f8fafc] dark:bg-[#09090b] text-slate-900 dark:text-zinc-100 transition-colors duration-200">
      <Navbar />

      <div className="flex-1 w-full max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-4 sm:py-8 flex flex-col gap-4 sm:gap-6">
        {/* Breadcrumb Bar */}
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <div className="flex items-center gap-2 text-xs sm:text-sm min-w-0">
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-1.5 font-medium text-neutral-700 dark:text-neutral-300 hover:text-neutral-950 dark:hover:text-white shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
              Dashboard
            </Link>
            <span className="text-neutral-400">/</span>
            <span className="text-neutral-600 dark:text-neutral-400 font-medium truncate">
              {report.title || "Strategy Blueprint"}
            </span>
          </div>
        </div>

        {/* ── Top Match Score & Section Switcher Banner ── */}
        <section className="w-full surface-card rounded-xl p-4 sm:p-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 sm:gap-6">
          <div className="flex items-center gap-3.5 sm:gap-5">
            <ScoreRing score={report.matchScore} />

            <div className="flex flex-col gap-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[11px] sm:text-xs font-mono uppercase tracking-wider text-neutral-500">
                  Alignment Score
                </span>
                <span className={`text-[11px] sm:text-xs font-semibold px-2.5 py-0.5 rounded-full border ${scoreBadgeColor}`}>
                  {isHigh ? "Strong Match" : isMid ? "Good Potential" : "Focus on Skill Gaps"}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 max-w-md leading-relaxed">
                {isHigh
                  ? "Strong alignment with this role based on your profile and skills."
                  : isMid
                    ? "Solid foundation with targeted preparation on key areas."
                    : "Prioritize practicing the recommended questions to close skill gaps."}
              </p>
            </div>
          </div>

          {/* Quick Section Selectors */}
          <div className="grid grid-cols-3 gap-1.5 sm:gap-2.5 w-full lg:w-auto">
            <button
              type="button"
              className={`flex flex-col sm:flex-row items-center gap-1 sm:gap-3 p-2.5 sm:p-3 rounded-lg border transition-colors text-center sm:text-left cursor-pointer ${
                activeNav === "technical"
                  ? "bg-white dark:bg-neutral-900 border-neutral-900 dark:border-white"
                  : "bg-neutral-100/80 dark:bg-black border-neutral-200 dark:border-neutral-800 hover:border-neutral-400 dark:hover:border-neutral-600"
              }`}
              onClick={() => setActiveNav("technical")}
            >
              <span className="p-1.5 sm:p-2 rounded-md bg-neutral-200/70 dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200 shrink-0">
                <Code2 className="w-4 h-4" />
              </span>
              <div className="flex flex-col min-w-0">
                <span className="text-[10px] sm:text-xs font-mono text-neutral-500 tabular-nums truncate">
                  {report.technicalQuestions?.length || 0} Qs
                </span>
                <span className="text-xs sm:text-sm font-semibold text-neutral-950 dark:text-white truncate">Technical</span>
              </div>
            </button>

            <button
              type="button"
              className={`flex flex-col sm:flex-row items-center gap-1 sm:gap-3 p-2.5 sm:p-3 rounded-lg border transition-colors text-center sm:text-left cursor-pointer ${
                activeNav === "behavioral"
                  ? "bg-white dark:bg-neutral-900 border-neutral-900 dark:border-white"
                  : "bg-neutral-100/80 dark:bg-black border-neutral-200 dark:border-neutral-800 hover:border-neutral-400 dark:hover:border-neutral-600"
              }`}
              onClick={() => setActiveNav("behavioral")}
            >
              <span className="p-1.5 sm:p-2 rounded-md bg-neutral-200/70 dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200 shrink-0">
                <MessageSquare className="w-4 h-4" />
              </span>
              <div className="flex flex-col min-w-0">
                <span className="text-[10px] sm:text-xs font-mono text-neutral-500 tabular-nums truncate">
                  {report.behavioralQuestions?.length || 0} Qs
                </span>
                <span className="text-xs sm:text-sm font-semibold text-neutral-950 dark:text-white truncate">Behavioral</span>
              </div>
            </button>

            <button
              type="button"
              className={`flex flex-col sm:flex-row items-center gap-1 sm:gap-3 p-2.5 sm:p-3 rounded-lg border transition-colors text-center sm:text-left cursor-pointer ${
                activeNav === "roadmap"
                  ? "bg-white dark:bg-neutral-900 border-neutral-900 dark:border-white"
                  : "bg-neutral-100/80 dark:bg-black border-neutral-200 dark:border-neutral-800 hover:border-neutral-400 dark:hover:border-neutral-600"
              }`}
              onClick={() => setActiveNav("roadmap")}
            >
              <span className="p-1.5 sm:p-2 rounded-md bg-neutral-200/70 dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200 shrink-0">
                <Map className="w-4 h-4" />
              </span>
              <div className="flex flex-col min-w-0">
                <span className="text-[10px] sm:text-xs font-mono text-neutral-500 tabular-nums truncate">
                  {report.preparationPlan?.length || 0} Days
                </span>
                <span className="text-xs sm:text-sm font-semibold text-neutral-950 dark:text-white truncate">Road Map</span>
              </div>
            </button>
          </div>
        </section>

        {/* ── Main Content Layout (Left Sidebar Controls + Right Content) ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-start">
          {/* Left Sidebar Column (Sections + ATS Export + Skill Gaps) */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 flex flex-col gap-3.5">
            <div className="hidden lg:flex flex-col gap-1 p-2 rounded-xl surface-card">
              <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-500 px-3 py-1.5">
                Sections
              </span>
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors text-left cursor-pointer ${
                      activeNav === item.id
                        ? "text-[#4f46e5] dark:text-[#818cf8] bg-indigo-50 dark:bg-indigo-500/15 font-semibold"
                        : "text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-900"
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
            <div className="surface-card rounded-xl p-4 flex flex-col gap-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-neutral-800 dark:text-neutral-200">
                <Sparkles className="w-3.5 h-3.5 text-[#4f46e5] dark:text-[#818cf8]" />
                <span>ATS Resume Export</span>
              </div>
              <p className="text-[11px] text-neutral-500 dark:text-neutral-400 leading-relaxed">
                Generate a single-page, ATS-optimized PDF tailored specifically to this job description.
              </p>
              <button
                onClick={handleDownload}
                className="primary-button w-full py-2.5 px-4 rounded-md text-xs sm:text-sm font-medium"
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

            {/* Identified Skill Gaps Card */}
            <div className="p-4 sm:p-5 rounded-xl surface-card flex flex-col gap-3">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-500" />
                <span className="text-xs font-mono uppercase tracking-wider text-neutral-700 dark:text-neutral-300">
                  Identified Skill Gaps
                </span>
              </div>
              <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
                Areas flagged by AI where extra preparation will maximize readiness:
              </p>
              <div className="flex flex-wrap gap-2 pt-0.5">
                {report.skillGaps?.map((gap, i) => {
                  const severityClass =
                    gap.severity === "high"
                      ? "bg-rose-50 text-rose-700 dark:bg-rose-950/50 dark:text-rose-400 border-rose-200 dark:border-rose-900/60"
                      : gap.severity === "medium"
                        ? "bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-400 border-amber-200 dark:border-amber-900/60"
                        : "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400 border-emerald-200 dark:border-emerald-900/60";

                  return (
                    <span
                      key={i}
                      className={`text-xs font-medium px-2.5 py-1 rounded-md border ${severityClass}`}
                    >
                      {gap.skill}
                    </span>
                  );
                })}
              </div>
            </div>
          </aside>

          {/* Right Main Content Column (Questions & Road Map) */}
          <main className="lg:col-span-8 flex flex-col gap-4">
            {activeNav === "technical" && (
              <section className="flex flex-col gap-3">
                {report.technicalQuestions?.map((q, i) => (
                  <QuestionCard key={i} item={q} index={i} />
                ))}
              </section>
            )}

            {activeNav === "behavioral" && (
              <section className="flex flex-col gap-3">
                {report.behavioralQuestions?.map((q, i) => (
                  <QuestionCard key={i} item={q} index={i} />
                ))}
              </section>
            )}

            {activeNav === "roadmap" && (
              <section className="flex flex-col gap-3">
                {report.preparationPlan?.map((day) => (
                  <RoadMapDay key={day.day} day={day} />
                ))}
              </section>
            )}
          </main>
        </div>
      </div>

      <Footer compact />
    </div>
  );
};

export default Interview;
