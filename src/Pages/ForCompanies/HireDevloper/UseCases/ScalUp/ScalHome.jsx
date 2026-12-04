
import Button from "../../../../../component/Button";
import FooterForCompanies from "../../Hero/FooterForCompanies";
import HiringNavbar from "../../Hero/HiringNavbar";
import Agencies from "../Recruit/Agencies";
import WhyRecruitment from "../Recruit/WhyRecruitment";

function ScalHome() {
  return (
    <>
      <HiringNavbar />

      {/* Hero Section */}
      <section className="isolate relative flex w-full flex-col items-center gap-5 overflow-hidden px-5 pt-12 pb-12 text-center sm:pt-16">

        <h1 className="max-w-[28ch] font-secondary text-3xl font-bold leading-tight text-blue-500 sm:text-5xl">
          Scale your team with proven, global early-career talent
        </h1>

        <p className="max-w-prose text-lg leading-relaxed text-neutral-500 dark:text-neutral-400">
          Connect with a global community of talented, self-driven front-end
          and full-stack developers who are ready to help your company keep
          growing at pace.
        </p>

        <Button
          to="/register"
          className="mb-4 inline-flex w-fit items-center justify-center rounded-full px-5 py-3 text-center text-base font-bold italic uppercase tracking-wider transition-colors"
        >
          Start your free trial
        </Button>

      </section>

      {/* Why Choose Us */}
      <WhyRecruitment />

      {/* How It Works and FAQ */}
      <Agencies />

      {/* Footer */}
      <FooterForCompanies />
    </>
  );
}

export default ScalHome;
