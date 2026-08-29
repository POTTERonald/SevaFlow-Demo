import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  FileCheck2,
  Image as ImageIcon,
  MapPin,
} from "lucide-react";

function ReviewStep({
  analysis,
  location,
  evidenceFile,
  onBack,
  onContinue,
}) {
  const evidencePreview = evidenceFile
    ? URL.createObjectURL(evidenceFile)
    : null;

  return (
    <div className="w-full max-w-3xl">

      {/* Heading */}

      <div className="mb-8 text-center">

        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-100 text-orange-600 shadow-sm">
          <FileCheck2 size={26} />
        </div>

        <div className="mb-3 inline-flex items-center rounded-full bg-orange-100 px-3.5 py-1.5 text-xs font-extrabold tracking-[0.15em] text-orange-600">
          STEP 4 OF 5
        </div>

        <h1 className="text-4xl font-extrabold tracking-[-1.5px] text-[#172033] sm:text-5xl">
          Review your complaint.
        </h1>

        <p className="mx-auto mt-3 max-w-xl text-base leading-7 text-slate-500 sm:text-lg">
          Make sure everything looks correct before submitting.
        </p>

      </div>

      {/* REVIEW CARD */}

      <div className="overflow-hidden rounded-3xl border border-white/80 bg-white/85 shadow-2xl shadow-orange-900/10 backdrop-blur-xl">

        {/* Header */}

        <div className="border-b border-slate-100 bg-gradient-to-r from-orange-50 to-amber-50 px-6 py-5 sm:px-8">

          <div className="flex items-center gap-3">

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-orange-500 shadow-sm">
              <CheckCircle2 size={20} />
            </div>

            <div>
              <p className="text-sm font-extrabold text-[#172033]">
                Ready to submit
              </p>

              <p className="text-xs text-slate-500">
                Review the information below.
              </p>
            </div>

          </div>

        </div>

        <div className="p-6 sm:p-8">

          {/* SUMMARY */}

          <div className="rounded-2xl bg-slate-50 p-5">

            <span className="text-xs font-extrabold tracking-[0.14em] text-slate-400">
              COMPLAINT
            </span>

            <p className="mt-3 text-base leading-7 text-slate-700">
              {analysis.summary}
            </p>

          </div>

          {/* DETAILS */}

          <div className="mt-5 divide-y divide-slate-100 rounded-2xl border border-slate-100">

            <div className="flex flex-col gap-1 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
              <span className="text-sm font-medium text-slate-500">
                Category
              </span>

              <strong className="text-sm font-extrabold text-[#172033]">
                {analysis.category}
              </strong>
            </div>

            <div className="flex flex-col gap-1 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
              <span className="text-sm font-medium text-slate-500">
                Department
              </span>

              <strong className="text-sm font-extrabold text-[#172033]">
                {analysis.department}
              </strong>
            </div>

            <div className="flex flex-col gap-1 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">

              <span className="text-sm font-medium text-slate-500">
                Priority
              </span>

              <span className="w-fit rounded-full bg-amber-100 px-3 py-1 text-xs font-extrabold text-amber-700">
                {analysis.priority}
              </span>

            </div>

            <div className="flex flex-col gap-1 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">

              <span className="flex items-center gap-2 text-sm font-medium text-slate-500">
                <MapPin size={15} />
                Location
              </span>

              <strong className="text-sm font-extrabold text-[#172033]">
                {location || "Not provided"}
              </strong>

            </div>

          </div>

          {/* EVIDENCE */}

          <div className="mt-6">

            <div className="mb-3 flex items-center justify-between">

              <div className="flex items-center gap-2">

                <ImageIcon
                  size={17}
                  className="text-cyan-500"
                />

                <h3 className="text-sm font-extrabold text-slate-700">
                  Evidence
                </h3>

              </div>

              {!evidenceFile && (
                <span className="text-xs font-semibold text-slate-400">
                  Optional
                </span>
              )}

            </div>

            {evidenceFile ? (
              <div className="overflow-hidden rounded-2xl border border-cyan-100 bg-cyan-50/50">

                {evidencePreview && (
                  <img
                    src={evidencePreview}
                    alt="Complaint evidence"
                    className="max-h-[320px] w-full object-contain bg-slate-100"
                  />
                )}

                <div className="flex items-center gap-3 px-4 py-3">

                  <FileCheck2
                    size={17}
                    className="text-cyan-500"
                  />

                  <div className="min-w-0">

                    <p className="truncate text-sm font-bold text-slate-700">
                      {evidenceFile.name}
                    </p>

                    <p className="text-xs text-slate-400">
                      {(evidenceFile.size / 1024 / 1024).toFixed(2)} MB
                    </p>

                  </div>

                </div>

              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50 px-5 py-6 text-center">

                <ImageIcon
                  size={22}
                  className="mx-auto text-slate-300"
                />

                <p className="mt-2 text-sm font-semibold text-slate-400">
                  No photo provided
                </p>

              </div>
            )}

          </div>

        </div>

      </div>

      {/* ACTIONS */}

      <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">

        <button
          onClick={onBack}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white/80 px-5 py-3.5 text-sm font-bold text-slate-600 shadow-sm transition hover:-translate-y-0.5 hover:bg-white hover:text-slate-900 hover:shadow-md"
        >
          <ArrowLeft size={17} />
          Go back
        </button>

        <button
          onClick={onContinue}
          className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#172033] px-6 py-3.5 text-sm font-bold text-white shadow-xl shadow-slate-900/15 transition hover:-translate-y-0.5 hover:shadow-2xl"
        >
          Submit complaint
          <ArrowRight size={18} />
        </button>

      </div>

    </div>
  );
}

export default ReviewStep;