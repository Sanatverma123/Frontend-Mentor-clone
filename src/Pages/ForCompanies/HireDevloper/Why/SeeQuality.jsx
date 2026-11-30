
import { useRef } from "react";
import {
  MapPin,
  BriefcaseBusiness,
  CircleDollarSign,
  BadgeCheck,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

function SeeQuality() {
  const sliderRef = useRef(null);

  const developers = [
    {
      name: "Henry W.",
      image: "talent-profile-1.webp",
      location: "United Kingdom",
      experience: "0 years experience",
      salary: "~$30,000/year",
      projects: "32 projects completed",
      skills: [
        "HTML",
        "CSS",
        "JavaScript",
        "React",
        "Next.js",
        "MongoDB",
        "Sass",
        "Tailwind CSS",
        "Redux Toolkit",
        "Framer Motion",
        "Vite",
      ],
      project:
        "A full-stack markdown editor web app built Next.js, Tailwind CSS, and MongoDB.",
    },
    {
      name: "Ngozi U.",
      image: "talent-profile-2.webp",
      location: "Nigeria",
      experience: "0 years experience",
      salary: "~$30,000/year",
      projects: "51 projects completed",
      skills: [
        "HTML",
        "CSS",
        "JavaScript",
        "TypeScript",
        "React",
        "Next.js",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Tailwind CSS",
        "Styled-components",
        "Redux Toolkit",
        "Framer Motion",
      ],
      project:
        "A full-stack, multi-page product feedback web app built using React, TypeScript, Node.js, and MongoDB.",
    },
    {
      name: "Jackson R.",
      image: "talent-profile-3.webp",
      location: "United States",
      experience: "3+ years experience",
      salary: "~$50,000/year",
      projects: "33 projects completed",
      skills: ["HTML", "CSS", "JavaScript", "React", "Sass", "Accessibility"],
      project:
        "A multi-page coffee subscription site built with React and Sass, focusing on accessibility.",
    },
    {
      name: "Oksana P.",
      image: "talent-profile-4.webp",
      location: "Ukraine",
      experience: "0 years experience",
      salary: "~$20,000/year",
      projects: "16 projects completed",
      skills: [
        "HTML",
        "CSS",
        "JavaScript",
        "React",
        "Next.js",
        "TypeScript",
        "Sass",
        "Tailwind CSS",
        "Framer Motion",
        "GSAP",
        "Webpack",
      ],
      project:
        "A multi-page website built using Next.js, TypeScript, and Tailwind.",
    },
  ];

  const scrollSlider = (direction) => {
    if (!sliderRef.current) return;

    const scrollAmount = sliderRef.current.clientWidth * 0.8;

    sliderRef.current.scrollBy({
      left: direction === "next" ? scrollAmount : -scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <section className="w-full px-16 py-12 flex flex-col gap-8">
      {/* Heading */}
      <div className="flex flex-col gap-5 items-center text-center">
        <h2 className="font-secondary text-3xl md:text-5xl leading-tight text-gray-900 dark:text-white">
          See the quality for yourself
        </h2>

        <p className="text-lg text-neutral-500 dark:text-gray-400">
          Get a glimpse of the caliber of talent we have in our community.
        </p>
      </div>

      {/* Developer Cards Slider */}
      <div className="flex flex-col gap-6">
        <div
          ref={sliderRef}
          className="flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {developers.map((developer, index) => (
            <div
              key={developer.name}
              className="flex-shrink-0 w-[80%] md:w-[calc(50%-10px)] lg:w-[calc(33.333%-14px)] snap-start"
            >
              {/* Card */}
              <div className="border border-neutral-200 dark:border-gray-700 rounded-2xl w-full bg-neutral-50 dark:bg-gray-800 overflow-hidden h-full">
                {/* Card Header */}
                <div className="h-20 bg-gradient-to-r from-transparent to-slate-200 dark:to-slate-700" />

                <div className="flex flex-col gap-4 pb-5 px-5">
                  {/* Profile */}
                  <div className="flex flex-col gap-2">
                    <div className="bg-white dark:bg-gray-700 flex-shrink-0 rounded-full relative shadow-inner w-20 h-20 -mt-10">
                      <img
                        src={`https://hiring.frontendmentor.io/_next/image?url=%2Fstatic%2F${developer.image}&w=256&q=75`}
                        alt={`${developer.name} profile`}
                        className="aspect-square h-full object-cover rounded-full w-full"
                      />
                    </div>

                    <span className="font-secondary text-xl text-gray-900 dark:text-white">
                      {developer.name}
                    </span>
                  </div>

                  {/* Details */}
                  <ul className="flex flex-col gap-4 list-none p-0">
                    <li className="flex gap-3 items-start">
                      <MapPin
                        size={19}
                        className="mt-1 text-neutral-500 shrink-0"
                      />
                      <span className="text-gray-800 dark:text-gray-300">
                        {developer.location}
                      </span>
                    </li>

                    <li className="flex gap-3 items-start">
                      <BriefcaseBusiness
                        size={19}
                        className="mt-1 text-neutral-500 shrink-0"
                      />
                      <span className="text-gray-800 dark:text-gray-300">
                        {developer.experience}
                      </span>
                    </li>

                    <li className="flex gap-3 items-start">
                      <CircleDollarSign
                        size={19}
                        className="mt-1 text-neutral-500 shrink-0"
                      />
                      <span className="text-gray-800 dark:text-gray-300">
                        {developer.salary}
                      </span>
                    </li>

                    <li className="flex gap-3 items-start">
                      <BadgeCheck
                        size={19}
                        className="mt-1 text-neutral-500 shrink-0"
                      />
                      <span className="text-gray-800 dark:text-gray-300">
                        {developer.projects}
                      </span>
                    </li>
                  </ul>

                  {/* Skills */}
                  <div className="flex flex-col gap-2">
                    <span className="text-neutral-500 uppercase text-sm">
                      Skills
                    </span>

                    <div className="flex flex-wrap gap-2">
                      {developer.skills.map((skill) => (
                        <span
                          key={skill}
                          className="font-secondary px-2 py-1 rounded-full text-center text-sm tracking-wider w-max leading-none bg-white dark:bg-gray-700 border border-neutral-200 dark:border-gray-600 text-gray-900 dark:text-gray-200"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Featured Project */}
                  <div className="flex flex-col gap-2">
                    <span className="text-neutral-500 uppercase text-sm">
                      Featured project
                    </span>

                    <p className="text-gray-800 dark:text-gray-300 leading-relaxed">
                      {developer.project}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Slider Controls + Note */}
        <div className="flex flex-col gap-5 items-center justify-between md:flex-row-reverse md:text-start">
          {/* Buttons */}
          <div className="flex gap-5">
            <button
              onClick={() => scrollSlider("prev")}
              aria-label="Previous developers"
              className="text-gray-900 dark:text-white hover:text-blue-500 transition-colors"
            >
              <ChevronLeft size={28} />
            </button>

            <button
              onClick={() => scrollSlider("next")}
              aria-label="Next developers"
              className="text-gray-900 dark:text-white hover:text-blue-500 transition-colors"
            >
              <ChevronRight size={28} />
            </button>
          </div>

          {/* Note */}
          <p className="italic text-neutral-500 dark:text-gray-400 md:max-w-[40ch] text-center md:text-left">
            *These profiles represent the real talent you’ll find within the
            Frontend Mentor community.
          </p>
        </div>
      </div>
    </section>
  );
}

export default SeeQuality;
