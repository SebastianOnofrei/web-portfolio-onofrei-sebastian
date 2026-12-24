import "./App.css";
import About from "./components/About/About";
import RecentWork from "./components/RecentWork/RecentWork";
import Showcase from "./components/Showcase/Showcase";
import Testimonials from "./components/Testimonials/Testimonials";
import Footer from "./components/Footer/Footer";
import Hero from "./components/Hero/Hero";
import Skills from "./components/Skills/Skills";
import Experience from "./components/Experience/Experience";

function App() {
  return (
    <>
      <Hero />
      <About />
      <Experience />
      <Skills />
      <RecentWork />
      <Showcase />
      <Testimonials />
      <Footer />
    </>
  );
}

export default App;
