import { Routes, Route } from "react-router-dom";

import TrainFooter from "../TrainFooter.jsx";
import TrainNav from "../TrainNav.jsx";
import CompHero from "./Companies/CompHero.jsx";

function UseHome() {
  return (
    <>
      <TrainNav />

      <Routes>
        <Route index element={<CompHero />} />
      </Routes>

      <TrainFooter />
    </>
  );
}

export default UseHome;