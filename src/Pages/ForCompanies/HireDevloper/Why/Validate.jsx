import { CircleCheck } from "lucide-react";

function Validate() {
  return (
    <section className="w-full px-5 py-10 flex flex-col gap-8">

      {/* Heading Center */}
      <h2 className="font-secondary text-3xl md:text-5xl leading-tight text-center text-gray-900 dark:text-white">
        Validate skills with real projects
      </h2>
            <div className="w-16 h-1 bg-blue-500 dark:bg-blue-800  rounded-full mx-auto mt-2"></div>
      {/* Responsive Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center max-w-7xl mx-auto w-full">

        {/* Left - Image */}
        <div className="w-full order-1">
          <img
            src="https://hiring.frontendmentor.io/_next/image?url=%2Fstatic%2Fwhy-us-2.webp&w=1920&q=75"
            alt="Validating developer skills through real projects"
            className="w-full h-auto rounded-2xl object-cover"
          />
        </div>

        {/* Right - Content */}
        <div className="flex flex-col gap-6 order-2">

          {/* Subheading */}
          <h3 className="font-secondary text-xl md:text-2xl text-gray-900 dark:text-white">
            Look beyond the resume
          </h3>

          {/* Description */}
          <p className="text-lg text-neutral-500 dark:text-gray-400">
            Evaluating new talent can feel like guesswork. We change that by
            giving you:
          </p>

          {/* Points */}
          <ul className="flex flex-col gap-4 list-none p-0">

            <li className="flex gap-3 items-start">
              <CircleCheck
                size={22}
                className="mt-1 shrink-0 text-blue-500"
              />

              <p className="text-lg text-neutral-500 dark:text-gray-400">
                <span className="font-semibold text-blue-500">
                  Full code access:
                </span>{" "}
                Dive into their code repositories to judge quality, structure,
                and problem-solving approaches.
              </p>
            </li>

            <li className="flex gap-3 items-start">
              <CircleCheck
                size={22}
                className="mt-1 shrink-0 text-blue-500"
              />

              <p className="text-lg text-neutral-500 dark:text-gray-400">
                <span className="font-semibold text-blue-500">
                  Design-to-build comparisons:
                </span>{" "}
                Our comparison slider shows exactly how candidates transform
                a given design file into a finished site.
              </p>
            </li>

          </ul>

          {/* Why it matters Card */}
          <div className="border border-neutral-200 dark:border-gray-700 rounded-2xl w-full bg-blue-100 dark:bg-slate-800 flex flex-col gap-3 p-4">

            <h3 className="font-secondary text-lg text-blue-500">
              Why it matters
            </h3>

            <p className="text-gray-700 dark:text-gray-300">
              Make confident hiring decisions supported by tangible proof
              of a candidate’s abilities.
            </p>

          </div>

        </div>
      </div>
    </section>
  );
}

export default Validate;