
import { useState } from "react";
import { Link } from "react-router-dom";

const steps = [
  {
    title: "Sign up your team",
    description:
      "Create a team account and add team members. Every member gets full Pro access, including an AI code review on every solution they submit.",
    image:
      "https://teams.frontendmentor.io/_next/image?url=%2Fimages%2Fhow-it-works-1.webp&w=3840&q=75",
  },
  {
    title: "Assign challenges and learning paths",
    description:
      "Pick work that matches each developer’s level, from single components to full-stack apps. Assignments unlock the content and notify the developer.",
    image:
      "https://teams.frontendmentor.io/_next/image?url=%2Fimages%2Fhow-it-works-2.webp&w=3840&q=75",
  },
  {
    title: "Watch progress on your dashboard",
    description:
      "Follow your team’s latest activity, open each developer’s profile, and read the AI code reviews on their solutions to see exactly how they’re developing.",
    image:
      "https://teams.frontendmentor.io/_next/image?url=%2Fimages%2Fhow-it-works-3-score.webp&w=3840&q=75",
  },
  {
    title: "Support their growth",
    description:
      "Encourage peer code reviews and community feedback alongside your own guidance. Developers build confidence while your seniors focus their mentoring where it counts.",
    image:
      "https://teams.frontendmentor.io/_next/image?url=%2Fimages%2Fhow-it-works-4.webp&w=3840&q=75",
  },
];

function HowItWorks() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <>
      {/* HOW IT WORKS SECTION */}
      <section className="px-5 py-8 transition-colors duration-300">
        <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-6 lg:grid-cols-2">

          {/* Heading */}
          <h2 className="self-end font-secondary text-3xl leading-tight text-gray-900 dark:text-white sm:text-4xl lg:text-5xl">
            How it works
          </h2>

          {/* Step Images */}
          <div className="relative grid items-center lg:row-span-2">
            {steps.map((step, index) => (
              <img
                key={step.image}
                src={step.image}
                alt={`How it works step ${index + 1}`}
                loading="lazy"
                className={`col-start-1 row-start-1 h-auto w-full object-contain transition-opacity duration-300 ${
                  activeStep === index
                    ? "opacity-100"
                    : "pointer-events-none opacity-0"
                }`}
              />
            ))}
          </div>

          {/* Accordion Steps */}
          <div className="flex flex-col gap-4">
            {steps.map((step, index) => {
              const active = activeStep === index;

              return (
                <div
                  key={step.title}
                  className={`overflow-hidden rounded-xl border shadow-md transition-colors duration-300 ${
                    active
                      ? "border-blue-800 bg-blue-800"
                      : "border-neutral-200 bg-white dark:border-gray-700 dark:bg-gray-800"
                  }`}
                >
                  {/* Step Button */}
                  <button
                    type="button"
                    onClick={() => setActiveStep(index)}
                    aria-expanded={active}
                    className="flex w-full cursor-pointer items-center gap-4 px-5 py-4 text-left"
                  >
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-secondary text-sm font-bold italic ${
                        active
                          ? "bg-white text-blue-500"
                          : "bg-cyan-500 text-white"
                      }`}
                    >
                      {index + 1}
                    </span>

                    <span
                      className={`font-secondary text-lg font-semibold ${
                        active
                          ? "text-white"
                          : "text-gray-900 dark:text-white"
                      }`}
                    >
                      {step.title}
                    </span>
                  </button>

                  {/* Step Description */}
                  {active && (
                    <p className="px-5 pb-5 text-base leading-relaxed text-blue-50">
                      {step.description}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="px-5 pb-8">
        <div
          className="container mx-auto flex w-full max-w-6xl flex-col items-center gap-6 rounded-lg bg-gray-200 px-6 py-8 text-center text-lg text-neutral-500 transition-colors duration-300 dark:bg-gray-800 dark:text-gray-400"
          style={{
            backgroundImage:
              "radial-gradient(circle at 10% 20%, rgba(59,130,246,0.10), transparent 25%), radial-gradient(circle at 90% 80%, rgba(236,72,153,0.10), transparent 25%)",
          }}
        >
          <h2 className="max-w-2xl font-secondary text-2xl leading-tight text-neutral-900 dark:text-white sm:text-3xl lg:text-4xl">
            Ready to onboard developers faster and level up your team?
          </h2>

          <p className="max-w-prose text-base sm:text-lg">
            Give your developers hands-on projects with an AI code review on
            every solution they submit, and watch their progress from your
            team dashboard.
          </p>

          <Link
            to="/register"
            className="flex w-fit items-center justify-center rounded-full border border-rose-600 bg-rose-600 px-5 py-3 text-center font-secondary text-base font-bold italic uppercase leading-none tracking-wider text-white transition-colors hover:border-red-700 hover:bg-red-700"
          >
            Create a team account
          </Link>
        </div>
      </section>
    </>
  );
}

export default HowItWorks;
