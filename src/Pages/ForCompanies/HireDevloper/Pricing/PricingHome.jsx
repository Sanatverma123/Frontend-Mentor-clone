import HiringNavbar from "../Hero/HiringNavbar";
import Pricing from "./Pricing";
import FooterForCompanies from "../Hero/FooterForCompanies";
import FAQHome from "./FAQHome";

function PricingHome() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      {/* Navbar */}
      <HiringNavbar />

      {/* Main Page */}
      <main>

         <div className="bg-white dark:bg-slate-900 border-b border-t border-blue-200 px-4 sm:px-5">
        <div className="max-w-7xl mx-auto flex items-center">
          <span className="border-l border-r border-blue-100 dark:border-blue-800 flex items-center font-bold tracking-wider px-5 py-5 uppercase text-2xl dark:text-slate-100 sm:text-sm">
            Learning paths
          </span>
        </div>
      </div>
        {/* Pricing Hero */}
        <section className="w-full px-5 py-16 md:py-20">

          <div className="max-w-7xl mx-auto flex flex-col items-center gap-6 text-center">
            <h1 className="font-secondary text-xl sm:text-3xl md:text-5xl lg:text-6xl leading-tight max-w-none whitespace-nowrap text-blue-800 dark:text-white mt-32">
              Start discovering developers today
            </h1>

            <p className="text-lg md:text-xl text-black dark:text-gray-400 max-w-2xl leading-relaxed">
              Start a 14-day free trial with 10 message credits—no credit card
              required.
            </p>
          </div>
        </section>

        {/* Pricing Plans */}
        <Pricing />
        {/*FAQHome */}
        <FAQHome />
      </main>

      {/* Footer */}
      <FooterForCompanies />
    </div>
  );
}

export default PricingHome;
