
import { Routes, Route, Navigate } from "react-router-dom";

// Common Navbar and Footer
import TrainNav from "../TrainNav.jsx";
import TrainFooter from "../TrainFooter.jsx";

// Use Cases Pages
import CompHero from "./Companies/CompHero.jsx";
import SchoolHero from "./CodingSchool/SchoolHero.jsx";
import InternHero from "./InternShip/InternHero.jsx";
import AprenticHero from "./AprenticShip/AprenticHero.jsx";

function UseHome() {
  return (
    <>
      {/* Common Navbar */}
      <TrainNav />

      {/* All Use Cases Routes */}
      <Routes>
        {/* Default Companies Page */}
        <Route index element={<CompHero />} />

        <Route
          path="companies"
          element={<CompHero />}
        />

        {/* Coding School */}
        <Route
          path="coding-schools"
          element={<SchoolHero />}
        />

        {/* Internship */}
        <Route
          path="internship-programs"
          element={<InternHero />}
        />

        {/* Apprenticeship */}
        <Route
          path="apprenticeship-programs"
          element={<AprenticHero />}
        />

        {/* Invalid Route */}
        <Route
          path="*"
          element={<Navigate to="." replace />}
        />
      </Routes>

      {/* Common Footer */}
      <TrainFooter />
    </>
  );
}

export default UseHome;
