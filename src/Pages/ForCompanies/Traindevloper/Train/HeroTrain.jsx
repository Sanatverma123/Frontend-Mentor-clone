import Button from "../../../../component/Button";
 import TrainFooter from "../TrainFooter";
 import TrainNav from "../TrainNav";
import AICodeReviews from "./AICodeReviews";
import HowItWorks from "./HowItWorks";
import RealProjects from "./RealProjects";
import TrainTestimonials from "./TrainTestimonials";
import Whychoose from "./Whychoose";


function HeroTrain() {
  return (
    <main  className="technologies-page relative bg-gradient-to-br from-blue-50 via-white to-sky-50 dark:from-gray-950 dark:via-gray-900 dark:to-slate-900 min-h-screen">
       <TrainNav />
      <section className="relative isolate flex w-full flex-col items-center gap-5 overflow-hidden px-5 pt-12 pb-16 text-center bg-white dark:bg-gray-900 transition-colors duration-300 mt-16">
        {/* HEADING */}
        <h1 className="max-w-[30ch] font-secondary text-5xl sm:text-4xl lg:text-5xl font-bold leading-tight text-blue-800">
          Upskill your developers faster with hands-on, real-world practice
        </h1>

        {/* DESCRIPTION */}
        <p className="max-w-prose text-base sm:text-lg leading-relaxed text-gray-800 dark:text-gray-400">
          Close skill gaps with industry-standard projects your developers build
          in your exact tech stack, plus an AI code review on every solution
          they submit. See where each learner is strong, where they need
          support, and how they’re progressing.
        </p>

        {/* CTA BUTTON */}
        <Button
          to="/register"
          className="inline-flex w-fit items-center justify-center rounded-full  px-5 py-3 text-center font-secondary text-base font-bold italic uppercase tracking-wider transition-colors duration-300 "
        >
          Create a team account
        </Button>

        {/* Hero Dashboard Image */}
        <div className="relative mx-auto mt-20 w-full max-w-[1100px] px-4">
          <img
            src="https://teams.frontendmentor.io/images/home-hero.webp"
            alt="Frontend Mentor Teams dashboard preview"
            className="block h-auto w-full object-contain"
          />
        </div>

      
      </section>
* <TrainTestimonials />
      <RealProjects />
       <Whychoose />
       <AICodeReviews />
         <HowItWorks /> 

       <TrainFooter /> 
    </main>
  );
}

export default HeroTrain;
