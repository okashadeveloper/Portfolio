const ProjectCard = ({ project }) => {
  return (
    <div className="project-card">
      <div className="project-image">
        <span>Project Image</span>
      </div>
      <h3>{project.title}</h3>
      <p>{project.desc}</p>
    </div>
  );
};

export default ProjectCard;
