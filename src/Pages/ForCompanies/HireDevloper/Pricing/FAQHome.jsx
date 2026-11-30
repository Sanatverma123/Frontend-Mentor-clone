

import { Plus } from "lucide-react";

function FAQHome() {
  const faqCategories = [
    {
      title: "Account / Billing",
      questions: [
        {
          question: "How does the free trial work?",
          answer: (
            <>
              You can join the Frontend Mentor Hiring platform for free without
              the need to add any credit card details. This starts your 14-day
              free trial, where you can send 10 introductory messages to
              candidates. You can choose to upgrade if you feel it's a good fit
              for you.
            </>
          ),
        },
        {
          question: "How do I upgrade/downgrade my plan?",
          answer: (
            <>
              If you would like to upgrade or downgrade your plan, please email
              us at{" "}
              <a
                href="mailto:hi@frontendmentor.io"
                className="underline hover:no-underline"
              >
                hi@frontendmentor.io
              </a>
              . Upgrades can be processed either immediately or scheduled for
              when your subscription is due for renewal. Downgrade can be
              scheduled for when your subscription is due for renewal.
            </>
          ),
        },
        {
          question: "Does the subscription auto-renew?",
          answer: (
            <>
              Our subscriptions do auto-renew at the end of their term. You can
              easily manage your subscription by going to Settings &gt; Billing.
              We send you an email reminder a few days before your subscription
              to ensure you don't get caught out.
            </>
          ),
        },
        {
          question: "Do you offer refunds?",
          answer: (
            <>
              We offer a 14-day money back guarantee the first time you
              subscribe. If you're unhappy with your purchase for any reason,
              please contact us at{" "}
              <a
                href="mailto:hi@frontendmentor.io"
                className="underline hover:no-underline"
              >
                hi@frontendmentor.io
              </a>
              .
            </>
          ),
        },
        {
          question: "How do I cancel my subscription?",
          answer: (
            <>
              You can manage your subscription by going to Settings &gt; Billing.
              From there, you can schedule your subscription for cancellation to
              ensure it doesn't renew.
            </>
          ),
        },
        {
          question: "What happens when my subscription expires?",
          answer: (
            <>
              When your subscription expires, your message credits reset to
              zero. So please be sure to use any remaining message credits
              before the cancellation date. Without an active subscription, you
              also won't be able to do any new searches.
            </>
          ),
        },
        {
          question: "What happens if my payment fails?",
          answer: (
            <>
              If an attempt to renew your subscription fails, we'll notify you
              by email and attempt to take payment three more times over the
              following nine days. We'll send emails after every failed
              attempt. If all attempts fail, we will cancel your subscription
              at the end of the 9-day retry period.
            </>
          ),
        },
      ],
    },
    {
      title: "Team",
      questions: [
        {
          question:
            "Can I invite the rest of my hiring team to collaborate with me?",
          answer: (
            <>
              Yes! Our Scaleup and Business tiers allow for multiple team
              members who can all conduct searches and message prospective
              candidates.
            </>
          ),
        },
        {
          question:
            "Can I transfer ownership of the team to another member?",
          answer: (
            <>
              Yes, you can transfer ownership by going to Settings &gt; Team.
              Any team can only have a single Owner. If you're the Owner and
              want to remove yourself from your team, you must transfer
              ownership before leaving.
            </>
          ),
        },
        {
          question: "What are the roles within a team, and what do they do?",
          answer: (
            <>
              <p>We have two roles: Owner and Member.</p>

              <p className="mt-3">Each team can only have one owner. The Owner can:</p>

              <ul className="list-disc pl-6 mt-3 space-y-1">
                <li>Search for developers</li>
                <li>Message prospective candidates</li>
                <li>Invite/Remove team members</li>
                <li>Manage the subscription</li>
                <li>View billing history</li>
              </ul>

              <p className="mt-3">
                Members can search for developers and message prospective
                candidates but can't manage the team or subscription or view
                the billing history.
              </p>
            </>
          ),
        },
      ],
    },
    {
      title: "Message credits",
      questions: [
        {
          question: "How do message credits work?",
          answer: (
            <>
              Sending the first message to a developer uses one message credit.
              Every follow-up message in the same conversation is free. Our
              in-app messenger lets you chat with candidates and get
              notifications when they reply.
            </>
          ),
        },
        {
          question: "What happens when I run out of credits?",
          answer: (
            <>
              If you use up all of your credits, you can either upgrade to a
              higher tier or wait for them to refresh the following month.
              Credits refresh each month; they don't accrue. So it's best to
              use up your monthly allowance whenever you can.
            </>
          ),
        },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300 mb-24">
     

      <main className="w-full">
        <section className="px-5 py-10 md:py-14">
          <div className="max-w-4xl mx-auto flex flex-col gap-7 items-center">

            {/* Page Heading */}
            <h1 className="font-secondary text-2xl md:text-4xl text-center text-blue-800 font-bold">
              Frequently Asked Questions
            </h1>

            {/* FAQ Categories */}
            {faqCategories.map((category) => (
              <section
                key={category.title}
                className="flex flex-col gap-5 w-full"
              >
                {/* Category Title */}
                <h2 className="font-extrabold font-primary tracking-widest uppercase text-center text-2xl text-black dark:text-white">
                  {category.title}
                </h2>

                {/* Questions */}
                <ul className="flex flex-col gap-3 w-full">
                  {category.questions.map((faq, index) => (
                    <li key={index}>
                      <details className="group bg-white dark:bg-gray-800 border border-neutral-200 dark:border-gray-700 rounded-lg overflow-hidden">
                        {/* Question */}
                        <summary className="cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                          <div className="flex gap-4 items-center justify-between px-5 py-4">
                            <span className="font-secondary font-semibold text-black dark:text-white">
                              {faq.question}
                            </span>

                            <Plus
                              size={20}
                              className="shrink-0 text-gray-900 dark:text-gray-400 transition-transform duration-300 group-open:rotate-45"
                            />
                          </div>
                        </summary>

                        {/* Answer */}
                        <div className="border-t border-neutral-400 dark:border-gray-700">
                          <div className="flex flex-col gap-3 overflow-x-auto px-5 py-4 text-neutral-500 dark:text-gray-400">
                            {faq.answer}
                          </div>
                        </div>
                      </details>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </section>
      </main>

    </div>
  );
}

export default FAQHome;
