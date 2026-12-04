
import {
  Layers,
  FolderOpen,
  Bot,
  Users,
  UserCog,
  Megaphone,
} from "lucide-react";

const benefits = [
  {
    icon: Layers,
    title: "Flexible tech stack",
    description:
      "Upskill your team in your exact tech stack and workflow. Our technology-agnostic challenges work with any framework or library, from React to Vue, vanilla JavaScript to full-stack applications.",
  },
  {
    icon: FolderOpen,
    title: "Extensive project library",
    description:
      "Choose from over 130 front-end and full-stack projects across five difficulty levels, covering design and product challenges. From landing pages to complete applications, there’s a next step for every learner.",
  },
  {
    icon: Bot,
    title: "AI code reviews",
    description:
      "Learners get an instant AI code review on every solution they submit. You can read each review too, giving you an objective view of strengths, weaknesses, and what to work on next.",
  },
  {
    icon: Users,
    title: "Community-driven support",
    description:
      "Your team gains access to our 1M+ developer community for peer learning and code reviews, so senior engineers can focus on high-impact mentorship.",
  },
  {
    icon: UserCog,
    title: "Simple team management",
    description:
      "Add and remove learners as your team changes, assign challenges and learning paths, and follow everyone’s activity from one dashboard. One annual invoice covers your whole team.",
  },
  {
    icon: Megaphone,
    title: "Team branding",
    description:
      "Promote your company throughout the Frontend Mentor community wherever your team members show up. Build your employer brand while your developers learn.",
  },
];

function Whychoose() {
  return (
    <section className="w-full px-5 py-16 md:py-24">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 md:gap-8 md:items-center">

        {/* Heading */}
        <h2 className="font-secondary text-3xl leading-tight md:max-w-[30ch] md:text-center md:text-5xl">
          Why choose Frontend Mentor for Teams?
        </h2>

        {/* Benefits Grid */}
        <ul className="grid w-full grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {benefits.map((item, index) => {
            const Icon = item.icon;

            return (
              <li
                key={index}
                className="isolate relative flex w-full flex-col gap-4 rounded-2xl border border-neutral-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800"
              >
                {/* Icon */}
                <span className="flex aspect-square w-[4.5rem] items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-950">
                  <Icon
                    size={28}
                    strokeWidth={1.8}
                    className="text-blue-500"
                  />
                </span>

                {/* Title */}
                <h3 className="font-secondary text-xl text-gray-900 dark:text-white">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="leading-relaxed text-gray-500 dark:text-gray-400">
                  {item.description}
                </p>
              </li>
            );
          })}
        </ul>

      </div>
    </section>
  );
}

export default Whychoose;
