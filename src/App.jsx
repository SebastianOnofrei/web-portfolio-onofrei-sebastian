import "./App.css";
import About from "./components/About/About";

import Showcase from "./components/Showcase/Showcase";
import Testimonials from "./components/Testimonials/Testimonials";
import Footer from "./components/Footer/Footer";
import Intro from "./components/Intro/Intro";
import Hero from "./components/Hero/Hero";
import Certifications from "./components/Certifications/Certifications";
import Skills from "./components/Skills/Skills";
import Experience from "./components/Experience/Experience";

import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Services from "./components/Services/Services";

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
      <Intro />
      <Hero />
      <About />
      {/* <Services /> */}
      {/* pe viitor cand mai fac ceva experienta de freelance */}
      <Experience />
      <Certifications />
      <Skills />
      {/* <RecentWork /> */}
      {/* recent work .. dupa ce mai fac cate un proiect, sa am si githubu facut :) */}

      <Showcase />
      {/* Dupa ce fac cateva proiecte blanao cu decizii arhitecturale nd shits. */}
      <Testimonials />
      <Footer />
    </>
  );
}

export default App;
