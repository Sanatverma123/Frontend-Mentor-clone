
import { useState } from "react";

const steps = [
  {
    title: "Choose your challenge",
    description:
      "Pick from 133 professional projects across five difficulty levels. Build to a design file, or take on a product challenge and make the design decisions yourself.",
    image:
      "https://www.frontendmentor.io/_next/image?url=%2Fimages%2Fhome-how-it-works-1.webp&w=3840&q=100",
  },
  {
    title: "Build it your way",
    description:
      "Use the stack you want to get better at, and build by hand, alongside an agent, or by directing one.",
    image:
      "https://www.frontendmentor.io/_next/image?url=%2Fimages%2Fhome-how-it-works-2.webp&w=3840&q=100",
  },
  {
    title: "Submit and improve",
    description:
      "Get an AI code review that points to the lines worth improving and explains why. Each review adds to your skills profile, which shows where you're strong and what to practice next. Other developers can review your code too.",
    image:
      "https://www.frontendmentor.io/_next/image?url=%2Fimages%2Fhome-how-it-works-3.webp&w=3840&q=100",
  },
  {
    title: "Level up as you go",
    description:
      "Take on tougher challenges as you grow, and review other developers' code along the way to sharpen your skills and build connections in a supportive community.",
    image:
      "https://www.frontendmentor.io/_next/image?url=%2Fimages%2Fhome-how-it-works-4.webp&w=3840&q=100",
  },
];

function Works() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section
      id="works"
      className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-10 sm:py-12 md:py-14 lg:py-16"
    >
      {/* HEADING */}
      <div className="text-center mb-7 sm:mb-9 md:mb-10">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-slate-900 dark:text-slate-100">
          How it works
        </h2>

        <div className="w-16 h-1 bg-blue-500 rounded-full mx-auto mt-4 sm:mt-5" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 md:gap-6 lg:gap-7">

        {/* LEFT SIDE - INTERACTIVE CARDS */}
        <div className="flex flex-col gap-3 sm:gap-4">
          {steps.map((step, index) => {
            const isActive = activeStep === index;

            return (
              <button
                key={step.title}
                type="button"
                onClick={() => setActiveStep(index)}
                aria-expanded={isActive}
                className={`text-left rounded-2xl border p-5 sm:p-6 shadow-sm transition-all duration-300 hover:shadow-lg ${
                  isActive
                    ? "bg-gradient-to-br from-blue-500 to-blue-700 dark:from-blue-900 dark:to-gray-900 text-white border-blue-400"
                    : "bg-gradient-to-br from-blue-50 to-white dark:from-gray-900 dark:to-gray-800 text-slate-900 dark:text-white border-blue-100 dark:border-gray-700 hover:-translate-y-1"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`w-10 h-10 shrink-0 rounded-full flex items-center justify-center font-bold italic text-sm ${
                      isActive
                        ? "bg-white text-blue-600"
                        : "bg-cyan-500 text-white"
                    }`}
                  >
                    {index + 1}
                  </span>

                  <h3 className="text-lg sm:text-xl font-bold leading-snug">
                    {step.title}
                  </h3>
                </div>

                <div
                  className={`grid transition-all duration-300 ${
                    isActive
                      ? "grid-rows-[1fr] opacity-100 mt-4"
                      : "grid-rows-[0fr] opacity-0 mt-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="text-sm sm:text-base text-blue-50 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* RIGHT SIDE - DYNAMIC IMAGE */}
        <div className="bg-gradient-to-br from-blue-50 to-white dark:from-gray-900 dark:to-gray-800 rounded-2xl border border-blue-100 dark:border-gray-700 p-4 sm:p-6 flex items-center justify-center shadow-sm hover:shadow-lg transition-all duration-300 min-h-[220px] sm:min-h-[300px] md:min-h-full overflow-hidden">
          <img
            key={activeStep}
            src={steps[activeStep].image}
            alt={steps[activeStep].title}
            loading="lazy"
            className="w-full h-auto max-h-[260px] sm:max-h-[360px] md:max-h-[420px] lg:max-h-[480px] object-contain"
          />
        </div>

      </div>
    </section>
  );
}

export default Works;
