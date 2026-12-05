import { useEffect } from "react";
import { Toaster } from "react-hot-toast";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";

import MainLayout from "./layouts/MainLayout";
import Home from "./Pages/HomeS/Home";
import LearningPaths from "./Pages/LearningPaths/LearningPaths";
import Contact from "./Pages/Contact/Contact";
import Challenges from "./Pages/Challenges/Challenges";
import Solutions from "./Pages/Solutions/Solutions";
import Tags from "./Pages/Solutions/Tags/Tags";
import Wall from "./Pages/Solutions/WallOfFame/Wall";
import Articles from "./Pages/Articles/Articles";
import Guides from "./Pages/Guides/Guides";

import Homehir from "./Pages/ForCompanies/HireDevloper/Hero/Homehir.jsx";
import HomeWhy from "./Pages/ForCompanies/HireDevloper/Why/HomeWhy";
import PricingHome from "./Pages/ForCompanies/HireDevloper/Pricing/PricingHome.jsx";
import Blog from "./Pages/ForCompanies/HireDevloper/Blog/Blog.jsx";
import UseCaseHome from "./Pages/ForCompanies/HireDevloper/UseCases/UseCaseHome.jsx";
import FreeTrail from "./Pages/ForCompanies/HireDevloper/UseCases/FreeTrail.jsx";
import SingIn from "./Pages/ForCompanies/HireDevloper/UseCases/SingIn.jsx";
import TrainHome from "./Pages/ForCompanies/Traindevloper/TrainHome.jsx";

// Disable Browser Automatic Scroll Restoration
if ("scrollRestoration" in window.history) {
  window.history.scrollRestoration = "manual";
}

// Scroll To Top Component
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    // Scroll page to top whenever route changes
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "auto",
    });

    // Also reset document scroll positions
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [pathname]);

  return null;
}

// Page Animation
function AnimatedPage({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
    >
      {children}
    </motion.div>
  );
}

// All Routes
function AppRoutes() {
  const location = useLocation();

  return (
    <>
      <ScrollToTop />

      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          {/* Main Website Layout */}
          <Route element={<MainLayout />}>
            <Route
              path="/"
              element={
                <AnimatedPage>
                  <Home />
                </AnimatedPage>
              }
            />

            <Route
              path="/learning-paths"
              element={
                <AnimatedPage>
                  <LearningPaths />
                </AnimatedPage>
              }
            />

            <Route
              path="/challenges"
              element={
                <AnimatedPage>
                  <Challenges />
                </AnimatedPage>
              }
            />

            <Route
              path="/contact"
              element={
                <AnimatedPage>
                  <Contact />
                </AnimatedPage>
              }
            />

            <Route
              path="/articles"
              element={
                <AnimatedPage>
                  <Articles />
                </AnimatedPage>
              }
            />

            <Route
              path="/guides"
              element={
                <AnimatedPage>
                  <Guides />
                </AnimatedPage>
              }
            />

            {/* Solutions Pages */}
            <Route
              path="/solutions"
              element={
                <AnimatedPage>
                  <Solutions />
                </AnimatedPage>
              }
            />

            <Route
              path="/tags"
              element={
                <AnimatedPage>
                  <Tags />
                </AnimatedPage>
              }
            />

            <Route
              path="/wall"
              element={
                <AnimatedPage>
                  <Wall />
                </AnimatedPage>
              }
            />
          </Route>

          {/* For Companies Pages */}
          <Route
            path="/hire-developers"
            element={
              <AnimatedPage>
                <Homehir />
              </AnimatedPage>
            }
          />

          <Route
            path="/why-us"
            element={
              <AnimatedPage>
                <HomeWhy />
              </AnimatedPage>
            }
          />

          <Route
            path="/pricing"
            element={
              <AnimatedPage>
                <PricingHome />
              </AnimatedPage>
            }
          />

          <Route
            path="/blog"
            element={
              <AnimatedPage>
                <Blog />
              </AnimatedPage>
            }
          />

          {/* All Use Cases Pages */}
          <Route
            path="/use-cases/*"
            element={
              <AnimatedPage>
                <UseCaseHome />
              </AnimatedPage>
            }
          />

          {/* Free Trial / Register */}
          <Route
            path="/register"
            element={
              <AnimatedPage>
                <FreeTrail />
              </AnimatedPage>
            }
          />

          {/* Sign In */}
          <Route
            path="/signin"
            element={
              <AnimatedPage>
                <SingIn />
              </AnimatedPage>
            }
          />
          {/* Train Developers Pages */}
          <Route
            path="/train-developers/*"
            element={
              <AnimatedPage>
                <TrainHome />
              </AnimatedPage>
            }
          />
        </Routes>
      </AnimatePresence>
    </>
  );
}

// Main App
function App() {
  return (
    <>
      {/* Toast Notifications */}
      <Toaster
        position="top-center"
        reverseOrder={false}
        toastOptions={{
          duration: 3000,
          style: {
            background: "#1f2937",
            color: "#fff",
            borderRadius: "12px",
            padding: "12px 16px",
          },
        }}
      />

      <AppRoutes />
    </>
  );
}

export default App;
