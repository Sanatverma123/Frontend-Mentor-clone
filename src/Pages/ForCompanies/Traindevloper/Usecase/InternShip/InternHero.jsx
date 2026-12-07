
import Button from "../../../../../component/Button";
import { Users, Code, Scale } from "lucide-react";
import OurSolution from "../Companies/OurSolution";
import WhyCod from "./WhyCod";
import HowCod from "./HowCod"; 

const challenges = [
  {
    title: "Extended onboarding",
    description:
      "Interns need extensive support to contribute at any level, slowing down productivity. Managers feel interns are consuming too much time.",
    icon: Users,
  },
  {
    title: "Mixed experience levels",
    description:
      "Interns arrive with varying skill levels in programs and fundamentals, making it tough to ensure everyone hits the same baseline.",
    icon: Code,
  },
  {
    title: "Maintaining standards",
    description:
      "Ensuring code is consistent and teaching code quality isn't an easy task, especially with tight timelines and limited resources.",
    icon: Scale,
  },
];

function InternHero() {
  return (
    < main   className="technologies-page relative bg-gradient-to-br from-blue-50 via-white to-sky-50 dark:from-gray-950 dark:via-gray-900 dark:to-slate-900 min-h-screen">
      {/* HERO SECTION */}
      <section className="relative isolate overflow-hidden bg-white px-5 py-16 transition-colors duration-300 dark:bg-gray-900">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-5 text-center">

          {/* Heading */}
          <h1 className="max-w-[30ch] font-secondary text-3xl font-bold leading-tight text-blue-800 dark:text-blue-400 md:text-5xl">
            Give your interns real-world coding experience
          </h1>

          {/* Description */}
          <p className="max-w-prose text-base leading-relaxed text-gray-500 dark:text-gray-400 md:text-lg">
            Help your interns learn by doing. Frontend Mentor for Teams
            offers hands-on projects that show them what it's really like
            to build websites and apps on the job.
          </p>

          {/* CTA Button */}
          <Button
            to="/register"
            className="flex w-fit items-center justify-center rounded-full px-5 py-3 text-center font-secondary text-base font-bold italic uppercase tracking-wider text-white transition-colors"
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
           Getting interns up to speed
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
                  className="relative flex w-full flex-col gap-4 rounded-2xl border border-neutral-200 bg-white p-6 transition-colors duration-300 dark:border-gray-700 dark:bg-gray-950"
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
                  <h3 className="font-secondary text-2xl font-semibold leading-tight text-gray-900 dark:text-white">
                    {item.title}
                  </h3>

                  {/* Card Description */}
                  <p className="text-base leading-relaxed text-gray-500 dark:text-gray-400">
                    {item.description}
                  </p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
      <OurSolution />
        <WhyCod />
        <HowCod />
    </main>
  );
}

export default InternHero;
