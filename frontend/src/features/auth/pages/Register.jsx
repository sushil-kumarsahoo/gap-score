import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { useAuth } from "../hooks/useAuth";
import { GoogleLogin } from "@react-oauth/google";
import { Layers, User, Mail, Lock, Eye, EyeOff, AlertCircle, ArrowLeft } from "lucide-react";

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
      <main className="min-h-screen w-full flex flex-col items-center justify-center gap-3 bg-slate-50 dark:bg-[#070b14] text-slate-600 dark:text-slate-400">
        <div className="btn-spinner !w-10 !h-10 !border-indigo-600 !border-t-transparent dark:!border-indigo-400" />
        <p className="text-sm font-medium">Creating your account...</p>
      </main>
    );
  }

  return (
    <main className="relative min-h-screen w-full flex flex-col items-center justify-center px-4 py-8 bg-[#eaedf2] dark:bg-[#070b14] transition-colors duration-200 overflow-x-clip">
      {/* Ambient Background */}
      <div className="absolute inset-0 pointer-events-none z-0" aria-hidden="true">
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-[380px] bg-gradient-to-b from-indigo-500/15 via-purple-500/10 to-transparent dark:from-indigo-600/25 dark:via-purple-600/15 rounded-full blur-3xl" />
        <div className="absolute inset-0 bg-craft-grid opacity-70 dark:opacity-50 mask-radial-vignette" />
      </div>

      <div className="relative z-10 w-full max-w-md flex flex-col gap-3">
        <Link
          to="/"
          className="self-start inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white px-3 py-1.5 rounded-lg bg-white/70 dark:bg-white/[0.04] border border-slate-300/70 dark:border-white/[0.08] backdrop-blur-md transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Home
        </Link>

        <div className="w-full surface-card rounded-2xl p-5 sm:p-8 flex flex-col gap-5 sm:gap-6">
        {/* Header */}
        <div className="text-center flex flex-col items-center gap-2">
          <Link to="/" className="inline-flex items-center gap-2.5 mb-1 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-cyan-500 flex items-center justify-center text-white shadow-md shadow-indigo-500/25">
              <Layers className="w-5 h-5" strokeWidth={2.2} />
            </div>
            <span className="font-heading text-xl font-bold tracking-tight text-slate-900 dark:text-white">
              Interview<span className="gradient-text">Forge</span>
            </span>
          </Link>
          <h1 className="text-2xl font-bold font-heading text-slate-900 dark:text-white">
            Create an Account
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            Get started with your custom interview strategy
          </p>
        </div>

        {error && (
          <div className="flex items-center gap-2 p-3 rounded-xl bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/25 text-rose-700 dark:text-rose-400 text-xs font-medium">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="username"
              className="text-xs font-semibold text-slate-700 dark:text-slate-300"
            >
              Username
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                type="text"
                id="username"
                name="username"
                placeholder="johndoe"
                required
                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-slate-50/80 dark:bg-slate-950/60 border border-slate-300/90 dark:border-white/[0.1] text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-600 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="email"
              className="text-xs font-semibold text-slate-700 dark:text-slate-300"
            >
              Email
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                id="email"
                name="email"
                placeholder="name@company.com"
                required
                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-slate-50/80 dark:bg-slate-950/60 border border-slate-300/90 dark:border-white/[0.1] text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-600 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="password"
              className="text-xs font-semibold text-slate-700 dark:text-slate-300"
            >
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                type={showPassword ? "text" : "password"}
                id="password"
                name="password"
                placeholder="••••••••"
                required
                className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-slate-50/80 dark:bg-slate-950/60 border border-slate-300/90 dark:border-white/[0.1] text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-600 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all"
              />
              <button
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="primary-button w-full py-3 rounded-xl text-sm font-semibold mt-1"
          >
            Create Account
          </button>
        </form>

        {/* Google Authentication */}
        <div className="flex flex-col items-center gap-3">
          <div className="relative flex items-center justify-center w-full">
            <div className="w-full border-t border-slate-200 dark:border-white/[0.08]" />
            <span className="absolute px-3 bg-white dark:bg-[#0d1322] text-[11px] uppercase tracking-wider font-semibold text-slate-400">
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

        <p className="text-center text-xs text-slate-600 dark:text-slate-400">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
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
