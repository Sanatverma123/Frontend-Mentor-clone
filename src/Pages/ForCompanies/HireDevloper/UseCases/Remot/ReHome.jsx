import Button from "../../../../../component/Button";
import FooterForCompanies from "../../Hero/FooterForCompanies";
import HiringNavbar from "../../Hero/HiringNavbar";
import Agencies from "../Recruit/Agencies";
import WhyRecruitment from "../Recruit/WhyRecruitment";

function ReHome() {
  return (
    <main>
      <HiringNavbar />
      <section className="isolate relative flex w-full flex-col items-center gap-5 overflow-hidden px-5 pt-12 text-center sm:pt-16">
        
        {/* Heading */}
        <h1 className="max-w-[28ch] font-secondary text-3xl font-bold leading-tight text-blue-500 sm:text-5xl">
          Build a remote team by tapping into a global pool of skilled
          developers
        </h1>

        {/* Description */}
        <p className="max-w-prose text-lg leading-relaxed text-neutral-500 dark:text-neutral-400">
          Access a worldwide pool of passionate, self-motivated, highly skilled
          front-end and full-stack developers ready to contribute to your remote
          team.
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

export default ReHome;
