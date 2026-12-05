
import Button from "../../../../component/Button.jsx";

function CTAPage() {
  return (
    <main className=" bg-neutral-50 px-5 lg:mt-16 lg:mb-8 py-3 dark:bg-gray-800">
      <section
        className="mx-auto flex max-w-7xl flex-col items-center gap-6 rounded-lg bg-gray-200 bg-no-repeat px-5 py-12 text-center text-lg text-neutral-500 dark:bg-gray-900 md:py-16"
      >
        <h2 className="max-w-xl font-secondary text-2xl text-neutral-900 dark:text-white md:text-4xl">
          Ready to close skill gaps and accelerate junior productivity?
        </h2>

        <p className="max-w-prose text-lg text-neutral-600 dark:text-gray-400">
          Give your developers hands-on projects with an AI code review on
          every solution they submit, and watch their progress from your team
          dashboard.
        </p>

        <Button
          to="/register"
          className="flex w-fit items-center justify-center rounded-full  px-5 py-3 font-secondary text-base font-bold italic uppercase leading-none tracking-wider transition-colors"
        >
          Create a team account
        </Button>
      </section>
    </main>
  );
}

export default CTAPage;
