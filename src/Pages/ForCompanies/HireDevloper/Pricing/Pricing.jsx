
import { useState } from "react";
import { Link } from "react-router-dom";
import { CircleCheck, CircleHelp } from "lucide-react";
import Button from "../../../../component/Button";

function Pricing() {
  const [yearly, setYearly] = useState(false);

  const plans = [
    {
      name: "Starter",
      monthly: 2042,
      yearly: 1225,
      members: "1 member",
      messages: "20 per month",
    },
    {
      name: "Growth",
      monthly: 4125,
      yearly: 2475,
      members: "5 members",
      messages: "50 per month",
    },
    {
      name: "Business",
      monthly: 7459,
      yearly: 4475,
      members: "10 members",
      messages: "100 per month",
    },
  ];

  const features = [
    "Access a high-intent talent pool",
    "Unlimited searches",
    "Review featured projects",
    "Transparent salary expectations",
    "Unlimited hires",
  ];

  const formatPrice = (price) =>
    new Intl.NumberFormat("en-IN").format(price);

  const renderFeatures = (plan) => (
    <ul className="flex flex-col gap-4">
      <li className="flex gap-2 items-center text-sm text-gray-700 dark:text-gray-300">
        <span className="font-bold">{plan.members}</span>
        <CircleHelp
          size={15}
          className="text-neutral-400 shrink-0"
          title="Number of team members who can use the platform"
        />
      </li>

      <li className="flex gap-2 items-center text-sm text-gray-700 dark:text-gray-300">
        <span>
          <span className="font-bold">Message {plan.messages}</span>
        </span>
        <CircleHelp
          size={15}
          className="text-neutral-400 shrink-0"
          title="Monthly candidate messaging credits"
        />
      </li>

      {features.map((feature) => (
        <li
          key={feature}
          className="flex gap-2 items-center text-sm text-gray-700 dark:text-gray-300"
        >
          <span>{feature}</span>
          <CircleHelp
            size={15}
            className="text-neutral-400 shrink-0"
            title={feature}
          />
        </li>
      ))}
    </ul>
  );

  const renderButton = (extraClass = "") => (
    <Button
      to="/register"
      className={`inline-flex items-center justify-center font-bold font-secondary italic px-5 py-3 text-center text-base tracking-wider transition-colors rounded-full uppercase leading-none text-white ${extraClass}`}
    >
      Start free trial
    </Button>
  );

  return (
    <section className="w-full px-5 py-12 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white">
      <div className="max-w-7xl mx-auto flex flex-col gap-8">

        {/* Billing Toggle */}
        <div className="flex flex-wrap gap-4 justify-center items-center">
          <div className="flex gap-4 items-center">
            <button
              onClick={() => setYearly(false)}
              className={`font-secondary font-semibold transition-colors ${
                !yearly
                  ? "text-blue-600 dark:text-blue-400"
                  : "text-black"
              }`}
            >
              Monthly Billing
            </button>

            <button
              onClick={() => setYearly(!yearly)}
              aria-label="Toggle billing period"
              className={`relative w-[3.3rem] h-[1.8rem] rounded-full transition-colors ${
                yearly ? "bg-blue-500" : "bg-neutral-300"
              }`}
            >
              <span
                className={`absolute top-1 left-1 w-5 h-5 rounded-full bg-white transition-transform ${
                  yearly ? "translate-x-5" : ""
                }`}
              />
            </button>

            <button
              onClick={() => setYearly(true)}
              className={`font-secondary font-semibold transition-colors ${
                yearly
                  ? "text-blue-600 dark:text-blue-400"
                  : "text-black"
              }`}
            >
              Yearly Billing
            </button>
          </div>

          <span className="bg-blue-800 font-secondary font-bold px-2 py-1 text-center text-white text-sm tracking-wider uppercase rounded">
            Save up to 40%
          </span>
        </div>

        {/* Mobile & Tablet Pricing Cards */}
        <div className="flex flex-col gap-6 lg:hidden">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-5 py-6 flex flex-col gap-5 md:flex-row md:gap-6"
            >
              <div className="flex flex-col gap-2 md:w-[40%]">
                <span className="font-bold text-black">
                  {plan.name}
                </span>

                <span className="font-secondary font-bold text-2xl">
                  ₹{formatPrice(yearly ? plan.yearly : plan.monthly)}/mo
                </span>

                <span className="text-sm text-black">
                  Billed {yearly ? "yearly" : "monthly"}
                </span>
              </div>

              <div className="hidden md:block w-px bg-gray-200 dark:bg-gray-700" />

              <div className="flex flex-col gap-6 flex-1">
                {renderFeatures(plan)}

                {renderButton("w-full md:w-fit")}
              </div>
            </div>
          ))}
        </div>

        {/* Desktop Pricing Comparison */}
        <div className="hidden lg:flex flex-col gap-2 w-full overflow-x-auto">
          {/* Plan Headers */}
          <div className="grid grid-cols-[30%_1fr_1fr_1fr] gap-4 justify-items-center bg-white dark:bg-gray-800 rounded-lg">
            <div />

            {plans.map((plan) => (
              <div
                key={plan.name}
                className="py-6 flex flex-col gap-2 items-center"
              >
                <span className="font-bold text-neutral-500">
                  {plan.name}
                </span>

                <span className="font-secondary font-bold text-2xl">
                  ₹{formatPrice(yearly ? plan.yearly : plan.monthly)}/mo
                </span>

                <span className="text-sm text-neutral-500">
                  Billed {yearly ? "yearly" : "monthly"}
                </span>
              </div>
            ))}
          </div>

          {/* Team Members */}
          <div className="grid grid-cols-[30%_1fr_1fr_1fr] gap-4 p-4 rounded-lg bg-white dark:bg-gray-800">
            <div className="flex gap-2 items-center font-medium">
              Team members
              <CircleHelp size={15} className="text-neutral-400" />
            </div>

            {plans.map((plan) => (
              <div key={plan.name} className="text-center text-gray-500 dark:text-gray-300">
                {plan.members}
              </div>
            ))}
          </div>

          {/* Messages */}
          <div className="grid grid-cols-[30%_1fr_1fr_1fr] gap-4 p-4 rounded-lg bg-white dark:bg-gray-800">
            <div className="flex gap-2 items-center font-medium">
              Message candidates
              <CircleHelp size={15} className="text-neutral-400" />
            </div>

            {plans.map((plan) => (
              <div key={plan.name} className="text-center text-gray-500 dark:text-gray-300">
                {plan.messages}
              </div>
            ))}
          </div>

          {/* Included Features */}
          {features.map((feature) => (
            <div
              key={feature}
              className="grid grid-cols-[30%_1fr_1fr_1fr] gap-4 p-4 rounded-lg bg-white dark:bg-gray-800"
            >
              <div className="flex gap-2 items-center font-medium">
                {feature}
                <CircleHelp size={15} className="text-neutral-400" />
              </div>

              {plans.map((plan) => (
                <div key={plan.name} className="flex justify-center">
                  <CircleCheck
                    size={22}
                    className="text-blue-500"
                  />
                </div>
              ))}
            </div>
          ))}

          {/* Plan Buttons */}
          <div className="grid grid-cols-[30%_1fr_1fr_1fr] gap-4 justify-items-center p-4 rounded-lg bg-white dark:bg-gray-800">
            <div />

            {plans.map((plan) => (
              <div key={plan.name}>
                {renderButton("px-4 py-2 text-sm")}
              </div>
            ))}
          </div>
        </div>

        {/* Payment Methods */}
        <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg">
          <h2 className="sr-only">Accepted payment methods</h2>

          <ul className="flex flex-wrap gap-4 justify-center items-center">
            {[
              { name: "Visa", image: "	https://hiring.frontendmentor.io/_next/image?url=%2Fstatic%2Fvisa.png&w=128&q=75" },
              { name: "MasterCard", image: "https://hiring.frontendmentor.io/_next/image?url=%2Fstatic%2Fmastercard.png&w=128&q=75" },
              { name: "American Express", image: "	https://hiring.frontendmentor.io/_next/image?url=%2Fstatic%2Famex.png&w=128&q=75" },
              { name: "Maestro", image: "	https://hiring.frontendmentor.io/_next/image?url=%2Fstatic%2Fmaestro.png&w=128&q=75" },
            ].map((payment) => (
              <li key={payment.name}>
                <img
                  src={payment.image}
                  alt={payment.name}
                  className="w-[60px] h-[40px] object-contain"
                />
              </li>
            ))}
          </ul>
        </div>

      </div>
    </section>
  );
}

export default Pricing;
