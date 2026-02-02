import Navbar from "../components/Navbar";
import ProjectCard from "../components/ProjectCard"; // reuse cards

const Projects = () => {
  const projects = [
    { id: 1, title: "Animated Portfolio", desc: "React + GSAP portfolio" },
    { id: 2, title: "Landing Page", desc: "Responsive product landing page" },
    { id: 3, title: "React Web App", desc: "Component-based scalable app" },
  ];

  return (
    <>
      <Navbar />
      <main className="projects-page">
        <h1 className="page-title">All Projects</h1>
        <div className="projects-grid">
          {projects.map((proj) => (
            <ProjectCard key={proj.id} project={proj} />
          ))}
        </div>
      </main>
    </>
  );
};

export default Projects;
