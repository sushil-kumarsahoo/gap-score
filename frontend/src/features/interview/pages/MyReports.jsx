import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import Navbar from "../../../components/Navbar";
import { useInterview } from "../hook/useInterview";
import {
  FileText,
  Calendar,
  ArrowRight,
  Plus,
  Search,
  Sparkles,
} from "lucide-react";

const MyReports = () => {
  const { reports, getReports, loading } = useInterview();
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    getReports();
  }, [getReports]);

  const filteredReports = reports.filter((r) =>
    (r.title || "Untitled Position").toLowerCase().includes(search.trim().toLowerCase())
  );

  return (
    <div className="dashboard-font relative min-h-screen bg-[#eaedf2] dark:bg-[#070b14] text-slate-800 dark:text-slate-100 transition-colors duration-200 overflow-x-clip flex flex-col">
      {/* Subtle Ambient Glow */}
      <div className="absolute inset-0 pointer-events-none z-0" aria-hidden="true">
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[700px] h-[280px] bg-gradient-to-b from-indigo-500/10 via-purple-500/5 to-transparent dark:from-indigo-600/20 dark:via-purple-600/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-20">
        <Navbar />
      </div>

      <main className="relative z-10 flex-1 w-full max-w-6xl mx-auto px-3.5 sm:px-6 lg:px-8 py-5 sm:py-12 flex flex-col gap-5 sm:gap-8">
        {/* Header */}
        <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex flex-col gap-1.5">
            <div className="inline-flex items-center gap-1.5 self-start px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-200/80 dark:border-indigo-500/25 text-indigo-700 dark:text-indigo-300 text-xs font-semibold">
              <FileText className="w-3.5 h-3.5" />
              <span>Saved Strategies</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold font-heading text-slate-900 dark:text-white">
              My Reports
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              Review your generated interview strategies, model answers, and preparation road maps.
            </p>
          </div>

          <Link
            to="/dashboard"
            className="primary-button text-xs sm:text-sm py-2.5 px-5 rounded-xl self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" />
            New Strategy
          </Link>
        </header>

        {/* Search & Count */}
        {reports.length > 0 && (
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search reports by role title..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/90 dark:bg-slate-900/70 border border-slate-200 dark:border-white/[0.08] text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 transition-all"
              />
            </div>
            <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-slate-200/70 dark:bg-white/[0.06] text-slate-600 dark:text-slate-300 self-start sm:self-auto tabular-nums">
              Showing {filteredReports.length} of {reports.length}
            </span>
          </div>
        )}

        {/* Loading State */}
        {loading && reports.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center gap-3 py-16">
            <div className="btn-spinner !w-9 !h-9 !border-indigo-600 !border-t-transparent dark:!border-indigo-400" />
            <p className="text-sm text-slate-500 dark:text-slate-400">Loading your reports...</p>
          </div>
        ) : reports.length === 0 ? (
          /* Empty State */
          <div className="surface-card rounded-2xl p-10 text-center flex flex-col items-center gap-4 my-4">
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
              <Sparkles className="w-6 h-6" />
            </div>
            <div className="flex flex-col gap-1 max-w-md">
              <h2 className="font-heading font-bold text-lg text-slate-900 dark:text-white">
                No interview reports yet
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                Head over to the Strategy Studio to paste a job description and generate your first tailored interview plan.
              </p>
            </div>
            <Link to="/dashboard" className="primary-button text-sm py-2.5 px-5 rounded-xl mt-1">
              <Plus className="w-4 h-4" />
              Create First Strategy
            </Link>
          </div>
        ) : filteredReports.length === 0 ? (
          <div className="surface-card rounded-2xl p-8 text-center text-sm text-slate-500 dark:text-slate-400">
            No reports match &ldquo;{search}&rdquo;.
          </div>
        ) : (
          /* Reports Grid */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredReports.map((report) => {
              const scoreColor =
                report.matchScore >= 80
                  ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-400 border-emerald-200 dark:border-emerald-500/25"
                  : report.matchScore >= 60
                    ? "bg-amber-100 text-amber-800 dark:bg-amber-500/15 dark:text-amber-400 border-amber-200 dark:border-amber-500/25"
                    : "bg-rose-100 text-rose-800 dark:bg-rose-500/15 dark:text-rose-400 border-rose-200 dark:border-rose-500/25";

              return (
                <div
                  key={report._id}
                  onClick={() => navigate(`/interview/${report._id}`)}
                  className="surface-card group p-5 rounded-2xl hover:border-indigo-400 dark:hover:border-indigo-500/50 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer flex flex-col justify-between gap-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h2 className="font-heading font-semibold text-base text-slate-900 dark:text-slate-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors line-clamp-2">
                      {report.title || "Untitled Position"}
                    </h2>
                    <span
                      className={`shrink-0 text-xs font-bold px-2.5 py-1 rounded-full border tabular-nums ${scoreColor}`}
                    >
                      {report.matchScore}%
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 pt-3 border-t border-slate-200/70 dark:border-white/[0.06]">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" />
                      {new Date(report.createdAt).toLocaleDateString()}
                    </span>
                    <span className="text-indigo-600 dark:text-indigo-400 font-semibold inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                      View Plan
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      <footer className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-xs text-slate-500 dark:text-slate-500 py-6 border-t border-slate-200/80 dark:border-white/[0.08]">
        <p>&copy; {new Date().getFullYear()} InterviewForge. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default MyReports;
