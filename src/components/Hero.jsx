const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        
        <h1 className="hero-title">
          <span>Okasha</span> <br />
          <span>Ahmed</span>
        </h1>

        <p className="hero-subtitle">
          Frontend Developer • React.js
        </p>

        <div className="hero-buttons">
          <button className="hero-btn primary">
            View Work
          </button>

          <button className="hero-btn secondary">
            Contact Me
          </button>
        </div>

      </div>
    </section>
  );
};

import { useEffect, useRef } from "react";
import { heroAnimation } from "../animations/heroAnimation";

const Hero1 = () => {
  const heroRef = useRef(null);

  useEffect(() => {
    heroAnimation(heroRef);
  }, []);

  return (
    <section ref={heroRef} className="hero">
      {/* Hero content */}
    </section>
  );
};

export { Hero, Hero1 };
