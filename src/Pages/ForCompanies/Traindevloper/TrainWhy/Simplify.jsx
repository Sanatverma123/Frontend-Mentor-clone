
import { CircleCheck } from "lucide-react";

function Simplify() {
  const features = [
    {
      title: "Easy team setup:",
      description:
        "Add your team in minutes and start on projects immediately. No complex onboarding required.",
    },
    {
      title: "Custom branding:",
      description:
        "Add company branding to your team and promote your employer brand throughout our community.",
    },
    {
      title: "Progress tracking:",
      description:
        "Follow your team’s activity from your dashboard, open each learner’s profile, and read the AI code reviews on their solutions to pinpoint true skill gaps.",
    },
  ];

  return (
    <section className="w-full px-5 py-16 md:py-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-8">

        {/* Heading */}
        <h2 className="font-secondary text-3xl font-bold leading-tight text-gray-900 dark:text-white md:text-center md:text-5xl">
          Simplify team management
        </h2>

        {/* Main Content */}
        <div className="flex flex-col gap-7 md:mx-auto md:max-w-3xl lg:max-w-none lg:flex-row lg:items-center">

          {/* Image */}
          <img
            src="https://teams.frontendmentor.io/_next/image?url=%2Fimages%2Fwhy-us-4.webp&w=3840&q=75"
            alt="Frontend Mentor team management dashboard"
            loading="lazy"
            className="w-full rounded-2xl object-cover lg:w-1/2"
          />

          {/* Text Content */}
          <div className="flex flex-col gap-6 lg:w-1/2">

            <h3 className="font-secondary text-xl font-bold text-gray-900 dark:text-white md:text-2xl">
              Tools designed with teams in mind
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
                Identify genuine skill gaps across your team and prioritize
                development efforts where they’ll have the most impact.
              </p>

            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

export default Simplify;
