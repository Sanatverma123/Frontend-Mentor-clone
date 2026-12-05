
import { Link } from "react-router-dom";

function CompHero() {
  return (
    <section className="isolate relative overflow-hidden px-5 py-16 sm:py-20 bg-white dark:bg-gray-900 transition-colors duration-300">

      {/* BACKGROUND PATTERNS */}
      <div
        className="absolute inset-0 -z-10 opacity-30 dark:opacity-10
        bg-[radial-gradient(circle_at_10%_15%,#60a5fa_2px,transparent_3px),radial-gradient(circle_at_90%_20%,#93c5fd_2px,transparent_3px),radial-gradient(circle_at_85%_85%,#60a5fa_2px,transparent_3px)] 
        bg-[length:35px_35px]"
      ></div>

      {/* CONTENT */}
      <div className="max-w-6xl mx-auto flex flex-col gap-6 items-center text-center">

        <h1 className="font-bold text-3xl sm:text-4xl lg:text-5xl leading-tight max-w-[30ch] text-blue-500">
          Accelerate developer onboarding and skill growth
        </h1>

        <p className="max-w-3xl text-base sm:text-lg leading-relaxed text-gray-500 dark:text-gray-400">
          Help your developers reach their full potential. Bring new hires up
          to speed with hands-on, real-world projects and an AI code review on
          every solution, and follow their progress from your team dashboard.
        </p>

        <Link
          to="/register"
          className="border border-rose-600 bg-rose-600 hover:bg-red-700 hover:border-red-700 text-white flex items-center justify-center px-6 py-3 text-center text-base font-bold italic tracking-wider transition-all rounded-full uppercase"
        >
          Create a team account
        </Link>

      </div>
    </section>
  );
}

export default CompHero;
