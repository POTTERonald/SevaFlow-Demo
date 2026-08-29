import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  LoaderCircle,
  Mail,
  LockKeyhole,
  ShieldCheck,
} from "lucide-react";
import { supabase } from "../lib/supabaseClient";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    setLoading(false);

    if (error) {
      setError(error.message);
      return;
    }

    navigate("/dashboard");
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-indigo-100 via-[#f5f7ff] to-teal-100 text-[#172033]">

      {/* Background decoration */}

      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full bg-indigo-400/30 blur-[110px]" />

        <div className="absolute -right-40 top-[25%] h-[550px] w-[550px] rounded-full bg-teal-400/25 blur-[110px]" />

        <div className="absolute bottom-[-200px] left-[30%] h-[450px] w-[450px] rounded-full bg-violet-400/20 blur-[110px]" />
      </div>


      {/* Top bar */}

      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">

        <button
          onClick={() => navigate("/")}
          className="text-xl font-extrabold tracking-[-0.5px] text-[#172033]"
        >
          SevaFlow
        </button>

        <button
          onClick={() => navigate("/")}
          className="inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold text-slate-500 transition hover:bg-white/60 hover:text-slate-900"
        >
          <ArrowLeft size={16} />
          Home
        </button>

      </header>


      {/* Login */}

      <main className="flex min-h-[calc(100vh-90px)] items-center justify-center px-6 pb-16 pt-8">

        <div className="w-full max-w-md">

          {/* Heading */}

          <div className="mb-7 text-center">

            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-indigo-200 bg-white/80 text-indigo-600 shadow-lg shadow-indigo-500/10 backdrop-blur">
              <ShieldCheck size={25} />
            </div>

            <div className="mb-3 text-xs font-extrabold tracking-[0.18em] text-indigo-600">
              WELCOME BACK
            </div>

            <h1 className="text-4xl font-extrabold tracking-[-1.5px]">
              Sign in
            </h1>

            <p className="mt-3 text-base leading-6 text-slate-500">
              Access your complaints and track their progress.
            </p>

          </div>


          {/* Card */}

          <div className="rounded-3xl border border-white/80 bg-white/85 p-7 shadow-2xl shadow-indigo-900/10 backdrop-blur-xl sm:p-8">

            <form onSubmit={handleLogin} className="space-y-5">

              {/* Email */}

              <div>

                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-bold text-slate-700"
                >
                  Email
                </label>

                <div className="relative">

                  <Mail
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    required
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-3.5 pl-11 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                  />

                </div>

              </div>


              {/* Password */}

              <div>

                <label
                  htmlFor="password"
                  className="mb-2 block text-sm font-bold text-slate-700"
                >
                  Password
                </label>

                <div className="relative">

                  <LockKeyhole
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Your password"
                    required
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-3.5 pl-11 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                  />

                </div>

              </div>


              {/* Error */}

              {error && (
                <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium leading-5 text-red-600">
                  {error}
                </div>
              )}


              {/* Submit */}

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#172033] px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-slate-900/20 transition duration-200 hover:-translate-y-0.5 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
              >

                {loading ? (
                  <>
                    <LoaderCircle size={18} className="animate-spin" />
                    Signing in...
                  </>
                ) : (
                  <>
                    Sign in
                    <ArrowRight size={18} />
                  </>
                )}

              </button>

            </form>


            {/* Switch */}

            <div className="mt-7 border-t border-slate-100 pt-6 text-center text-sm text-slate-500">

              Don't have an account?{" "}

              <button
                onClick={() => navigate("/signup")}
                className="font-bold text-indigo-600 transition hover:text-indigo-800"
              >
                Create one
              </button>

            </div>

          </div>

        </div>

      </main>

    </div>
  );
}

export default Login;