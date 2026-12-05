
import {
  FolderOpen,
  Bot,
  Users,
  Megaphone,
  CircleCheck,
} from "lucide-react";

const features = [
  {
    icon: FolderOpen,
    title: "Extensive project library",
    points: [
      {
        heading: "130+ industry-standard projects",
        description:
          "From landing pages to complete web apps, pick projects that reflect what your team faces on the job.",
      },
      {
        heading: "All resources included",
        description:
          "Each project includes design assets, style files, and style guides so developers can focus on building.",
      },
    ],
  },
  {
    icon: Bot,
    title: "AI code reviews",
    points: [
      {
        heading: "Instant code feedback",
        description:
          "Developers receive detailed feedback on every solution, accelerating skill development without senior engineer bottlenecks.",
      },
      {
        heading: "Reduce manager workload",
        description:
          "AI code reviews handle the first pass of feedback and give you an objective read on each developer’s progress, without hours of manual review.",
      },
    ],
  },
  {
    icon: Users,
    title: "Simple team management",
    points: [
      {
        heading: "Smooth onboarding",
        description:
          "Quickly add new team members and grant them full Pro access to Frontend Mentor.",
      },
      {
        heading: "One straightforward invoice",
        description:
          "Simplify billing and budgeting with a single annual subscription covering your entire team.",
      },
    ],
  },
  {
    icon: Megaphone,
    title: "Show off your brand",
    points: [
      {
        heading: "Boost your company's presence",
        description:
          "Enhance company visibility by showcasing your brand wherever your team members appear on the platform.",
      },
      {
        heading: "Attract top talent",
        description:
          "Stand out in the community and draw skilled developers by demonstrating your commitment to growth.",
      },
    ],
  },
];

function WhyCompanies() {
  return (
    <section className="bg-white px-5 py-8 transition-colors duration-300 dark:bg-gray-900">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-6 sm:gap-8">

        {/* HEADING */}
        <h2 className="max-w-[25ch] text-center font-secondary text-3xl leading-tight text-gray-900 dark:text-white sm:text-4xl lg:text-5xl">
          Why companies choose Frontend Mentor for Teams
        </h2>

        {/* FEATURE CARDS */}
        <ul className="grid w-full grid-cols-1 gap-5 lg:grid-cols-2">

          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <li
                key={feature.title}
                className="isolate relative flex w-full flex-col gap-6 rounded-2xl border border-neutral-200 bg-gray-100 p-5 dark:border-gray-700 dark:bg-gray-800"
              >
                {/* ICON */}
                <span className="flex aspect-square w-[4.5rem] items-center justify-center rounded-lg border border-blue-200 bg-blue-100">
                  <Icon
                    size={28}
                    strokeWidth={1.8}
                    className="text-blue-500"
                    aria-hidden="true"
                  />
                </span>

                {/* CARD TITLE */}
                <h3 className="font-secondary text-xl text-gray-900 dark:text-white sm:text-2xl">
                  {feature.title}
                </h3>

                {/* CARD DETAILS */}
                <ul className="flex list-none flex-col gap-5">

                  {feature.points.map((point) => (
                    <li
                      key={point.heading}
                      className="flex items-start gap-3"
                    >
                      <CircleCheck
                        size={20}
                        className="mt-1 shrink-0 text-blue-500"
                        aria-hidden="true"
                      />

                      <span className="flex flex-col gap-2 text-base sm:text-lg">

                        <span className="font-semibold text-blue-500">
                          {point.heading}
                        </span>

                        <span className="text-neutral-500 dark:text-gray-400">
                          {point.description}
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

export default WhyCompanies;
