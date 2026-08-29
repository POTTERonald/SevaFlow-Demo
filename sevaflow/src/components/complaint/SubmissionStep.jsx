import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Loader2,
  Send,
  Sparkles,
} from "lucide-react";

function SubmissionStep({ status, onRetry, onDone }) {

  /* =========================================
     SUBMITTING
  ========================================= */

  if (status === "submitting") {
    return (
      <div className="flex w-full max-w-2xl justify-center">

        <div className="w-full rounded-3xl border border-white/80 bg-white/85 px-6 py-14 text-center shadow-2xl shadow-indigo-900/10 backdrop-blur-xl sm:px-10 sm:py-16">

          <div className="mx-auto mb-7 flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-600 shadow-sm">

            <Loader2
              size={30}
              className="animate-spin"
            />

          </div>

          <div className="mb-3 text-xs font-extrabold tracking-[0.18em] text-indigo-600">
            STEP 5 OF 5
          </div>

          <h1 className="text-3xl font-extrabold tracking-[-1px] text-[#172033] sm:text-4xl">
            Submitting your complaint
          </h1>

          <p className="mx-auto mt-4 max-w-md text-base leading-7 text-slate-500">
            We're securely recording your complaint. Please wait a moment.
          </p>

          <div className="mx-auto mt-8 h-1.5 max-w-xs overflow-hidden rounded-full bg-slate-100">

            <div className="h-full w-2/3 animate-pulse rounded-full bg-gradient-to-r from-indigo-500 to-teal-400" />

          </div>

        </div>

      </div>
    );
  }


  /* =========================================
     ERROR
  ========================================= */

  if (status === "error") {
    return (
      <div className="flex w-full max-w-2xl justify-center">

        <div className="w-full rounded-3xl border border-white/80 bg-white/85 px-6 py-14 text-center shadow-2xl shadow-red-900/10 backdrop-blur-xl sm:px-10 sm:py-16">

          <div className="mx-auto mb-7 flex h-16 w-16 items-center justify-center rounded-2xl bg-red-100 text-red-600">
            <AlertCircle size={31} />
          </div>

          <h1 className="text-3xl font-extrabold tracking-[-1px] text-[#172033] sm:text-4xl">
            Something went wrong.
          </h1>

          <p className="mx-auto mt-4 max-w-md text-base leading-7 text-slate-500">
            We couldn't submit your complaint right now. Your information
            hasn't been lost.
          </p>

          <button
            onClick={onRetry}
            className="mt-8 inline-flex items-center gap-2.5 rounded-xl bg-[#172033] px-6 py-3.5 text-sm font-bold text-white shadow-xl shadow-slate-900/15 transition hover:-translate-y-0.5 hover:shadow-2xl"
          >
            Try again
            <ArrowRight size={18} />
          </button>

        </div>

      </div>
    );
  }


  /* =========================================
     SUCCESS
  ========================================= */

  if (status === "success") {
    return (
      <div className="flex w-full max-w-2xl justify-center">

        <div className="relative w-full overflow-hidden rounded-3xl border border-white/80 bg-white/90 px-6 py-14 text-center shadow-2xl shadow-emerald-900/10 backdrop-blur-xl sm:px-10 sm:py-16">

          {/* Background glow */}

          <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-emerald-300/20 blur-3xl" />

          <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-indigo-300/20 blur-3xl" />


          <div className="relative">

            <div className="mx-auto mb-7 flex h-20 w-20 items-center justify-center rounded-3xl bg-emerald-100 text-emerald-600 shadow-sm">

              <CheckCircle2 size={39} />

            </div>


            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-emerald-100 px-3.5 py-1.5 text-xs font-extrabold tracking-[0.14em] text-emerald-700">

              <Sparkles size={13} />

              COMPLAINT SUBMITTED

            </div>


            <h1 className="text-3xl font-extrabold tracking-[-1px] text-[#172033] sm:text-4xl">
              Your complaint is on its way.
            </h1>


            <p className="mx-auto mt-4 max-w-md text-base leading-7 text-slate-500">
              We've received your complaint and recorded it in your SevaFlow
              account.
            </p>


            <div className="mx-auto mt-8 flex max-w-sm items-center gap-3 rounded-2xl border border-indigo-100 bg-indigo-50/70 p-4 text-left">

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-indigo-600 shadow-sm">
                <Send size={18} />
              </div>

              <div>
                <p className="text-sm font-bold text-[#172033]">
                  Next step
                </p>

                <p className="mt-0.5 text-xs leading-5 text-slate-500">
                  You can track the complaint from your dashboard.
                </p>
              </div>

            </div>


            <button
              onClick={onDone}
              className="mt-8 inline-flex items-center gap-2.5 rounded-xl bg-[#172033] px-6 py-3.5 text-sm font-bold text-white shadow-xl shadow-slate-900/15 transition hover:-translate-y-0.5 hover:shadow-2xl"
            >
              View complaint
              <ArrowRight size={18} />
            </button>

          </div>

        </div>

      </div>
    );
  }

  return null;
}

export default SubmissionStep;