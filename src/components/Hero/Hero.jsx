import "./Hero.css";

const Hero = () => {
  return (
    <main className="hero">
      <div className="hero-content">
        <div>
          <span>@SebastianOnofrei</span>
        </div>
        <ul>
          <li>About</li>
          <li>Work</li>
          <li>Contact</li>
        </ul>
      </div>

      <div>
        <span>Textul care se va desfasura de la dreapta la stanga.</span>
      </div>
    </main>
  );
};

export default Hero;
