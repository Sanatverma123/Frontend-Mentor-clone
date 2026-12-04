
import { CircleCheck } from "lucide-react";

function AICodeReviews() {
  const learnerFeatures = [
    {
      title: "Follow the latest activity:",
      description:
        "Your dashboard shows your team’s latest activity at a glance: solutions submitted, feedback given, learning paths started, and badges earned.",
    },
    {
      title: "Open any learner’s profile:",
      description:
        "See each learner’s progress, the difficulty levels they’ve reached, and every solution they’ve submitted, all in one view.",
    },
    {
      title: "Read the AI code review on their work:",
      description:
        "Click through to a solution to read its AI code review and see what a learner has mastered and where they need support.",
    },
    {
      title: "Assign what comes next:",
      description:
        "Set challenges and learning paths that target each learner’s gaps, and follow their assignments through to completion.",
    },
  ];

  return (
    <>
      {/* AI Code Reviews Section */}
      <section className="w-full bg-white py-16 dark:bg-gray-900 md:py-24">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-8 px-5 md:flex-row md:gap-12 lg:px-8">
          <div className="w-full md:w-1/2">
            <img
              src="https://teams.frontendmentor.io/_next/image?url=%2Fimages%2Fhome-ai-review-score.webp&w=1920&q=75"
              alt="AI code review report"
              loading="lazy"
              className="h-auto w-full object-contain"
            />
          </div>

          <div className="flex w-full flex-col gap-5 md:w-1/2">
            <h2 className="font-secondary text-3xl font-bold leading-tight text-gray-900 dark:text-white md:text-5xl">
              AI code reviews
            </h2>

            <div className="flex max-w-prose flex-col gap-6">
              <div className="flex flex-col gap-3">
                <h3 className="font-secondary text-xl font-semibold text-gray-900 dark:text-white">
                  Detailed feedback on every solution they submit
                </h3>

                <p className="text-base leading-relaxed text-gray-500 dark:text-gray-400 md:text-lg">
                  Every solution your team submits gets an AI code review with
                  line-level findings, scored against the brief’s requirements.
                  Reviews cover best practices, architecture, accessibility,
                  testing, file organization, commit quality, and README quality.
                </p>
              </div>

              <div className="flex flex-col gap-3">
                <h3 className="font-secondary text-xl font-semibold text-gray-900 dark:text-white">
                  A safe place to learn AI-assisted development
                </h3>

                <p className="text-base leading-relaxed text-gray-500 dark:text-gray-400 md:text-lg">
                  Learners can practice with AI coding tools in a risk-free
                  environment, building the judgment to use them well before
                  applying them to production code.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Learner Dashboard Section */}
      <section className="w-full bg-gray-50 py-16 dark:bg-gray-900 md:py-24">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-8 px-5 md:flex-row md:gap-12 lg:px-8">

          {/* Left Content */}
          <div className="flex w-full flex-col gap-5 md:w-1/2">
            <h2 className="font-secondary text-3xl font-bold leading-tight text-gray-900 dark:text-white md:text-5xl">
              See exactly where every learner stands
            </h2>

            <div className="flex max-w-prose flex-col gap-5">
              <p className="font-secondary text-xl text-gray-800 dark:text-gray-200">
                Everything your team is working on, in one place
              </p>

              <ul className="flex list-none flex-col gap-5 p-0">
                {learnerFeatures.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CircleCheck
                      size={21}
                      className="mt-1 shrink-0 text-blue-500"
                    />

                    <div className="flex flex-col gap-1 text-base leading-relaxed md:text-lg">
                      <span className="font-semibold text-blue-500">
                        {feature.title}
                      </span>

                      <span className="text-gray-500 dark:text-gray-400">
                        {feature.description}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Image */}
          <div className="w-full md:w-1/2">
            <img
              src="https://teams.frontendmentor.io/_next/image?url=%2Fimages%2Fhome-team-dashboard.webp&w=3840&q=75"
              alt="Manager dashboard showing team activity and learner progress"
              loading="lazy"
              className="h-auto w-full object-contain"
            />
          </div>

        </div>
      </section>
    </>
  );
}

export default AICodeReviews;
