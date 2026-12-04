
import { useState } from "react";
import { Link } from "react-router-dom";

import HiringNavbar from "../Hero/HiringNavbar";
import FooterForCompanies from "../Hero/FooterForCompanies";
import Button from "../../../../component/Button";

function FreeTrail() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
  e.preventDefault();

  if (!email.trim()) {
    alert("Please enter your email address!");
    return;
  }

  alert("Register Successfully!");

  console.log("Registration email:", email);

  setEmail("");

    // Registration backend is not connected yet.
    console.log("Registration details:", { name, email });
  };

  return (
    <>
      <HiringNavbar />

      <main className="flex min-h-screen w-full grow flex-col">

        {/* Breadcrumb */}
        <div className="border-b border-t border-neutral-200  bg-gradient-to-br from-blue-50 via-white to-sky-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 px-5 dark:border-gray-700 dark:bg-gray-800">
          <div className="mx-auto flex w-full max-w-7xl items-center">
            <span className="border-x border-neutral-200 px-5 py-3 font-secondary font-bold uppercase tracking-wider dark:border-gray-700 dark:text-white">
              Register
            </span>
          </div>
        </div>

        {/* Register Section */}
        <section className="isolate relative overflow-hidden px-5 py-9">

          {/* Register Card */}
          <div className="isolate relative mx-auto flex w-full max-w-lg flex-col gap-5 rounded-2xl border border-neutral-200  p-5 shadow-sm  bg-gradient-to-br from-blue-50 via-white to-sky-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 dark:border-gray-700 dark:bg-gray-800">

            <h1 className="font-secondary text-xl font-bold text-neutral-900 dark:text-white sm:text-2xl">
              Register
            </h1>

            {/* Registration Form */}
            <form
              onSubmit={handleSubmit}
              className="flex w-full flex-col gap-4 text-neutral-900 dark:text-white"
            >

              {/* Name */}
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="register-name"
                  className="font-secondary font-semibold"
                >
                  Name
                  <sup className="text-rose-600">*</sup>
                </label>

                <input
                  id="register-name"
                  type="text"
                  name="name"
                  placeholder="John Appleseed"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  autoComplete="name"
                  className="
                    block w-full rounded border border-neutral-200
                    bg-transparent p-3 text-sm outline-none
                    placeholder:text-neutral-500
                    focus:border-blue-500 focus:ring-2 focus:ring-blue-100
                    dark:border-gray-600 dark:text-white
                    dark:focus:ring-blue-900
                  "
                />
              </div>

              {/* Email */}
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="register-email"
                  className="font-secondary font-semibold"
                >
                  Email
                  <sup className="text-rose-600">*</sup>
                </label>

                <input
                  id="register-email"
                  type="email"
                  name="email"
                  placeholder="email@work.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  autoComplete="email"
                  className="
                    block w-full rounded border border-neutral-200
                    bg-transparent p-3 text-sm outline-none
                    placeholder:text-neutral-500
                    focus:border-blue-500 focus:ring-2 focus:ring-blue-100
                    dark:border-gray-600 dark:text-white
                    dark:focus:ring-blue-900
                  "
                />
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                className="
                  flex w-auto items-center justify-center
                  rounded-full px-5 py-3
                  font-secondary text-base font-bold italic
                  uppercase tracking-wider 
                  transition-colors duration-300"
              >
                Create account
              </Button>

            </form>

            {/* Sign In and Terms */}
            <div className="flex flex-col items-center gap-4">

              <p className="text-center text-sm text-neutral-800 dark:text-neutral-300">
                Already have an account?{" "}
                <Link
                  to="/signin"
                  className="underline hover:no-underline"
                >
                  Sign in
                </Link>
              </p>

              <p className="text-center text-sm leading-relaxed text-neutral-500">
                By proceeding, you agree to our{" "}
                <a
                  href="https://www.iubenda.com/terms-and-conditions/68783624"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:no-underline"
                >
                  Terms
                </a>{" "}
                and{" "}
                <a
                  href="https://www.iubenda.com/privacy-policy/68783624"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:no-underline"
                >
                  Privacy Policy
                </a>.
              </p>

            </div>
          </div>
        </section>
      </main>

      <FooterForCompanies />
    </>
  );
}

export default FreeTrail;
