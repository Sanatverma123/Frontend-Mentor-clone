
import { Routes, Route } from "react-router-dom";

// Import all Use Cases pages
import Recruitment from "./Recruit/Recruitment.jsx";
import ReHome from "./Remot/ReHome.jsx";
import TalentHome from "./Talent/TalentHome.jsx";
import ScalHome from "./ScalUp/ScalHome.jsx";
import StartupHome from "./Startup/StartupHome.jsx";
import SmalBHome from "./SmalB/SmalBHome.jsx";


function UseCaseHome() {
  return (
    <Routes>
      <Route
        path="recruitment-agencies"
        element={<Recruitment />}
      />

      <Route
        path="remote-hiring"
        element={<ReHome />}
      />

      <Route
        path="talent-acquisition"
        element={<TalentHome />}
      />

      <Route
        path="scale-your-team"
        element={<ScalHome />}
      />

      <Route
        path="startups"
        element={<StartupHome />}
      />

      <Route
        path="small-businesses"
        element={<SmalBHome />}
      />

    
    </Routes>
  );
}

export default UseCaseHome;
