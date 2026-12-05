
import { Link } from "react-router-dom";
import TrainFooter from "../TrainFooter";
import TrainNav from "../TrainNav";
import Button from "../../../../component/Button";

import Speed from "./Speed";
import Practice from "./Practice";
import Engage from "./Engage";
import Simplify from "./Simplify";
import Enhance from "./Enhance";
import Our from "./Our";
import CTAPage from "./CTAPage";

function WhyT() {
  return (
    <main className="flex min-h-screen w-full grow flex-col bg-white dark:bg-gray-900 transition-colors duration-300">
        <TrainNav />
    <section className="relative isolate w-full overflow-hidden px-5 py-16 md:py-24">

      {/* Content */}
      <div className="mx-auto flex max-w-7xl flex-col gap-5 md:items-center md:text-center">

        <h1 className="max-w-[22ch] font-secondary text-5xl font-bold leading-tight text-blue-800 md:text-5xl">
          Why choose Frontend Mentor for Teams?
        </h1>

        <p className="max-w-prose text-base leading-relaxed text-gray-500 dark:text-gray-400 md:text-lg">
          Close skill gaps and reduce time-to-productivity through hands-on
          practice. Frontend Mentor for Teams gives your developers real-world
          projects with an AI code review on every solution, and gives you a
          dashboard that shows exactly how each learner is progressing.
        </p>

        <Button
          to="/register"
          className="flex w-fit items-center justify-center rounded-full px-5 py-3 text-center font-secondary text-base font-bold italic uppercase tracking-wider transition-colors"
        >
          Create a team account
        </Button>

      </div>
    </section>
    <Speed />
    <Practice />
    <Engage />
    <Simplify />
    <Enhance />
    <Our />
    <CTAPage />
    <TrainFooter />
    </main>
  );
}

export default WhyT;
