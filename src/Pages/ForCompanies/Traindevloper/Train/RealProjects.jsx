
function RealProjects() {
  return (
    <>
      {/* Section 1: Real Projects */}
      <section className="w-full px-5 py-16 md:py-24">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 md:flex-row md:items-center">

          {/* Left Content */}
          <div className="flex flex-col gap-5 md:w-1/2">
            <h2 className="font-secondary text-3xl leading-tight md:max-w-[25rem] md:text-5xl">
              Real projects for real growth
            </h2>

            <div className="flex max-w-prose flex-col gap-4">
              <p className="font-secondary text-2xl">
                The hands-on alternative to video training
              </p>

              <p className="text-xl leading-relaxed text-gray-700 dark:text-gray-400">
                Frontend Mentor for Teams is a project-based learning platform
                with 130+ real-world projects across five difficulty levels.
                Your developers can build to professional design files or take
                on a product challenge and make the design decisions themselves,
                all in whatever tech stack you use. Community feedback and an AI
                code review on every solution accelerate their growth while
                saving senior time.
              </p>
            </div>
          </div>

          {/* Right Image */}
          <div className="w-full md:w-1/2">
            <img
              src="https://teams.frontendmentor.io/_next/image?url=%2Fimages%2Fhome-real-projects.webp&w=3840&q=75"
              alt="Real-world developer projects"
              className="h-auto w-full object-contain"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* Section 2: What's Inside Our Projects */}
      <section className="w-full px-5 py-8 md:py-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-7 md:flex-row md:gap-8">

          {/* Left Content and Image */}
          <div className="flex flex-col gap-5 md:w-1/2">
            <div className="flex flex-col gap-5">
              <h2 className="font-secondary text-3xl leading-tight  md:max-w-[25rem] md:text-5xl">
                What's inside our projects?
              </h2>

              <div className="flex flex-col gap-4">
                <p className="font-secondary text-xl">
                  Everything juniors need to transition into mid-weight responsibilities
                </p>

                <p className="max-w-prose text-lg leading-relaxed text-gray-500 dark:text-gray-400">
                  We provide the closest experience possible to a professional
                  project. Our projects mirror real-world workflows to help
                  learners gain confidence and improve team velocity right away.
                </p>
              </div>
            </div>

            <img
              src="https://teams.frontendmentor.io/_next/image?url=%2Fimages%2Fhome-whats-inside.webp&w=3840&q=75"
              alt="What's included in Frontend Mentor projects"
              className="h-auto w-full object-contain"
              loading="lazy"
            />
          </div>

          {/* Right Feature Cards */}
          <div className="flex flex-col gap-6 md:w-1/2">
            <h3 className="font-secondary md:text-3xl">
              Our projects include:
            </h3>

            <ul className="flex flex-col gap-4 mt-4">

              <li className="rounded-2xl border border-neutral-200 bg-white p-5 text-xl text-gray-500 shadow dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300">
                <span className="font-semibold text-blue-500">
                  Instant project briefs:{" "}
                </span>
                Clear instructions that simulate real project handoffs with
                proper requirements, teaching learners to work from specifications.
              </li>

              <li className="rounded-2xl border border-neutral-200 bg-white p-5 text-xl text-gray-500 shadow dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300">
                <span className="font-semibold text-blue-500">
                  Professional design assets:{" "}
                </span>
                Every design challenge includes professional Figma files, so
                learners practice the same design-to-code workflow they'll use
                on the job.
              </li>

              <li className="rounded-2xl border border-neutral-200 bg-white p-5 text-xl text-gray-500 shadow dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300">
                <span className="font-semibold text-blue-500">
                  Comprehensive style guides:{" "}
                </span>
                Includes colors, typography, and assets. Developers can focus
                on building rather than guessing design decisions.
              </li>

              <li className="rounded-2xl border border-neutral-200 bg-white p-5 text-xl text-gray-700 shadow dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300">
                <span className="font-semibold text-blue-500">
                  AI code reviews:{" "}
                </span>
                Every solution your team submits gets an instant AI code
                review, helping learners spot issues, learn best practices,
                and improve with each project.
              </li>

            </ul>
          </div>
        </div>
      </section>
    </>
  );
}

export default RealProjects;
