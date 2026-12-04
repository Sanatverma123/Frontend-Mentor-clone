
import { useState } from "react";
import Button from "../../../../component/Button";
const steps = [
  {
    title: "Sign up your team",
    description:
      "Create a team account and add learners. Every member gets full Pro access, including an AI code review on every solution they submit.",
    image: "https://teams.frontendmentor.io/images/how-it-works-1.webp",
  },
  {
    title: "Assign challenges and learning paths",
    description:
      "Pick work that matches each learner’s level, from single components to full-stack apps. Assignments unlock the content and notify the learner.",
    image: "https://teams.frontendmentor.io/images/how-it-works-2.webp",
  },
  {
    title: "Watch progress on your dashboard",
    description:
      "Follow your team’s latest activity, open each learner’s profile, and read the AI code reviews on their solutions to see exactly how they’re developing.",
    image: "https://teams.frontendmentor.io/images/how-it-works-3-score.webp",
  },
  {
    title: "Support their growth",
    description:
      "Encourage peer code reviews and community feedback alongside your own guidance. Learners build confidence while your seniors focus their mentoring where it counts.",
    image: "https://teams.frontendmentor.io/images/how-it-works-4.webp",
  },
];

function HowItWorks() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <>
    <section className="w-full bg-gray-50 py-16 dark:bg-gray-900 md:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-5 md:grid-cols-2 lg:gap-12 lg:px-8">

        {/* Heading */}
        <h2 className="self-end font-secondary text-3xl font-bold text-gray-900 dark:text-white md:text-5xl">
          How it works
        </h2>

        {/* Images */}
        <div className="relative grid w-full place-items-center md:row-span-2">
          {steps.map((step, index) => (
            <img
              key={step.image}
              src={step.image}
              alt={`How it works - step ${index + 1}`}
              loading="lazy"
              className={`col-start-1 row-start-1 h-auto w-full object-contain transition-opacity duration-300 ${
                activeStep === index
                  ? "opacity-100"
                  : "pointer-events-none opacity-0"
              }`}
            />
          ))}
        </div>

        {/* Accordion */}
        <div className="flex flex-col gap-4">
          {steps.map((step, index) => {
            const isActive = activeStep === index;

            return (
              <div
                key={step.title}
                className={`overflow-hidden rounded-xl border shadow-md transition-colors duration-300 ${
                  isActive
                    ? "border-blue-500 bg-blue-700"
                    : "border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-900"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setActiveStep(index)}
                  aria-expanded={isActive}
                  className="flex w-full cursor-pointer items-center gap-4 px-5 py-4 text-left"
                >
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-secondary text-sm font-bold italic ${
                      isActive
                        ? "bg-white text-blue-500"
                        : "bg-cyan-500 text-white"
                    }`}
                  >
                    {index + 1}
                  </span>

                  <span
                    className={`font-secondary text-lg font-semibold ${
                      isActive
                        ? "text-white"
                        : "text-gray-900 dark:text-white"
                    }`}
                  >
                    {step.title}
                  </span>
                </button>

                <div
                  className={`grid transition-all duration-300 ${
                    isActive
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p
                      className={`px-5 pb-5 pl-[4.75rem] leading-relaxed ${
                        isActive
                          ? "text-blue-50"
                          : "text-gray-500 dark:text-gray-400"
                      }`}
                    >
                      {step.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>

      {/* Final CTA Section */}
     <section className="mx-auto flex w-[95%] flex-col items-center gap-6 rounded-2xl bg-gray-200 bg-no-repeat px-6 py-12 text-center dark:bg-gray-900 md:w-[92%] md:rounded-3xl md:px-10 md:py-16 mb-8">
        <h2 className="max-w-2xl font-secondary text-2xl font-bold leading-tight text-neutral-900 dark:text-white md:text-4xl">
          Ready to close skill gaps and accelerate junior productivity?
        </h2>

        <div className="mx-auto flex max-w-3xl flex-col items-center gap-6">
          <p className="text-base leading-relaxed text-gray-500 dark:text-gray-400 md:text-lg">
            Give your developers hands-on projects with an AI code review on
            every solution they submit, and watch their progress from your
            team dashboard.
          </p>

          <Button
            href="/Frontend-Mentor-clone/register"
            className="w-fit rounded-full  px-5 py-3 text-center font-secondary text-base font-bold italic uppercase tracking-wider transition-colors"
          >
            Create a team account
          </Button>
        </div>
      </section>
</>
  );
}

export default HowItWorks;
