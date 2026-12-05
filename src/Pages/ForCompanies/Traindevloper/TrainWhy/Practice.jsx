
import { CircleCheck } from "lucide-react";

function Practice() {
  const features = [
    {
      title: "Technology-agnostic challenges:",
      description:
        "Practice in any framework or tech stack. Juniors upskill using your exact technologies and workflow patterns.",
    },
    {
      title: "Real-world workflows:",
      description:
        "Work from professional design files to code, just like in production. Authentic practice prepares juniors to make meaningful contributions.",
    },
    {
      title: "Assignments that fit each learner:",
      description:
        "Assign challenges and learning paths that match each learner’s level, and let them progress through increasingly complex projects at their own pace.",
    },
  ];

  return (
    <section className="w-full px-5 py-16 md:py-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-8">

        {/* Heading */}
        <h2 className="font-secondary text-3xl font-bold leading-tight text-gray-900 dark:text-white md:mx-auto md:max-w-[20ch] md:text-center md:text-5xl">
          Practice tailored to your team’s needs
        </h2>

        {/* Main Content */}
        <div className="flex flex-col gap-7 md:mx-auto md:max-w-3xl lg:max-w-none lg:flex-row lg:items-center">

          {/* Image */}
          <img
            src="https://teams.frontendmentor.io/_next/image?url=%2Fimages%2Fwhy-us-2.webp&w=3840&q=75"
            alt="Team practicing with tailored coding projects"
            loading="lazy"
            className="w-full rounded-2xl object-cover lg:w-1/2"
          />

          {/* Text Content */}
          <div className="flex flex-col gap-6 lg:w-1/2">

            <h3 className="font-secondary text-xl font-bold text-gray-900 dark:text-white md:text-2xl">
              Close the skill gaps in your team through deliberate practice
            </h3>

            {/* Features */}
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
                Match projects to skill levels at every stage. As juniors
                improve, assign increasingly complex projects that mirror
                your codebase challenges.
              </p>

            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

export default Practice;
