import { CircleCheck } from "lucide-react";

function OurS() {
  const solutions = [
    {
      title: "Hands-on from day one",
      image:
        "https://teams.frontendmentor.io/_next/image?url=%2Fimages%2Fcoding-schools-1.webp&w=3840&q=75",
      reverse: true,
      features: [
        {
          heading: "Jump right in:",
          text: "Apprentices begin with real-world challenges, practicing in your tech stack so they quickly feel more competent at what they're doing.",
        },
        {
          heading: "Learning by coding:",
          text: "Practical tasks help them grasp core concepts much faster than watching alone.",
        },
        {
          heading: "AI code reviews:",
          text: "Every solution gets instant, detailed feedback identifying issues and teaching best practices. Apprentices learn faster while mentors save hours on basic code reviews.",
        },
      ],
    },
    {
      title: "Steady progress throughout the apprenticeship",
      image:
        "https://teams.frontendmentor.io/_next/image?url=%2Fimages%2Fcoding-schools-2.webp&w=3840&q=75",
      reverse: false,
      features: [
        {
          heading: "Keep learning:",
          text: "With more than 130 projects available, apprentices can continue to challenge themselves and grow their skills.",
        },
        {
          heading: "Experiment safely:",
          text: "Let them try new frameworks or techniques in a low-stakes setting before moving to production code.",
        },
        {
          heading: "Progress you can see:",
          text: "Open each apprentice’s profile from your dashboard to see their solutions, read the AI code reviews on their work, and track demonstrable growth across the program.",
        },
      ],
    },
  ];

  return (
     <section className="bg-white px-5 py-12 transition-colors duration-300 dark:bg-gray-900">
      <div className="mx-auto flex max-w-7xl flex-col gap-8">

        {/* Heading */}
        <div className="flex flex-col gap-5 text-center tablet:items-center">
          <span className="font-bold tracking-widest uppercase text-lg text-blue-800">
            Our solution
          </span>

          <h2 className="font-secondary text-5xl text-center lg:ml-60 tablet:text-5xl leading-tight max-w-[25ch] tablet:text-center text-gray-900 dark:text-white">
            Real projects, real learning
          </h2>
        </div>
        {/* Solution Sections */}
        <div className="flex flex-col gap-8 tablet:max-w-prose tablet:mx-auto desktop:max-w-none">
          {solutions.map((solution, index) => (
            <div
              key={index}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-7 w-full items-center ${
                solution.reverse ? "lg:[&>img]:order-2" : ""
              }`}
            >
              {/* Image */}
              <img
                src={solution.image}
                alt={solution.title}
                loading="lazy"
                className="w-full h-auto object-cover rounded-xl"
              />

              {/* Content */}
              <div className="flex flex-col gap-6 w-full">
                <h3 className="font-secondary text-3xl tablet:text-2xl text-gray-900 dark:text-white">
                  {solution.title}
                </h3>

                <ul className="flex flex-col gap-4 list-none">
                  {solution.features.map((feature, i) => (
                    <li key={i} className="flex gap-3 items-start">
                      <CircleCheck
                        size={21}
                        className="mt-1 shrink-0 text-blue-700"
                      />

                      <span className="text-xl leading-relaxed">
                        <span className="font-semibold text-blue-700">
                          {feature.heading}
                        </span>{" "}
                        <span className="text-neutral-700 dark:text-gray-400">
                          {feature.text}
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

export default OurS;
