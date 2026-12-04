import Button from "../../../../../component/Button";
import FooterForCompanies from "../../Hero/FooterForCompanies";
import HiringNavbar from "../../Hero/HiringNavbar";
import Agencies from "../Recruit/Agencies";
import WhyRecruitment from "../Recruit/WhyRecruitment";

function SmalBHome() {
  return (
    <main>
      <HiringNavbar />
      <section className="isolate relative flex w-full flex-col items-center gap-5 overflow-hidden px-5 pt-12 text-center sm:pt-16">
        {/* Heading */}
        <h1 className="max-w-[28ch] font-secondary text-3xl font-bold leading-tight text-blue-500 sm:text-5xl">
          Build a team of skilled developers without breaking the bank
        </h1>

        {/* Description */}
        <p className="max-w-prose text-lg leading-relaxed text-neutral-500 dark:text-neutral-400">
          Build a team of skilled developers without breaking the bank Connect
          with a worldwide community of passionate, early-career front-end and
          full-stack developers who are eager to help your small business
          grow—without straining your budget.
        </p>

        {/* CTA Button */}
        <Button
          to="/register"
          className="
          inline-flex w-fit items-center justify-center
          rounded-full 
          px-5 py-3 mb-12
          text-center text-base font-bold italic
          uppercase tracking-wider 
          transition-colors duration-300"
        >
          Start your free trial
        </Button>
        <WhyRecruitment />
        <Agencies />
      </section>
      <FooterForCompanies />
    </main>
  );
}

export default SmalBHome;
