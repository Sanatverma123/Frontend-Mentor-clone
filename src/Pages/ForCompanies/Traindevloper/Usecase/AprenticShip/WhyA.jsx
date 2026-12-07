
import {
  FolderOpen,
  Bot,
  Users,
  Megaphone,
  CircleCheck,
} from "lucide-react";

const benefits = [
  {
    title: "Extensive project library",
    icon: FolderOpen,
    features: [
      {
        heading: "Realistic tasks",
        description:
          "From simple components to more complex apps, these challenges mirror what interns will face on the job.",
      },
      {
        heading: "Resources included",
        description:
          "Each project comes with a brief, design files, and style guides so interns can focus on building.",
      },
    ],
  },
  {
    title: "AI code reviews",
    icon: Bot,
    features: [
      {
        heading: "Instant code feedback",
        description:
          "Interns receive detailed feedback on every solution, accelerating skill development without mentor bottlenecks.",
      },
      {
        heading: "Reduce mentor workload",
        description:
          "AI reviews handle initial feedback, freeing mentors to focus on complex questions and career guidance instead of basic code reviews.",
      },
    ],
  },
  {
    title: "Simple team management",
    icon: Users,
    features: [
      {
        heading: "Quick onboarding",
        description:
          "Get all your interns to the team in one go, giving them instant access to every challenge.",
      },
      {
        heading: "Simple payment",
        description:
          "A single annual fee covers every intern, cutting out confusion and making budgets straightforward.",
      },
    ],
  },
  {
    title: "Show off your brand",
    icon: Megaphone,
    features: [
      {
        heading: "Highlight your company",
        description:
          "By listing your brand on the platform, you can stand out as a company that invests in intern development.",
      },
      {
        heading: "Attract driven candidates",
        description:
          "Prove your commitment to real hands-on intern training, drawing ambitious interns who value practical learning.",
      },
    ],
  },
];

function WhyCod() {
  return (
    <section className="bg-white px-5 py-10 transition-colors duration-300 dark:bg-gray-900">
      <div className="mx-auto flex max-w-7xl flex-col gap-8">

        {/* HEADING */}
        <h2 className="font-secondary text-5xl max-w-[30ch] text-center lg:ml-40 leading-tight text-gray-900 dark:text-white tablet:max-w-[25ch] tablet:text-center tablet:text-5xl tablet:mx-auto">
         Why apprenticeship programs trust Frontend Mentor for Teams
        </h2>

        {/* BENEFIT CARDS */}
        <ul className="grid grid-cols-1 lg:grid-cols-2 gap-5 desktop:grid-cols-2">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;

            return (
              <li
                key={benefit.title}
                className="relative isolate flex w-full flex-col gap-6 rounded-2xl border border-neutral-200 bg-gray-100 p-5 transition-colors duration-300 dark:border-gray-700 dark:bg-gray-800"
              >
                {/* ICON */}
                <span className="flex aspect-square w-[4.5rem] items-center justify-center rounded-lg border border-blue-200 bg-blue-100 dark:border-blue-900 dark:bg-blue-950">
                  <Icon
                    size={28}
                    strokeWidth={2}
                    className="text-blue-800"
                    aria-hidden="true"
                  />
                </span>

                {/* CARD TITLE */}
                <h3 className="font-secondary text-xl text-gray-900 dark:text-white tablet:text-2xl">
                  {benefit.title}
                </h3>

                {/* FEATURES */}
                <ul className="flex list-none flex-col gap-5">
                  {benefit.features.map((feature) => (
                    <li
                      key={feature.heading}
                      className="flex items-start gap-3"
                    >
                      <CircleCheck
                        size={20}
                        strokeWidth={2}
                        className="mt-1 shrink-0 text-blue-500"
                        aria-hidden="true"
                      />

                      <span className="flex flex-col gap-2 text-lg">
                        <span className="font-semibold text-blue-700">
                          {feature.heading}
                        </span>

                        <span className="text-neutral-500 dark:text-gray-400">
                          {feature.description}
                        </span>
                      </span>
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export default WhyCod;
