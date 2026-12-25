import "./App.css";
import About from "./components/About/About";

import Showcase from "./components/Showcase/Showcase";
import Testimonials from "./components/Testimonials/Testimonials";
import Footer from "./components/Footer/Footer";
import Hero from "./components/Hero/Hero";
import Skills from "./components/Skills/Skills";
import Experience from "./components/Experience/Experience";

import ContactForm from "./components/ContactForm/ContactForm";

function App() {
  return (
    <>
      <Hero />
      <About />
      <Experience />
      <Skills />
      {/* <RecentWork /> */}
      {/* recent work .. dupa ce mai fac cate un proiect, sa am si githubu facut :) */}
      <ContactForm />
      <Showcase />
      <Testimonials />
      <Footer />
    </>
  );
}

export default App;
