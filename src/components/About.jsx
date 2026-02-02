const About = () => {
  return (
    <section className="about">
      <div className="about-container">

        <div className="about-text">
          <h2 className="section-title">About Me</h2>

          <p>
            My name is <strong>Okasha Ahmed</strong>. I am a frontend developer
            who loves building clean, modern and interactive websites using
            React.js.
          </p>

          <p>
            I focus on writing clean component-based code and creating smooth
            user experiences. I am currently improving my skills in animations
            and advanced frontend techniques.
          </p>
        </div>

        <div className="about-image">
          {/* baad mein yahan apni image lagana */}
          <div className="image-placeholder">
            Your Image
          </div>
        </div>

      </div>
    </section>
  );
};


import { useEffect, useRef } from "react";
import { aboutAnimation } from "../animations/aboutAnimation";

const About1 = () => {
  const aboutRef = useRef(null);

  useEffect(() => {
    aboutAnimation(aboutRef);
  }, []);

  return (
    <section ref={aboutRef} className="about">
      {/* About content */}
    </section>
  );
};

import { useEffect, useRef } from "react";
import { aboutAnimation } from "../animations/aboutAnimation";

const About2 = () => {
  const aboutRef = useRef(null);

  useEffect(() => {
    aboutAnimation(aboutRef);
  }, []);

  return (
    <section ref={aboutRef} className="about">
      <div className="about-container">
        <div className="about-text">
          <h2 className="section-title">About Me</h2>
          <p>
            My name is <strong>Okasha Ahmed</strong>. I am a frontend developer
            who loves building clean, modern, and interactive websites using
            React.js.
          </p>
          <p>
            I focus on writing clean component-based code and creating smooth
            user experiences.
          </p>
        </div>

        <div className="about-image">
          <div className="image-placeholder">
            Your Image
          </div>
        </div>
      </div>
    </section>
  );
};


export { About1, About2, About };
