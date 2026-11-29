
import React from "react";

import Navbar from "./components/navbar";
import Hero from "./components/hero";
import HowItWorks from "./components/howitWorks";
import ExploreMap from "./components/exploremap";
import PropertyCategories from "./components/propertycategories";
import Features from "./components/features";
import Contact from "./components/contact";
import Footer from "./components/footer";


function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <HowItWorks />
      <ExploreMap />
      <PropertyCategories />
      <Features />
      <Contact />
      <Footer />
    </>
  );
}

export default App;
