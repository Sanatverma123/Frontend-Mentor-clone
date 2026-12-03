
import { useState } from "react";
import { Plus, Minus, CheckCircle2 } from "lucide-react";
import Button from "../../../../component/Button";

const steps = [
  {
    title: "Start your free trial",
    description:
      "Explore the platform and get to know our talent pool—no strings attached.",
    image:
      "https://hiring.frontendmentor.io/_next/image?url=%2Fstatic%2Fhow-it-works-1.webp&w=1200&q=75",
  },
  {
    title: "Use advanced filters",
    description:
      "Narrow your search by skills, experience, location, salary expectations, and more.",
    image:
      "https://hiring.frontendmentor.io/_next/image?url=%2Fstatic%2Fhow-it-works-2.webp&w=1200&q=75",
  },
  {
    title: "Review profiles",
    description:
      "Quickly assess each candidate’s abilities, portfolios, and background.",
    image:
      "https://hiring.frontendmentor.io/_next/image?url=%2Fstatic%2Fhow-it-works-3.webp&w=1200&q=75",
  },
  {
    title: "Connect directly",
    description:
      "Message candidates to arrange interviews and move the process along faster.",
    image:
      "https://hiring.frontendmentor.io/_next/image?url=%2Fstatic%2Fhow-it-works-4.webp&w=1200&q=75",
  },
  {
    title: "Hire confidently",
    description:
      "Hire developers who can make an immediate impact.",
    image:
      "https://hiring.frontendmentor.io/_next/image?url=%2Fstatic%2Fhow-it-works-5.webp&w=1200&q=75",
  },
];

const agencyFAQs = [
  {
    question: "How does Frontend Mentor ensure quality?",
    answer:
      "All candidates build real projects and undergo peer feedback, offering transparent evidence of both their hard and soft skills.",
  },
  {
    question: "Are there limits on how many hires I can make?",
    answer:
      "No. Our subscription model means you can place as many candidates as you need without any extra fees.",
  },
  {
    question: "Is help available if I need it?",
    answer:
      "Absolutely. Our support team is here to help you get the most out of the platform whenever you need assistance.",
  },
];

function Agencies() {
  const [activeStep, setActiveStep] = useState(0);
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="w-full">

      {/* HOW IT WORKS SECTION */}
      <section className="w-full px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-7 sm:gap-9 lg:grid-cols-2 lg:items-center lg:gap-10">

          {/* Heading */}
          <h2 className="self-end font-secondary text-3xl font-bold leading-tight text-gray-900 sm:text-4xl lg:text-5xl dark:text-white">
            How it works
            <div className="mt-3 h-1 w-16 rounded-full bg-blue-500" />
          </h2>

          {/* Images */}
          <div className="relative grid w-full grid-cols-1 grid-rows-1 overflow-hidden rounded-2xl lg:row-span-2">
            {steps.map((step, index) => (
              <img
                key={index}
                src={step.image}
                alt={step.title}
                loading="lazy"
                className={`col-start-1 row-start-1 block aspect-square w-full object-contain transition-opacity duration-300 ${
                  activeStep === index
                    ? "z-10 opacity-100"
                    : "z-0 opacity-0"
                }`}
              />
            ))}
          </div>

          {/* Steps Accordion */}
          <div className="flex w-full flex-col gap-3">
            {steps.map((step, index) => {
              const isActive = activeStep === index;

              return (
                <div
                  key={index}
                  className={`overflow-hidden rounded-xl border shadow-md transition-all duration-300 ${
                    isActive
                      ? "border-blue-500 bg-blue-500"
                      : "border-neutral-200 bg-white dark:border-gray-700 dark:bg-gray-900"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setActiveStep(index)}
                    aria-expanded={isActive}
                    className="flex w-full items-center gap-4 px-4 py-4 text-left sm:px-5"
                  >
                    {/* Number */}
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-secondary text-sm font-bold italic ${
                        isActive
                          ? "bg-white text-blue-500"
                          : "bg-cyan-500 text-white"
                      }`}
                    >
                      {index + 1}
                    </div>

                    {/* Title */}
                    <span
                      className={`font-secondary text-base font-semibold sm:text-lg ${
                        isActive
                          ? "text-white"
                          : "text-gray-900 dark:text-white"
                      }`}
                    >
                      {step.title}
                    </span>
                  </button>

                  {/* Description */}
                  <div
                    className={`grid transition-all duration-300 ${
                      isActive
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 pb-5 pl-[4.5rem] text-sm leading-relaxed text-blue-100 sm:text-base">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="w-full px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="mx-auto flex w-full max-w-5xl flex-col items-center gap-7 sm:gap-9">

          {/* Heading */}
          <div className="flex flex-col items-center text-center">
            <h2 className="font-secondary text-2xl font-bold leading-tight text-gray-900 sm:text-3xl md:text-4xl lg:text-5xl dark:text-white">
              Frequently asked questions
            </h2>

            <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-blue-500" />
          </div>

          {/* FAQ List */}
          <div className="w-full max-w-3xl">
            <ul className="flex list-none flex-col gap-3 p-0 sm:gap-4">
              {agencyFAQs.map((faq, index) => {
                const isOpen = openIndex === index;

                return (
                  <li key={index}>
                    <div className="overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-sm transition-all duration-300 dark:border-gray-700 dark:bg-gray-900">

                      {/* Question */}
                      <button
                        type="button"
                        onClick={() => toggleFAQ(index)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-4 px-4 py-4 text-left sm:px-5 sm:py-5"
                      >
                        <span className="font-secondary text-sm font-semibold leading-relaxed text-gray-900 sm:text-base md:text-lg dark:text-white">
                          {faq.question}
                        </span>

                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600 dark:bg-blue-950 dark:text-blue-400 sm:h-9 sm:w-9">
                          {isOpen ? (
                            <Minus size={19} />
                          ) : (
                            <Plus size={19} />
                          )}
                        </span>
                      </button>

                      {/* Answer */}
                      <div
                        className={`grid transition-all duration-300 ease-in-out ${
                          isOpen
                            ? "grid-rows-[1fr] opacity-100"
                            : "grid-rows-[0fr] opacity-0"
                        }`}
                      >
                        <div className="overflow-hidden">
                          <div className="border-t border-neutral-200 px-4 py-4 dark:border-gray-700 sm:px-5 sm:py-5">
                            <p className="text-sm leading-7 text-neutral-500 sm:text-base dark:text-neutral-400">
                              {faq.answer}
                            </p>
                          </div>
                        </div>
                      </div>

                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

        </div>
      </section>

{/* READY TO FIND YOUR NEXT DEVELOPER CTA */}
<section className="relative mx-auto my-8 flex w-[calc(100%-2rem)] max-w-6xl flex-col items-center gap-5 overflow-hidden rounded-xl bg-gray-100 px-5 py-10 text-center text-base text-neutral-500 sm:my-12 sm:gap-6 sm:px-8 sm:py-14 sm:text-lg lg:my-16 lg:px-12 lg:py-16 dark:bg-gray-800">

  {/* Decorative Background */}
  <div className="pointer-events-none absolute -left-16 top-10 h-40 w-40 rounded-full border-[18px] border-blue-200/50 dark:border-blue-500/10" />

  <div className="pointer-events-none absolute -right-12 bottom-0 h-48 w-48 rounded-full border-[20px] border-blue-200/50 dark:border-blue-500/10" />

  {/* Heading */}
  <h2 className="relative z-10 max-w-xl font-secondary text-2xl font-bold leading-tight text-neutral-900 sm:text-3xl lg:text-4xl dark:text-white">
    Ready to find your next great developer?
  </h2>

  {/* Description */}
  <p className="relative z-10 max-w-2xl text-sm leading-relaxed sm:text-base lg:text-lg">
    Let Frontend Mentor for Hiring connect you with developers who’ve proven
    their talent, initiative, and adaptability. Discover your next great
    team member today.
  </p>

  {/* CTA Button */}
  <Button
    to="/register"
    className="relative z-10 inline-flex w-fit items-center justify-center px-6 py-3 text-center font-secondary text-sm font-bold italic uppercase tracking-wider transition-colors "
  >border-red-700 hover:bg-red-700 sm:text-base
    Start your free trial
  </Button>

  {/* Trial Information */}
  <p className="relative z-10 text-sm italic sm:text-base">
    14-day free trial with 10 message credits—no credit card required.
  </p>

</section>

    </div>

  );
}

export default Agencies;
