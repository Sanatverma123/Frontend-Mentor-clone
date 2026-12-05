
import { useState } from "react";
import {
  CircleCheck,
  CircleX,
  CircleHelp,
  Plus,
  Minus,
  Train,
} from "lucide-react";
import { Link } from "react-router-dom";
import TrainFooter from "../TrainFooter";
import TrainNav from "../TrainNav";

const features = [
  { name: "Recommended seats", teams: "1 - 24", enterprise: "25+" },
  { name: "Premium challenges", teams: true, enterprise: true },
  { name: "Design files", teams: true, enterprise: true },
  { name: "Private solutions", teams: true, enterprise: true },
  { name: "Account dashboard", teams: true, enterprise: true },
  { name: "Bulk discount", teams: false, enterprise: true },
];

const faqs = [
  {
    question: "How does Frontend Mentor for Teams work?",
    answer:
      "The first step is to create a team account. Once you’ve done that, you’ll see a dashboard where you can purchase seats. Once you’ve purchased your seats, you can start filling them with your team members (learners). You can then assign challenges and learning paths, follow your team’s latest activity, and open each learner’s profile to see their progress and solutions.",
  },
  {
    question: "What can I see about each learner?",
    answer:
      "Your dashboard shows your team’s latest activity and stats for each learner: challenges completed, comments given, and learning paths finished. Open a learner’s profile to see their progress, difficulty levels, solutions, and achievements. You can also read the AI code reviews on their solutions.",
  },
  {
    question: "How do the AI code reviews work for my team?",
    answer:
      "Every solution your learners submit gets an AI code review with line-level findings, scored against the challenge brief. Reviews cover best practices, architecture, accessibility, testing, file organization, commit quality, and README quality.",
  },
  {
    question: "Do you offer discounts for registered nonprofits and charities?",
    answer:
      "Yes! If you’re a registered nonprofit or charity helping people learn to code, contact hi@frontendmentor.io for information about discounts.",
  },
  {
    question: "Do you offer discounts for state/government-funded schools?",
    answer:
      "Yes! If you’re a publicly funded school looking to incorporate project-based learning into your coding curriculum, contact hi@frontendmentor.io for more information.",
  },
  {
    question: "How does billing work?",
    answer:
      "Our subscriptions are invoiced yearly. If you add members to your team within a billing cycle, you’ll pay a pro-rata amount for the new seats.",
  },
  {
    question: "Do you offer a free trial?",
    answer:
      "We don’t offer free trials. We recommend having one of your learners try a free challenge. Their first submission includes a free AI code review.",
  },
  {
    question: "Does the subscription auto-renew?",
    answer:
      "Our team subscriptions auto-renew at the end of their term. You can manage your subscription by going to Settings > Billing.",
  },
  {
    question: "Do you offer refunds?",
    answer:
      'We offer a fair use refund policy within 14 days of starting your first team subscription. Contact hi@frontendmentor.io to request a refund.',
  },
  {
    question: "Can I add/remove seats as needed?",
    answer:
      "Yes! You can purchase additional seats whenever you like. New seats are charged pro rata based on your team’s annual billing cycle.",
  },
  {
    question: "How do I cancel my subscription?",
    answer:
      "You can manage your subscription by going to Settings > Billing. From there, you can schedule a cancellation to prevent it from renewing.",
  },
  {
    question: "What happens when my subscription expires?",
    answer:
      "All team members will lose their Pro access on Frontend Mentor, and all seats will be removed from your team.",
  },
];

function FeatureValue({ value }) {
  if (typeof value === "boolean") {
    return value ? (
      <CircleCheck className="text-blue-500" size={23} />
    ) : (
      <CircleX className="text-blue-500 opacity-50" size={23} />
    );
  }

  return <span className="font-bold text-gray-800 dark:text-white">{value}</span>;
}

function PricingCard({ enterprise = false }) {
  return (
    <div className="flex w-full flex-col items-start gap-5 rounded-xl bg-white p-5 dark:bg-gray-800 md:flex-row md:gap-6 md:p-6 lg:flex-col">
      <div className="flex w-full flex-col items-center gap-3 text-center md:items-start md:text-left">
        <span className="font-semibold text-gray-500">
          {enterprise ? "Enterprise" : "Teams"}
        </span>

        <h2 className="flex items-center gap-1 font-secondary text-xl font-bold text-gray-900 dark:text-white md:text-2xl">
          {enterprise ? (
            "Custom price"
          ) : (
            <>
              ₹6,250
              <span className="text-sm font-normal">per user, yearly</span>
            </>
          )}
        </h2>

        <p className="max-w-xs text-sm text-gray-500">
          {enterprise
            ? "Project-based learning with bulk discounts for larger companies and schools"
            : "Project-based learning for small teams and schools"}
        </p>
      </div>

      <div className="h-px w-full bg-neutral-200 md:h-auto md:w-px lg:h-px lg:w-full" />

      <div className="flex w-full flex-col items-start gap-6">
        <ul className="flex flex-col gap-4">
          {features
            .filter((item) => enterprise || item.name !== "Bulk discount")
            .map((item) => (
              <li key={item.name} className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
                <span>{item.name}</span>
                <CircleHelp size={15} className="text-gray-400" />
              </li>
            ))}
        </ul>

        {enterprise ? (
          <a
            href="mailto:hi@frontendmentor.io"
            className="w-full rounded-full border border-blue-600 bg-blue-600 px-5 py-3 text-center font-secondary text-sm font-bold italic uppercase text-white transition hover:border-blue-700 hover:bg-blue-700 md:w-fit"
          >
            Contact us
          </a>
        ) : (
          <Link
            to="/register"
            className="w-full rounded-full border border-blue-600 bg-blue-600 px-5 py-3 text-center font-secondary text-sm font-bold italic uppercase text-white transition hover:border-blue-700 hover:bg-blue-700 md:w-fit"
          >
            Get started
          </Link>
        )}
      </div>
    </div>
  );
}

function HeroP() {
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <main className="flex w-full flex-col bg-neutral-50 dark:bg-gray-900">
     <TrainNav />
      {/* Breadcrumb */}
      <div className="border-y border-neutral-200 px-5 dark:border-gray-700">
        <div className="mx-auto flex max-w-7xl">
          <span className="border-x border-neutral-200 px-5 py-3 font-secondary text-sm font-bold uppercase tracking-wider text-gray-700 dark:border-gray-700 dark:text-gray-300">
            Pricing
          </span>
        </div>
      </div>

      {/* Hero */}
      <section
        className="relative isolate flex flex-col items-center gap-8 overflow-hidden px-5 py-12 text-center"
        style={{
          backgroundImage:
            "url('/images/pattern-bracket.svg'), url('/images/pattern-dots.svg'), url('/images/pattern-squiggle.svg')",
          backgroundPosition:
            "top 10% left 10%, top 20% right, bottom 15% right 10%",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="flex max-w-4xl flex-col gap-6">
          <h1 className="font-secondary text-3xl text-blue-500 md:text-5xl">
            Start using project-based learning to upskill your developers today
          </h1>

          <p className="text-lg text-gray-500">
            Create your team account and start adding learners immediately.
          </p>
        </div>
      </section>

      {/* Pricing */}
      <section className="px-5 pb-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-6">

          {/* Mobile / Tablet Cards */}
          <div className="flex w-full max-w-xl flex-col gap-6 lg:hidden">
            <PricingCard />
            <PricingCard enterprise />
          </div>

          {/* Desktop Comparison */}
          <div className="hidden w-full flex-col gap-2 lg:flex">

            <div className="grid grid-cols-[30%_1fr_1fr] items-center justify-items-center gap-4 rounded-lg bg-white p-6 dark:bg-gray-800">
              <div />

              <div className="flex flex-col items-center gap-3 text-center">
                <span className="font-semibold text-gray-500">Teams</span>
                <h2 className="font-secondary text-2xl font-bold text-gray-900 dark:text-white">
                  ₹6,250 <span className="text-sm font-normal">per user, yearly</span>
                </h2>
                <p className="max-w-xs text-sm text-gray-500">
                  Project-based learning for small teams and schools
                </p>
              </div>

              <div className="flex flex-col items-center gap-3 text-center">
                <span className="font-semibold text-gray-500">Enterprise</span>
                <h2 className="font-secondary text-2xl font-bold text-gray-900 dark:text-white">
                  Custom price
                </h2>
                <p className="max-w-xs text-sm text-gray-500">
                  Project-based learning with bulk discounts for larger companies and schools
                </p>
              </div>
            </div>

            {features.map((feature) => (
              <div
                key={feature.name}
                className="grid grid-cols-[30%_1fr_1fr] items-center gap-4 rounded-lg bg-white p-4 dark:bg-gray-800"
              >
                <div className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
                  {feature.name}
                  <CircleHelp size={15} className="text-gray-400" />
                </div>

                <div className="flex justify-center">
                  <FeatureValue value={feature.teams} />
                </div>

                <div className="flex justify-center">
                  <FeatureValue value={feature.enterprise} />
                </div>
              </div>
            ))}

            <div className="grid grid-cols-[30%_1fr_1fr] items-center gap-4 rounded-lg bg-white p-4 dark:bg-gray-800">
              <div />
              <Link
                to="/register"
                className="w-fit rounded-full border border-blue-600 px-5 py-3 font-secondary text-sm font-bold italic uppercase text-blue-600 hover:bg-blue-600 hover:text-white"
              >
                Get started
              </Link>
              <a
                href="mailto:hi@frontendmentor.io"
                className="w-fit rounded-full border border-blue-600 bg-blue-600 px-5 py-3 font-secondary text-sm font-bold italic uppercase text-white hover:bg-blue-700"
              >
                Contact us
              </a>
            </div>
          </div>

          {/* Payment methods */}
          <div className="w-150 rounded-lg bg-gray-200 p-8 dark:bg-gray-800">
            <h3 className="sr-only">Accepted payment methods</h3>

            <ul className="flex flex-wrap justify-center gap-8">
              {[
                ["Visa", "https://teams.frontendmentor.io/_next/image?url=%2Fimages%2Fvisa.webp&w=128&q=75"],
                ["MasterCard", "https://teams.frontendmentor.io/_next/image?url=%2Fimages%2Fmastercard.webp&w=128&q=75"],
                ["American Express", "https://teams.frontendmentor.io/_next/image?url=%2Fimages%2Famex.webp&w=128&q=75"],
                ["Maestro", "https://teams.frontendmentor.io/_next/image?url=%2Fimages%2Fmaestro.webp&w=128&q=75"],
              ].map(([name, src]) => (
                <li key={name}>
                  <img
                    src={src}
                    alt={name}
                    loading="lazy"
                    className="h-10 w-[60px] object-contain"
                  />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="flex flex-col gap-6 px-5 py-10">
        <h2 className="text-center font-secondary text-xl text-blue-800 md:text-2xl">
          Frequently Asked Questions
        </h2>

        <div className="mx-auto flex w-full max-w-3xl flex-col gap-3">
          {faqs.map((faq, index) => {
            const isOpen = openFaq === index;

            return (
              <div
                key={faq.question}
                className="overflow-hidden rounded-lg border border-neutral-200 bg-white dark:border-gray-700 dark:bg-gray-800"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <span className="font-secondary font-semibold text-gray-900 dark:text-white">
                    {faq.question}
                  </span>

                  {isOpen ? (
                    <Minus className="shrink-0 text-blue-900" />
                  ) : (
                    <Plus className="shrink-0 text-blue-900" />
                  )}
                </button>

                {isOpen && (
                  <div className="border-t border-neutral-200 px-5 py-4 text-sm leading-relaxed text-neutral-500 dark:border-gray-700 dark:text-gray-400">
                    {faq.answer}
                    {(index === 3 || index === 4 || index === 6 || index === 8) && (
                      <>
                        {" "}
                        <a
                          href="mailto:hi@frontendmentor.io"
                          className="underline hover:no-underline"
                        >
                          hi@frontendmentor.io
                        </a>
                      </>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
      <TrainFooter />
    </main>
  );
}

export default HeroP;
