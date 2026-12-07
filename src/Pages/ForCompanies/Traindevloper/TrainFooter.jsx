
import { Link } from "react-router-dom";

function TrainFooter() {
  const footerSections = [
    {
      title: "Teams",
      links: [
        { name: "Why us", path: "/train-developers/whyT" },
        { name: "Pricing", path: "/train-developers/pricingT" },
        { name: "Contact us", path: "/train-developers/contactP" },
        { name: "Become a partner", path: "/train-developers/partner" },
      ],
    },
    {
      title: "Use cases",
      links: [
        {
          name: "Companies",
          path: "/train-developers/UseHome",
        },
        {
          name: "Coding schools",
          path: "/train-developers/UseHome/coding-schools",
        },
        {
          name: "Internship programs",
          path: "/train-developers/UseHome/internship-programs",
        },
        {
          name: "Apprenticeship programs",
          path: "/train-developers/UseHome/apprenticeship-programs",
        },
      ],
    },
    {
      title: "For companies",
      links: [
        {
          name: "Train developers",
          path: "https://teams.frontendmentor.io",
          external: true,
        },
        {
          name: "Hire developers",
          path: "https://hiring.frontendmentor.io",
          external: true,
        },
      ],
    },
    {
      title: "For developers",
      links: [
        {
          name: "Build projects",
          path: "https://www.frontendmentor.io",
          external: true,
        },
      ],
    },
  ];

  return (
    <footer   
    id="about"
      className="bg-gradient-to-br from-blue-50 via-white to-sky-50 dark:from-gray-950 dark:via-gray-900 dark:to-slate-900 text-slate-900 dark:text-slate-200 border-t border-blue-200"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-8 px-5 py-8 md:flex-row md:items-start md:justify-between md:gap-6">

        {/* LOGO */}
        <Link to="/train-developers" aria-label="Home page" className="shrink-0">
          <img
            src="https://hiring.frontendmentor.io/static/logo-desktop.svg"
            alt="Frontend Mentor"
            className="w-40 sm:w-48 lg:w-52 h-auto object-contain"
          />
        </Link>

        {/* FOOTER LINKS */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-12 lg:gap-y-8">

          {footerSections.map((section, index) => (
            <div
              key={section.title}
              className={`flex flex-col gap-4 ${
                index === 3 ? "lg:col-start-3" : ""
              }`}
            >

              <h2 className="font-bold tracking-widest uppercase text-sm">
                {section.title}
              </h2>

              <ul className="flex flex-col gap-2">

                {section.links.map((link) => (
                  <li key={link.name}>

                    {link.external ? (
                      <a
                        href={link.path}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-700 dark:text-gray-300 hover:text-blue-500 dark:hover:text-blue-300 hover:underline transition-colors text-lg"
                      >
                        {link.name}
                      </a>
                    ) : (
                      <Link
                        to={link.path}
                        className="text-gray-700 dark:text-gray-300 hover:text-blue-500 dark:hover:text-blue-300 hover:underline transition-colors text-lg"
                      >
                        {link.name}
                      </Link>
                    )}

                  </li>
                ))}

              </ul>
            </div>
          ))}

        </div>
      </div>
    </footer>
  );
}

export default TrainFooter;
