
import { Plus } from "lucide-react";
import Button from "../../../../component/Button";

function SuccessFAQ() {
  const faqs = [
    {
      question: "How can I be sure the developers are qualified?",
      answer:
        "All candidates have built real projects and participated in code reviews, so you can easily review their code and gauge their skills.",
    },
    {
      question: "Can I talk to candidates before making a decision?",
      answer:
        "Absolutely. Our direct messaging feature lets you contact developers, ask questions, and get a feel for their communication style and fit.",
    },
    {
      question: "Can I tailor my search to find exactly who I need?",
      answer:
        "Yes. Use our advanced search filters to find candidates that match your precise requirements—skills, experience, salary expectations, and more.",
    },
  ];

  return (
    <section className="w-full px-5 py-8 md:py-9 flex flex-col gap-8 md:gap-9 bg-white dark:bg-gray-900">
      {/* Success Section */}
      <div className="max-w-7xl mx-auto w-full flex flex-col gap-8 items-center">
        <div className="flex flex-col gap-6 md:max-w-prose lg:flex-row-reverse lg:gap-7 lg:items-center lg:max-w-none">
          {/* Image */}
          <img
            src="https://hiring.frontendmentor.io/_next/image?url=%2Fstatic%2Fwhy-us-7.webp&w=1920&q=75"
            alt=""
            className="w-full lg:w-1/2 object-contain"
          />

          {/* Content */}
          <div className="flex flex-col gap-6 lg:w-1/2">
            <h2 className="font-secondary text-3xl md:text-5xl leading-tight max-w-[25ch] text-gray-900 dark:text-white">
              Our success depends on yours
            </h2>

            <p className="text-lg text-neutral-500 dark:text-gray-400">
              We're confident that the developers you find in our community will
              exceed your expectations and make significant contributions to your
              team.
            </p>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="max-w-4xl mx-auto w-full flex flex-col gap-6 md:gap-7 items-center">
        <h2 className="font-secondary text-2xl md:text-4xl text-center text-gray-900 dark:text-white">
          Frequently asked questions
        </h2>

        <div className="flex flex-col gap-5 w-full">
          <ul className="flex flex-col gap-3 w-full">
            {faqs.map((faq, index) => (
              <li key={index}>
                <details className="group bg-white dark:bg-gray-800 border border-neutral-200 dark:border-gray-700 rounded-lg overflow-hidden">
                  <summary className="cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                    <div className="flex gap-4 items-center justify-between px-5 py-4">
                      <span className="font-secondary font-semibold text-gray-900 dark:text-white">
                        {faq.question}
                      </span>

                      <Plus
                        size={20}
                        className="shrink-0 text-gray-500 transition-transform duration-300 group-open:rotate-45"
                      />
                    </div>
                  </summary>

                  <div className="border-t border-neutral-200 dark:border-gray-700">
                    <div className="flex flex-col gap-3 overflow-x-auto px-5 py-4 text-neutral-500 dark:text-gray-400">
                      <p>{faq.answer}</p>
                    </div>
                  </div>
                </details>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* CTA Section */}
      <section className="w-full max-w-7xl mx-auto bg-gray-200 dark:bg-gray-800 text-neutral-500 dark:text-gray-400 py-9 px-6 rounded-xl flex flex-col gap-6 items-center text-center text-lg">
        <h2 className="font-secondary text-2xl md:text-4xl max-w-xl text-neutral-900 dark:text-white">
          Ready to find your next great developer?
        </h2>

        <p className="max-w-prose">
          Let Frontend Mentor for Hiring connect you with developers who've proven
          their talent, initiative, and adaptability. Discover your next great
          team member today.
        </p>

        <Button
          to="/register"
          className=" items-center justify-center px-5 py-3 text-center text-base tracking-wider transition-colors rounded-full "
        >
          Start your free trial
        </Button>

        <p className="italic text-base">
          14-day free trial with 10 message credits—no credit card required.
        </p>
      </section>
    </section>
  );
}

export default SuccessFAQ;