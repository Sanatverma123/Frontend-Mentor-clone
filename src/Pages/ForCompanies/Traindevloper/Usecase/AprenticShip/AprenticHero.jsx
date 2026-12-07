
import { Link } from "react-router-dom";
import { Hourglass, Users, Scale } from "lucide-react";
import Button from "../../../../../component/Button";   
import OurS from "./OurS";
import WhyCod from "./WhyA";
import HowA from "./HowA";

const challenges = [
  {
    title: "Competing time demands",
    description:
      "Your apprentices train while trying to contribute daily, which slows things down for them. Managers feel apprentices are consuming too much time.",
    icon: Hourglass,
  },
  {
    title: "Different skill levels",
    description:
      "It's hard to keep everyone on the same page when their previous coding levels or tech skills vary so much.",
    icon: Users,
  },
  {
    title: "Consistent best practices",
    description:
      "Ensuring code is consistent and teaching code quality isn't an easy task, especially with tight timelines and limited resources.It's difficult to ensure apprentices are coding with best practices and meeting standards on the job.",
    icon: Scale,
  },
];

function AprentichHero() {
  return (
    <>.
    <section className="relative isolate overflow-hidden bg-white px-5 py-16 transition-colors duration-300 dark:bg-gray-900">

      {/* Hero Content */}
      <div className="mx-auto flex max-w-7xl flex-col gap-5 md:items-center md:text-center">

        {/* Heading */}
        <h1 className="max-w-[30ch] font-secondary text-5xl font-bold leading-tight text-blue-800 md:text-5xl">
          Help your apprentices build practical coding skills
        </h1>

        {/* Description */}
        <p className="max-w-prose text-xl leading-relaxed text-gray-500 dark:text-gray-400 md:text-lg">
          Ensure your apprentices become productive coders.
          Frontend Mentor for Teams offers hands-on projects that
          show them what it's really like to build websites and
          apps on the job.
        </p>

        {/* CTA Button */}
        <Button
          to="/register"
          className="flex w-fit items-center justify-center rounded-full  px-5 py-3 text-center font-secondary text-base font-bold italic uppercase tracking-wider text-white transition-colors"
        >
          Create a team account
        </Button>

      </div>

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
    </section>
    <OurS />
    <WhyCod />
    <HowA />
    </>
  );
}

export default AprentichHero;
