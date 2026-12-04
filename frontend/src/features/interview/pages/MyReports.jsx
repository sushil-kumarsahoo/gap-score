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
    <div className="dashboard-font relative min-h-screen bg-[#f8fafc] dark:bg-[#09090b] text-slate-900 dark:text-zinc-100 transition-colors duration-200 overflow-x-clip flex flex-col">
      <div className="relative z-20">
        <Navbar />
      </div>

      <main className="relative z-10 flex-1 w-full max-w-6xl mx-auto px-3.5 sm:px-6 lg:px-8 py-6 sm:py-12 flex flex-col gap-6 sm:gap-8">
        {/* Header */}
        <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex flex-col gap-1.5">
            <div className="inline-flex items-center gap-1.5 self-start px-3 py-1 rounded-full bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-neutral-700 dark:text-neutral-300 text-xs font-medium">
              <FileText className="w-3.5 h-3.5" />
              <span>Saved Blueprints</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold font-heading text-neutral-950 dark:text-white">
              My Reports
            </h1>
            <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400">
              Review your alignment scores, briefings, and preparation road maps.
            </p>
          </div>

          <Link
            to="/dashboard"
            className="primary-button text-xs sm:text-sm py-2 px-4 rounded-md self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" />
            New Strategy
          </Link>
        </header>

        {/* Search & Count */}
        {reports.length > 0 && (
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search reports by role title..."
                className="w-full pl-10 pr-4 py-2 rounded-lg bg-white dark:bg-[#0a0a0a] border border-neutral-200 dark:border-neutral-800 text-sm text-neutral-900 dark:text-neutral-100 placeholder:text-neutral-400 dark:placeholder:text-neutral-600 focus:outline-none focus:ring-2 focus:ring-neutral-900/20 dark:focus:ring-white/20 transition-all"
              />
            </div>
            <span className="text-xs font-mono font-medium px-3 py-1.5 rounded-md bg-white dark:bg-[#0a0a0a] border border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-400 self-start sm:self-auto tabular-nums">
              {filteredReports.length} / {reports.length} reports
            </span>
          </div>
        )}

        {/* Loading State */}
        {loading && reports.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center gap-3 py-16">
            <div className="btn-spinner !w-9 !h-9" />
            <p className="text-sm text-neutral-500">Loading your reports...</p>
          </div>
        ) : reports.length === 0 ? (
          <div className="surface-card rounded-xl p-10 text-center flex flex-col items-center gap-4 my-4">
            <div className="w-11 h-11 rounded-lg bg-white dark:bg-black border border-neutral-200 dark:border-neutral-800 text-neutral-800 dark:text-neutral-200 flex items-center justify-center">
              <Sparkles className="w-5 h-5" />
            </div>
            <div className="flex flex-col gap-1 max-w-md">
              <h2 className="font-heading font-semibold text-lg text-neutral-950 dark:text-white">
                No reports generated yet
              </h2>
              <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400">
                Head over to the Strategy Studio to paste a job description and generate your first score and preparation path.
              </p>
            </div>
            <Link to="/dashboard" className="primary-button text-sm py-2 px-4 rounded-md mt-1">
              <Plus className="w-4 h-4" />
              Create First Strategy
            </Link>
          </div>
        ) : filteredReports.length === 0 ? (
          <div className="surface-card rounded-xl p-8 text-center text-sm text-neutral-500">
            No reports match &ldquo;{search}&rdquo;.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredReports.map((report) => {
              const scoreColor =
                report.matchScore >= 80
                  ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400 border-emerald-200 dark:border-emerald-900/60"
                  : report.matchScore >= 60
                    ? "bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-400 border-amber-200 dark:border-amber-900/60"
                    : "bg-rose-50 text-rose-700 dark:bg-rose-950/50 dark:text-rose-400 border-rose-200 dark:border-rose-900/60";

              return (
                <div
                  key={report._id}
                  onClick={() => navigate(`/interview/${report._id}`)}
                  className="surface-card group p-5 rounded-xl hover:border-neutral-400 dark:hover:border-neutral-600 transition-colors duration-150 cursor-pointer flex flex-col justify-between gap-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h2 className="font-heading font-semibold text-base text-neutral-900 dark:text-neutral-100 line-clamp-2">
                      {report.title || "Untitled Position"}
                    </h2>
                    <span
                      className={`shrink-0 text-xs font-mono font-semibold px-2 py-0.5 rounded-full border tabular-nums ${scoreColor}`}
                    >
                      {report.matchScore}%
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-xs text-neutral-500 pt-3 border-t border-neutral-200 dark:border-neutral-800">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" />
                      {new Date(report.createdAt).toLocaleDateString()}
                    </span>
                    <span className="text-neutral-900 dark:text-white font-medium inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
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

      <footer className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-xs text-neutral-500 py-6 border-t border-neutral-200 dark:border-neutral-800">
        <p>&copy; {new Date().getFullYear()} GapScore. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default MyReports;
