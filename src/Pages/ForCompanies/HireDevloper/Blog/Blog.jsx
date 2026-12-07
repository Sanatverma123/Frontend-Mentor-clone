
import HiringNavbar from "../Hero/HiringNavbar";
import FooterForCompanies from "../Hero/FooterForCompanies";
import { Link } from "react-router-dom";

const blogs = [
  {
    title: "How to recruit tech talent (7 strategies and best practices)",
    description:
      "Discover 7 incredibly powerful strategies to help you attract and recruit the best tech talent.",
    image:
      "https://res.cloudinary.com/dz209s6jk/image/upload/f_auto,q_auto,w_450/Admin/q7qjorsz7zqv8gvusv4f.jpg",
    link: "/blog/recruit-tech-talent",
    date: "31 Oct 2024",
    author: "Matt Studdert",
    authorImage:
      "https://res.cloudinary.com/dz209s6jk/image/upload/f_auto,q_auto,w_40/Avatars/cptlmvtp6ghcljto2eq7.jpg",
  },
  {
    title: "8 best tech hiring platforms today",
    description:
      "Discover the best hiring platforms to find developers for your next project.",
    image:
      "https://res.cloudinary.com/dz209s6jk/image/upload/f_auto,q_auto,w_450/Admin/wjkecue1g9udcayramgu.jpg",
    link: "/blog/8-best-tech-hiring-platforms-today",
    date: "15 Aug 2024",
    author: "Matt Studdert",
    authorImage:
      "https://res.cloudinary.com/dz209s6jk/image/upload/f_auto,q_auto,w_40/Avatars/cptlmvtp6ghcljto2eq7.jpg",
  },
  {
    title: "How to implement skills-based hiring in tech",
    description:
      "Discover the benefits of implementing skills-based hiring approach in tech.",
    image:
      "https://res.cloudinary.com/dz209s6jk/image/upload/f_auto,q_auto,w_450/Admin/q7qjorsz7zqv8gvusv4f.jpg",
    link: "/blog/how-to-implement-skills-based-hiring-in-tech",
    date: "4 Jul 2024",
    author: "Matt Studdert",
    authorImage:
      "https://res.cloudinary.com/dz209s6jk/image/upload/f_auto,q_auto,w_40/Avatars/cptlmvtp6ghcljto2eq7.jpg",
  },
  {
    title: "Where to hire developers: 11 best platforms to try",
    description:
      "Discover the best developer hiring platforms on the market today. Learn what are the best platforms to hire developers.",
    image:
      "https://res.cloudinary.com/dz209s6jk/image/upload/f_auto,q_auto,w_450/Admin/wjkecue1g9udcayramgu.jpg",
    link: "/blog/where-to-hire-developers-11-best-platforms-to-try",
    date: "4 Jul 2024",
    author: "Matt Studdert",
    authorImage:
      "https://res.cloudinary.com/dz209s6jk/image/upload/f_auto,q_auto,w_40/Avatars/cptlmvtp6ghcljto2eq7.jpg",
  },
];

function FeaturedBlog() {
  return (
    <div className="min-h-screen bg-white transition-colors duration-300 dark:bg-gray-900">

      {/* Navbar */}
      <HiringNavbar />

      <main className="technologies-page relative bg-gradient-to-br from-blue-50 via-white to-sky-50 dark:from-gray-950 dark:via-gray-900 dark:to-slate-900 min-h-screen pt-24">

        {/* Featured Blog Section */}
        <section className="px-5">
          <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 py-8 md:flex-row md:gap-8 md:py-10">

            {/* Featured Image */}
            <div className="relative min-h-[16rem] w-full overflow-hidden rounded-xl md:min-h-[22rem] md:w-1/2">
              <img
                src="https://res.cloudinary.com/dz209s6jk/image/upload/f_auto,q_auto/Admin/vuh1urkpsbhqzdvjmmav.jpg"
                alt="Featured hiring blog"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>

            {/* Featured Content */}
            <div className="flex flex-col items-start gap-4 md:basis-1/2">

              <span className="w-max rounded-full bg-blue-100 px-3 py-1 text-center font-secondary text-sm font-bold uppercase tracking-wider text-blue-500 dark:bg-blue-900/40 dark:text-blue-400">
                Hiring
              </span>

              <Link to="/blog/vibe-coding-evaluate-developers">
                <h2 className="font-secondary text-2xl text-blue-500 hover:underline dark:text-blue-400 md:text-4xl">
                  How to evaluate developers in the vibe coding era
                </h2>
              </Link>

              <p className="text-gray-700 dark:text-gray-300">
                AI lets candidates submit working code without understanding it.
                Here's how to update your hiring process to test what vibe coding
                can't fake.
              </p>

              {/* Featured Author */}
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm font-semibold text-gray-800 dark:text-gray-300">
                <div className="h-10 w-10 flex-shrink-0 overflow-hidden rounded-full bg-white shadow-inner">
                  <img
                    src="https://res.cloudinary.com/dz209s6jk/image/upload/f_auto,q_auto,w_40/Avatars/cptlmvtp6ghcljto2eq7.jpg"
                    alt="Matt Studdert"
                    className="h-full w-full rounded-full object-cover"
                  />
                </div>

                <span>Matt Studdert</span>
                <span>·</span>
                <span>17 Dec 2025</span>
              </div>
            </div>
          </div>
        </section>

      
{/* Four Blog Cards */}
<section className="px-5 py-16 md:px-10 lg:px-16 md:py-20">
  <div className="mx-auto max-w-7xl">

    <ul className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">

      {blogs.map((blog) => (
        <li
          key={blog.link}
          className="group relative flex flex-col items-start gap-4 rounded-2xl border border-gray-200 bg-gray-50 p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-gray-700 dark:bg-gray-800"
        >

          {/* Blog Image */}
          <Link
            to={blog.link}
            tabIndex={-1}
            className="w-full overflow-hidden rounded-xl"
          >
            <img
              src={blog.image}
              alt={blog.title}
              loading="lazy"
              width="450"
              height="300"
              className="aspect-[5/3] w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </Link>

          {/* Category */}
          <div className="flex flex-wrap gap-3">
            <span className="w-max rounded-full bg-blue-100 px-2 py-1 text-center font-secondary text-sm font-bold uppercase leading-none tracking-wider text-blue-500 dark:bg-blue-900/40 dark:text-blue-400">
              Hiring
            </span>
          </div>

          {/* Blog Title */}
          <Link to={blog.link}>
            <h2 className="font-secondary text-xl text-gray-900 hover:underline dark:text-white">
              {blog.title}
            </h2>
          </Link>

          {/* Description */}
          <p className="text-gray-700 dark:text-gray-300">
            {blog.description}
          </p>

          {/* Author Details */}
          <div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-2 text-sm font-semibold text-gray-800 dark:text-gray-200">

            <div className="relative h-10 w-10 flex-shrink-0 overflow-hidden rounded-full bg-white shadow-inner">
              <img
                src={blog.authorImage}
                alt={blog.author}
                width="40"
                height="40"
                loading="lazy"
                className="aspect-square h-full w-full rounded-full object-cover"
              />
            </div>

            <span>{blog.author}</span>
            <span>·</span>
            <span>{blog.date}</span>
          </div>

        </li>
      ))}

    </ul>
  </div>
</section>


      </main>

      {/* Footer */}
      <FooterForCompanies />

    </div>
  );
}

export default FeaturedBlog;
