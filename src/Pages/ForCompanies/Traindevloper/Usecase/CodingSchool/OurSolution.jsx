
import { CheckCircle } from "lucide-react";

const solutions = [
  {
    title: "Bring learning to life",
    image: "https://teams.frontendmentor.io/_next/image?url=%2Fimages%2Fcoding-schools-1.webp&w=3840&q=75",
    reverse: true,
    features: [
      {
        heading: "Ready-to-use curriculum",
        description:
          "Choose from over 130 projects spanning multiple skill levels. No need to spend time creating assignments from scratch.",
      },
      {
        heading: "AI code reviews",
        description:
          "Every solution gets instant, detailed feedback identifying issues and teaching best practices. Students learn faster while instructors save hours on manual code review.",
      },
      {
        heading: "Focus on coding skills",
        description:
          "All design resources are provided, so students can spend more time building.",
      },
    ],
  },
  {
    title: "Track and support student growth",
    image: "https://teams.frontendmentor.io/_next/image?url=%2Fimages%2Fcoding-schools-2.webp&w=3840&q=75",
    reverse: false,
    features: [
      {
        heading: "Clear progress insights",
        description:
          "Open each student’s profile to see their progress, solutions, and AI code reviews, and spot who needs support before they fall behind.",
      },
      {
        heading: "Instant feedback loops",
        description:
          "AI code reviews provide immediate guidance, helping students improve between instructor check-ins without waiting for manual feedback.",
      },
      {
        heading: "Community learning",
        description:
          "Students connect in a supportive network of mentors and peers for guidance and encouragement.",
      },
    ],
  },
  {
    title: "Prepare students for professional life",
    image: "https://teams.frontendmentor.io/_next/image?url=%2Fimages%2Fcoding-schools-3.webp&w=3840&q=75",
    reverse: true,
    features: [
      {
        heading: "Hands-on experience",
        description:
          "Help students turn theory into practice, solidifying their confidence and employability.",
      },
      {
        heading: "Learn AI-assisted workflows",
        description:
          "Students practice using AI tools in a safe environment, preparing them for modern development practices.",
      },
      {
        heading: "Impressive portfolios",
        description:
          "Students graduate with a collection of real-world projects they can share with potential employers.",
      },
    ],
  },
];

function OurSolution() {
  return (
    <section className="bg-white px-5 py-8 transition-colors duration-300 dark:bg-gray-900">
      <div className="mx-auto flex max-w-7xl flex-col gap-8">

        {/* Section Heading */}
        <div className="flex flex-col items-start gap-5 md:items-center">
          <span className="font-primary text-lg font-bold uppercase tracking-widest text-blue-500">
            Our solution
          </span>

          <h2 className="max-w-[25ch] font-secondary text-3xl leading-tight text-gray-900 dark:text-white md:text-center md:text-5xl">
            Real, industry-standard projects in your curriculum
          </h2>
        </div>

        {/* Solution Items */}
        <div className="mx-auto flex w-full flex-col gap-12 md:max-w-prose lg:max-w-none">
          {solutions.map((item) => (
            <div
              key={item.title}
              className={`flex w-full flex-col gap-7 lg:items-center ${
                item.reverse ? "lg:flex-row-reverse" : "lg:flex-row"
              }`}
            >
              {/* Image */}
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="w-full rounded-2xl object-cover lg:w-1/2"
              />

              {/* Content */}
              <div className="flex flex-col gap-6 lg:w-1/2">
                <h3 className="font-secondary text-xl text-gray-900 dark:text-white md:text-2xl">
                  {item.title}
                </h3>

                <ul className="flex list-none flex-col gap-4">
                  {item.features.map((feature) => (
                    <li
                      key={feature.heading}
                      className="flex items-start gap-3"
                    >
                      <CheckCircle
                        size={20}
                        className="mt-1 shrink-0 text-blue-500"
                      />

                      <span className="block text-lg">
                        <span className="font-semibold text-blue-500">
                          {feature.heading}:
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

export default OurSolution;
