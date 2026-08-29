import {
  FileText,
  Brain,
  Camera,
  FileCheck2,
  Send,
} from "lucide-react";

function ProgressBar({ currentStep }) {
  const steps = [
    {
      label: "Describe",
      icon: FileText,
    },
    {
      label: "Understand",
      icon: Brain,
    },
    {
      label: "Evidence",
      icon: Camera,
    },
    {
      label: "Review",
      icon: FileCheck2,
    },
    {
      label: "Submit",
      icon: Send,
    },
  ];

  return (
    <div className="mx-auto w-full max-w-4xl px-6 pt-7">
      <div className="flex items-center justify-between">

        {steps.map((step, index) => {
          const stepNumber = index + 1;

          const completed = stepNumber < currentStep;
          const active = stepNumber === currentStep;

          const Icon = step.icon;

          return (
            <div
              key={step.label}
              className="flex flex-1 items-center"
            >

              <div className="flex flex-col items-center">

                <div
                  className={`
                    flex h-10 w-10 items-center justify-center
                    rounded-full border-2 transition-all duration-300
                    ${
                      completed
                        ? "border-indigo-500 bg-indigo-500 text-white"
                        : active
                        ? "border-indigo-500 bg-white text-indigo-600 shadow-lg shadow-indigo-500/20"
                        : "border-slate-200 bg-white/70 text-slate-400"
                    }
                  `}
                >
                  {completed ? (
                    <span className="text-sm font-bold">✓</span>
                  ) : (
                    <Icon size={17} />
                  )}
                </div>

                <span
                  className={`
                    mt-2 hidden text-xs font-bold sm:block
                    ${
                      active
                        ? "text-indigo-600"
                        : completed
                        ? "text-slate-600"
                        : "text-slate-400"
                    }
                  `}
                >
                  {step.label}
                </span>

              </div>

              {index < steps.length - 1 && (
                <div
                  className={`
                    mx-2 h-[2px] flex-1 transition-all duration-300
                    ${
                      completed
                        ? "bg-indigo-500"
                        : "bg-slate-200"
                    }
                  `}
                />
              )}

            </div>
          );
        })}

      </div>
    </div>
  );
}

export default ProgressBar;