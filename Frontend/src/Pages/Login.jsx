import { useState } from "react";
import { Link } from "react-router-dom";

function Login() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <main className="relative flex min-h-full items-center justify-center overflow-hidden bg-[#050509] px-4 py-24 text-white">
      {/* Background Effects */}
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute -left-40 top-0 h-[450px] w-[450px] rounded-full bg-blue-700/20 blur-[150px]" />
        <div className="absolute -right-40 bottom-0 h-[450px] w-[450px] rounded-full bg-indigo-700/20 blur-[150px]" />
      </div>

      {/* Grid */}
      <div
        className="pointer-events-none fixed inset-0 opacity-20"
        style={{
          backgroundImage: `
            linear-gradient(rgba(180,180,195,0.15) 1px, transparent 1px),
            linear-gradient(90deg, rgba(180,180,195,0.15) 1px, transparent 1px)
          `,
          backgroundSize: "35px 35px",
          maskImage:
            "radial-gradient(ellipse at center, black 30%, transparent 85%)",
        }}
      />

      {/* Login Card */}
      <div className="relative z-10 w-full max-w-[440px] mt-10">
        <div className="rounded-2xl border border-blue-400/20 bg-[#0c1225]/80 p-6 shadow-[0_0_60px_rgba(37,99,235,0.12)] backdrop-blur-2xl sm:p-8">
          <div className="mb-7 text-center">
            <h1 className="text-3xl font-bold tracking-tight">Login</h1>
          </div>

          <div className="mb-6"></div>

          {/* Form */}
          <form className="space-y-4">
            {/* Email */}
            <div>
              <label className="mb-2 block text-[14px] font-medium text-white font-outfit">
                Email Address
              </label>
              <input
                type="email"
                placeholder="you@example.com"
                required
                className="w-full rounded-xl border text-[14px] border-white/10 bg-black/30 px-4 py-3 text-xs text-white outline-none transition placeholder:text-gray-600 focus:border-blue-400/60 focus:ring-2 focus:ring-blue-500/10"
              />
            </div>

            {/* Password */}
            <div>
              <div className="mb-2 flex items-center justify-between">
                <label className="text-[14px] font-medium text-white font-outfit">
                  Password
                </label>
                <Link
                  to="/forgot-password"
                  className="text-[12px] text-blue-400 transition hover:text-blue-300  font-outfit"
                >
                  Forgot password?
                </Link>
              </div>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  required
                  className="w-full rounded-xl border text-[14px] border-white/10 bg-black/30 px-4 py-3 pr-16 text-xs text-white outline-none transition placeholder:text-gray-600 focus:border-blue-400/60 focus:ring-2 focus:ring-blue-500/10"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[10px] text-blue-400 hover:text-blue-300"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {/* Remember Me */}
            <div className="flex items-center justify-between pt-1">
              <label className="flex cursor-pointer items-center gap-1 text-[10px] text-gray-300 font-outfit">
                <input type="checkbox" className="accent-blue-500" />
                Remember me
              </label>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="group relative w-full overflow-hidden rounded-xl bg-gradient-to-r from-blue-400 via-blue-500 to-indigo-700 py-3 text-xs font-semibold text-white shadow-lg shadow-blue-900/30 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-blue-500/30"
            >
              <span className="relative z-10 font-outfit text-[18px]">
                Login
              </span>
            </button>
          </form>

          {/* Register */}
          <div className="mt-7 border-t border-white/10 pt-5 text-center">
            <p className="text-[11px] text-gray-400">
              Don't have an account?
              <Link
                to="/register"
                className="ml-1 font-semibold text-blue-400 transition hover:text-blue-300"
              >
                Create account
              </Link>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Login;
