
import { CircleCheck } from "lucide-react";

function Speed() {
  const features = [
    {
      title: "Project-based learning:",
      description:
        "Skip outdated tutorials. Build with over 130 real-world projects that mirror production workflows.",
    },
    {
      title: "AI code reviews:",
      description:
        "Every solution gets instant feedback that identifies issues and teaches best practices, without adding to senior engineers’ workload.",
    },
    {
      title: "Experience-driven development:",
      description:
        "Juniors practice real workflows in a safe environment, building confidence and skills for production code.",
    },
  ];

  return (
    <section className="w-full px-5 py-16 md:py-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-8">

        {/* Heading */}
        <h2 className="font-secondary text-3xl font-bold leading-tight text-gray-900 dark:text-white md:mx-auto md:max-w-[22ch] md:text-center md:text-5xl">
          Speed up skill development with realistic projects
        </h2>

        {/* Content */}
        <div className="flex flex-col gap-7 md:mx-auto md:max-w-3xl lg:max-w-none lg:flex-row-reverse lg:items-center">

          {/* Image */}
          <img
            src="https://teams.frontendmentor.io/_next/image?url=%2Fimages%2Fwhy-us-1.webp&w=3840&q=75"
            alt="Developers working on realistic coding projects"
            loading="lazy"
            className="w-full rounded-2xl object-cover lg:w-1/2"
          />

          {/* Text Content */}
          <div className="flex flex-col gap-6 lg:w-1/2">

            <h3 className="font-secondary text-xl font-bold text-gray-900 dark:text-white md:text-2xl">
              Real projects for real growth
            </h3>

            <ul className="flex list-none flex-col gap-5">
              {features.map((feature, index) => (
                <li key={index} className="flex gap-3">

                  <CircleCheck
                    size={22}
                    className="mt-1 shrink-0 text-blue-500"
                  />

                  <p className="text-base leading-relaxed text-neutral-500 dark:text-gray-400 md:text-lg">
                    <span className="font-semibold text-blue-500">
                      {feature.title}
                    </span>{" "}
                    {feature.description}
                  </p>

                </li>
              ))}
            </ul>

            {/* Why it matters */}
            <div className="relative isolate flex flex-col gap-3 overflow-hidden rounded-2xl border border-neutral-200 bg-blue-100 p-5 dark:border-gray-700 dark:bg-gray-800">

              <h3 className="font-secondary text-lg font-bold text-blue-600 dark:text-blue-400">
                Why it matters
              </h3>

              <p className="leading-relaxed text-gray-700 dark:text-gray-300">
                Hands-on practice beats passive video consumption. Juniors
                learn by doing, building muscle memory with authentic
                workflows.
              </p>

            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

export default Speed;
