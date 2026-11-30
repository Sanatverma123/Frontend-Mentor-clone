import { CircleCheck } from "lucide-react";

function SelfMotivated() {
  return (
    <section className="w-full px-5 py-10 flex flex-col gap-8">
      {/* Heading */}
      <h2 className="font-secondary text-3xl md:text-5xl leading-tight md:max-w-[25ch] text-center mx-auto text-gray-900 dark:text-white">
        Build a team of self-motivated individuals
      </h2>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center max-w-7xl mx-auto w-full">

        {/* Image */}
        <div className="w-full order-1 lg:order-2">
          <img
            src="https://hiring.frontendmentor.io/_next/image?url=%2Fstatic%2Fwhy-us-5.webp&w=1920&q=75"
            alt="Self-motivated developers working on projects"
            className="w-full h-auto rounded-2xl object-cover"
          />
        </div>

        {/* Text Content */}
        <div className="flex flex-col gap-6 order-2 lg:order-1">
          <h3 className="font-secondary text-xl md:text-2xl text-gray-900 dark:text-white">
            Hire people who take initiative
          </h3>

          <p className="text-lg text-neutral-500 dark:text-gray-400">
            Members of our community willingly invest in their growth. This
            self-starter mentality means they:
          </p>

          {/* Features */}
          <ul className="flex flex-col gap-4 list-none p-0">
            <li className="flex gap-3 items-start">
              <CircleCheck
                size={22}
                className="mt-1 shrink-0 text-blue-500"
              />

              <p className="text-lg text-neutral-500 dark:text-gray-400">
                <span className="font-semibold text-blue-500">
                  Embrace new challenges:
                </span>{" "}
                They're quick to pick up new tools and adapt to changes.
              </p>
            </li>

            <li className="flex gap-3 items-start">
              <CircleCheck
                size={22}
                className="mt-1 shrink-0 text-blue-500"
              />

              <p className="text-lg text-neutral-500 dark:text-gray-400">
                <span className="font-semibold text-blue-500">
                  Require less hand-holding:
                </span>{" "}
                Their experience working to real-world project briefs means you
                don't need to teach them the basics.
              </p>
            </li>
          </ul>

          {/* Why it matters */}
          <div className="border border-neutral-200 dark:border-gray-700 rounded-2xl w-full bg-blue-100 dark:bg-slate-800 flex flex-col gap-3 p-4">
            <h3 className="font-secondary text-lg text-blue-500">
              Why it matters
            </h3>

            <p className="text-gray-700 dark:text-gray-300">
              Discover early-career developers who require less hand-holding and
              can contribute from day one.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default SelfMotivated;