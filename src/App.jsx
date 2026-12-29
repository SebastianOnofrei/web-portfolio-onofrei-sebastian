import "./App.css";
import About from "./components/About/About";

import Showcase from "./components/Showcase/Showcase";
import Testimonials from "./components/Testimonials/Testimonials";
import Footer from "./components/Footer/Footer";
import Hero from "./components/Hero/Hero";
import Skills from "./components/Skills/Skills";
import Experience from "./components/Experience/Experience";

import { useEffect } from "react";
import { useLocation } from "react-router-dom";

function App() {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }
  }, [hash]);

  return (
    <>
      <Hero />
      <About />
      <Experience />
      <Skills />
      {/* <RecentWork /> */}
      {/* recent work .. dupa ce mai fac cate un proiect, sa am si githubu facut :) */}

      <Showcase />
      <Testimonials />
      <Footer />
    </>
  );
}

export default App;
