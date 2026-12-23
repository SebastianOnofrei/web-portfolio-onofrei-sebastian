import "./Footer.css";

const Footer = () => {
  return (
    <footer>
      <div className="flex flex-row justify-between align-center">
        <div>
          <h2>Have something in mind?</h2>
          <div className="flex flex-row align-center">
            <img src="#" alt="" />
            <h2>Let's build it together.</h2>
          </div>
        </div>
        <button>Get in touch</button>
      </div>
      <div></div>
    </footer>
  );
};

export default Footer;
