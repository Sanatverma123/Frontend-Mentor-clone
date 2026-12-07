import Button from "../../../../../component/Button";
import { Hourglass, BarChart3, FileCode } from "lucide-react";
import OurSolution from "./OurSolution";
import WhyCompanies from "./WhyCompanies";
import HowItWorks from "./HowItWorks";
const challenges = [
  {
    icon: Hourglass,
    title: "Long ramp-up for new hires",
    description:
      "It takes too long for new developers to become productive contributors. Juniors lack hands-on experience and need constant senior support.",
  },
  {
    icon: BarChart3,
    title: "Uneven skill levels",
    description:
      "Your team includes developers at varying skill levels. It's hard to bring everyone up to the same standard effectively and efficiently.",
  },
  {
    icon: FileCode,
    title: "Maintaining coding standards",
    description:
      "It's a real challenge ensuring consistent code quality across your team. Juniors struggle with best practices and workflow standards.",
  },
];

function CompHero() {
  return (
    <main   className="technologies-page relative bg-gradient-to-br from-blue-50 via-white to-sky-50 dark:from-gray-950 dark:via-gray-900 dark:to-slate-900 min-h-screen">
      {/* HERO SECTION */}
      <section className="relative isolate overflow-hidden bg-white px-5 py-16 transition-colors duration-300 dark:bg-gray-900 sm:py-20">
        <div className="mx-auto flex max-w-6xl flex-col items-center  gap-6 text-center">
          <h1 className="max-w-[30ch] text-3xl font-bold leading-tight text-blue-800 dark:text-blue-400 sm:text-4xl lg:text-5xl">
            Accelerate developer onboarding and skill growth
          </h1>

          <p className="max-w-3xl text-base leading-relaxed text-gray-500 dark:text-gray-400 sm:text-lg">
            Help your developers reach their full potential. Bring new hires up
            to speed with hands-on, real-world projects and an AI code review on
            every solution, and follow their progress from your team dashboard.
          </p>

          <Button
            to="/register"
            className="flex items-center justify-center rounded-full px-6 py-3 text-center text-base font-bold italic uppercase tracking-wider transition-all"
          >
            Create a team account
          </Button>
        </div>
      </section>

      {/* CHALLENGE SECTION */}
      <section className="bg-white px-5 py-10 transition-colors duration-300 dark:bg-gray-900">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-6 rounded-xl bg-gradient-to-b from-white to-slate-200 px-4 py-8 dark:from-gray-900 dark:to-gray-800">
          {/* Label */}
          <span className="text-xl font-extrabold uppercase tracking-widest text-blue-800 dark:text-blue-400">
            The challenge
          </span>

          {/* Heading */}
          <h2 className="text-center font-secondary text-3xl text-gray-900 dark:text-white sm:text-4xl lg:text-5xl">
            Onboarding and skill gaps
          </h2>

          {/* Subtitle */}
          <span className="text-center font-secondary text-lg font-semibold italic text-gray-800 dark:text-gray-300">
            Sound familiar?
          </span>

          {/* Challenge Cards */}
          <ul className="mt-3 flex w-full flex-col gap-6 lg:flex-row">
            {challenges.map((item) => {
              const Icon = item.icon;

              return (
                <li
                  key={item.title}
                  className="relative flex w-full flex-col gap-4 rounded-2xl border border-neutral-200 bg-white p-6 transition-colors duration-300 dark:border-gray-700 dark:bg-gray-900"
                >
                  {/* Icon */}
                  <span className="flex aspect-square w-[4.5rem] items-center justify-center rounded-lg bg-red-100 dark:bg-red-950">
                    <Icon
                      size={28}
                      strokeWidth={2}
                      className="text-red-500"
                      aria-hidden="true"
                    />
                  </span>

                  {/* Card Title */}
                  <h3 className="font-secondary text-3xl font-semibold leading-tight text-gray-900 dark:text-white">
                    {item.title}
                  </h3>

                  {/* Card Description */}
                  <p className="text-xl leading-relaxed text-gray-500 dark:text-gray-400">
                    {item.description}
                  </p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
      <OurSolution />
      <WhyCompanies />
      <HowItWorks />
    </main>
  );
}

export default CompHero;
