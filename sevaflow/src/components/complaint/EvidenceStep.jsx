import {
  ArrowRight,
  Camera,
  FileImage,
  MapPin,
  SkipForward,
  X,
} from "lucide-react";

function EvidenceStep({
  location,
  setLocation,
  evidenceFile,
  setEvidenceFile,
  onSkip,
  onContinue,
}) {
  const handleFileChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select an image file.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("Please select an image smaller than 5MB.");
      return;
    }

    setEvidenceFile(file);
  };

  const removeFile = () => {
    setEvidenceFile(null);
  };

  return (
    <div className="w-full max-w-3xl">

      {/* Heading */}

      <div className="mb-8 text-center">

        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-100 text-cyan-600 shadow-sm">
          <Camera size={26} />
        </div>

        <div className="mb-3 inline-flex items-center rounded-full bg-cyan-100 px-3.5 py-1.5 text-xs font-extrabold tracking-[0.15em] text-cyan-600">
          STEP 3 OF 5
        </div>

        <h1 className="text-4xl font-extrabold tracking-[-1.5px] text-[#172033] sm:text-5xl">
          Add some evidence.
        </h1>

        <p className="mx-auto mt-3 max-w-xl text-base leading-7 text-slate-500 sm:text-lg">
          A photo or location can help the department understand the problem.
          Both are optional.
        </p>

      </div>

      {/* Card */}

      <div className="rounded-3xl border border-white/80 bg-white/85 p-6 shadow-2xl shadow-cyan-900/10 backdrop-blur-xl sm:p-8">

        {/* PHOTO */}

        <div>

          <label className="mb-3 block text-sm font-extrabold text-slate-700">
            Photo
          </label>

          {!evidenceFile ? (
            <label
              htmlFor="evidence"
              className="group flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-cyan-200 bg-cyan-50/50 px-6 py-10 text-center transition hover:border-cyan-400 hover:bg-cyan-50"
            >
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-cyan-500 shadow-sm transition group-hover:scale-105">
                <FileImage size={25} />
              </div>

              <p className="text-sm font-bold text-slate-700">
                Add a photo
              </p>

              <p className="mt-1 text-xs text-slate-400">
                JPG, PNG or other image · Max 5MB
              </p>

              <input
                id="evidence"
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleFileChange}
              />
            </label>
          ) : (
            <div className="rounded-2xl border border-cyan-200 bg-cyan-50/50 p-4">

              <div className="flex items-center justify-between gap-4">

                <div className="flex min-w-0 items-center gap-3">

                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-cyan-500 shadow-sm">
                    <FileImage size={21} />
                  </div>

                  <div className="min-w-0">

                    <p className="truncate text-sm font-bold text-slate-700">
                      {evidenceFile.name}
                    </p>

                    <p className="mt-0.5 text-xs text-slate-400">
                      {(evidenceFile.size / 1024 / 1024).toFixed(2)} MB
                    </p>

                  </div>

                </div>

                <button
                  type="button"
                  onClick={removeFile}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-slate-400 shadow-sm transition hover:text-red-500"
                >
                  <X size={17} />
                </button>

              </div>

            </div>
          )}

        </div>

        {/* LOCATION */}

        <div className="mt-7">

          <label
            htmlFor="location"
            className="mb-3 flex items-center gap-2 text-sm font-extrabold text-slate-700"
          >
            <MapPin
              size={16}
              className="text-cyan-500"
            />

            Location
          </label>

          <div className="relative">

            <MapPin
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              id="location"
              type="text"
              value={location}
              onChange={(e) =>
                setLocation(e.target.value)
              }
              placeholder="Enter the location of the issue"
              className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-3.5 pl-11 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-cyan-400 focus:bg-white focus:ring-4 focus:ring-cyan-100"
            />

          </div>

        </div>

        {/* NOTE */}

        <div className="mt-6 rounded-xl bg-slate-50 px-4 py-3 text-sm leading-6 text-slate-500">
          You can skip this step if you don't have a photo or exact location.
        </div>

      </div>

      {/* ACTIONS */}

      <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">

        <button
          onClick={onSkip}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white/80 px-5 py-3.5 text-sm font-bold text-slate-600 shadow-sm transition hover:-translate-y-0.5 hover:bg-white hover:text-slate-900 hover:shadow-md"
        >
          <SkipForward size={16} />
          Skip
        </button>

        <button
          onClick={onContinue}
          className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#172033] px-6 py-3.5 text-sm font-bold text-white shadow-xl shadow-slate-900/15 transition hover:-translate-y-0.5 hover:shadow-2xl"
        >
          Continue
          <ArrowRight size={18} />
        </button>

      </div>

    </div>
  );
}

export default EvidenceStep;