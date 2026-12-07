
import { CircleCheck } from "lucide-react";

const solutions = [
  {
    title: "Hands-on from day one",
    image: "/images/coding-schools-1.webp",
    reverse: true,
    features: [
      {
        heading: "Jump right in:",
        description:
          "Interns start with structured challenges in your tech stack to build confidence and learn your workflow fast.",
      },
      {
        heading: "AI code reviews:",
        description:
          "Every solution gets instant feedback identifying issues and teaching best practices. Interns learn faster while mentors save hours on basic code reviews.",
      },
      {
        heading: "Learn and build fast:",
        description:
          "Interns work with real-world workflows from the start, with community support to accelerate their growth.",
      },
    ],
  },
  {
    title: "Ongoing growth during the internship",
    image: "/images/coding-schools-2.webp",
    reverse: false,
    features: [
      {
        heading: "Keep developing skills:",
        description:
          "With over 130 projects available, interns can keep learning and moving up throughout the program.",
      },
      {
        heading: "Safe place to experiment:",
        description:
          "Let interns explore new tools and techniques risk-free while applying them to realistic workflows.",
      },
      {
        heading: "Progress you can see:",
        description:
          "Open each intern’s profile from your dashboard to see their solutions, read the AI code reviews on their work, and show demonstrable growth by the end of the program.",
      },
    ],
  },
];

function OurSo() {
  return (
    <section className="bg-white px-5 py-12 transition-colors duration-300 dark:bg-gray-950">
      <div className="mx-auto flex max-w-7xl flex-col gap-8">

        {/* SECTION HEADING */}
        <div className="flex flex-col items-start gap-5 tablet:items-center">

          <span className="font-bold font-primary text-lg uppercase tracking-widest text-blue-500">
            Our solution
          </span>

          <h2 className="max-w-[25ch] font-secondary text-3xl leading-tight text-gray-900 dark:text-white tablet:text-center tablet:text-5xl">
            Real projects, real learning
          </h2>
        </div>

        {/* SOLUTION CONTENT */}
        <div className="flex flex-col gap-10 tablet:mx-auto tablet:max-w-prose desktop:max-w-none">

          {solutions.map((solution) => (
            <div
              key={solution.title}
              className={`flex w-full flex-col gap-7 desktop:items-center ${
                solution.reverse
                  ? "desktop:flex-row-reverse"
                  : "desktop:flex-row"
              }`}
            >
              {/* IMAGE */}
              <img
                src={solution.image}
                alt={solution.title}
                className="h-auto w-full object-contain desktop:w-1/2"
                loading="lazy"
              />

              {/* TEXT CONTENT */}
              <div className="flex flex-col gap-6 desktop:w-1/2">

                <h3 className="font-secondary text-xl text-gray-900 dark:text-white tablet:text-2xl">
                  {solution.title}
                </h3>

                <ul className="flex list-none flex-col gap-4">
                  {solution.features.map((feature) => (
                    <li
                      key={feature.heading}
                      className="flex items-start gap-3"
                    >
                      {/* CHECK ICON */}
                      <CircleCheck
                        size={20}
                        strokeWidth={2}
                        className="mt-1 shrink-0 text-blue-500"
                        aria-hidden="true"
                      />

                      {/* FEATURE TEXT */}
                      <span className="block text-lg leading-relaxed">
                        <span className="font-semibold text-blue-500">
                          {feature.heading}
                        </span>{" "}
                        <span className="text-neutral-500 dark:text-gray-400">
                          {feature.description}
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

export default OurSo;
