const ProjectCard = ({ project, onClick }) => {
  return (
    <div className="card project-card" onClick={onClick}>
      <h3 className="project-name">{project.name}</h3>
      <p className="project-desc">{project.description || "No description"}</p>
      <div className="project-meta">
        Owner: {project.owner?.name || "Unknown"}
      </div>
    </div>
  );
};

export default ProjectCard;