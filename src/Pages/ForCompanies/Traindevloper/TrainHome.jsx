import { Routes, Route } from "react-router-dom";

import HeroTrain from "./Train/HeroTrain.jsx";
import WhyT from "./TrainWhy/WhyT.jsx";
import HeroP from "./TrainPraicing/HeroP.jsx";
import ContactP from "./ContactP.jsx";
import UseHome from "./Usecase/UseHome.jsx";

function TrainHome() {
  return (
    <Routes>
      <Route index element={<HeroTrain />} />
       <Route path="whyT" element={<WhyT />} />
       <Route path="pricingT" element={<HeroP />} /> 
      <Route path="contactP" element={<ContactP />} />
      <Route path="UseHome/*" element={<UseHome />} />
      {/* <Route path="*" element={<HeroTrain />} /> */  }
    </Routes>
  );
}

export default TrainHome;