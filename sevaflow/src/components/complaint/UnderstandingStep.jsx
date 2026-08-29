import {
  ArrowRight,
  Brain,
  CheckCircle2,
  Edit3,
  Sparkles,
} from "lucide-react";

function UnderstandingStep({
  description,
  analysis,
  onContinue,
  onChange,
}) {
  return (
    <div className="w-full max-w-3xl">

      {/* Heading */}

      <div className="mb-8 text-center">

        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-100 text-violet-600 shadow-sm">
          <Brain size={26} />
        </div>

        <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-violet-100 px-3.5 py-1.5 text-xs font-extrabold tracking-[0.15em] text-violet-600">
          <Sparkles size={13} />
          STEP 2 OF 5
        </div>

        <h1 className="text-4xl font-extrabold tracking-[-1.5px] text-[#172033] sm:text-5xl">
          Here's what we understood.
        </h1>

        <p className="mx-auto mt-3 max-w-xl text-base leading-7 text-slate-500 sm:text-lg">
          We translated your description into a complaint that can be routed
          to the right department.
        </p>

      </div>


      {/* AI Result */}

      <div className="overflow-hidden rounded-3xl border border-white/80 bg-white/85 shadow-2xl shadow-violet-900/10 backdrop-blur-xl">

        {/* AI header */}

        <div className="border-b border-slate-100 bg-gradient-to-r from-violet-50 to-indigo-50 px-6 py-5 sm:px-8">

          <div className="flex items-center gap-3">

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-violet-600 shadow-sm">
              <Brain size={19} />
            </div>

            <div>
              <p className="text-sm font-extrabold text-[#172033]">
                AI analysis
              </p>

              <p className="text-xs text-slate-500">
                Here's how your complaint was classified.
              </p>
            </div>

            <CheckCircle2
              size={20}
              className="ml-auto text-emerald-500"
            />

          </div>

        </div>


        <div className="p-6 sm:p-8">

          {/* User description */}

          <div className="mb-7 rounded-2xl bg-slate-50 p-5">

            <span className="text-xs font-extrabold tracking-[0.14em] text-slate-400">
              YOU SAID
            </span>

            <p className="mt-3 text-base leading-7 text-slate-700">
              {description}
            </p>

          </div>


          {/* Classification */}

          <div className="grid gap-4 sm:grid-cols-3">

            <div className="rounded-2xl border border-indigo-100 bg-indigo-50/70 p-5">
              <span className="text-xs font-bold text-indigo-500">
                CATEGORY
              </span>

              <p className="mt-2 text-base font-extrabold text-indigo-950">
                {analysis.category}
              </p>
            </div>


            <div className="rounded-2xl border border-teal-100 bg-teal-50/70 p-5">
              <span className="text-xs font-bold text-teal-600">
                DEPARTMENT
              </span>

              <p className="mt-2 text-base font-extrabold text-teal-950">
                {analysis.department}
              </p>
            </div>


            <div className="rounded-2xl border border-amber-100 bg-amber-50/70 p-5">
              <span className="text-xs font-bold text-amber-600">
                PRIORITY
              </span>

              <p className="mt-2 text-base font-extrabold text-amber-950">
                {analysis.priority}
              </p>
            </div>

          </div>


          {/* Summary */}

          <div className="mt-5 rounded-2xl border border-slate-100 bg-white p-5">

            <span className="text-xs font-extrabold tracking-[0.14em] text-slate-400">
              SUMMARY
            </span>

            <p className="mt-3 text-base leading-7 text-slate-700">
              {analysis.summary}
            </p>

          </div>

        </div>

      </div>


      {/* Actions */}

      <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">

        <button
          onClick={onChange}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white/80 px-5 py-3.5 text-sm font-bold text-slate-600 shadow-sm transition hover:-translate-y-0.5 hover:bg-white hover:text-slate-900 hover:shadow-md"
        >
          <Edit3 size={16} />
          Change description
        </button>

        <button
          onClick={onContinue}
          className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#172033] px-6 py-3.5 text-sm font-bold text-white shadow-xl shadow-slate-900/15 transition hover:-translate-y-0.5 hover:shadow-2xl"
        >
          Yes, continue
          <ArrowRight size={18} />
        </button>

      </div>

    </div>
  );
}

export default UnderstandingStep;