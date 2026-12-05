
import { CircleCheck } from "lucide-react";

function Enhance() {
  const features = [
    {
      title: "Custom branding:",
      description:
        "Add your company logo to team members' profiles throughout the platform.",
    },
    {
      title: "Visible team presence:",
      description:
        "Your company branding appears whenever team members engage, building awareness of your organization.",
    },
    {
      title: "Marketing integration:",
      description:
        "Use our developer community to strengthen your employer brand and demonstrate commitment to growth.",
    },
  ];

  return (
    <section className="w-full px-5 py-12 md:px-8 md:py-16">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 md:gap-8 md:items-center">

        <h2 className="font-secondary text-3xl leading-tight text-gray-900 dark:text-white md:text-5xl">
          Enhance your brand presence
        </h2>

        <div className="flex flex-col gap-7 md:max-w-prose lg:max-w-none lg:flex-row-reverse lg:items-center">

          {/* Image */}
          <img
            src="https://teams.frontendmentor.io/_next/image?url=%2Fimages%2Fwhy-us-5.webp&w=3840&q=75"
            alt="Enhance your company brand presence"
            loading="lazy"
            className="w-full rounded-2xl object-cover lg:w-1/2"
          />

          {/* Content */}
          <div className="flex flex-col gap-6 lg:w-1/2">

            <h3 className="font-secondary text-xl text-gray-900 dark:text-white md:text-2xl">
              Promote your brand while your team members learn
            </h3>

            {/* Features */}
            <ul className="flex list-none flex-col gap-4">
              {features.map((feature, index) => (
                <li key={index} className="flex gap-3">
                  <CircleCheck
                    size={22}
                    className="mt-1 shrink-0 text-blue-500"
                  />

                  <span className="flex flex-col gap-1 text-lg">
                    <span className="font-semibold text-blue-500">
                      {feature.title}
                    </span>

                    <span className="text-neutral-500 dark:text-gray-400">
                      {feature.description}
                    </span>
                  </span>
                </li>
              ))}
            </ul>

            {/* Why it matters */}
            <div className="relative isolate flex w-full flex-col gap-3 rounded-2xl border border-neutral-200 bg-blue-100 p-4 dark:border-gray-700 dark:bg-blue-950">
              <h3 className="font-secondary text-lg text-blue-600 dark:text-blue-400">
                Why it matters
              </h3>

              <p className="text-gray-800 dark:text-gray-200">
                Build employer brand recognition and reputation while your
                developers learn and engage with a community of over a million
                developers.
              </p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

export default Enhance;
