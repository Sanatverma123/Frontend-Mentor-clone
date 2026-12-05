
function Our() {
  return (
    <section className="w-full bg-white px-5 py-8 dark:bg-gray-950 md:px-8 md:py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-8">

        <div className="flex w-full flex-col gap-7 md:max-w-prose lg:max-w-none lg:flex-row-reverse lg:items-center">

          {/* Image */}
          <img
            src="https://teams.frontendmentor.io/_next/image?url=%2Fimages%2Fwhy-us-6.webp&w=3840&q=75"
            alt="Project-based learning experience"
            loading="lazy"
            className="w-full rounded-2xl object-cover lg:w-1/2"
          />

          {/* Content */}
          <div className="flex flex-col gap-6 lg:w-1/2">

            <h2 className="font-secondary max-w-[25ch] text-3xl leading-tight text-gray-900 dark:text-white md:text-5xl">
              Our approach to project-based learning makes us different
            </h2>

            <p className="text-lg leading-relaxed text-gray-500 dark:text-gray-400">
              Our hands-on approach builds production-ready skills through
              real workflows rather than video courses. Learners work from
              professional designs and briefs, make decisions, and learn from
              AI code reviews and the community. It mirrors real development,
              reducing time-to-productivity and accelerating their path to
              mid-weight roles.
            </p>

          </div>
        </div>
      </div>
    </section>
  );
}

export default Our;
