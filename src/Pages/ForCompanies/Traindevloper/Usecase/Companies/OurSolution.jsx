
import { CircleCheck } from "lucide-react";

const solutions = [
  {
    image: "https://teams.frontendmentor.io/_next/image?url=%2Fimages%2Fcompanies-1.webp&w=3840&q=75",
    imageAlt: "Developers working on real-world coding projects",
    title: "Faster onboarding with hands-on experience",
    points: [
      {
        heading: "Jump right in:",
        description:
          "New hires start working on real-world projects immediately, practicing with your tech stack and workflows so they fit into the team quickly.",
      },
      {
        heading: "AI code reviews:",
        description:
          "Every solution gets instant, detailed feedback identifying issues and teaching best practices. Juniors learn faster while senior engineers save hours on manual reviews.",
      },
      {
        heading: "Learning by doing:",
        description:
          "Practical projects help new developers pick up company norms quickly while reinforcing best practices through authentic workflows.",
      },
    ],
  },
  {
    image: "https://teams.frontendmentor.io/_next/image?url=%2Fimages%2Fcompanies-2.webp&w=3840&q=75",
    imageAlt: "Developers improving their coding skills",
    title: "Level up skills across the team",
    points: [
      {
        heading: "Ongoing skill refinement:",
        description:
          "Spot skill gaps in each developer’s AI code reviews, then assign targeted practice from over 130 projects.",
      },
      {
        heading: "Visibility for development plans:",
        description:
          "Follow activity, open each developer’s profile, and read their AI code reviews from your team dashboard. It gives you an objective basis for each developer’s skill development plan.",
      },
      {
        heading: "Learn AI-assisted workflows:",
        description:
          "Juniors practice using AI coding tools safely before applying them to production code, building competence with modern development practices.",
      },
    ],
  },
];

function OurSolution() {
  return (
    <section className="w-full bg-white px-5 py-12 transition-colors duration-300 dark:bg-gray-900 sm:py-16">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8">

        {/* SECTION HEADING */}
        <div className="flex flex-col items-start gap-5 sm:items-center">

          <span className="text-lg font-bold uppercase tracking-widest text-blue-500">
            Our solution
          </span>

          <h2 className="max-w-[25ch] font-secondary text-3xl leading-tight text-gray-900 dark:text-white sm:text-center sm:text-4xl lg:text-5xl">
            Real projects, real learning
          </h2>

        </div>

        {/* SOLUTION CONTENT */}
        <div className="flex flex-col gap-10 sm:gap-12 mt-16">

          {solutions.map((solution, index) => (
            <div
              key={solution.title}
              className={`flex w-full flex-col gap-7 lg:items-center ${
                index === 0 ? "lg:flex-row-reverse" : "lg:flex-row"
              }`}
            >

              {/* IMAGE */}
              <div className="w-full lg:w-1/2">
                <img
                  src={solution.image}
                  alt={solution.imageAlt}
                  loading="lazy"
                  className="h-auto w-full object-contain"
                />
              </div>

              {/* TEXT CONTENT */}
              <div className="flex w-full flex-col gap-6 lg:w-1/2">

                <h3 className="font-secondary text-5xl leading-tight text-gray-900 dark:text-white sm:text-2xl">
                  {solution.title}
                </h3>

                <ul className="flex list-none flex-col gap-4">

                  {solution.points.map((point) => (
                    <li
                      key={point.heading}
                      className="flex items-start gap-3"
                    >

                      <CircleCheck
                        size={20}
                        className="mt-1 shrink-0 text-blue-500"
                        aria-hidden="true"
                      />

                      <span className="text-base leading-relaxed sm:text-lg">
                        <span className="font-semibold text-xl text-blue-500">
                          {point.heading}
                        </span>{" "}
                        <span className="text-neutral-500 text-xl dark:text-gray-400">
                          {point.description}
                        </span>
                      </span>

                    </li>
                  ))}

                </ul>

              </div>

            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default OurSolution;
