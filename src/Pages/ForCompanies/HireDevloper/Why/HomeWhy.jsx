import HiringNavbar from "../Hero/HiringNavbar";
import AnimatedSection from "../../../../component/AnimatedSection";
import WhyUs from "./WhyUs";
import FooterForCompanies from "../Hero/FooterForCompanies";
import Access from "./Access";
import Validate from "./Validate";
import Streamline from "./Streamline";
import SoftSkills from "./SoftSkills";
import SelfMotivated from "./SelfMotivated";
import CostControl from "./CostControl";
import SeeQuality from "./SeeQuality";
import SuccessFAQ from "./SuccessFAQ";

const HomeWhy = () => {
  return (
    <div className="bg-gradient-to-br from-blue-50 via-white to-sky-50 dark:from-gray-950 dark:via-gray-900 dark:to-slate-900 transition-colors duration-300">
      <HiringNavbar />

      <AnimatedSection>
        <WhyUs />
      </AnimatedSection>
      <AnimatedSection>
        <Access />
      </AnimatedSection>

      <AnimatedSection>
        <Validate />
      </AnimatedSection>

      <AnimatedSection>
        <Streamline />
      </AnimatedSection>

      <AnimatedSection>
        <SoftSkills />
      </AnimatedSection>

      <AnimatedSection>
        <SelfMotivated />
      </AnimatedSection>

      <AnimatedSection>
        <CostControl />
      </AnimatedSection>
      <AnimatedSection>
        <SeeQuality />
      </AnimatedSection>
       <AnimatedSection>
       <SuccessFAQ />
      </AnimatedSection>

      {/* Hiring Page Footer */}
      <FooterForCompanies />
    </div>
  );
};

export default HomeWhy;
