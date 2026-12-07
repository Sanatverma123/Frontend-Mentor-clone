import { useState } from "react";
import Button from "../../../../../component/Button";

const steps = [
  {
    title: "Set up your school",
    description:
      "Create a team account and add students. Every student gets full Pro access, including an AI code review on every solution they submit.",
    image:
      "https://teams.frontendmentor.io/_next/image?url=%2Fimages%2Fhow-it-works-4.webp&w=3840&q=75",
  },
  {
    title: "Assign challenges and learning paths",
    description:
      "Pick work that matches each student’s level, from single components to full-stack apps. Assignments unlock the content and notify the student.",
    image:
      "https://teams.frontendmentor.io/_next/image?url=%2Fimages%2Fhow-it-works-2.webp&w=3840&q=75",
  },
  {
    title: "Watch progress on your dashboard",
    description:
      "Follow your class’s latest activity, open each student’s profile, and read the AI code reviews on their solutions to see exactly how they’re developing.",
    image:
      "https://teams.frontendmentor.io/_next/image?url=%2Fimages%2Fhow-it-works-3-score.webp&w=3840&q=75",
  },
  {
    title: "Support their growth",
    description:
      "Encourage peer code reviews and community feedback alongside your own teaching. Students build confidence while you focus your time where it counts.",
    image:
      "https://teams.frontendmentor.io/_next/image?url=%2Fimages%2Fhow-it-works-4.webp&w=3840&q=75",
  },
];

function HowC() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <>
      {/* HOW IT WORKS SECTION */}
      <section className="px-5 py-12 bg-white dark:bg-gray-900 transition-colors duration-300">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto items-center">
          {/* LEFT SIDE - HEADING + STEPS */}
          <div className="flex flex-col gap-6">
            <h2 className="font-secondary text-5xl tablet:text-5xl font-bold text-gray-900 dark:text-white">
              How it works
            </h2>

            {/* Interactive Steps */}
            <div className="flex flex-col gap-4">
              {steps.map((step, index) => (
                <details
                  key={step.title}
                  open={activeStep === index}
                  className={`border rounded-xl shadow-md overflow-hidden transition-all duration-300 cursor-pointer ${
                    activeStep === index
                      ? "bg-blue-800 border-blue-500"
                      : "bg-white border-neutral-200 dark:bg-gray-900 dark:border-gray-700"
                  }`}
                >
                  <summary
                    onClick={(e) => {
                      e.preventDefault();
                      setActiveStep(index);
                    }}
                    className="flex gap-4 items-center list-none px-5 py-4 [&::-webkit-details-marker]:hidden"
                  >
                    <div
                      className={`aspect-square flex font-bold font-secondary items-center justify-center rounded-full shrink-0 text-xl w-10 italic ${
                        activeStep === index
                          ? "bg-white text-blue-500"
                          : "bg-cyan-500 text-white"
                      }`}
                    >
                      {index + 1}
                    </div>

                    <span
                      className={`font-secondary font-semibold text-xl ${
                        activeStep === index
                          ? "text-white"
                          : "text-gray-900 dark:text-white"
                      }`}
                    >
                      {step.title}
                    </span>
                  </summary>

                  {activeStep === index && (
                    <p className="px-5 pb-5 text-lg leading-relaxed text-blue-50">
                      {step.description}
                    </p>
                  )}
                </details>
              ))}
            </div>
          </div>

          {/* RIGHT SIDE - IMAGES */}
          <div className="grid items-center relative">
            {steps.map((step, index) => (
              <img
                key={step.image}
                src={step.image}
                alt={`How it works - step ${index + 1}`}
                className={`col-start-1 row-start-1 w-full h-auto object-contain transition-opacity duration-300 ${
                  activeStep === index
                    ? "opacity-100"
                    : "opacity-0 pointer-events-none"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* BOTTOM CTA SECTION */}
      <section className="px-5 pb-8 bg-white dark:bg-gray-900 transition-colors duration-300">
        <div
          className="bg-no-repeat flex flex-col gap-6 items-center px-6 py-10 text-center text-lg rounded-lg
          bg-gray-200 dark:bg-gray-900
          text-neutral-500 dark:text-gray-300
          max-w-6xl mx-auto">
          
          <h2 className="font-secondary text-3xl tablet:text-4xl max-w-xl text-neutral-900 dark:text-white font-bold">
            Ready to add industry-standard projects to your curriculum?
          </h2>

          <p className="max-w-prose text-xl">
            Give your students hands-on projects with an AI code review on every
            solution they submit, and follow their progress from your dashboard.
          </p>

          <Button
            to="/register"
            className="flex font-bold font-secondary italic items-center justify-center px-5 py-3 text-center text-base tracking-wider transition-colors rounded-full uppercase w-fit leading-none"
          >
            Create a team account
          </Button>
        </div>
      </section>
    </>
  );
}

export default HowC;
