import { Quote } from "lucide-react";

const testimonials = [
  {
    text: "Our junior developer uses Frontend Mentor as a 20% time project. It helps us upskill them with practical, real-life projects that are immediately applicable to their work",
    name: "Mathias Hansen",
    role: "Co-Founder & CTO, Geocodio",
    image:
      "https://teams.frontendmentor.io/_next/image?url=%2Fimages%2Fhome-avatar-mathias.webp&w=128&q=75",
  },
  {
    text: "I highly recommend Frontend Mentor. Skip the search for project ideas and dive into ready-made challenges that help you level up as a developer.",
    name: "Kevin Powell",
    role: "Web Developer & YouTuber",
    image:
      "https://teams.frontendmentor.io/_next/image?url=%2Fimages%2Fhome-avatar-kevin.webp&w=128&q=75",
  },
];

function TrainTestimonials() {
  return (

    <section className="w-full px-2 py-16">
          {/* Website Statistics */}
        <div className="w-full px-2 py-20">
          <ul className="mx-auto grid max-w-6xl grid-cols-1 gap-3 lg:ml-64 mobile:grid-cols-2 lg:grid-cols-4">
            <li className="flex flex-col gap-1">
              <span className="font-secondary text-3xl text-blue-800 dark:text-blue-500">
                1M+
              </span>
              <span className="text-lg text-black dark:text-gray-300">
                Developer community
              </span>
            </li>

            <li className="flex flex-col gap-1">
              <span className="font-secondary text-3xl text-blue-800 dark:text-blue-500">
                130+
              </span>
              <span className="text-lg text-black dark:text-gray-300">
                Real-world projects
              </span>
            </li>

            <li className="flex flex-col gap-1">
              <span className="font-secondary text-3xl text-blue-800 dark:text-blue-500">
                500K+
              </span>
              <span className="text-lg text-black dark:text-gray-300">
                Projects completed
              </span>
            </li>

            <li className="flex flex-col gap-1">
              <span className="font-secondary text-3xl text-blue-800 dark:text-blue-500">
                8
              </span>
              <span className="text-lg text-black dark:text-gray-300">
                Learning paths
              </span>
            </li>
          </ul>
        </div>
        {/* TESTIMONIALS */}
      <div className="mx-auto flex max-w-6xl flex-col gap-24 lg:flex-row">
        {testimonials.map((item, index) => (
          <div
            key={index}
            className="flex flex-1 flex-col items-center gap-6 rounded-2xl border border-neutral-200 bg-white p-5 shadow dark:border-gray-700 dark:bg-gray-800"
          >
            <p className="text-base leading-relaxed text-gray-700 dark:text-gray-200 lg:my-auto lg:text-lg">
              "{item.text}"
            </p>

            <div className="flex w-full flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="relative h-[50px] w-[50px] flex-shrink-0 overflow-hidden rounded-full shadow-inner">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full rounded-full object-cover"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <span className="font-bold text-blue-500">
                    {item.name}
                  </span>

                  <span className="text-sm text-neutral-500 dark:text-gray-400">
                    {item.role}
                  </span>
                </div>
              </div>

              <Quote
                size={56}
                strokeWidth={0}
                fill="currentColor"
                className="text-indigo-100"
                aria-hidden="true"
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default TrainTestimonials;