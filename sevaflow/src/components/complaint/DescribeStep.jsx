import {
  ArrowRight,
  FileText,
  Sparkles,
} from "lucide-react";

function DescribeStep({
  description,
  setDescription,
  onContinue,
  loading,
}) {
  return (
    <div className="w-full max-w-3xl">

      {/* Heading */}

      <div className="mb-8 text-center">

        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-600 shadow-sm">
          <FileText size={25} />
        </div>

        <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-indigo-100 px-3.5 py-1.5 text-xs font-extrabold tracking-[0.15em] text-indigo-600">
          <Sparkles size={13} />
          STEP 1 OF 5
        </div>

        <h1 className="text-4xl font-extrabold tracking-[-1.5px] text-[#172033] sm:text-5xl">
          Tell us what happened.
        </h1>

        <p className="mx-auto mt-3 max-w-xl text-base leading-7 text-slate-500 sm:text-lg">
          Describe the problem in your own words. No complicated forms.
        </p>

      </div>


      {/* Form Card */}

      <div className="rounded-3xl border border-white/80 bg-white/85 p-6 shadow-2xl shadow-indigo-900/10 backdrop-blur-xl sm:p-8">

        <label
          htmlFor="description"
          className="mb-3 flex items-center justify-between text-sm font-extrabold text-slate-700"
        >
          <span>What's wrong?</span>

          <span className="font-medium text-slate-400">
            {description.length}/500
          </span>
        </label>

        <textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="There is a huge pothole outside my apartment..."
          maxLength={500}
          rows={8}
          className="w-full resize-none rounded-2xl border border-slate-200 bg-slate-50/70 p-5 text-base leading-7 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-100"
        />

        <div className="mt-4 flex items-center gap-2 text-sm text-slate-400">
          <Sparkles size={15} className="text-indigo-400" />
          <span>
            Tell us what happened, where it happened, and how long it's been
            happening.
          </span>
        </div>

      </div>


      {/* Action */}

      <div className="mt-6 flex justify-end">

        <button
          disabled={description.trim().length === 0 || loading}
          onClick={onContinue}
          className="inline-flex items-center gap-2.5 rounded-xl bg-[#172033] px-6 py-3.5 text-sm font-bold text-white shadow-xl shadow-slate-900/15 transition duration-200 hover:-translate-y-0.5 hover:shadow-2xl disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0"
        >
          {loading ? (
            <>
              <div className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
              Understanding...
            </>
          ) : (
            <>
              Understand my complaint
              <ArrowRight size={18} />
            </>
          )}
        </button>

      </div>

    </div>
  );
}

export default DescribeStep;