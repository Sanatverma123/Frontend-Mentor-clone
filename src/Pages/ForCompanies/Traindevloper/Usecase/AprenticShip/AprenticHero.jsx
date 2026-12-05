
import { Link } from "react-router-dom";

function AprentichHero() {
  return (
    <section className="relative isolate overflow-hidden bg-white px-5 py-16 transition-colors duration-300 dark:bg-gray-900">

      {/* Hero Content */}
      <div className="mx-auto flex max-w-7xl flex-col gap-5 md:items-center md:text-center">

        {/* Heading */}
        <h1 className="max-w-[30ch] font-secondary text-3xl font-bold leading-tight text-blue-500 md:text-5xl">
          Help your apprentices build practical coding skills
        </h1>

        {/* Description */}
        <p className="max-w-prose text-base leading-relaxed text-gray-500 dark:text-gray-400 md:text-lg">
          Ensure your apprentices become productive coders.
          Frontend Mentor for Teams offers hands-on projects that
          show them what it's really like to build websites and
          apps on the job.
        </p>

        {/* CTA Button */}
        <Link
          to="/register"
          className="flex w-fit items-center justify-center rounded-full border border-rose-600 bg-rose-600 px-5 py-3 text-center font-secondary text-base font-bold italic uppercase tracking-wider text-white transition-colors hover:border-red-700 hover:bg-red-700"
        >
          Create a team account
        </Link>

      </div>
    </section>
  );
}

export default AprentichHero;
