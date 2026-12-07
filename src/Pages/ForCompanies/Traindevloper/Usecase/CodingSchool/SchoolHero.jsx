

import Button from "../../../../../component/Button";
import { Users, Code, TrendingDown } from "lucide-react";
import OurSolution from "./OurSolution";
import WhyCoding from "./WhyCoding";
import HowC from "./HowC";

const challenges = [
  {
    title: "Lack of practical projects",
    description:
      "Students learn theory but lack hands-on experience with real workflows and professional design assets",
    icon: Users,
  },
  {
    title: "Hard to track individual progress",
    description:
      "It's challenging to monitor individual students' growth or pinpoint where they may still be struggling.",
    icon: Code,
  },
  {
    title: "Preparing students for professional demands",
    description:
      "Students graduate without the practical experience employers value most.",
    icon: TrendingDown,
  },
];

function SchoolHero() {
  return (
    <main  className="technologies-page relative bg-gradient-to-br from-blue-50 via-white to-sky-50 dark:from-gray-950 dark:via-gray-900 dark:to-slate-900 min-h-screen">
      {/* HERO SECTION */}
      <section className="relative isolate overflow-hidden bg-white px-5 py-16 transition-colors duration-300 dark:bg-gray-900">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 md:items-center md:text-center">

          <h1 className="max-w-[30ch] font-secondary text-3xl font-bold leading-tight text-blue-800 md:text-5xl">
            Enhance your coding curriculum with industry-standard projects
          </h1>

          <p className="max-w-prose text-base leading-relaxed text-gray-500 dark:text-gray-400 md:text-lg">
            Help your students develop real-world coding skills through
            hands-on projects and support from a global community.
            Every solution they submit gets an AI code review, and you
            can follow each student’s progress from your dashboard.
          </p>

          <Button
            to="/register"
            className="flex w-fit items-center justify-center rounded-full px-5 py-3 text-center font-secondary text-base font-bold italic uppercase tracking-wider text-white transition-colors"
          >
            Create a team account
          </Button>
        </div>
      </section>

      {/* CHALLENGE SECTION */}
      <section className="bg-white px-5 py-8 dark:bg-gray-900">
        <div className="mx-auto flex w-full max-w-5xl flex-col items-center gap-5 rounded-xl bg-gradient-to-b from-white to-slate-200 dark:from-gray-800 dark:to-gray-700">

          <span className="mt-6 text-xl font-extrabold uppercase tracking-widest text-blue-800 dark:text-blue-400">
            The challenge
          </span>

          <h2 className="text-center font-secondary text-3xl text-gray-900 dark:text-white sm:text-4xl lg:text-5xl">
           Moving from theory to practice
          </h2>

          <span className="font-secondary text-lg font-semibold italic text-gray-800 dark:text-gray-300">
           Is your school facing issues like...
          </span>

          <ul className="mb-8 flex w-full flex-col gap-6 px-5 lg:flex-row">
            {challenges.map((item) => {
              const Icon = item.icon;

              return (
                <li
                  key={item.title}
                  className="relative isolate flex w-full flex-col gap-4 rounded-2xl border border-neutral-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-900"
                >
                  <span className="flex aspect-square w-[4.5rem] items-center justify-center rounded-lg bg-red-100 dark:bg-red-950">
                    <Icon
                      size={28}
                      strokeWidth={2}
                      className="text-red-500"
                      aria-hidden="true"
                    />
                  </span>

                  <h3 className="font-secondary text-2xl leading-tight text-gray-900 dark:text-white">
                    {item.title}
                  </h3>

                  <p className="text-xl text-gray-500 dark:text-gray-400">
                    {item.description}
                  </p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
      <OurSolution />
      <WhyCoding />
      <HowC />
    </main>
  );
}

export default SchoolHero;
