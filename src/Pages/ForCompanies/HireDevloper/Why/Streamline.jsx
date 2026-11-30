import { CircleCheck } from "lucide-react";

function Streamline() {
  return (
    <section className="w-full px-5 py-10 flex flex-col gap-8">

      {/* Heading */}
      <h2 className="font-secondary text-3xl md:text-5xl leading-tight text-center text-gray-900 dark:text-white">
        Streamline your hiring process
      </h2>

      {/* Responsive Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center max-w-7xl mx-auto w-full">

        {/* Left - Content */}
        <div className="flex flex-col gap-6 order-2 lg:order-1">

          {/* Subheading */}
          <h3 className="font-secondary text-xl md:text-2xl text-gray-900 dark:text-white">
            Find the right developers quickly
          </h3>

          {/* Description */}
          <p className="text-lg text-neutral-500 dark:text-gray-400">
            We know how time-consuming recruitment can be. That’s why we’ve
            built tools to simplify it:
          </p>

          {/* Features */}
          <ul className="flex flex-col gap-4 list-none p-0">

            {/* Powerful filters */}
            <li className="flex gap-3 items-start">
              <CircleCheck
                size={22}
                className="mt-1 shrink-0 text-blue-500"
              />

              <p className="text-lg text-neutral-500 dark:text-gray-400">
                <span className="font-semibold text-blue-500">
                  Powerful filters:
                </span>{" "}
                Search by skills, experience level, location, salary
                expectations, and more to find the right fit.
              </p>
            </li>

            {/* Detailed profiles */}
            <li className="flex gap-3 items-start">
              <CircleCheck
                size={22}
                className="mt-1 shrink-0 text-blue-500"
              />

              <p className="text-lg text-neutral-500 dark:text-gray-400">
                <span className="font-semibold text-blue-500">
                  Detailed profiles:
                </span>{" "}
                Assess candidates at a glance, viewing their portfolios
                and project highlights.
              </p>
            </li>

            {/* Direct messaging */}
            <li className="flex gap-3 items-start">
              <CircleCheck
                size={22}
                className="mt-1 shrink-0 text-blue-500"
              />

              <p className="text-lg text-neutral-500 dark:text-gray-400">
                <span className="font-semibold text-blue-500">
                  Direct messaging:
                </span>{" "}
                Reach out instantly to promising candidates, moving the
                hiring process along faster.
              </p>
            </li>

          </ul>

          {/* Why it matters */}
          <div className="border border-neutral-200 dark:border-gray-700 rounded-2xl w-full bg-blue-100 dark:bg-slate-800 flex flex-col gap-3 p-4">

            <h3 className="font-secondary text-lg text-blue-500">
              Why it matters
            </h3>

            <p className="text-gray-700 dark:text-gray-300">
              Shorten your hiring timeline and focus on the strongest
              candidates from the start.
            </p>

          </div>

        </div>

        {/* Right - Image */}
        <div className="w-full order-1 lg:order-2">
          <img
            src="https://hiring.frontendmentor.io/_next/image?url=%2Fstatic%2Fwhy-us-3.webp&w=1920&q=75"
            alt="Tools for streamlining the developer hiring process"
            className="w-full h-auto rounded-2xl object-cover"
          />
        </div>

      </div>
    </section>
  );
}

export default Streamline;