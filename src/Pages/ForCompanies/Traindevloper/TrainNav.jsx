
import ThemeToggle from "../../../component/ThemeToggle";
import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ChevronDown, Menu, X } from "lucide-react";
import Button from "../../../component/Button";

function HiringNavbar() {
  const [useCasesOpen, setUseCasesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navbarRef = useRef(null);

 const useCases = [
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
];

  const navLink =
    "font-secondary font-bold italic text-xs xl:text-sm uppercase whitespace-nowrap hover:text-blue-600 dark:text-white dark:hover:text-blue-600 transition-colors";

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (navbarRef.current && !navbarRef.current.contains(event.target)) {
        setUseCasesOpen(false);
        setMobileOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setUseCasesOpen(false);
        setMobileOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const closeMenu = () => {
    setUseCasesOpen(false);
    setMobileOpen(false);
  };

  const toggleUseCases = () => {
    setUseCasesOpen((prev) => !prev);
  };

  const toggleMobileMenu = () => {
    setMobileOpen((prev) => !prev);
    setUseCasesOpen(false);
  };

  return (
    <header
      ref={navbarRef}
       className="bg-gradient-to-r from-blue-100 via-white to-sky-100 relative dark:from-gray-950 dark:via-gray-900 dark:to-slate-900 top-0 z-50 w-full border-b border-blue-100 shadow-sm"
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">

        <div className="flex min-h-[72px] items-center justify-between gap-4">

          {/* LOGO */}
          <Link to="/" onClick={closeMenu} className="shrink-0">
            <img
              src="https://hiring.frontendmentor.io/static/logo-desktop.svg"
              alt="Frontend Mentor"
              className="h-auto w-28 object-contain sm:w-32 lg:w-36"
            />
          </Link>

          {/* DESKTOP NAVBAR */}
          <nav className="hidden flex-1 items-center justify-end gap-4 lg:flex xl:gap-6">
            <ul className="flex items-center gap-4 xl:gap-6">

              <li>
                <Link to="/train-developers/whyT" onClick={closeMenu} className={navLink}>
                  Why us
                </Link>
              </li>

              {/* USE CASES */}
              <li className="relative">
                <button
                  type="button"
                  onClick={toggleUseCases}
                  aria-expanded={useCasesOpen}
                  className={`flex items-center gap-2 ${navLink}`}
                >
                  Use cases
                  <ChevronDown
                    size={16}
                    className={`transition-transform duration-200 ${
                      useCasesOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {useCasesOpen && (
                  <div className="absolute right-0 top-full mt-3 min-w-[240px] overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-xl dark:border-gray-700 dark:bg-gray-800">
                    <ul className="flex flex-col">
                      {useCases.map((item) => (
                        <li key={item.path}>
                          <Link
                            to={item.path}
                            onClick={closeMenu}
                            className="block px-5 py-3 font-secondary text-sm font-bold italic uppercase text-gray-800 transition-colors hover:bg-gray-100 hover:text-blue-600 dark:text-white dark:hover:bg-gray-700"
                          >
                            {item.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>

              <li>
                <Link to="/train-developers/pricingT" onClick={closeMenu} className={navLink}>
                  Pricing
                </Link>
              </li>

              <li>
                <Link to="/train-developers/contactP" onClick={closeMenu} className={navLink}>
                 Contact
                </Link>
              </li>

              <li>
                <Link to="/signin" onClick={closeMenu} className={navLink}>
                  Sign in
                </Link>
              </li>

              <li>
                <Button
                  to="/register"
                  className="whitespace-nowrap rounded-full border border-blue-500 bg-blue-500 px-4 py-3 font-secondary text-xs font-bold italic uppercase text-white transition-colors hover:bg-blue-600 xl:px-5 xl:text-sm"
                >
                  Start free trial
                </Button>
              </li>

            </ul>

            <ThemeToggle />
          </nav>

          {/* MOBILE ACTIONS */}
          <div className="flex items-center gap-2 lg:hidden">
            <ThemeToggle />

            <button
              type="button"
              onClick={toggleMobileMenu}
              className="flex items-center justify-center rounded-md p-2 text-gray-800 transition-colors hover:bg-gray-100 dark:text-white dark:hover:bg-gray-800"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>

        </div>

        {/* MOBILE MENU */}
        {mobileOpen && (
          <div className="border-t border-neutral-200 py-5 dark:border-gray-700 lg:hidden">
            <ul className="flex flex-col gap-5">

              <li>
                <Link to="/train-developers/whyT" onClick={closeMenu} className={navLink}>
                  Why us
                </Link>
              </li>

              {/* MOBILE USE CASES */}
              <li>
                <button
                  type="button"
                  onClick={toggleUseCases}
                  aria-expanded={useCasesOpen}
                  className="flex w-full items-center justify-between font-secondary text-sm font-bold italic uppercase text-gray-900 transition-colors hover:text-blue-600 dark:text-white"
                >
                  Use cases

                  <ChevronDown
                    size={18}
                    className={`transition-transform duration-200 ${
                      useCasesOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {useCasesOpen && (
                  <ul className="mt-4 flex flex-col gap-3 border-l-2 border-blue-200 pl-4 dark:border-gray-700">
                    {useCases.map((item) => (
                      <li key={item.path}>
                        <Link
                          to={item.path}
                          onClick={closeMenu}
                          className="block py-1 text-sm font-semibold text-gray-700 transition-colors hover:text-blue-600 dark:text-gray-300"
                        >
                          {item.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>

              <li>
                <Link to="/train-developers/pricingT" onClick={closeMenu} className={navLink}>
                  Pricing
                </Link>
              </li>

              <li>
                <Link to="/train-developers/contactP" onClick={closeMenu} className={navLink}>
                 Contact
                </Link>
              </li>

              <li>
                <Link to="/signin" onClick={closeMenu} className={navLink}>
                  Sign in
                </Link>
              </li>

              <li>
                <Button
                  to="/register"
                  className="inline-flex rounded-full border border-blue-500 bg-blue-500 px-5 py-3 font-secondary text-sm font-bold italic uppercase text-white transition-colors hover:bg-blue-600"
                >
                  Start free trial
                </Button>
              </li>

            </ul>
          </div>
        )}

      </div>
    </header>
  );
}

export default HiringNavbar;
