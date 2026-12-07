
import {
  FolderOpen,
  Bot,
  Users,
  Megaphone,
  CheckCircle,
} from "lucide-react";

const benefits = [
  {
    title: "Extensive project library",
    icon: FolderOpen,
    features: [
      {
        heading: "130+ industry-standard projects",
        description:
          "Choose from front-end and full-stack coding projects without needing to source or create materials.",
      },
      {
        heading: "Complete resources provided",
        description:
          "Each project includes design assets needed for start-to-finish completion.",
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
          "Students receive detailed feedback on every solution, accelerating learning without instructor bottlenecks.",
      },
      {
        heading: "Reduce instructor workload",
        description:
          "AI reviews handle initial feedback, freeing instructors to focus on complex questions and personalized mentoring.",
      },
    ],
  },
  {
    title: "Simple student management",
    icon: Users,
    features: [
      {
        heading: "Easy onboarding",
        description:
          "Add students to your team account with their email address or Frontend Mentor username and give them immediate access.",
      },
      {
        heading: "Streamlined billing",
        description:
          "Manage a simple annual invoice for your entire enrollment.",
      },
    ],
  },
  {
    title: "Show off your brand",
    icon: Megaphone,
    features: [
      {
        heading: "Promote your institution",
        description:
          "Showcase your school's logo wherever students engage on the platform.",
      },
      {
        heading: "Attract prospective students",
        description:
          "Demonstrate your commitment to practical, industry-relevant education.",
      },
    ],
  },
];

function WhyCoding() {
  return (
    <section className="bg-white px-5 py-8 transition-colors duration-300 dark:bg-gray-900">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 md:items-center md:gap-8">

        {/* Heading */}
        <h2 className="font-secondary text-3xl leading-tight text-gray-900 dark:text-white md:max-w-[25ch] md:text-center md:text-5xl">
          Why coding schools choose Frontend Mentor for Teams
        </h2>

        {/* Benefits Grid */}
        <ul className="grid w-full grid-cols-1 gap-5 lg:grid-cols-2">

          {benefits.map((item) => {
            const Icon = item.icon;

            return (
              <li
                key={item.title}
                className="relative isolate flex w-full flex-col gap-6 rounded-2xl border border-neutral-200 bg-gray-100 p-5 dark:border-gray-700 dark:bg-gray-800"
              >
                {/* Icon */}
                <span className="flex aspect-square w-[4.5rem] items-center justify-center rounded-lg border border-blue-200 bg-blue-100 dark:border-blue-900 dark:bg-blue-950">
                  <Icon
                    size={28}
                    strokeWidth={2}
                    className="text-blue-500"
                    aria-hidden="true"
                  />
                </span>

                {/* Card Heading */}
                <h3 className="font-secondary text-xl text-gray-900 dark:text-white md:text-2xl">
                  {item.title}
                </h3>

                {/* Features */}
                <ul className="flex list-none flex-col gap-5">
                  {item.features.map((feature) => (
                    <li
                      key={feature.heading}
                      className="flex items-start gap-3"
                    >
                      <CheckCircle
                        size={20}
                        className="mt-1 shrink-0 text-blue-500"
                        aria-hidden="true"
                      />

                      <span className="flex flex-col gap-2 text-lg">
                        <span className="font-semibold text-blue-500">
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

export default WhyCoding;
