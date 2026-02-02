const Projects = () => {
  return (
    <section className="projects">
      <div className="projects-container">

        <h2 className="section-title">Projects</h2>

        <div className="projects-grid">

          <div className="project-card">
            <div className="project-image">
              {/* baad mein project image */}
              <span>Project Image</span>
            </div>
            <h3>Animated Portfolio</h3>
            <p>
              A modern animated portfolio website built with React.js and
              clean UI principles.
            </p>
          </div>

          <div className="project-card">
            <div className="project-image">
              <span>Project Image</span>
            </div>
            <h3>Landing Page</h3>
            <p>
              A responsive product landing page with smooth layout and
              reusable components.
            </p>
          </div>

          <div className="project-card">
            <div className="project-image">
              <span>Project Image</span>
            </div>
            <h3>React Web App</h3>
            <p>
              A component-based React application with clean and scalable
              structure.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};

import { useEffect, useRef } from "react";
import { projectsAnimation } from "../animations/projectsAnimation";

const Projects1 = () => {
  const projectsRef = useRef(null);

  useEffect(() => {
    projectsAnimation(projectsRef);
  }, []);

  return (
    <section ref={projectsRef} className="projects">
      {/* Projects content */}
    </section>
  );
};

import { useEffect, useRef } from "react";
import { projectsAnimation } from "../animations/projectsAnimation";

const Projects2 = () => {
  const projectsRef = useRef(null);

  useEffect(() => {
    projectsAnimation(projectsRef);
  }, []);

  return (
    <section ref={projectsRef} className="projects">
      <div className="projects-container">
        <h2 className="section-title">Projects</h2>
        <div className="projects-grid">
          <div className="project-card">
            <div className="project-image"><span>Project Image</span></div>
            <h3>Animated Portfolio</h3>
            <p>React + GSAP portfolio website</p>
          </div>

          <div className="project-card">
            <div className="project-image"><span>Project Image</span></div>
            <h3>Landing Page</h3>
            <p>Responsive product landing page</p>
          </div>

          <div className="project-card">
            <div className="project-image"><span>Project Image</span></div>
            <h3>React Web App</h3>
            <p>Component-based scalable application</p>
          </div>
        </div>
      </div>
    </section>
  );
};



export { Projects1, Projects, Projects2 };
