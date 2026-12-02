import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { useAuth } from "../hooks/useAuth";
import { GoogleLogin } from "@react-oauth/google";
import BrandLogo from "../../../components/BrandLogo";
import { User, Mail, Lock, Eye, EyeOff, AlertCircle, ArrowLeft } from "lucide-react";

const Register = () => {
  const navigate = useNavigate();
  const { loading, handleRegister, handleGoogleAuth } = useAuth();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!username.trim() || !email.trim() || !password) {
      setError("Please fill in all fields.");
      return;
    }

    const res = await handleRegister({ username, email, password });
    if (res.success) {
      navigate("/dashboard");
    } else {
      setError(
        res.error || "Registration failed. Try a different username/email.",
      );
    }
  };

  const handleGoogleSuccess = async (credentialResponse) => {
    setError("");
    const res = await handleGoogleAuth({
      idToken: credentialResponse.credential,
    });
    if (res.success) {
      navigate("/dashboard");
    } else {
      setError(res.error || "Google Sign-Up failed. Please try again.");
    }
  };

  if (loading) {
    return (
      <main className="min-h-screen w-full flex flex-col items-center justify-center gap-3 bg-[#f3f4f6] dark:bg-black text-neutral-600 dark:text-neutral-400">
        <div className="btn-spinner !w-9 !h-9" />
        <p className="text-sm font-medium">Creating your account...</p>
      </main>
    );
  }

  return (
    <main className="relative min-h-screen w-full flex flex-col items-center justify-center px-4 py-8 bg-[#f3f4f6] dark:bg-black transition-colors duration-200 overflow-x-clip">
      <div className="absolute inset-0 pointer-events-none z-0" aria-hidden="true">
        <div className="absolute inset-0 bg-craft-grid opacity-80 mask-radial-vignette" />
      </div>

      <div className="relative z-10 w-full max-w-md flex flex-col gap-3">
        <Link
          to="/"
          className="self-start inline-flex items-center gap-1.5 text-xs font-medium text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white px-3 py-1.5 rounded-md bg-white/80 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Home
        </Link>

        <div className="w-full surface-card rounded-xl p-5 sm:p-8 flex flex-col gap-5 sm:gap-6">
          <div className="text-center flex flex-col items-center gap-2">
            <Link to="/" className="mb-1 text-neutral-950 dark:text-white group">
              <BrandLogo textClassName="text-lg" />
            </Link>
            <h1 className="text-2xl font-bold font-heading text-neutral-950 dark:text-white">
              Create an Account
            </h1>
            <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400">
              Get started with your custom strategy blueprint
            </p>
          </div>

          {error && (
            <div className="flex items-center gap-2 p-3 rounded-lg bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/60 text-rose-700 dark:text-rose-400 text-xs font-medium">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="username"
                className="text-xs font-medium text-neutral-700 dark:text-neutral-300"
              >
                Username
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  type="text"
                  id="username"
                  name="username"
                  placeholder="johndoe"
                  required
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-lg bg-white dark:bg-black border border-neutral-300 dark:border-neutral-800 text-neutral-900 dark:text-neutral-100 placeholder:text-neutral-400 dark:placeholder:text-neutral-600 text-sm focus:outline-none focus:ring-2 focus:ring-neutral-900/20 dark:focus:ring-white/20 focus:border-neutral-900 dark:focus:border-neutral-500 transition-all"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="email"
                className="text-xs font-medium text-neutral-700 dark:text-neutral-300"
              >
                Email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  type="email"
                  id="email"
                  name="email"
                  placeholder="name@company.com"
                  required
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-lg bg-white dark:bg-black border border-neutral-300 dark:border-neutral-800 text-neutral-900 dark:text-neutral-100 placeholder:text-neutral-400 dark:placeholder:text-neutral-600 text-sm focus:outline-none focus:ring-2 focus:ring-neutral-900/20 dark:focus:ring-white/20 focus:border-neutral-900 dark:focus:border-neutral-500 transition-all"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="password"
                className="text-xs font-medium text-neutral-700 dark:text-neutral-300"
              >
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  type={showPassword ? "text" : "password"}
                  id="password"
                  name="password"
                  placeholder="••••••••"
                  required
                  className="w-full pl-10 pr-10 py-2.5 rounded-lg bg-white dark:bg-black border border-neutral-300 dark:border-neutral-800 text-neutral-900 dark:text-neutral-100 placeholder:text-neutral-400 dark:placeholder:text-neutral-600 text-sm focus:outline-none focus:ring-2 focus:ring-neutral-900/20 dark:focus:ring-white/20 focus:border-neutral-900 dark:focus:border-neutral-500 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 cursor-pointer"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="primary-button w-full py-2.5 rounded-lg text-sm mt-1"
            >
              Create Account
            </button>
          </form>

          <div className="flex flex-col items-center gap-3">
            <div className="relative flex items-center justify-center w-full">
              <div className="w-full border-t border-neutral-200 dark:border-neutral-800" />
              <span className="absolute px-3 bg-[#fafafa] dark:bg-[#0a0a0a] text-[11px] uppercase tracking-wider font-medium text-neutral-400">
                OR
              </span>
            </div>

            <div className="w-full flex justify-center overflow-hidden">
              <GoogleLogin
                onSuccess={handleGoogleSuccess}
                onError={() =>
                  setError("Google Sign-In failed. Please try again.")
                }
                theme="outline"
                shape="pill"
                size="large"
              />
            </div>
          </div>

          <p className="text-center text-xs text-neutral-500 dark:text-neutral-400">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-semibold text-neutral-900 dark:text-white hover:underline"
            >
              Sign in here
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
};

export default Register;
