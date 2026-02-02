const Services = () => {
  return (
    <section className="services">
      <div className="services-container">

        <h2 className="section-title">Services</h2>

        <div className="services-grid">

          <div className="service-card">
            <h3>Frontend Development</h3>
            <p>
              Building responsive and modern user interfaces using React.js
              and clean CSS.
            </p>
          </div>

          <div className="service-card">
            <h3>React Applications</h3>
            <p>
              Creating component-based single page applications with clean
              code structure.
            </p>
          </div>

          <div className="service-card">
            <h3>UI Animations</h3>
            <p>
              Designing smooth and engaging animations to enhance user
              experience.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};

import { useEffect, useRef } from "react";
import { servicesAnimation } from "../animations/servicesAnimation";

const Services1 = () => {
  const servicesRef = useRef(null);

  useEffect(() => {
    servicesAnimation(servicesRef);
  }, []);

  return (
    <section ref={servicesRef} className="services">
      {/* Services content */}
    </section>
  );
};

import { useEffect, useRef } from "react";
import { servicesAnimation } from "../animations/servicesAnimation";

const Services2 = () => {
  const servicesRef = useRef(null);

  useEffect(() => {
    servicesAnimation(servicesRef);
  }, []);

  return (
    <section ref={servicesRef} className="services">
      <div className="services-container">
        <h2 className="section-title">Services</h2>

        <div className="services-grid">
          <div className="service-card">
            <h3>Frontend Development</h3>
            <p>
              Building responsive and modern user interfaces using React.js
            </p>
          </div>

          <div className="service-card">
            <h3>React Applications</h3>
            <p>Creating component-based single page applications</p>
          </div>

          <div className="service-card">
            <h3>UI Animations</h3>
            <p>Designing smooth and engaging animations for users</p>
          </div>
        </div>
      </div>
    </section>
  );
};



export { Services1, Services, Services2 };
