import { useState, useEffect, useRef } from "react";
import { Link, useNavigate, useLocation } from "react-router";
import { useAuth } from "../features/auth/hooks/useAuth";
import { useTheme } from "../context/ThemeContext";
import BrandLogo from "./BrandLogo";
import {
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
    `text-sm font-medium px-3 py-1.5 rounded-md transition-colors duration-150 ${
      isActive
        ? "text-neutral-950 dark:text-white bg-neutral-200/80 dark:bg-neutral-800/90"
        : "text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white hover:bg-neutral-200/50 dark:hover:bg-neutral-900"
    }`;

  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-md bg-[#f3f4f6]/85 dark:bg-black/80 border-b border-neutral-200 dark:border-neutral-800 transition-colors duration-200">
      <div className="w-full max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-2 sm:gap-4">
        {/* Brand Logo (JobReady) */}
        <Link
          to="/"
          className="text-neutral-950 dark:text-white shrink-0 group"
          onClick={() => {
            setMobileMenuOpen(false);
            setUserMenuOpen(false);
          }}
        >
          <BrandLogo />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1">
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
        <div className="flex items-center gap-2 shrink-0">
          {/* Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-md flex items-center justify-center text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white bg-white/80 dark:bg-neutral-950 hover:bg-neutral-200/70 dark:hover:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 transition-colors cursor-pointer"
            title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
            aria-label="Toggle color theme"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {user ? (
            <div className="relative" ref={userMenuRef}>
              <button
                type="button"
                onClick={() => setUserMenuOpen((prev) => !prev)}
                className="flex items-center gap-2 p-1 rounded-full sm:rounded-md sm:px-2.5 sm:py-1.5 bg-white/80 dark:bg-neutral-950 hover:bg-neutral-200/70 dark:hover:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 transition-colors cursor-pointer focus:outline-none"
                aria-label="User Profile Menu"
                aria-expanded={userMenuOpen}
              >
                {user.avatar ? (
                  <img
                    src={user.avatar}
                    alt={user.username}
                    className="w-6 h-6 rounded-full object-cover border border-neutral-300 dark:border-neutral-700 shrink-0"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="w-6 h-6 rounded-full bg-neutral-900 dark:bg-white text-white dark:text-black font-heading font-semibold text-xs flex items-center justify-center shrink-0">
                    {initial}
                  </div>
                )}
                <span className="hidden md:inline-block text-xs font-medium text-neutral-800 dark:text-neutral-200 max-w-[110px] truncate">
                  {user.username}
                </span>
                <ChevronDown
                  className={`hidden md:block w-3.5 h-3.5 text-neutral-400 transition-transform duration-150 ${
                    userMenuOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {userMenuOpen && (
                <div className="absolute right-0 top-full mt-2 w-[calc(100vw-1.75rem)] max-w-[260px] sm:w-64 rounded-xl bg-[#fafafa] dark:bg-[#0a0a0a] border border-neutral-200 dark:border-neutral-800 shadow-2xl p-2.5 flex flex-col gap-2 z-50">
                  <div className="flex items-center gap-3 p-2 rounded-lg bg-neutral-100 dark:bg-neutral-900/70 border border-neutral-200/80 dark:border-neutral-800">
                    {user.avatar ? (
                      <img
                        src={user.avatar}
                        alt={user.username}
                        className="w-9 h-9 rounded-full object-cover border border-neutral-300 dark:border-neutral-700 shrink-0"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <div className="w-9 h-9 rounded-full bg-neutral-900 dark:bg-white text-white dark:text-black font-heading font-bold text-sm flex items-center justify-center shrink-0">
                        {initial}
                      </div>
                    )}
                    <div className="flex flex-col overflow-hidden">
                      <span className="text-sm font-semibold text-neutral-900 dark:text-white truncate">
                        {user.username}
                      </span>
                      {user.email && (
                        <span className="text-xs text-neutral-500 dark:text-neutral-400 truncate">
                          {user.email}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col gap-0.5">
                    <Link
                      to="/dashboard"
                      onClick={() => setUserMenuOpen(false)}
                      className={`flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors ${
                        location.pathname === "/dashboard"
                          ? "bg-neutral-200/80 dark:bg-neutral-800 text-neutral-950 dark:text-white"
                          : "text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-900 hover:text-neutral-950 dark:hover:text-white"
                      }`}
                    >
                      <LayoutDashboard className="w-4 h-4" />
                      Dashboard
                    </Link>
                    <Link
                      to="/reports"
                      onClick={() => setUserMenuOpen(false)}
                      className={`flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors ${
                        location.pathname === "/reports"
                          ? "bg-neutral-200/80 dark:bg-neutral-800 text-neutral-950 dark:text-white"
                          : "text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-900 hover:text-neutral-950 dark:hover:text-white"
                      }`}
                    >
                      <FileText className="w-4 h-4" />
                      My Reports
                    </Link>
                    <Link
                      to="/"
                      onClick={() => setUserMenuOpen(false)}
                      className={`flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors ${
                        location.pathname === "/"
                          ? "bg-neutral-200/80 dark:bg-neutral-800 text-neutral-950 dark:text-white"
                          : "text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-900 hover:text-neutral-950 dark:hover:text-white"
                      }`}
                    >
                      <Home className="w-4 h-4" />
                      Home Page
                    </Link>
                  </div>

                  <div className="h-px bg-neutral-200 dark:bg-neutral-800" />

                  <button
                    type="button"
                    onClick={onLogout}
                    className="flex items-center justify-center gap-2 w-full p-2 text-xs sm:text-sm font-medium text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-lg transition-colors cursor-pointer"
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
                  className="text-sm font-medium text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white px-3 py-1.5 rounded-md border border-neutral-200 dark:border-neutral-800 bg-white/80 dark:bg-black hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-colors"
                >
                  Log In
                </Link>
                <Link
                  to="/register"
                  className="primary-button text-xs sm:text-sm py-1.5 px-3.5 rounded-md"
                >
                  Get Started
                </Link>
              </div>

              <button
                type="button"
                className="md:hidden w-8 h-8 rounded-md flex items-center justify-center bg-white/80 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-neutral-700 dark:text-neutral-200 transition-colors cursor-pointer"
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
        <div className="md:hidden absolute top-full left-0 w-full bg-[#fafafa] dark:bg-[#0a0a0a] border-b border-neutral-200 dark:border-neutral-800 shadow-2xl p-4 flex flex-col gap-3 z-50">
          <div className="flex flex-col gap-1">
            <Link
              to="/"
              className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                location.pathname === "/"
                  ? "text-neutral-950 dark:text-white bg-neutral-200/80 dark:bg-neutral-800"
                  : "text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-900"
              }`}
              onClick={() => setMobileMenuOpen(false)}
            >
              <Home className="w-4 h-4" />
              Home
            </Link>

            <a
              href="/#features"
              className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-colors"
              onClick={(e) => scrollToSection(e, "features")}
            >
              <Sparkles className="w-4 h-4" />
              Features
            </a>
            <a
              href="/#how-it-works"
              className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-colors"
              onClick={(e) => scrollToSection(e, "how-it-works")}
            >
              <Compass className="w-4 h-4" />
              How It Works
            </a>
          </div>

          <div className="h-px bg-neutral-200 dark:bg-neutral-800" />

          <div className="flex flex-col gap-2">
            <Link
              to="/login"
              className="flex items-center justify-center w-full p-2 text-sm font-medium text-neutral-800 dark:text-neutral-200 border border-neutral-200 dark:border-neutral-800 rounded-md"
              onClick={() => setMobileMenuOpen(false)}
            >
              Log In
            </Link>
            <Link
              to="/register"
              className="primary-button w-full justify-center p-2 text-sm rounded-md"
              onClick={() => setMobileMenuOpen(false)}
            >
              Get Started
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
