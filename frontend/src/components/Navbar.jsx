import { useState, useEffect, useRef } from "react";
import { Link, useNavigate, useLocation } from "react-router";
import { useAuth } from "../features/auth/hooks/useAuth";
import { useTheme } from "../context/ThemeContext";
import {
  Layers,
  Sun,
  Moon,
  ChevronDown,
  LayoutDashboard,
  FileText,
  Home,
  LogOut,
  Menu,
  X,
  Sparkles,
  Compass,
} from "lucide-react";

const Navbar = () => {
  const { user, handleLogout } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const userMenuRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  const [prevPathname, setPrevPathname] = useState(location.pathname);
  if (location.pathname !== prevPathname) {
    setPrevPathname(location.pathname);
    setMobileMenuOpen(false);
    setUserMenuOpen(false);
  }

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target)) {
        setUserMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
        setUserMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const onLogout = async () => {
    setMobileMenuOpen(false);
    setUserMenuOpen(false);
    navigate("/", { replace: true });
    await handleLogout();
  };

  const scrollToSection = (e, targetId) => {
    setMobileMenuOpen(false);
    if (location.pathname === "/") {
      e.preventDefault();
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  const initial = user?.username?.charAt(0).toUpperCase() || "U";

  const navLinkClass = (isActive) =>
    `text-sm font-medium px-3.5 py-1.5 rounded-lg transition-all duration-200 ${
      isActive
        ? "text-indigo-600 dark:text-indigo-300 bg-indigo-50/90 dark:bg-indigo-500/15 font-semibold border border-indigo-200/80 dark:border-indigo-500/30 shadow-2xs"
        : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/80 dark:hover:bg-white/5"
    }`;

  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-xl bg-[#eef1f6]/85 dark:bg-[#070b14]/80 border-b border-slate-300/70 dark:border-white/[0.08] transition-colors duration-200">
      <div className="w-full max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-2 sm:gap-4">
        {/* Brand Logo */}
        <Link
          to="/"
          className="flex items-center gap-2 sm:gap-2.5 text-slate-900 dark:text-white shrink-0 group"
          onClick={() => {
            setMobileMenuOpen(false);
            setUserMenuOpen(false);
          }}
        >
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-cyan-500 flex items-center justify-center text-white shadow-md shadow-indigo-500/25 group-hover:scale-105 transition-transform duration-200">
            <Layers className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={2.2} />
          </div>
          <span className="font-heading text-base sm:text-xl font-bold tracking-tight">
            Interview<span className="gradient-text">Forge</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1 p-1 rounded-xl bg-slate-100/60 dark:bg-white/[0.03] border border-slate-200/60 dark:border-white/[0.06]">
          <Link to="/" className={navLinkClass(location.pathname === "/")}>
            Home
          </Link>

          {user && (
            <>
              <Link
                to="/dashboard"
                className={navLinkClass(location.pathname === "/dashboard")}
              >
                Dashboard
              </Link>
              <Link
                to="/reports"
                className={navLinkClass(location.pathname === "/reports")}
              >
                My Reports
              </Link>
            </>
          )}

          {!user && (
            <>
              <a
                href="/#features"
                className={navLinkClass(false)}
                onClick={(e) => scrollToSection(e, "features")}
              >
                Features
              </a>
              <a
                href="/#how-it-works"
                className={navLinkClass(false)}
                onClick={(e) => scrollToSection(e, "how-it-works")}
              >
                How It Works
              </a>
            </>
          )}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          {/* Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            className="w-9 h-9 rounded-xl flex items-center justify-center text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white bg-slate-100/80 dark:bg-white/[0.05] hover:bg-slate-200/80 dark:hover:bg-white/[0.1] border border-slate-200/80 dark:border-white/[0.08] transition-all duration-200 cursor-pointer"
            title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
            aria-label="Toggle color theme"
          >
            {isDark ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 text-slate-700" />
            )}
          </button>

          {user ? (
            <div className="relative" ref={userMenuRef}>
              <button
                type="button"
                onClick={() => setUserMenuOpen((prev) => !prev)}
                className="flex items-center gap-2 p-1 rounded-full sm:rounded-xl sm:px-2.5 sm:py-1.5 bg-slate-100/80 dark:bg-white/[0.05] hover:bg-slate-200/80 dark:hover:bg-white/[0.1] border border-slate-200/80 dark:border-white/[0.08] transition-all duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
                aria-label="User Profile Menu"
                aria-expanded={userMenuOpen}
              >
                {user.avatar ? (
                  <img
                    src={user.avatar}
                    alt={user.username}
                    className="w-7 h-7 rounded-full object-cover ring-2 ring-indigo-500/60 shrink-0"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-indigo-600 to-purple-600 text-white font-heading font-bold text-xs flex items-center justify-center shrink-0 shadow-xs">
                    {initial}
                  </div>
                )}
                <span className="hidden md:inline-block text-xs font-semibold text-slate-800 dark:text-slate-200 max-w-[110px] truncate">
                  {user.username}
                </span>
                <ChevronDown
                  className={`hidden md:block w-3.5 h-3.5 text-slate-400 dark:text-slate-500 transition-transform duration-200 ${
                    userMenuOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {userMenuOpen && (
                <div className="absolute right-0 top-full mt-2 w-[calc(100vw-1.75rem)] max-w-[270px] sm:w-72 rounded-2xl bg-[#f4f6fa] dark:bg-[#0f172a] border border-slate-300/90 dark:border-slate-700/80 shadow-2xl p-3 flex flex-col gap-2.5 z-50">
                  <div className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-50/90 dark:bg-white/[0.04] border border-slate-200/60 dark:border-white/[0.06]">
                    {user.avatar ? (
                      <img
                        src={user.avatar}
                        alt={user.username}
                        className="w-10 h-10 rounded-full object-cover ring-2 ring-indigo-500 shrink-0"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-600 to-purple-600 text-white font-heading font-bold text-sm flex items-center justify-center shrink-0 shadow-sm shadow-indigo-500/20">
                        {initial}
                      </div>
                    )}
                    <div className="flex flex-col overflow-hidden">
                      <span className="text-sm font-bold font-heading text-slate-900 dark:text-white truncate">
                        {user.username}
                      </span>
                      {user.email && (
                        <span className="text-xs text-slate-500 dark:text-slate-400 truncate">
                          {user.email}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col gap-1">
                    <Link
                      to="/dashboard"
                      onClick={() => setUserMenuOpen(false)}
                      className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors ${
                        location.pathname === "/dashboard"
                          ? "bg-indigo-50 dark:bg-indigo-500/15 text-indigo-600 dark:text-indigo-300 font-semibold"
                          : "text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/[0.06]"
                      }`}
                    >
                      <LayoutDashboard className="w-4 h-4" />
                      Dashboard
                    </Link>
                    <Link
                      to="/reports"
                      onClick={() => setUserMenuOpen(false)}
                      className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors ${
                        location.pathname === "/reports"
                          ? "bg-indigo-50 dark:bg-indigo-500/15 text-indigo-600 dark:text-indigo-300 font-semibold"
                          : "text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/[0.06]"
                      }`}
                    >
                      <FileText className="w-4 h-4" />
                      My Reports
                    </Link>
                    <Link
                      to="/"
                      onClick={() => setUserMenuOpen(false)}
                      className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors ${
                        location.pathname === "/"
                          ? "bg-indigo-50 dark:bg-indigo-500/15 text-indigo-600 dark:text-indigo-300 font-semibold"
                          : "text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/[0.06]"
                      }`}
                    >
                      <Home className="w-4 h-4" />
                      Home Page
                    </Link>
                  </div>

                  <div className="h-px bg-slate-200/80 dark:bg-white/[0.08]" />

                  <button
                    type="button"
                    onClick={onLogout}
                    className="flex items-center justify-center gap-2 w-full p-2.5 text-xs sm:text-sm font-semibold text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-500/10 hover:bg-rose-100 dark:hover:bg-rose-500/20 border border-rose-200/80 dark:border-rose-500/20 rounded-xl transition-all cursor-pointer active:scale-98"
                  >
                    <LogOut className="w-4 h-4" />
                    Sign Out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <div className="hidden md:flex items-center gap-2">
                <Link
                  to="/login"
                  className="text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white px-3.5 py-2 rounded-xl hover:bg-slate-100/80 dark:hover:bg-white/[0.06] transition-colors"
                >
                  Log In
                </Link>
                <Link
                  to="/register"
                  className="primary-button text-xs sm:text-sm py-2 px-4 rounded-xl"
                >
                  Get Started Free
                </Link>
              </div>

              {/* Mobile Hamburger Button (Logged Out only) */}
              <button
                type="button"
                className="md:hidden w-9 h-9 rounded-xl flex items-center justify-center bg-slate-100/80 dark:bg-white/[0.05] border border-slate-200/80 dark:border-white/[0.08] text-slate-700 dark:text-slate-200 hover:bg-slate-200/80 dark:hover:bg-white/[0.1] transition-colors cursor-pointer"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-label="Toggle navigation menu"
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
            </>
          )}
        </div>
      </div>

      {/* Mobile Drawer (Logged Out only) */}
      {!user && mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-[#f4f6fa] dark:bg-[#0f172a] border-b border-slate-300/80 dark:border-slate-700/80 shadow-2xl p-4 flex flex-col gap-3 z-50">
          <div className="flex flex-col gap-1">
            <Link
              to="/"
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                location.pathname === "/"
                  ? "text-indigo-600 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-500/15 font-semibold"
                  : "text-slate-700 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-white/5"
              }`}
              onClick={() => setMobileMenuOpen(false)}
            >
              <Home className="w-4 h-4" />
              Home
            </Link>

            <a
              href="/#features"
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-white/5 transition-colors"
              onClick={(e) => scrollToSection(e, "features")}
            >
              <Sparkles className="w-4 h-4" />
              Features
            </a>
            <a
              href="/#how-it-works"
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-white/5 transition-colors"
              onClick={(e) => scrollToSection(e, "how-it-works")}
            >
              <Compass className="w-4 h-4" />
              How It Works
            </a>
          </div>

          <div className="h-px bg-slate-200 dark:bg-white/10" />

          <div className="flex flex-col gap-2">
            <Link
              to="/login"
              className="flex items-center justify-center w-full p-2.5 text-sm font-medium text-slate-700 dark:text-slate-200 bg-slate-200/70 dark:bg-white/[0.06] rounded-xl"
              onClick={() => setMobileMenuOpen(false)}
            >
              Log In
            </Link>
            <Link
              to="/register"
              className="primary-button w-full justify-center p-2.5 text-sm rounded-xl"
              onClick={() => setMobileMenuOpen(false)}
            >
              Get Started Free
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
