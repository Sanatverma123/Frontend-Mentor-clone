import HiringNavbar from "../../Hero/HiringNavbar";
import Button from "../../../../../component/Button";
import WhyRecruitment from "./WhyRecruitment";
import FooterForCompanies from "../../Hero/FooterForCompanies";
import Agencies from "./Agencies";

function Recruitment() {
  return (
    <main className="flex flex-col items-center gap-7 pb-6">
      <HiringNavbar />

      <section className="relative isolate flex w-full flex-col items-center gap-5 overflow-hidden px-5 pt-12 text-center tablet:gap-7 tablet:pt-16">

        {/* Heading */}
        <h1 className="mt-16 max-w-[28ch] font-secondary text-4xl font-bold leading-tight text-blue-800 sm:text-5xl">
          Fill your clients’ talent pipeline faster
        </h1>

        {/* Description */}
        <p className="max-w-prose text-lg leading-relaxed text-neutral-500">
          Access a worldwide pool of passionate, self-motivated, and highly
          skilled early-career front-end and full-stack developers ready to
          make an impact for your clients.
        </p>

        {/* CTA Button */}
        <Button
          to="/register"
          className="mb-12 inline-flex w-fit items-center justify-center px-5 py-3 text-center font-secondary text-base font-bold italic uppercase tracking-wider transition-colors"
        >
          Start your free trial
        </Button>

      </section>

      <WhyRecruitment />

      <Agencies />

      <FooterForCompanies />
    </main>
  );
}

export default Recruitment;