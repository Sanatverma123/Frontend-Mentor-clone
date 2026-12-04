
import { CheckCircle2 } from "lucide-react";

const recruitmentFeatures = [
  {
    title: "A global pool of skilled developers",
    image:
      "https://hiring.frontendmentor.io/_next/image?url=%2Fstatic%2Fuse-cases-profiles-locations.webp&w=1920&q=75",
    reverse: true,
    points: [
      {
        title: "High-quality talent:",
        text: "Find early-career developers who’ve done the work and have the projects to prove it.",
      },
      {
        title: "Worldwide reach:",
        text: "Source candidates from across the globe to meet your clients’ regional and international needs.",
      },
    ],
    why: "Quickly broaden your reach and present clients with standout talent who fit their budget.",
  },
  {
    title: "See real skills in action",
    image:
      "https://hiring.frontendmentor.io/_next/image?url=%2Fstatic%2Fuse-cases-project-code.webp&w=1920&q=75",
    reverse: false,
    points: [
      {
        title: "No guesswork:",
        text: "Review actual projects and code repositories, giving you a clear view of each developer’s capabilities.",
      },
      {
        title: "Technical depth:",
        text: "Understand how candidates solve real-world problems so you can match them to the right roles.",
      },
    ],
    why: "Streamline your vetting process and ensure you’re putting forward genuinely qualified candidates.",
  },
  {
    title: "Identify passionate, self-motivated developers",
    image:
      "https://hiring.frontendmentor.io/_next/image?url=%2Fstatic%2Fuse-cases-activity.webp&w=1920&q=75",
    reverse: true,
    points: [
      {
        title: "Proactive learners:",
        text: "Our community focuses on self-directed learning and continuous improvement.",
      },
      {
        title: "Community engagement:",
        text: "Developers participating in peer reviews and discussions demonstrate strong communication and teamwork skills.",
      },
    ],
    why: "Present your clients with candidates who have the drive, passion, and skills to make an impact.",
  },
  {
    title: "Streamline your recruitment process",
    image:
      "https://hiring.frontendmentor.io/_next/image?url=%2Fstatic%2Fuse-cases-profile-messaging.webp&w=1920&q=75",
    reverse: false,
    points: [
      {
        title: "Candidate search:",
        text: "Easily find the right candidates by filtering for skills, experience, location, salary expectations, and more.",
      },
      {
        title: "Detailed profiles:",
        text: "Get a complete snapshot of each candidate’s portfolio, strengths, and experience at a glance.",
      },
      {
        title: "Direct messaging:",
        text: "Reach out to potential hires instantly—no more waiting on slow email exchanges.",
      },
    ],
    why: "Reduce time-to-hire, boost your productivity, and give your agency a clear edge in the market.",
  },
];

function WhyRecruitment() {
  return (
    <section className="w-full px-5 py-10 sm:px-8 sm:py-14 lg:px-10 lg:py-16">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 sm:gap-14">

        {/* Section Heading */}
        <h2 className="mx-auto max-w-[28ch] text-center font-secondary text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
          Why recruitment agencies choose Frontend Mentor for Hiring
        </h2>
             <div className="mx-auto mt-2 h-1 w-16 rounded-full bg-blue-500"></div>
        {/* Feature Grid */}
        <div className="flex flex-col gap-12 sm:gap-16 lg:gap-20">
          {recruitmentFeatures.map((feature, index) => (
            <div
              key={index}
              className="grid grid-cols-1 items-center gap-7 sm:gap-8 lg:grid-cols-2 lg:gap-10"
            >
              {/* Image */}
              <div
                className={`w-full overflow-hidden rounded-2xl ${
                  feature.reverse ? "lg:order-2" : "lg:order-1"
                }`}
              >
                <img
                  src={feature.image}
                  alt={feature.title}
                  loading="lazy"
                  className="block aspect-[873/750] w-full object-cover"
                />
              </div>

              {/* Content */}
              <div
                className={`flex w-full flex-col gap-6 ${
                  feature.reverse ? "lg:order-1" : "lg:order-2"
                }`}
              >
                <h3 className="font-secondary text-xl font-bold leading-snug sm:text-2xl">
                  {feature.title}
                </h3>

                {/* Points */}
                <ul className="flex list-none flex-col gap-4">
                  {feature.points.map((point, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2
                        size={21}
                        strokeWidth={2.5}
                        className="mt-1 shrink-0 text-blue-500"
                      />

                      <p className="text-base leading-relaxed sm:text-lg">
                        <span className="font-semibold text-blue-500">
                          {point.title}
                        </span>{" "}
                        <span className="text-neutral-500 dark:text-neutral-400">
                          {point.text}
                        </span>
                      </p>
                    </li>
                  ))}
                </ul>

                {/* Why it matters */}
                <div className="flex w-full flex-col gap-3 rounded-2xl border border-blue-200 bg-blue-100 p-4 sm:p-5 dark:border-blue-900 dark:bg-blue-950">
                  <h4 className="font-secondary text-lg font-bold text-blue-600 dark:text-blue-300">
                    Why it matters
                  </h4>

                  <p className="text-base leading-relaxed text-neutral-700 dark:text-neutral-300">
                    {feature.why}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhyRecruitment;
