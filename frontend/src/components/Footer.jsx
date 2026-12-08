import { Link } from "react-router";
import BrandLogo from "./BrandLogo";
import { useAuth } from "../features/auth/hooks/useAuth";

const Footer = ({ compact = false }) => {
  const { user } = useAuth();

  if (compact) {
    return (
      <footer className="w-full border-t border-slate-200 dark:border-zinc-800 px-4 sm:px-6 lg:px-8 py-4 sm:py-3.5 mt-auto">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left text-xs text-slate-500 dark:text-zinc-500">
          <div className="text-slate-800 dark:text-zinc-200">
            <BrandLogo size="sm" textClassName="text-sm" />
          </div>
          <p>&copy; {new Date().getFullYear()} GapScore. All rights reserved.</p>
        </div>
      </footer>
    );
  }

  return (
    <footer className="border-t border-slate-200 dark:border-zinc-800 bg-slate-50/60 dark:bg-zinc-950/40 px-4 sm:px-8 pt-8 sm:pt-12 pb-6 sm:pb-8">
      <div className="grid grid-cols-2 md:grid-cols-12 gap-6 sm:gap-8 pb-8 sm:pb-10 border-b border-slate-200 dark:border-zinc-800">
        {/* Brand & Tagline */}
        <div className="col-span-2 md:col-span-6 flex flex-col gap-3">
          <Link to="/" className="self-start text-slate-900 dark:text-white group">
            <BrandLogo size="md" />
          </Link>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 max-w-sm leading-relaxed">
            Know your score before you hit submit. Uncover skill gaps, practice role-specific questions, and export ATS-proof resumes.
          </p>
        </div>

        {/* Product Links */}
        <div className="col-span-1 md:col-span-3 flex flex-col gap-2.5">
          <span className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-zinc-400 font-semibold">
            Product
          </span>
          <a
            href="/#features"
            className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 hover:text-[#4f46e5] dark:hover:text-[#818cf8] transition-colors w-fit"
          >
            Features
          </a>
          <a
            href="/#how-it-works"
            className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 hover:text-[#4f46e5] dark:hover:text-[#818cf8] transition-colors w-fit"
          >
            How It Works
          </a>
          <Link
            to={user ? "/dashboard" : "/login"}
            className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 hover:text-[#4f46e5] dark:hover:text-[#818cf8] transition-colors w-fit"
          >
            Strategy Studio
          </Link>
        </div>

        {/* Account Links */}
        <div className="col-span-1 md:col-span-3 flex flex-col gap-2.5">
          <span className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-zinc-400 font-semibold">
            Workspace
          </span>
          {user ? (
            <>
              <Link
                to="/dashboard"
                className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 hover:text-[#4f46e5] dark:hover:text-[#818cf8] transition-colors w-fit"
              >
                Dashboard
              </Link>
              <Link
                to="/reports"
                className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 hover:text-[#4f46e5] dark:hover:text-[#818cf8] transition-colors w-fit"
              >
                My Reports
              </Link>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 hover:text-[#4f46e5] dark:hover:text-[#818cf8] transition-colors w-fit"
              >
                Sign In
              </Link>
              <Link
                to="/register"
                className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 hover:text-[#4f46e5] dark:hover:text-[#818cf8] transition-colors w-fit"
              >
                Create Account
              </Link>
            </>
          )}
        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="pt-5 sm:pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 sm:gap-3 text-center sm:text-left text-xs text-slate-500 dark:text-zinc-500">
        <p>&copy; {new Date().getFullYear()} GapScore. All rights reserved.</p>
        <p className="font-mono text-[11px]">Built for targeted role readiness.</p>
      </div>
    </footer>
  );
};

export default Footer;
